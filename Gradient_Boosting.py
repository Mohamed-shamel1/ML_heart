# import
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

# read data
df = pd.read_csv("heart.csv")

# split Features and Target
X = df.drop("target", axis=1)
y = df["target"]

# Train / Test
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42
)

# create model (Gradient Boosting)
gb_model = GradientBoostingClassifier(
    n_estimators=100,
    learning_rate=0.1,
    random_state=42
)

# training
gb_model.fit(X_train, y_train)

# prediction
y_pred = gb_model.predict(X_test)

# Evaluation
print("Accuracy =", accuracy_score(y_test, y_pred))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, y_pred))

print("\nClassification Report:")
print(classification_report(y_test, y_pred))