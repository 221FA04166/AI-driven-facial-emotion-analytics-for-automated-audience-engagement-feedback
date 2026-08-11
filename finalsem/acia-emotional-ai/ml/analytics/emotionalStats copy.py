import math
from datetime import datetime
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

        confidence_score = 0.8
        frame_dominant = []

        # ===============================
        # PROCESS DATA
        # ===============================
        for frame in stats_data:
            if frame:
                frame_emotions = []
                for face in frame:
                    expressions = face.get("expressions", {})
                    if not expressions:
                        continue

                    max_key = max(expressions, key=expressions.get)
                    max_value = expressions[max_key]

                    if max_value > confidence_score:
                        counts[max_key] += 1
                        frame_emotions.append(max_key)
                    else:
                        counts['ambiguity'] += 1
                        frame_emotions.append("ambiguity")

                # Track dominant emotion per frame
                if frame_emotions:
                    dominant_frame = max(
                        set(frame_emotions),
                        key=frame_emotions.count
                    )
                    frame_dominant.append(dominant_frame)

        total = sum(counts.values())
        if total == 0:
            total = 1

        emotions = list(counts.keys())
        values = list(counts.values())
        percentages = [(v / total) * 100 for v in values]

        dominant_emotion = max(counts, key=counts.get)
        dominant_percentage = (counts[dominant_emotion] / total) * 100

        if dominant_percentage > 70:
            stability = "Highly Stable"
        elif dominant_percentage > 40:
            stability = "Moderate Stability"
        else:
            stability = "Emotionally Fluctuating"

        entropy = -sum(
            (v / total) * math.log(v / total)
            for v in values if v != 0
        )
        entropy = round(entropy, 2)

        # ===============================
        # CREATE FIGURE
        # ===============================
        fig = Figure(figsize=(16, 10))
        grid = fig.add_gridspec(2, 2)

        # ===============================
        # 1️⃣ BAR CHART
        # ===============================
        ax1 = fig.add_subplot(grid[0, 0])
        bars = ax1.bar(emotions, values)

        ax1.set_title("Emotion Frequency")
        ax1.set_ylabel("Count")
        ax1.set_xticklabels(emotions, rotation=45)
        ax1.grid(axis='y', linestyle='--', alpha=0.4)

        for i, bar in enumerate(bars):
            ax1.text(
                bar.get_x() + bar.get_width() / 2,
                bar.get_height(),
                str(values[i]),
                ha='center',
                va='bottom'
            )

        # ===============================
        # 2️⃣ PIE CHART
        # ===============================
        ax2 = fig.add_subplot(grid[0, 1])

        filtered_values = [v for v in values if v > 0]
        filtered_labels = [emotions[i] for i, v in enumerate(values) if v > 0]

        ax2.pie(
            filtered_values,
            labels=filtered_labels,
            autopct='%1.1f%%',
            startangle=140
        )
        ax2.set_title("Emotion Percentage Distribution")

        # ===============================
        # 3️⃣ LINE GRAPH (TREND)
        # ===============================
        ax3 = fig.add_subplot(grid[1, 0])

        if frame_dominant:
            emotion_map = {e: i for i, e in enumerate(emotions)}
            numeric_trend = [emotion_map[e] for e in frame_dominant]

            ax3.plot(numeric_trend, marker='o')
            ax3.set_title("Dominant Emotion Trend (Per Frame)")
            ax3.set_ylabel("Emotion Index")
            ax3.set_xlabel("Frame Number")
            ax3.set_yticks(range(len(emotions)))
            ax3.set_yticklabels(emotions)
            ax3.grid(True)

        # ===============================
        # 4️⃣ SUMMARY PANEL
        # ===============================
        ax4 = fig.add_subplot(grid[1, 1])
        ax4.axis('off')

        summary_text = f"""
Dominant Emotion : {dominant_emotion}
Confidence       : {dominant_percentage:.2f} %

Stability Level  : {stability}

Emotion Diversity Index : {entropy}

Generated On:
{datetime.now().strftime("%Y-%m-%d %H:%M:%S")}
"""

        ax4.text(
            0.05,
            0.95,
            summary_text,
            fontsize=12,
            verticalalignment='top',
            bbox=dict(boxstyle="round", facecolor="#f2f2f2")
        )

        fig.suptitle(
            "Emotion Analysis Report",
            fontsize=18,
            fontweight='bold'
        )

        fig.tight_layout(rect=[0, 0.03, 1, 0.95])

        return {
            "plot": fig,
            "stats": counts,
            "summary": {
                "dominant_emotion": dominant_emotion,
                "confidence_percentage": round(dominant_percentage, 2),
                "stability": stability,
                "diversity_index": entropy
            }
        }