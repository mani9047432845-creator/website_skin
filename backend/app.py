from flask import Flask, request, jsonify
import tensorflow as tf
import numpy as np
from PIL import Image
import os

app = Flask(__name__)

# --- Model path (absolute, safe) ---
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model", "skin_model_quantized.tflite")

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(f"TFLite model not found at {MODEL_PATH}")

# --- Load TFLite model ---
interpreter = tf.lite.Interpreter(model_path=MODEL_PATH)
interpreter.allocate_tensors()

input_details = interpreter.get_input_details()
output_details = interpreter.get_output_details()

LABELS = ["Benign", "Malignant", "Normal"]

# --- Prediction endpoint ---
@app.route("/predict", methods=["POST"])
def predict():
    try:
        if "image" not in request.files:
            return jsonify({"error": "No image file provided"}), 400

        file = request.files["image"]

        # Ensure correct image format
        image = Image.open(file).convert("RGB")
        image = image.resize((224, 224))

        image = np.array(image, dtype=np.float32) / 255.0
        image = np.expand_dims(image, axis=0)

        interpreter.set_tensor(input_details[0]["index"], image)
        interpreter.invoke()

        output = interpreter.get_tensor(output_details[0]["index"])[0]

        prediction_index = int(np.argmax(output))
        confidence = float(np.max(output))

        return jsonify({
            "disease_prediction": LABELS[prediction_index],
            "confidence_score": round(confidence * 100, 2),
            "heatmap_url": ""
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# --- Entry point (Render compatible) ---
if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
