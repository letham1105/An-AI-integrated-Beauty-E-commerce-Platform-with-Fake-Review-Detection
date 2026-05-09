import sys
import json
import joblib
import numpy as np
import os
import warnings

# Suppress scikit-learn version warnings
warnings.filterwarnings('ignore', category=UserWarning)

try:
    # ✅ FIX: Direct paths
    MODEL_DIR = "/home/lethitham/DACS2/ml-service"
    model_path = os.path.join(MODEL_DIR, "fraud_model.pkl")
    scaler_path = os.path.join(MODEL_DIR, "scaler.pkl")
    
    print(f"DEBUG: Loading model from {model_path}", file=__import__('sys').stderr)
    print(f"DEBUG: Loading scaler from {scaler_path}", file=__import__('sys').stderr)
    
    if not os.path.exists(model_path):
        print(json.dumps({
            "error": f"Model not found at {model_path}",
            "is_fraud": False,
            "fraud_score": 0.0
        }))
        sys.exit(0)
    
    if not os.path.exists(scaler_path):
        print(json.dumps({
            "error": f"Scaler not found at {scaler_path}",
            "is_fraud": False,
            "fraud_score": 0.0
        }))
        sys.exit(0)
    
    print("DEBUG: Loading model...", file=__import__('sys').stderr)
    model = joblib.load(model_path)
    print("DEBUG: Loading scaler...", file=__import__('sys').stderr)
    scaler = joblib.load(scaler_path)
    print("DEBUG: Model & scaler loaded successfully", file=__import__('sys').stderr)

    FEATURES = [
        'review_count',
        'rating_mean',
        'rating_std',
        'verified_ratio',
        'degree',
        'pagerank',
        'burst_ratio'
    ]

    def predict(features_dict):
        """Predict fraud for a product"""
        try:
            # Extract features in order
            X = np.array([[features_dict.get(f, 0) for f in FEATURES]])
            
            # Scale
            X_scaled = scaler.transform(X)
            
            # Predict
            pred = model.predict(X_scaled)[0]
            proba = model.predict_proba(X_scaled)[0, 1]
            
            return {
                "is_fraud": bool(pred == 1),
                "fraud_score": float(proba),
                "confidence": float(max(proba, 1 - proba)),
                "model_version": "1.0"
            }
        except Exception as e:
            print(f"DEBUG: Prediction error: {str(e)}", file=__import__('sys').stderr)
            return {
                "error": str(e),
                "is_fraud": False,
                "fraud_score": 0.0
            }

    if __name__ == "__main__":
        if len(sys.argv) > 1:
            try:
                features = json.loads(sys.argv[1])
                result = predict(features)
                print(json.dumps(result))
            except json.JSONDecodeError as e:
                print(json.dumps({
                    "error": f"Invalid JSON input: {str(e)}",
                    "is_fraud": False,
                    "fraud_score": 0.0
                }))
        else:
            print(json.dumps({
                "error": "No features provided",
                "is_fraud": False,
                "fraud_score": 0.0
            }))

except Exception as e:
    print(json.dumps({
        "error": f"Model loading failed: {str(e)}",
        "is_fraud": False,
        "fraud_score": 0.0
    }))
    sys.exit(0)
