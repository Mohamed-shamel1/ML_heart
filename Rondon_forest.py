import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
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
rf = RandomForestClassifier()

# Train model
rf.fit(X_train, y_train)

# Prediction
rf_pred = rf.predict(X_test)

# Accuracy
print("Random Forest Accuracy:",
      accuracy_score(y_test, rf_pred))

# Overfitting check
print("Train Accuracy:", rf.score(X_train, y_train))
print("Test Accuracy:", rf.score(X_test, y_test))

# Feature Importance
importances = rf.feature_importances_
features = X.columns

df_importance = pd.DataFrame({
    "Feature": features,
    "Importance": importances
})

print(df_importance.sort_values(
    by="Importance",
    ascending=False
))