import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

# Load dataset
df = pd.read_csv(r"C:\Users\stock\Desktop\heart.csv")

# Features & Target
y = df["target"]
X = df.drop("target", axis=1)

# Data check
print("------------------------")
print(df.head())

print("------------------------")
print(df.isnull().sum())

print("------------------------")
print(df.info())

print("------------------------")
print(y.value_counts())

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Build model
lr = LogisticRegression(max_iter=1000)

# Train model
lr.fit(X_train, y_train)

# Prediction
lr_pred = lr.predict(X_test)

# Accuracy
print("Logistic Regression Accuracy:",
      accuracy_score(y_test, lr_pred))