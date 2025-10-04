import sys
import json
import joblib
import numpy as np

model = joblib.load('model.pkl')
input_json = json.loads(sys.argv[1])

# Example: {"cramps": 1, "bloating": 0, "mood_swings": 1}
features = [input_json['cramps'], input_json['bloating'], input_json['mood_swings']]
pred = model.predict([features])

print("fatigue" if pred[0] == 1 else "no fatigue")
