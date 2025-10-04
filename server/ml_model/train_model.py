import pandas as pd
from sklearn.linear_model import LogisticRegression
import joblib

# Sample data (cramps, bloating, mood_swings → predict fatigue)
data = pd.DataFrame({
    'cramps': [1, 0, 1, 1, 0],
    'bloating': [1, 0, 1, 0, 1],
    'mood_swings': [1, 0, 1, 1, 0],
    'fatigue': [1, 0, 1, 1, 0]
})

X = data[['cramps', 'bloating', 'mood_swings']]
y = data['fatigue']

model = LogisticRegression()
model.fit(X, y)

joblib.dump(model, 'model.pkl')
