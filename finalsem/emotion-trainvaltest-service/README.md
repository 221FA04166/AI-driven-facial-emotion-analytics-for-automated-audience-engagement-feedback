# Emotion Train/Val/Test Graph Service

This is an **optional demo microservice** that generates **Train / Validation / Test graphs** from your existing runtime emotion data stored in MongoDB (`Profile.emotional_ai.face_stats`).

It does **not** change your existing WebRTC application flow.

## What it does

Given a `profileId` (created during a call), it:

- Reads `emotional_ai.face_stats` from MongoDB
- Converts face-api.js expression probabilities into a dataset (`X`) of 4 engagement classes:
  - `interested` (happy + surprised)
  - `confused` (fearful + ambiguity-if-present)
  - `bored` (sad + angry + disgusted)
  - `neutral` (neutral)
- Creates pseudo-labels using argmax engagement class (`y`)
- Splits into train/val/test
- Trains a simple softmax regression (NumPy)
- Returns graphs as **base64 PNG**:
  - Loss curve (train vs val)
  - Accuracy curve (train vs val)
  - Confusion matrix (test)

## Requirements

- Python 3.9+
- MongoDB running locally on `127.0.0.1:27017` (default)

## Setup

```bash
python -m venv venv
# Windows PowerShell
.\venv\Scripts\Activate.ps1
python -m pip install --upgrade pip setuptools wheel
pip install -r requirements.txt
```
**Note:** Upgrading pip/setuptools/wheel ensures that wheels are used for installation, which is compatible with macOS Apple Silicon and Windows.

## Run

```bash
# defaults: host 127.0.0.1, port 5055
python app.py
```

Environment variables (optional):

- `PORT` (default `5055`)
- `HOST` (default `127.0.0.1`)
- `MONGO_URI` (default `mongodb://127.0.0.1:27017/`)
- `MONGO_DB` (default `covniaIo`)

## API

### Health

`GET /health`

### Generate graphs

`GET /api/v1/trainvaltest/graphs/{profileId}?epochs=40&lr=0.5&seed=42`

This returns JSON (including base64-encoded PNGs).

### View graphs directly (recommended)

Open this in a browser to see all graphs on one page:

`GET /api/v1/trainvaltest/report/{profileId}?epochs=40&lr=0.5&seed=42`

Or open a single PNG directly:

- Loss curve:

  `GET /api/v1/trainvaltest/plot/{profileId}/loss.png?epochs=40&lr=0.5&seed=42`

- Accuracy curve:

  `GET /api/v1/trainvaltest/plot/{profileId}/accuracy.png?epochs=40&lr=0.5&seed=42`

- Confusion matrix:

  `GET /api/v1/trainvaltest/plot/{profileId}/confusion.png?epochs=40&lr=0.5&seed=42`

Example:

```text
http://127.0.0.1:5055/api/v1/trainvaltest/graphs/65f0c3...?
```

Response:

- `plots.loss_curve_png_base64`
- `plots.accuracy_curve_png_base64`
- `plots.confusion_matrix_png_base64`

## Notes (for presentation)

- These train/val/test graphs are generated from **your session inference samples**.
- Labels are derived from the **dominant predicted expression** (argmax), so this is a demo-style training pipeline suitable for presentation.
