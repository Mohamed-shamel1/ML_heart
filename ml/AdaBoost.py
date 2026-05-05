import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import AdaBoostClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib

# 1. Load dataset
df = pd.read_csv('heart.csv')

# 2. Features & Target
X = df.drop('target', axis=1)
y = df['target']

# 3. Split data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 4. Scaling
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# 5. Build and Train AdaBoost
ada_model = AdaBoostClassifier(n_estimators=100, random_state=42)
ada_model.fit(X_train_scaled, y_train)

# 6. Prediction & Evaluation
y_pred = ada_model.predict(X_test_scaled)
accuracy = accuracy_score(y_test, y_pred)

print("-----------------------------------")
print(f"AdaBoost Classifier Accuracy: {accuracy * 100:.2f}%")
print("-----------------------------------")
print(classification_report(y_test, y_pred))

# Save model (Optional here, we will do a final one later)
# joblib.dump(ada_model, 'ada_model.pkl')
