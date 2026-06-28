from flask import Flask, request, jsonify
from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch
from flask_cors import CORS
import re

app = Flask(__name__)
CORS(app)

# --- 1. INITIALIZATION & WEIGHT LOADING ---
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Load model and tokenizer directly from this directory (safetensors format)
try:
    # This automatically detects config.json, model.safetensors, etc.
    tokenizer = AutoTokenizer.from_pretrained('./')
    model = AutoModelForSequenceClassification.from_pretrained('./')
    model.to(device)
    model.eval()
    print("Success: Fine-Tuned Hugging Face Model Loaded Successfully.")
except Exception as e:
    print(f"Error loading model: {e}")

# --- 2. UTILITIES ---
def is_garbage(text):
    text = text.lower().strip()
    if re.search(r'(.)\1{3,}', text): return True
    if any(len(word) > 20 for word in text.split()): return True
    return False

# --- 3. API ENDPOINT ---
@app.route('/predict_risk', methods=['POST'])
def predict():
    data = request.json
    text = data.get('narrative', '')
    # The new NLP model does not need pcl_scores for inference anymore, but we receive them anyway
    pcl_scores = data.get('pcl_scores', [])

    # Input Validation
    if len(text.strip()) < 4 or is_garbage(text):
        return jsonify({"risk": "Error", "message": "Valid description required."})
    
    # AI Processing
    inputs = tokenizer(text, return_tensors="pt", truncation=True, padding=True, max_length=128).to(device)

    with torch.no_grad():
        # Using Hugging Face's standard forward pass
        outputs = model(**inputs)
        logits = outputs.logits
        prediction = torch.argmax(logits, dim=1).item()
    
    risk_status = "High Risk" if prediction == 1 else "Low Risk"
    return jsonify({
        "risk": risk_status, 
        "score": prediction,
        "model_version": "FineTuned-BERT-HF",
        "confidence": "High"
    })

if __name__ == '__main__':
    app.run(port=5000)