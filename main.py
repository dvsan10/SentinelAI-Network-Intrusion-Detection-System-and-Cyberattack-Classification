
import pandas as pd
import numpy as np
import joblib

from fastapi import FastAPI, UploadFile, File, HTTPException
from tensorflow.keras.models import load_model
from io import BytesIO
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

app = FastAPI(title="SentinelAI - Network Intrusion Detection")
app.mount("/static", StaticFiles(directory="static"), name="static")


@app.get("/", include_in_schema=False)
async def home():
    return FileResponse("static/index.html")

# Load trained model and preprocessing objects
model = load_model("models/SentinelAI_ANN.keras")
scaler = joblib.load("models/scaler.pkl")
encoder = joblib.load("models/encoder.pkl")
label_encoder = joblib.load("models/label_encoder.pkl")
numeric_features = joblib.load("models/numeric_features.pkl")

categorical_features = ['proto', 'service', 'state']

@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a CSV file."
        )

    try:
        contents = await file.read()
        df = pd.read_csv(BytesIO(contents))

        required_columns = numeric_features + categorical_features
        missing_columns = [
            col for col in required_columns if col not in df.columns
        ]

        if missing_columns:
            raise HTTPException(
                status_code=400,
                detail=f"Missing columns: {missing_columns}"
            )

        # Preprocess numerical features
        scaled_data = scaler.transform(df[numeric_features])

        # Preprocess categorical features
        encoded_data = encoder.transform(df[categorical_features])

        # Combine processed features
        X = np.concatenate([scaled_data, encoded_data], axis=1)

        # Make predictions
        probabilities = model.predict(X, verbose=0)
        predicted_classes = np.argmax(probabilities, axis=1)
        confidence_scores = np.max(probabilities, axis=1)

        results = []

        for i in range(len(predicted_classes)):
            results.append({
                "prediction": str(
                    label_encoder.inverse_transform(
                        [predicted_classes[i]]
                    )[0]
                ),
                "confidence": round(float(confidence_scores[i]), 4)
            })

        normal_count = sum(
            item["prediction"] == "Normal" for item in results
        )

        return {
            "total_records": len(results),
            "normal_traffic": normal_count,
            "malicious_traffic": len(results) - normal_count,
            "predictions": results
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
