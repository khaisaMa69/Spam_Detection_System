# 🛡️ Spam Detection System (React + Machine Learning)

An **AI-powered spam detection web application** built using **React**, **Naive Bayes Machine Learning**, and **Tailwind CSS**.  
The system analyzes email or message text and classifies it as **Spam** or **Legitimate (Ham)** with a confidence score and explanation — all **directly in the browser**, with **no backend**.

---

## 🚀 Live Features

- 🔍 Detect spam emails & messages instantly
- 🧠 Machine Learning (Naive Bayes Classifier)
- 📊 Confidence score & detection reasoning
- ⏳ Simulated model training with progress bar
- 📈 Real-time statistics dashboard
- 🎨 Modern & responsive UI using Tailwind CSS
- ⚡ Runs completely in the browser (no server)

---

## 🧠 How It Works

1. **Text Preprocessing**
   - Lowercasing
   - Removing punctuation
   - Normalizing whitespace

2. **Model Training**
   - Naive Bayes classifier
   - Trained on labeled spam & ham messages

3. **Feature Engineering**
   - Spam keyword detection
   - Capital letter ratio
   - Exclamation marks
   - Dollar signs

4. **Prediction**
   - Calculates spam probability
   - Displays confidence & explanation

---

## 🏗️ Project Structure
spam-detection-system/
│
├── public/
│ └── index.html
│
├── src/
│ ├── components/
│ │ ├── Header.jsx
│ │ ├── TrainingProgress.jsx
│ │ ├── StatsPanel.jsx
│ │ ├── DetectionPanel.jsx
│ │ ├── ResultDisplay.jsx
│ │ ├── ExampleMessages.jsx
│ │ ├── HowItWorks.jsx
│ │ ├── SidePanel.jsx
│ │ └── Footer.jsx
│ │
│ ├── data/
│ │ ├── dataset.js
│ │ └── examples.js
│ │
│ ├── utils/
│ │ ├── preprocessing.js
│ │ └── model.js
│ │
│ ├── styles/
│ │ └── index.css
│ │
│ ├── App.jsx
│ └── index.js
│
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md


## 📦 Installation & Setup

### ✅ Prerequisites
- Node.js (LTS)
- npm

Verify installation:
```bash
node -v
npm -v

## Create React App
npx create-react-app spam-detection-system
cd spam-detection-system

## Install Dependencies
npm install lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

##Run the App
npm start

Open in browser:
http://localhost:3000

