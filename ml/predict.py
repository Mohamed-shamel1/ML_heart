import sys
import json
import joblib
import numpy as np
import os

# Set working directory to the script's directory to find pkl files
os.chdir(os.path.dirname(os.path.abspath(__file__)))

def predict():
    try:
        # Load the model and scaler
        model = joblib.load('best_model.pkl')
        scaler = joblib.load('scaler.pkl')
        
        # Read input from command line argument
        input_data = json.loads(sys.argv[1])
        
        # Features order based on the model training
        features = [
            float(input_data['age']),
            float(input_data['sex']),
            float(input_data['cp']),
            float(input_data['trestbps']),
            float(input_data['chol']),
            float(input_data['fbs']),
            float(input_data['restecg']),
            float(input_data['thalach']),
            float(input_data['exang']),
            float(input_data['oldpeak']),
            float(input_data['slope']),
            float(input_data['ca']),
            float(input_data['thal'])
        ]
        
        features_array = np.array([features])
        scaled_features = scaler.transform(features_array)
        
        prediction = model.predict(scaled_features)
        probability = model.predict_proba(scaled_features)[0][1]
        
        result = {
            "prediction": "Positive" if prediction[0] == 1 else "Negative",
            "probability": round(float(probability) * 100, 2)
        }
        print(json.dumps(result))
        
    except Exception as e:
        print(json.dumps({"error": str(e)}))

if __name__ == "__main__":
    predict()
