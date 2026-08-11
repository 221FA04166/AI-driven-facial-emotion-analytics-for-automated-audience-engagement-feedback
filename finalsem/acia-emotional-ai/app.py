import base64
import io

from flask import Flask, request, make_response, json, Response
from matplotlib.backends.backend_agg import FigureCanvasAgg as FigureCanvas
from ml.middlewares.logger import log as logger

from ml.analytics.emotionalStats import EmotionalStats

app = Flask(__name__)


@app.route("/ml/emotional-ai/api/v.1.0/face-stats", methods=['POST'])
def process_complete_emotion():
    try:
        face_stats = request.get_json()

        if not face_stats:
            raise Exception("Invalid payload data!")

        result = EmotionalStats.process_complete_emotion(face_stats)

        output = io.BytesIO()
        FigureCanvas(result['plot']).print_png(output)

        encoded_image = base64.b64encode(output.getvalue()).decode('utf-8')

        logger('emotion-ai data-points processed successfully!')
        print("++++++++", face_stats)
        response = make_response(json.dumps({
            "status": 200,
            "message": "Emotion statistics processed successfully",
            "stats": result['stats'],
            "summary": result['summary'],
            "base64_plot": encoded_image
        }), 200)

    except Exception as e:
        logger(str(e))
        response = make_response(json.dumps({
            "status": 400,
            "message": str(e)
        }), 400)

    response.headers['Content-Type'] = 'application/json'
    return response


if __name__ == "__main__":
    app.run()
