import base64
import io
import os
from typing import Dict, List, Tuple

import numpy as np
from flask import Flask, Response, jsonify, request
from matplotlib.figure import Figure
from pymongo import MongoClient


EXPRESSIONS = [
    "neutral",
    "happy",
    "sad",
    "angry",
    "fearful",
    "disgusted",
    "surprised",
]


ENGAGEMENT_LABELS = [
    "interested",
    "confused",
    "bored",
    "neutral",
]


EXPR_TO_ENGAGEMENT = {
    "happy": "interested",
    "surprised": "interested",
    # Note: face-api.js does not output 'ambiguity' by default, but we support it if present.
    "ambiguity": "confused",
    "fearful": "confused",
    "sad": "bored",
    "angry": "bored",
    "disgusted": "bored",
    "neutral": "neutral",
}


def _b64_png_from_figure(fig: Figure) -> str:
    buf = io.BytesIO()
    fig.savefig(buf, format="png", dpi=150, bbox_inches="tight")
    buf.seek(0)
    return base64.b64encode(buf.read()).decode("utf-8")


def _png_bytes_from_figure(fig: Figure) -> bytes:
    buf = io.BytesIO()
    fig.savefig(buf, format="png", dpi=150, bbox_inches="tight")
    buf.seek(0)
    return buf.read()


def _softmax(z: np.ndarray) -> np.ndarray:
    z = z - np.max(z, axis=1, keepdims=True)
    exp = np.exp(z)
    return exp / np.sum(exp, axis=1, keepdims=True)


def _one_hot(y: np.ndarray, k: int) -> np.ndarray:
    out = np.zeros((y.shape[0], k), dtype=np.float64)
    out[np.arange(y.shape[0]), y] = 1.0
    return out


def _cross_entropy(probs: np.ndarray, y: np.ndarray) -> float:
    eps = 1e-12
    return float(-np.mean(np.log(probs[np.arange(y.shape[0]), y] + eps)))


def _accuracy(probs: np.ndarray, y: np.ndarray) -> float:
    return float(np.mean(np.argmax(probs, axis=1) == y))


def _train_softmax_regression(
    X_train: np.ndarray,
    y_train: np.ndarray,
    X_val: np.ndarray,
    y_val: np.ndarray,
    num_classes: int,
    epochs: int = 40,
    lr: float = 0.5,
    l2: float = 1e-4,
    seed: int = 42,
) -> Tuple[Dict[str, List[float]], Tuple[np.ndarray, np.ndarray]]:
    rng = np.random.default_rng(seed)

    n_features = X_train.shape[1]
    W = rng.normal(0, 0.01, size=(n_features, num_classes))
    b = np.zeros((1, num_classes), dtype=np.float64)

    history = {
        "train_loss": [],
        "train_acc": [],
        "val_loss": [],
        "val_acc": [],
    }

    Y_train_oh = _one_hot(y_train, num_classes)

    for _ in range(epochs):
        logits = X_train @ W + b
        probs = _softmax(logits)

        loss = _cross_entropy(probs, y_train) + float(l2 * np.sum(W * W))
        acc = _accuracy(probs, y_train)

        grad_logits = (probs - Y_train_oh) / X_train.shape[0]
        grad_W = X_train.T @ grad_logits + (2.0 * l2 * W)
        grad_b = np.sum(grad_logits, axis=0, keepdims=True)

        W -= lr * grad_W
        b -= lr * grad_b

        val_probs = _softmax(X_val @ W + b)
        val_loss = _cross_entropy(val_probs, y_val) + float(l2 * np.sum(W * W))
        val_acc = _accuracy(val_probs, y_val)

        history["train_loss"].append(float(loss))
        history["train_acc"].append(float(acc))
        history["val_loss"].append(float(val_loss))
        history["val_acc"].append(float(val_acc))

    return history, (W, b)


def _confusion_matrix(y_true: np.ndarray, y_pred: np.ndarray, k: int) -> np.ndarray:
    cm = np.zeros((k, k), dtype=np.int64)
    for t, p in zip(y_true, y_pred):
        cm[int(t), int(p)] += 1
    return cm


def _extract_dataset_from_face_stats(face_stats: List) -> Tuple[np.ndarray, np.ndarray]:
    """Build a (X, y) dataset from stored face-api.js detections.

    X features are 4 aggregated engagement probabilities:
      interested, confused, bored, neutral

    Labels y are derived using argmax on that 4-dim vector.
    """

    X_rows: List[List[float]] = []
    y_rows: List[int] = []

    label_index = {name: i for i, name in enumerate(ENGAGEMENT_LABELS)}

    for frame in face_stats or []:
        if not frame:
            continue
        for face in frame:
            expressions = (face or {}).get("expressions") or {}
            if not expressions:
                continue

            # Aggregate into 4 engagement bins
            agg = [0.0] * len(ENGAGEMENT_LABELS)
            total = 0.0
            for expr, prob in expressions.items():
                try:
                    p = float(prob)
                except Exception:
                    continue
                if p <= 0:
                    continue
                total += p
                mapped = EXPR_TO_ENGAGEMENT.get(expr)
                if mapped is None:
                    continue
                agg[label_index[mapped]] += p

            if total <= 0:
                continue

            s = sum(agg)
            if s <= 0:
                continue

            vec = [v / s for v in agg]
            label = int(np.argmax(vec))

            X_rows.append(vec)
            y_rows.append(label)

    if not X_rows:
        return np.zeros((0, len(ENGAGEMENT_LABELS)), dtype=np.float64), np.zeros((0,), dtype=np.int64)

    X = np.asarray(X_rows, dtype=np.float64)
    y = np.asarray(y_rows, dtype=np.int64)
    return X, y


def _split_train_val_test(
    X: np.ndarray,
    y: np.ndarray,
    train_ratio: float = 0.7,
    val_ratio: float = 0.15,
    seed: int = 42,
) -> Tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
    rng = np.random.default_rng(seed)
    idx = np.arange(X.shape[0])
    rng.shuffle(idx)

    Xs = X[idx]
    ys = y[idx]

    n = X.shape[0]
    n_train = int(n * train_ratio)
    n_val = int(n * val_ratio)

    X_train = Xs[:n_train]
    y_train = ys[:n_train]

    X_val = Xs[n_train : n_train + n_val]
    y_val = ys[n_train : n_train + n_val]

    X_test = Xs[n_train + n_val :]
    y_test = ys[n_train + n_val :]

    return X_train, y_train, X_val, y_val, X_test, y_test


def _plot_loss_curve(history: Dict[str, List[float]]) -> Figure:
    fig = Figure(figsize=(7, 4))
    ax = fig.add_subplot(1, 1, 1)

    ax.plot(history["train_loss"], label="Train Loss")
    ax.plot(history["val_loss"], label="Val Loss")
    ax.set_title("Training vs Validation Loss")
    ax.set_xlabel("Epoch")
    ax.set_ylabel("Loss")
    ax.grid(True, linestyle="--", alpha=0.4)
    ax.legend()

    fig.tight_layout()
    return fig


def _plot_accuracy_curve(history: Dict[str, List[float]]) -> Figure:
    fig = Figure(figsize=(7, 4))
    ax = fig.add_subplot(1, 1, 1)

    ax.plot(history["train_acc"], label="Train Accuracy")
    ax.plot(history["val_acc"], label="Val Accuracy")
    ax.set_title("Training vs Validation Accuracy")
    ax.set_xlabel("Epoch")
    ax.set_ylabel("Accuracy")
    ax.set_ylim(0.0, 1.0)
    ax.grid(True, linestyle="--", alpha=0.4)
    ax.legend()

    fig.tight_layout()
    return fig


def _plot_confusion_matrix(cm: np.ndarray, labels: List[str]) -> Figure:
    fig = Figure(figsize=(7, 6))
    ax = fig.add_subplot(1, 1, 1)

    im = ax.imshow(cm, interpolation="nearest", cmap="Blues")
    fig.colorbar(im, ax=ax, fraction=0.046, pad=0.04)

    ax.set_title("Test Confusion Matrix")
    ax.set_xlabel("Predicted")
    ax.set_ylabel("True")

    ax.set_xticks(np.arange(len(labels)))
    ax.set_yticks(np.arange(len(labels)))
    ax.set_xticklabels(labels, rotation=45, ha="right")
    ax.set_yticklabels(labels)

    thresh = cm.max() / 2.0 if cm.size else 0.0
    for i in range(cm.shape[0]):
        for j in range(cm.shape[1]):
            ax.text(
                j,
                i,
                str(int(cm[i, j])),
                ha="center",
                va="center",
                color="white" if cm[i, j] > thresh else "black",
                fontsize=9,
            )

    fig.tight_layout()
    return fig


def _get_profile_face_stats(mongo_uri: str, db_name: str, profile_id: str) -> List:
    client = MongoClient(mongo_uri)
    db = client[db_name]

    doc = db["profiles"].find_one({"_id": profile_id})
    if doc is None:
        doc = db["profiles"].find_one({"_id": _maybe_object_id(profile_id)})

    if not doc:
        return []

    emotional_ai = doc.get("emotional_ai") or {}
    return emotional_ai.get("face_stats") or []


def _maybe_object_id(profile_id: str):
    try:
        from bson import ObjectId

        return ObjectId(profile_id)
    except Exception:
        return profile_id


app = Flask(__name__)


def _build_trainvaltest_artifacts(
    profile_id: str,
    epochs: int,
    lr: float,
    seed: int,
    mongo_uri: str,
    db_name: str,
) -> Tuple[Dict[str, object], Dict[str, Figure]]:
    face_stats = _get_profile_face_stats(mongo_uri, db_name, profile_id)
    X, y = _extract_dataset_from_face_stats(face_stats)

    if X.shape[0] < 30:
        raise ValueError(
            "Not enough samples. Do a longer call so face_stats has more frames/faces (need at least ~30 samples)."
        )

    X_train, y_train, X_val, y_val, X_test, y_test = _split_train_val_test(X, y, seed=seed)

    history, (W, b) = _train_softmax_regression(
        X_train,
        y_train,
        X_val,
        y_val,
        num_classes=len(ENGAGEMENT_LABELS),
        epochs=epochs,
        lr=lr,
        seed=seed,
    )

    test_probs = _softmax(X_test @ W + b)
    y_pred = np.argmax(test_probs, axis=1)
    cm = _confusion_matrix(y_test, y_pred, len(ENGAGEMENT_LABELS))

    figs = {
        "loss": _plot_loss_curve(history),
        "accuracy": _plot_accuracy_curve(history),
        "confusion": _plot_confusion_matrix(cm, ENGAGEMENT_LABELS),
    }

    meta = {
        "status": 200,
        "profileId": profile_id,
        "samples": int(X.shape[0]),
        "splits": {
            "train": int(X_train.shape[0]),
            "val": int(X_val.shape[0]),
            "test": int(X_test.shape[0]),
        },
        "final": {
            "train_loss": float(history["train_loss"][-1]),
            "val_loss": float(history["val_loss"][-1]),
            "train_acc": float(history["train_acc"][-1]),
            "val_acc": float(history["val_acc"][-1]),
            "test_acc": float(_accuracy(test_probs, y_test)),
        },
    }

    return meta, figs


@app.get("/health")
def health():
    return jsonify({"status": "ok"})


@app.get("/api/v1/trainvaltest/graphs/<profile_id>")
def graphs(profile_id: str):
    mongo_uri = os.environ.get("MONGO_URI", "mongodb://127.0.0.1:27017/")
    db_name = os.environ.get("MONGO_DB", "covniaIo")

    epochs = int(request.args.get("epochs", "40"))
    lr = float(request.args.get("lr", "0.5"))
    seed = int(request.args.get("seed", "42"))

    try:
        meta, figs = _build_trainvaltest_artifacts(
            profile_id=profile_id,
            epochs=epochs,
            lr=lr,
            seed=seed,
            mongo_uri=mongo_uri,
            db_name=db_name,
        )
    except ValueError as e:
        return (
            jsonify(
                {
                    "status": 400,
                    "message": str(e),
                }
            ),
            400,
        )

    return jsonify(
        {
            **meta,
            "plots": {
                "loss_curve_png_base64": _b64_png_from_figure(figs["loss"]),
                "accuracy_curve_png_base64": _b64_png_from_figure(figs["accuracy"]),
                "confusion_matrix_png_base64": _b64_png_from_figure(figs["confusion"]),
            },
        }
    )


@app.get("/api/v1/trainvaltest/plot/<profile_id>/<plot_name>.png")
def plot_png(profile_id: str, plot_name: str):
    mongo_uri = os.environ.get("MONGO_URI", "mongodb://127.0.0.1:27017/")
    db_name = os.environ.get("MONGO_DB", "covniaIo")

    epochs = int(request.args.get("epochs", "40"))
    lr = float(request.args.get("lr", "0.5"))
    seed = int(request.args.get("seed", "42"))

    if plot_name not in {"loss", "accuracy", "confusion"}:
        return (
            jsonify(
                {
                    "status": 404,
                    "message": "Unknown plot_name. Use: loss, accuracy, confusion",
                }
            ),
            404,
        )

    try:
        _, figs = _build_trainvaltest_artifacts(
            profile_id=profile_id,
            epochs=epochs,
            lr=lr,
            seed=seed,
            mongo_uri=mongo_uri,
            db_name=db_name,
        )
    except ValueError as e:
        return (
            jsonify(
                {
                    "status": 400,
                    "message": str(e),
                }
            ),
            400,
        )

    png = _png_bytes_from_figure(figs[plot_name])
    return Response(png, mimetype="image/png")


@app.get("/api/v1/trainvaltest/report/<profile_id>")
def report_html(profile_id: str):
    mongo_uri = os.environ.get("MONGO_URI", "mongodb://127.0.0.1:27017/")
    db_name = os.environ.get("MONGO_DB", "covniaIo")

    epochs = int(request.args.get("epochs", "40"))
    lr = float(request.args.get("lr", "0.5"))
    seed = int(request.args.get("seed", "42"))

    try:
        meta, _ = _build_trainvaltest_artifacts(
            profile_id=profile_id,
            epochs=epochs,
            lr=lr,
            seed=seed,
            mongo_uri=mongo_uri,
            db_name=db_name,
        )
    except ValueError as e:
        return Response(
            f"<h3>Error</h3><p>{str(e)}</p>",
            mimetype="text/html",
            status=400,
        )

    base = f"/api/v1/trainvaltest/plot/{profile_id}"

    html = f"""
<!doctype html>
<html>
  <head>
    <meta charset='utf-8' />
    <title>Train/Val/Test Report - {profile_id}</title>
    <style>
      body {{ font-family: Arial, sans-serif; margin: 24px; }}
      .row {{ display: grid; grid-template-columns: 1fr; gap: 18px; }}
      img {{ max-width: 100%; height: auto; border: 1px solid #ddd; border-radius: 8px; }}
      .meta {{ background: #f7f7f7; padding: 12px 14px; border-radius: 8px; }}
      code {{ background: #eee; padding: 2px 6px; border-radius: 6px; }}
    </style>
  </head>
  <body>
    <h2>Train / Validation / Test Report</h2>
    <div class='meta'>
      <div><b>Profile</b>: <code>{profile_id}</code></div>
      <div><b>Samples</b>: {meta['samples']} (train={meta['splits']['train']}, val={meta['splits']['val']}, test={meta['splits']['test']})</div>
      <div><b>Final</b>: train_acc={meta['final']['train_acc']:.3f}, val_acc={meta['final']['val_acc']:.3f}, test_acc={meta['final']['test_acc']:.3f}</div>
    </div>
    <div class='row'>
      <div>
        <h3>Loss Curve</h3>
        <img src='{base}/loss.png?epochs={epochs}&lr={lr}&seed={seed}' />
      </div>
      <div>
        <h3>Accuracy Curve</h3>
        <img src='{base}/accuracy.png?epochs={epochs}&lr={lr}&seed={seed}' />
      </div>
      <div>
        <h3>Confusion Matrix (Test)</h3>
        <img src='{base}/confusion.png?epochs={epochs}&lr={lr}&seed={seed}' />
      </div>
    </div>
  </body>
</html>
"""

    return Response(html, mimetype="text/html")


if __name__ == "__main__":
    host = os.environ.get("HOST", "127.0.0.1")
    port = int(os.environ.get("PORT", "5055"))
    app.run(host=host, port=port)
