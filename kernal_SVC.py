# =========================
# 1. Import Libraries
# =========================
import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report

# =========================
# 2. Load Data
# =========================
df = pd.read_csv("heart.csv")

# =========================
# 3. Prepare Data
# =========================
X = df.drop("target", axis=1)   # غير اسم target لو مختلف
y = df["target"]

# =========================
# 4. Train/Test Split
# =========================
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# =========================
# 5. Scaling (IMPORTANT for SVM)
# =========================
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# =========================
# 6. Try Different Kernels (Baseline)
# =========================
kernels = ['linear', 'rbf', 'poly']

for k in kernels:
    model = SVC(kernel=k)
    model.fit(X_train, y_train)
    y_pred = model.predict(X_test)
    
    print(f"\nKernel: {k}")
    print("Accuracy:", accuracy_score(y_test, y_pred))

# =========================
# 7. Hyperparameter Tuning (Best Part 🔥)
# =========================
param_grid = {
    'C': [0.1, 1, 10, 100],
    'gamma': [1, 0.1, 0.01, 0.001],
    'kernel': ['rbf']   # نركز على RBF لأنه الأفضل غالبًا
}

grid = GridSearchCV(SVC(), param_grid, refit=True, verbose=2)
grid.fit(X_train, y_train)

# =========================
# 8. Best Model
# =========================
best_model = grid.best_estimator_

print("\nBest Parameters:", grid.best_params_)

# =========================
# 9. Evaluation
# =========================
y_pred = best_model.predict(X_test)

print("\nFinal Accuracy:", accuracy_score(y_test, y_pred))
print("\nConfusion Matrix:\n", confusion_matrix(y_test, y_pred))
print("\nClassification Report:\n", classification_report(y_test, y_pred))