import os
import pandas as pd
import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

MODEL_DIR = os.path.join(os.path.dirname(__file__), "models")
os.makedirs(MODEL_DIR, exist_ok=True)

# === 1️⃣ Load Dataset (replace with your dataset path) ===
data_path = os.path.join(os.path.dirname(__file__), "datasets", "resume_dataset.csv")

if not os.path.exists(data_path):
    raise FileNotFoundError(f"Dataset not found at {data_path}")

data = pd.read_csv(data_path)

# Expected columns: Resume, Category
data.dropna(subset=["Resume", "Category"], inplace=True)

# === 2️⃣ Clean and Vectorize ===
data["cleaned"] = data["Resume"].str.lower()

vectorizer = TfidfVectorizer(stop_words="english", max_features=5000)
X = vectorizer.fit_transform(data["cleaned"])
y = data["Category"]

# === 3️⃣ Train a simple classification model ===
model = LogisticRegression(max_iter=300)
model.fit(X, y)

# === 4️⃣ Save model artifacts ===
joblib.dump(vectorizer, os.path.join(MODEL_DIR, "vectorizer.pkl"))
joblib.dump(model, os.path.join(MODEL_DIR, "model.pkl"))
joblib.dump(list(data["Category"].unique()), os.path.join(MODEL_DIR, "job_texts.pkl"))

print("✅ Model training complete and saved in:", MODEL_DIR)
