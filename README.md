# FinInsight AI 📊

### AI-Powered Financial Analysis and Conversational Reporting Assistant

🌐 **Live Demo:** [https://fin-insight-ai-three.vercel.app/](https://fin-insight-ai-three.vercel.app/)

FinInsight AI is an intelligent financial analysis application designed to transform raw financial datasets into meaningful insights, visualizations, and comprehensive reports. By combining data analytics with generative AI, it helps users understand financial performance, explore trends, and interact with their financial data through a conversational interface.

---

## 🚀 Overview

Analyzing financial data manually can be time-consuming and challenging, especially when working with large datasets.

FinInsight AI simplifies this process by allowing users to upload financial datasets and automatically analyze key financial metrics, identify trends, generate AI-powered insights, and create downloadable financial reports.

The platform integrates traditional data processing techniques with AI-powered conversational analysis to provide an interactive financial analytics experience.

---

## ✨ Features

- **Dataset Upload:** Upload financial datasets in CSV and Excel formats.
- **Automated Financial Analysis:** Calculate revenue, expenses, net profit, and profit margin.
- **Interactive Dashboard:** View financial summaries and graphical representations.
- **AI-Powered Insights:** Generate meaningful observations and interpretations from financial data.
- **Monthly Financial Analysis:** Explore financial performance and trends over time.
- **Conversational Financial Chatbot:** Ask questions about uploaded financial datasets in natural language.
- **PDF Report Generation:** Generate and download financial analysis reports.
- **Data Visualization:** Understand financial performance through charts and graphs.
- **User-Friendly Interface:** Explore financial information through an interactive dashboard.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[FastAPI Backend]
    C --> D[Dataset Processing]
    D --> E[Pandas Analysis]
    E --> F[Financial Metrics]
    E --> G[Gemini AI]
    F --> H[Dashboard and Charts]
    G --> I[AI Insights and Chatbot]
    F --> J[PDF Report Generation]
    I --> B
    H --> B
    J --> B
```

---

## 🔄 Workflow

```mermaid
flowchart LR
    A[Upload Financial Dataset] --> B[Validate and Process Data]
    B --> C[Perform Financial Analysis]
    C --> D[Calculate Financial Metrics]
    D --> E[Generate AI Insights]
    E --> F[Display Dashboard]
    F --> G[Chat with Financial Assistant]
    F --> H[Generate PDF Report]
```

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Recharts
- Axios
- Lucide React
- React Markdown

### Backend
- Python
- FastAPI
- Pandas
- Uvicorn

### Artificial Intelligence
- Google Gemini API
- Generative AI
- Prompt-Based Financial Analysis

### Reporting
- ReportLab
- PDF Generation

### Deployment
- Vercel – Frontend Hosting
- FastAPI-Compatible Backend Hosting

---

## 📂 Project Structure

```text
FinInsightAI/
│
├── backend/
│   ├── main.py
│   ├── prompts.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── README.md
└── ...
```

*Note: Adjust the directory tree to match your actual repository structure.*

---

## 📈 Financial Metrics

FinInsight AI provides commonly used financial performance indicators.

| Metric | Formula |
|---|---|
| Revenue | Total income generated |
| Expenses | Total operational and other expenses |
| Net Profit | Revenue − Expenses |
| Profit Margin | (Net Profit / Revenue) × 100 |

These metrics help users understand profitability and overall financial performance.

---

## ⚙️ Getting Started

Follow these instructions to run FinInsight AI locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Chintana-Projects/FinInsightAI.git
cd FinInsightAI
```

### 2. Backend Setup

Create and activate a Python virtual environment.

```bash
python -m venv .venv
```

**Windows:**

```bash
.venv\Scripts\activate
```

Install backend dependencies:

```bash
pip install -r backend/requirements.txt
```

Configure your Gemini API key in a `.env` file or your backend's environment configuration.

```env
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
uvicorn backend.main:app --reload
```

Backend API:

```text
http://localhost:8000
```

Interactive API documentation:

```text
http://localhost:8000/docs
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a frontend environment file if your application uses an API base URL:

```env
VITE_API_URL=http://localhost:8000
```

Start the frontend:

```bash
npm run dev
```

Open the local Vite URL shown in your terminal, usually:

```text
http://localhost:5173
```

---

## 🔌 API Endpoints

The backend provides endpoints for dataset analysis, reporting, and conversational interaction.

| Endpoint | Purpose |
|---|---|
| `/upload-dataset` | Upload and process financial datasets |
| `/analyze/{id}` | Analyze financial data and calculate metrics |
| `/monthly-analysis/{id}` | Generate monthly financial analysis |
| `/generate-report/{id}` | Generate a financial report |
| `/download-report/{id}` | Download the generated report |
| `/chat/{id}` | Interact with the financial chatbot |

For detailed request and response schemas, run the backend and visit `/docs`.

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | API key used by the backend to access Gemini |
| `VITE_API_URL` | Backend API base URL used by the frontend |

**Important:** Never expose your Gemini API key in frontend code or commit it to GitHub.

---

## 🌐 Deployment

The frontend is deployed using Vercel.

### Live Application

**[Launch FinInsight AI](https://fin-insight-ai-three.vercel.app/)**

The application frontend communicates with a FastAPI backend for dataset processing, AI-powered analysis, chatbot responses, and report generation.

---

## 🎯 Objectives

- Simplify financial data analysis.
- Automate the extraction of meaningful financial insights.
- Improve accessibility to financial reporting.
- Enable natural-language interaction with financial datasets.
- Present financial information through clear visualizations and reports.

---

## 🔮 Future Enhancements

- Advanced financial forecasting.
- Anomaly and outlier detection.
- Multi-dataset comparison.
- Enhanced financial KPI tracking.
- Role-based access and user authentication.
- Persistent dataset storage.
- More comprehensive financial report templates.

---

## 👩‍💻 Author

**Chintana B**

Artificial Intelligence and Machine Learning Engineering Student

GitHub: [Chintana-Projects](https://github.com/Chintana-Projects)

---

## 📄 License

This project is developed for educational and demonstration purposes.

A formal open-source license may be added to the repository when required.

---

⭐ If you find this project interesting, feel free to explore the live application and repository.
