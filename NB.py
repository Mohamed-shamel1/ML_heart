import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import GaussianNB
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

# read data
df = pd.read_csv("heart.csv")

# Features  and Target
X = df.drop("target", axis=1)
y = df["target"]

# split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42
)

# creat model
nb_model = GaussianNB()

#  training
nb_model.fit(X_train, y_train)

#  pred
y_pred = nb_model.predict(X_test)

# Evaliuation
print("Accuracy =", accuracy_score(y_test, y_pred))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, y_pred))

print("\nClassification Report:")
print(classification_report(y_test, y_pred))