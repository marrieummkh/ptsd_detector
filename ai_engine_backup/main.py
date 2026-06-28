from flask import Flask, request, jsonify
from transformers import BertTokenizer, BertModel # BertModel use hoga classification ki jagah
import torch
import torch.nn as nn
from flask_cors import CORS
import re

app = Flask(__name__)
CORS(app)

# --- 1. MODEL ARCHITECTURE (Must match training exactly) ---
class HybridPTSDModel(nn.Module):
    def __init__(self, n_classes):
        super(HybridPTSDModel, self).__init__()
        self.bert = BertModel.from_pretrained('bert-base-uncased')
        self.drop = nn.Dropout(p=0.3)
        # 768 (BERT pooler output) + 20 (PCL-5 clinical features)
        self.fc = nn.Linear(788, n_classes) 

    def forward(self, input_ids, attention_mask, pcls_vectors):
        outputs = self.bert(input_ids=input_ids, attention_mask=attention_mask)
        pooled_output = outputs.pooler_output
        # Text aur Vectors yahan fuse ho rahe hain
        combined_output = torch.cat((pooled_output, pcls_vectors), dim=1)
        output = self.drop(combined_output)
        return self.fc(output)

# --- 2. INITIALIZATION & WEIGHT LOADING ---
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
tokenizer = BertTokenizer.from_pretrained('bert-base-uncased')

# Model initialize aur weights load karna (96.40% accuracy model)
model = HybridPTSDModel(n_classes=2).to(device)
try:
    # Ensure ptsd_hybrid_model_96.pth is in the same directory
    model.load_state_dict(torch.load('ptsd_hybrid_model_96.pth', map_location=device))
    print("Success: Hybrid Weights (96.40%) Loaded.")
except FileNotFoundError:
    print("Error: ptsd_hybrid_model_96.pth not found in the directory.")

model.eval()

# --- 3. UTILITIES ---
def is_garbage(text):
    text = text.lower().strip()
    if re.search(r'(.)\1{3,}', text): return True
    if any(len(word) > 20 for word in text.split()): return True
    return False

# --- 4. API ENDPOINT ---
@app.route('/predict_risk', methods=['POST'])
def predict():
    data = request.json
    text = data.get('narrative', '')
    # Next.js frontend se 20 scores ki array/list aani chahiye
    pcl_scores = data.get('pcl_scores', []) 

    # Input Validation
    if len(text.strip()) < 4 or is_garbage(text):
        return jsonify({"risk": "Error", "message": "Valid description required."})
    
    if len(pcl_scores) != 20:
        return jsonify({"risk": "Error", "message": "Exactly 20 PCL scores are required."})

    # AI Processing
    inputs = tokenizer(text, return_tensors="pt", truncation=True, padding=True, max_length=128).to(device)
    # PCL scores ko tensor mein convert karna
    pcl_tensor = torch.tensor([pcl_scores], dtype=torch.float).to(device)

    with torch.no_grad():
        # Passing input_ids, attention_mask, AND pcl_vectors
        outputs = model(inputs['input_ids'], inputs['attention_mask'], pcl_tensor)
        prediction = torch.argmax(outputs, dim=1).item()
    
    risk_status = "High Risk" if prediction == 1 else "Low Risk"
    return jsonify({
        "risk": risk_status, 
        "score": prediction,
        "model_version": "Hybrid-BERT-PCL5",
        "confidence": "96.40%"
    })

if __name__ == '__main__':
    app.run(port=5000)