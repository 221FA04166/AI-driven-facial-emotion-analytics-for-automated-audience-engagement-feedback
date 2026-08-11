import matplotlib.pyplot as plt
from matplotlib.figure import Figure


class EmotionalStats:

    @staticmethod
    def process_complete_emotion(stats_data):

        counts = {
            'angry': 0,
            'disgusted': 0,
            'fearful': 0,
            'happy': 0,
            'neutral': 0,
            'sad': 0,
            'surprised': 0,
            'ambiguity': 0
        }

        try:
            data = stats_data
            confidence_score = 0.8
            for frame in data:
                if frame:
                    max_key = max(frame[0]['expressions'], key=frame[0]['expressions'].get)
                    frame[0]['expressions'][max_key]
                    if max_key in counts:
                        if frame[0]['expressions'][max_key] > confidence_score:
                            counts[max_key] += 1
                        else:
                            counts['ambiguity'] += 1
                    else:
                        counts[max_key] = 1

            fig = Figure(figsize=(10, 5))
            axis = fig.add_subplot(1, 1, 1)
            axis.set_xlabel('Emotions', fontsize=10)
            axis.set_ylabel('Frequency', fontsize=10)
            axis.set_title("Emotion Analysis Report", fontsize=15)
            axis.bar(list(counts.keys()), counts.values(), color='g', width=0.4)
            return {
                "plot": fig,
                "stats": counts
            }
        except Exception as e:
            return e


