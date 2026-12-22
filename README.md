# SentinelAI – Network Intrusion Detection System

An AI-powered Network Intrusion Detection System that uses machine learning and deep learning techniques to identify normal and potentially malicious network traffic.

SentinelAI analyses network traffic features, classifies suspicious activities, and presents prediction results through an interactive web dashboard.

**Live Demo:** https://sentinelai-network-intrusion-detection.onrender.com/

---

## 1. Project Overview

SentinelAI is a deep-learning-based Network Intrusion Detection System (NIDS) developed to identify potentially malicious network activities.

The system uses trained neural network models to analyse network traffic patterns and distinguish between normal and malicious activities.

The application provides a CSV upload interface, processes network traffic data, generates predictions, and displays the results through an interactive dashboard.

### Key Features

- Network traffic classification.
- Detection of normal and malicious activities.
- Multiple model experiments and comparisons.
- ANN-based prediction system.
- CSV-based traffic analysis.
- Interactive web dashboard.
- Prediction confidence scores.
- FastAPI-based backend.
- Docker containerization.
- Cloud deployment using Render.

---

## 2. Problem Statement

With the increasing number of cyber threats, monitoring network traffic and identifying malicious activities have become important aspects of cybersecurity.

Traditional security approaches may struggle to identify complex or previously unseen patterns in network traffic.

The objective of SentinelAI is to explore how artificial intelligence and deep learning can support automated network intrusion detection.

The system analyses network traffic features and predicts whether the observed activity is normal or potentially malicious.

---

## 3. Dataset

**Dataset:** UNSW-NB15 Network Intrusion Detection Dataset

The dataset contains network traffic records representing normal activities and different categories of cyberattacks.

### Dataset Details

| Description | Details |
|---|---|
| Training records | 175,341 |
| Testing records | 82,332 |
| Features | 42 input features |
| Target variables | `attack_cat`, `label` |
| Total input features after preprocessing | 194 |
| Dataset type | Network traffic data |

### Attack Categories

The dataset includes the following attack categories:

- Analysis
- Backdoor
- DoS
- Exploits
- Fuzzers
- Generic
- Reconnaissance
- Shellcode
- Worms
- Normal

### Dataset Preprocessing

The following preprocessing operations were performed:

- Data inspection and exploratory data analysis.
- Duplicate and missing-value checks.
- Removal of unnecessary identifier and target columns from model inputs.
- Numerical feature scaling.
- Categorical feature encoding.
- Feature transformation.
- Preparation of training and testing data.

**Note:** The original dataset files are not included in this repository.

---

## 4. Technologies Used

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Data Processing | Pandas, NumPy |
| Data Visualization | Matplotlib, Seaborn |
| Machine Learning | Scikit-learn |
| Deep Learning | TensorFlow, Keras |
| Backend | FastAPI |
| API Server | Uvicorn |
| Frontend | HTML, CSS, JavaScript |
| Visualization | Chart.js |
| Model Serialization | Joblib |
| Containerization | Docker |
| Cloud Deployment | Render |
| Development Environment | VS Code, Jupyter Notebook |

---

## 5. Model Details

Multiple modelling approaches were investigated to understand their effectiveness in network intrusion detection.

### 5.1 Baseline Model

An initial classification model was developed to establish a performance benchmark.

### 5.2 Artificial Neural Network (ANN)

The ANN learns patterns and relationships between network traffic features to classify network activities.

It is used as the primary prediction model in the deployed application.

### 5.3 Autoencoder

The Autoencoder learns the characteristics of normal network traffic through reconstruction.

It identifies potentially malicious activities by analysing reconstruction errors.

### 5.4 Hybrid Model

The Hybrid Model explores the combination of different learning approaches for network intrusion detection.

### Model Comparison

| Model | Accuracy |
|---|---:|
| Baseline Model | 78.56% |
| Artificial Neural Network (ANN) | 80.87% |
| Autoencoder | 80.56% |
| Hybrid Model | 79.12% |

**Selected Model:** Artificial Neural Network (ANN)

The ANN was selected for deployment based on the experimental results and its multi-class classification capability.

---

## 6. Project Structure

```text
SentinelAI/
│
├── main.py
├── requirements.txt
├── Dockerfile
├── .gitignore
├── README.md
│
├── models/
│   ├── SentinelAI_ANN.keras
│   ├── scaler.pkl
│   ├── encoder.pkl
│   ├── label_encoder.pkl
│   └── numeric_features.pkl
│
└── static/
    ├── index.html
    ├── style.css
    └── script.js
```

---

## 7. Installation

### Prerequisites

- Python 3.11
- Git
- VS Code (recommended)

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to the Project Directory

```bash
cd SentinelAI
```

### Step 3: Create a Virtual Environment

```bash
python -m venv venv
```

### Step 4: Activate the Virtual Environment

**Windows PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

### Step 5: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 6: Run the Application

```bash
uvicorn main:app --reload
```

Open the following URL in your browser:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

---

## 8. API Usage

SentinelAI uses FastAPI to expose the trained ANN model through a REST API.

### Prediction Endpoint

```text
POST /predict
```

### Input

The API accepts a CSV file containing the required network traffic features.

The CSV file should contain the expected input columns used during model training.

### Example Request

```bash
curl -X POST "http://127.0.0.1:8000/predict" \
  -F "file=@sample.csv"
```

### Example Response

```json
{
    "total_records": 10,
    "normal_traffic": 3,
    "malicious_traffic": 7,
    "predictions": [
        {
            "prediction": "Normal",
            "confidence": 0.95
        },
        {
            "prediction": "Malicious",
            "confidence": 0.89
        }
    ]
}
```

*The response values above are illustrative. Actual predictions depend on the uploaded dataset and model output.*

### API Documentation

FastAPI automatically provides interactive API documentation at:

```text
http://127.0.0.1:8000/docs
```

---

## 9. Docker Instructions

SentinelAI is containerized using Docker to simplify application deployment and execution.

### Step 1: Build the Docker Image

```bash
docker build -t sentinelai .
```

### Step 2: Run the Docker Container

```bash
docker run -d -p 8000:8000 --name sentinelai-container sentinelai
```

### Step 3: Check Running Containers

```bash
docker ps
```

### Step 4: Stop the Container

```bash
docker stop sentinelai-container
```

### Step 5: Restart the Container

```bash
docker start sentinelai-container
```

Once the container is running, access the application at:

```text
http://localhost:8000
```

---

## 10. Results

The project investigated multiple models and evaluated their performance using classification metrics.

### Experimental Results

- ANN achieved approximately 80.87% accuracy.
- Autoencoder achieved approximately 80.56% accuracy.
- The baseline model achieved approximately 78.56% accuracy.
- The Hybrid Model achieved approximately 79.12% accuracy.

### Evaluation Metrics

The models were evaluated using:

- Accuracy
- Precision
- Recall
- F1-score
- Confusion Matrix

The deployed application uses the trained ANN model to generate predictions.

### Application Deployment

The project was deployed using Docker on Render.

**Live Application:**

https://sentinelai-network-intrusion-detection.onrender.com/

The deployed application allows users to upload network traffic CSV files and view the resulting classifications through an interactive dashboard.

---

## 11. Limitations

The current implementation has the following limitations:

- The system currently supports CSV-based network traffic analysis rather than continuous live network monitoring.
- Prediction quality depends on the training dataset and the quality of input features.
- Performance may vary across different network environments.
- Rare attack categories may be more difficult to classify accurately.
- The model is trained on a specific dataset and may not generalize to every real-world network environment.
- The system does not currently provide automated threat response or prevention.
- The confidence score represents model output confidence and should not be interpreted as a guarantee that a prediction is correct.
- The free Render deployment may experience delays when the service starts after inactivity.

---

## 12. Future Improvements

The following enhancements can be explored in future versions:

1. **Real-Time Network Monitoring:** Integrate live network traffic capture and continuous analysis.
2. **Improved Model Performance:** Experiment with advanced architectures and hyperparameter optimization.
3. **Advanced Anomaly Detection:** Investigate improved methods for detecting unusual and previously unseen traffic patterns.
4. **Automated Threat Alerts:** Introduce notifications for potentially malicious activities.
5. **Advanced Dashboard:** Add real-time analytics, historical attack statistics, and downloadable reports.
6. **Explainable AI:** Use SHAP or similar techniques to explain important features behind model predictions.
7. **Expanded Attack Detection:** Explore additional cybersecurity datasets and attack categories.
8. **Scalable Deployment:** Improve application performance and investigate scalable cloud infrastructure.
9. **Security Enhancements:** Introduce authentication, access control, and improved data protection.

---

## 13. Conclusion

SentinelAI demonstrates the application of artificial intelligence and deep learning techniques in network intrusion detection.

By comparing multiple modelling approaches and integrating the selected ANN model with FastAPI, the project provides a functional application for analysing network traffic and identifying potentially malicious activities.

The integration of an interactive dashboard, Docker containerization, and cloud deployment demonstrates how a deep-learning model can be developed into an accessible cybersecurity application.

The project establishes a foundation for future development toward intelligent, automated, and real-time network security monitoring.

**SentinelAI – Detecting Threats Intelligently. Building a Safer Digital Future.**

---

## 14. Author

**Dharun Vikash. R**
