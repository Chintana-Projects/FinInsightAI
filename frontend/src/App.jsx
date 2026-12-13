
import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  ChartNoAxesCombined,
  FileSpreadsheet,
  Upload,
  FileText,
  Sparkles,
  TrendingUp,
  Wallet,
  CircleDollarSign,
  Menu,
  X,
  Download,
  FileDown,
  Send,
  MessageCircle,
  Bot,
  User
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [file, setFile] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const [datasetId, setDatasetId] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [monthlyAnalysis, setMonthlyAnalysis] = useState([]);

  const [pdfLoading, setPdfLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [report, setReport] = useState("");
  const [reportLoading, setReportLoading] = useState(false);

  // CHATBOT STATES

  const [chatQuestion, setChatQuestion] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
const handleClearChat = () => {
  if (chatLoading) return;

  setChatHistory([]);
  setChatQuestion("");
};
  // ================================================
  // SIDEBAR NAVIGATION
  // ================================================

  const scrollToDashboard = () => {
    const dashboard = document.getElementById("dashboard");

    if (dashboard) {
      dashboard.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    setMenuOpen(false);
  };

  // ================================================
  // HANDLE FILE SELECTION
  // ================================================

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    const extension = selectedFile.name
      .substring(selectedFile.name.lastIndexOf("."))
      .toLowerCase();

    if (![".csv", ".xlsx"].includes(extension)) {
      setFile(null);
      setMessage("Please select a CSV or XLSX file.");
      setMessageType("error");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setFile(null);
      setMessage("File size must not exceed 10 MB.");
      setMessageType("error");
      return;
    }

    setFile(selectedFile);
    setMetrics(null);
    setDatasetId(null);
    setMonthlyAnalysis([]);
    setReport("");
    setChatHistory([]);
    setChatQuestion("");
    setMessage("");
    setMessageType("");
  };

  // ================================================
  // UPLOAD DATASET AND ANALYZE
  // ================================================

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    setMessage("");
    setMessageType("");

    setMetrics(null);
    setDatasetId(null);
    setMonthlyAnalysis([]);
    setReport("");
    setChatHistory([]);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const uploadResponse = await axios.post(
        `${API_URL}/upload-dataset`,
        formData
      );

      const id = uploadResponse.data.dataset_id;
      setDatasetId(id);

      const analysisResponse = await axios.get(
        `${API_URL}/analyze/${id}`
      );

      setMetrics(
        analysisResponse.data.financial_summary
      );

      try {
        const monthlyResponse = await axios.get(
          `${API_URL}/monthly-analysis/${id}`
        );

        setMonthlyAnalysis(
          monthlyResponse.data.monthly_analysis || []
        );

      } catch (monthlyError) {
        console.error(
          "Monthly analysis error:",
          monthlyError
        );

        setMonthlyAnalysis([]);
      }

      setMessage(
        "Dataset uploaded and analyzed successfully!"
      );

      setMessageType("success");

    } catch (error) {
      console.error("Upload error:", error);

      const detail = error.response?.data?.detail;

      setMessage(
        typeof detail === "string"
          ? detail
          : "Unable to process the dataset. Check your backend server."
      );

      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  // ================================================
  // GENERATE AI FINANCIAL REPORT
  // ================================================

  const handleGenerateReport = async () => {
    if (!datasetId) return;

    setReportLoading(true);
    setReport("");
    setMessage("");
    setMessageType("");

    try {
      const response = await axios.post(
        `${API_URL}/generate-report/${datasetId}`
      );

      setReport(response.data.report);

      setMessage(
        "AI financial report generated successfully!"
      );

      setMessageType("success");

    } catch (error) {
      console.error(
        "Report generation error:",
        error
      );

      const detail = error.response?.data?.detail;

      setMessage(
        typeof detail === "string"
          ? detail
          : "Unable to generate the financial report. Please try again."
      );

      setMessageType("error");

    } finally {
      setReportLoading(false);
    }
  };

  // ================================================
  // DOWNLOAD FINANCIAL REPORT AS PDF
  // ================================================

  const handleDownloadPDF = async () => {
    if (!datasetId || !report) return;

    setPdfLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const response = await axios.get(
        `${API_URL}/download-report/${datasetId}`,
        {
          responseType: "blob"
        }
      );

      const pdfBlob = new Blob(
        [response.data],
        {
          type: "application/pdf"
        }
      );

      const downloadUrl =
        window.URL.createObjectURL(pdfBlob);

      const link = document.createElement("a");

      link.href = downloadUrl;

      link.download =
        "FinInsight_Professional_Report.pdf";

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      window.URL.revokeObjectURL(downloadUrl);

      setMessage(
        "Your financial report PDF has been downloaded!"
      );

      setMessageType("success");

    } catch (error) {
      console.error(
        "PDF download error:",
        error
      );

      setMessage(
        "Unable to download the PDF. Please generate the report again."
      );

      setMessageType("error");

    } finally {
      setPdfLoading(false);
    }
  };

  // ================================================
  // AI FINANCIAL CHATBOT
  // ================================================

  const handleSendMessage = async (event) => {
    event.preventDefault();

    const question = chatQuestion.trim();

    if (!question || !datasetId || chatLoading) return;

    const previousHistory = chatHistory;

    const updatedHistory = [
      ...previousHistory,
      {
        role: "user",
        content: question
      }
    ];

    setChatHistory(updatedHistory);
    setChatQuestion("");
    setChatLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/chat/${datasetId}`,
        {
          question: question,
          history: previousHistory
        }
      );

      setChatHistory([
        ...updatedHistory,
        {
          role: "assistant",
          content: response.data.answer
        }
      ]);

    } catch (error) {
      console.error(
        "Chatbot error:",
        error
      );

      const detail = error.response?.data?.detail;

      setChatHistory([
        ...updatedHistory,
        {
          role: "assistant",
          content:
            typeof detail === "string"
              ? detail
              : "Sorry, I couldn't process your question. Please try again."
        }
      ]);

    } finally {
      setChatLoading(false);
    }
  };

  // ================================================
  // FORMAT FINANCIAL VALUES
  // ================================================

  const formatAmount = (amount) => {
    return Number(amount).toLocaleString("en-IN", {
      maximumFractionDigits: 2
    });
  };

  const formatTooltip = (value) => {
    return formatAmount(value);
  };

  // ================================================
  // DASHBOARD UI
  // ================================================

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>

        <div className="brand">

          <div className="brand-icon">
            <ChartNoAxesCombined size={25} />
          </div>

          <div>
            <h2>FinInsight AI</h2>
            <p>Financial Intelligence</p>
          </div>

          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
          >
            <X />
          </button>

        </div>

        {/* SIMPLIFIED SIDEBAR */}

        <div className="nav-section">

          <p className="nav-label">WORKSPACE</p>

          <button
            type="button"
            className="nav-item active"
            onClick={scrollToDashboard}
          >
            <ChartNoAxesCombined size={19} />
            Dashboard
          </button>

        </div>

        <div className="sidebar-bottom">

          <div className="ai-status">
            <span className="status-dot"></span>
            Gemini AI Connected
          </div>

          <p>FinInsight AI v1.0</p>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main">

        {/* HEADER */}

        <header className="topbar">

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu />
          </button>

          <div>

            <p className="breadcrumb">
              Workspace / Dashboard
            </p>

            <h3>Financial Dashboard</h3>

          </div>

          <div className="profile">

            <div className="profile-avatar">
              F
            </div>

            <span>Financial Analyst</span>

          </div>

        </header>

        <section className="content">

          {/* WELCOME BANNER */}

          <div className="welcome" id="dashboard">

            <div>

              <p className="eyebrow">
                AI-POWERED FINANCIAL ANALYSIS
              </p>

              <h1>
                Welcome to FinInsight AI
              </h1>

              <p>
                Turn your financial data into meaningful insights
                and professional reports with AI.
              </p>

            </div>

            <div className="welcome-icon">
              <Sparkles size={42} />
            </div>

          </div>

          {/* OVERVIEW */}

          <div className="section-heading">

            <div>
              <h2>Overview</h2>
              <p>Your financial analysis workspace</p>
            </div>

          </div>

          {/* FINANCIAL METRICS */}

          <div className="stats-grid">

            <div className="stat-card">

              <div className="stat-icon purple">
                <Wallet />
              </div>

              <p>Total Revenue</p>

              <h2>
                {metrics
                  ? formatAmount(metrics.total_revenue)
                  : "--"}
              </h2>

              <span>
                {metrics
                  ? "From uploaded dataset"
                  : "Upload a dataset to begin"}
              </span>

            </div>

            <div className="stat-card">

              <div className="stat-icon blue">
                <CircleDollarSign />
              </div>

              <p>Total Expenses</p>

              <h2>
                {metrics
                  ? formatAmount(metrics.total_expenses)
                  : "--"}
              </h2>

              <span>
                {metrics
                  ? "From uploaded dataset"
                  : "Awaiting financial data"}
              </span>

            </div>

            <div className="stat-card">

              <div className="stat-icon green">
                <TrendingUp />
              </div>

              <p>Net Profit</p>

              <h2>
                {metrics
                  ? formatAmount(metrics.net_profit)
                  : "--"}
              </h2>

              <span>
                {metrics
                  ? "Calculated using Python"
                  : "Calculated automatically"}
              </span>

            </div>

            <div className="stat-card">

              <div className="stat-icon orange">
                <ChartNoAxesCombined />
              </div>

              <p>Profit Margin</p>

              <h2>
                {metrics
                  ? `${metrics.profit_margin_percentage}%`
                  : "--"}
              </h2>

              <span>
                Based on uploaded data
              </span>

            </div>

          </div>

          {/* WORKSPACE */}

          <div className="workspace-grid">

            {/* DATASET UPLOAD */}

            <div className="panel upload-panel" id="datasets">

              <div className="panel-heading">

                <div>
                  <h2>Upload Financial Dataset</h2>
                  <p>Import your business financial data</p>
                </div>

                <FileSpreadsheet size={23} />

              </div>

              <label className="upload-area">

                <input
                  type="file"
                  accept=".csv,.xlsx"
                  onChange={handleFileChange}
                  disabled={loading}
                />

                <div className="upload-icon">
                  <Upload size={27} />
                </div>

                <h3>Choose a financial dataset</h3>

                <p>
                  Click to browse CSV or Excel files
                </p>

                <span className="file-types">
                  CSV • XLSX • Maximum 10 MB
                </span>

              </label>

              {file && (

                <div className="selected-file">

                  <FileSpreadsheet size={20} />

                  <span>{file.name}</span>

                </div>

              )}

              <button
                className="primary-button"
                onClick={handleUpload}
                disabled={!file || loading}
              >
                {loading
                  ? "Processing..."
                  : "Upload Dataset"}
              </button>

              {/* FINANCIAL REPORT ACTIONS */}

              <div
                id="financial-reports"
                className="report-actions"
              >

                <button
                  className="primary-button"
                  onClick={handleGenerateReport}
                  disabled={!datasetId || reportLoading}
                >
                  {reportLoading
                    ? "Generating Report..."
                    : "Generate AI Financial Report"}
                </button>

                <button
                  className="download-button"
                  onClick={handleDownloadPDF}
                  disabled={
                    !datasetId ||
                    !report ||
                    pdfLoading
                  }
                >

                  {pdfLoading ? (
                    <>
                      <FileDown size={18} />
                      Preparing PDF...
                    </>
                  ) : (
                    <>
                      <Download size={18} />
                      Download Financial Report PDF
                    </>
                  )}

                </button>

              </div>

              {/* STATUS MESSAGE */}

              {message && (

                <p
                  className="upload-message"
                  style={{
                    color:
                      messageType === "success"
                        ? "#21966b"
                        : "#d9534f"
                  }}
                >
                  {message}
                </p>

              )}

              {datasetId && (

                <p className="dataset-id">
                  Dataset ID: {datasetId}
                </p>

              )}

            </div>

            {/* AI CAPABILITIES */}

            <div className="panel features-panel">

              <div className="panel-heading">

                <div>
                  <h2>AI Capabilities</h2>
                  <p>What FinInsight AI can do</p>
                </div>

                <Sparkles size={23} />

              </div>

              <div className="feature-item">

                <div className="feature-icon purple">
                  <FileSpreadsheet />
                </div>

                <div>
                  <h3>Financial Analysis</h3>
                  <p>
                    Automatically calculate revenue, expenses and profit.
                  </p>
                </div>

              </div>

              <div className="feature-item">

                <div className="feature-icon blue">
                  <FileText />
                </div>

                <div>
                  <h3>AI Report Generation</h3>
                  <p>
                    Generate structured financial reports using Gemini.
                  </p>
                </div>

              </div>

              <div className="feature-item">

                <div className="feature-icon green">
                  <Sparkles />
                </div>

                <div>
                  <h3>Intelligent Insights</h3>
                  <p>
                    Understand financial trends and important observations.
                  </p>
                </div>

              </div>

              <div className="feature-item">

                <div className="feature-icon purple">
                  <MessageCircle />
                </div>

                <div>
                  <h3>AI Financial Chatbot</h3>
                  <p>
                    Ask questions and get answers based on your uploaded data.
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* MONTHLY FINANCIAL ANALYSIS */}

          {monthlyAnalysis.length > 0 && (

            <div className="charts-section">

              <div className="section-heading">

                <div>
                  <h2>Monthly Financial Analysis</h2>

                  <p>
                    Visual breakdown of your financial performance
                  </p>
                </div>

              </div>

              {/* REVENUE VS EXPENSES */}

              <div className="panel chart-panel">

                <div className="panel-heading">

                  <div>
                    <h2>Revenue vs Expenses</h2>
                    <p>Monthly financial comparison</p>
                  </div>

                  <ChartNoAxesCombined size={23} />

                </div>

                <div className="chart-container">

                  <ResponsiveContainer width="100%" height={300}>

                    <BarChart
                      data={monthlyAnalysis}
                      margin={{
                        top: 15,
                        right: 15,
                        left: 10,
                        bottom: 5
                      }}
                    >

                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                      />

                      <XAxis dataKey="month" />

                      <YAxis
                        tickFormatter={(value) =>
                          value.toLocaleString("en-IN")
                        }
                      />

                      <Tooltip formatter={formatTooltip} />

                      <Legend />

                      <Bar
                        dataKey="revenue"
                        name="Revenue"
                        fill="#7461e8"
                        radius={[5, 5, 0, 0]}
                      />

                      <Bar
                        dataKey="expenses"
                        name="Expenses"
                        fill="#4a9cf5"
                        radius={[5, 5, 0, 0]}
                      />

                    </BarChart>

                  </ResponsiveContainer>

                </div>

              </div>

              {/* MONTHLY PROFIT */}

              <div className="panel chart-panel">

                <div className="panel-heading">

                  <div>
                    <h2>Monthly Profit Trend</h2>
                    <p>Profit earned during each month</p>
                  </div>

                  <TrendingUp size={23} />

                </div>

                <div className="chart-container">

                  <ResponsiveContainer width="100%" height={300}>

                    <LineChart
                      data={monthlyAnalysis}
                      margin={{
                        top: 15,
                        right: 15,
                        left: 10,
                        bottom: 5
                      }}
                    >

                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                      />

                      <XAxis dataKey="month" />

                      <YAxis
                        tickFormatter={(value) =>
                          value.toLocaleString("en-IN")
                        }
                      />

                      <Tooltip formatter={formatTooltip} />

                      <Legend />

                      <Line
                        type="monotone"
                        dataKey="profit"
                        name="Monthly Profit"
                        stroke="#20b486"
                        strokeWidth={3}
                        dot={{ r: 5 }}
                        activeDot={{ r: 7 }}
                      />

                    </LineChart>

                  </ResponsiveContainer>

                </div>

              </div>

              {/* GROWTH TRENDS */}

              <div className="panel chart-panel">

                <div className="panel-heading">

                  <div>
                    <h2>Revenue and Expense Growth</h2>
                    <p>Month-to-month growth percentage</p>
                  </div>

                  <TrendingUp size={23} />

                </div>

                <div className="chart-container">

                  <ResponsiveContainer width="100%" height={300}>

                    <LineChart
                      data={monthlyAnalysis}
                      margin={{
                        top: 15,
                        right: 15,
                        left: 10,
                        bottom: 5
                      }}
                    >

                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                      />

                      <XAxis dataKey="month" />

                      <YAxis
                        tickFormatter={(value) => `${value}%`}
                      />

                      <Tooltip
                        formatter={(value) =>
                          value === null || value === undefined
                            ? "N/A"
                            : `${value}%`
                        }
                      />

                      <Legend />

                      <Line
                        type="monotone"
                        dataKey="revenue_growth_percentage"
                        name="Revenue Growth"
                        stroke="#7461e8"
                        strokeWidth={3}
                        connectNulls={false}
                      />

                      <Line
                        type="monotone"
                        dataKey="expense_growth_percentage"
                        name="Expense Growth"
                        stroke="#f29b45"
                        strokeWidth={3}
                        connectNulls={false}
                      />

                    </LineChart>

                  </ResponsiveContainer>

                </div>

              </div>

              {/* MONTHLY DATA TABLE */}

              <div className="panel chart-panel">

                <div className="panel-heading">

                  <div>
                    <h2>Monthly Financial Details</h2>
                    <p>Calculated values for each month</p>
                  </div>

                </div>

                <div className="monthly-table-wrapper">

                  <table className="monthly-table">

                    <thead>

                      <tr>
                        <th>Month</th>
                        <th>Revenue</th>
                        <th>Expenses</th>
                        <th>Profit</th>
                        <th>Revenue Growth</th>
                        <th>Expense Growth</th>
                      </tr>

                    </thead>

                    <tbody>

                      {monthlyAnalysis.map((item, index) => (

                        <tr key={`${item.month}-${index}`}>

                          <td>{item.month}</td>

                          <td>
                            {formatAmount(item.revenue)}
                          </td>

                          <td>
                            {formatAmount(item.expenses)}
                          </td>

                          <td>
                            {formatAmount(item.profit)}
                          </td>

                          <td>
                            {item.revenue_growth_percentage === null
                              ? "N/A"
                              : `${item.revenue_growth_percentage}%`}
                          </td>

                          <td>
                            {item.expense_growth_percentage === null
                              ? "N/A"
                              : `${item.expense_growth_percentage}%`}
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </div>

            </div>

          )}

          {/* AI FINANCIAL CHATBOT */}

          <div className="panel chatbot-panel" id="ai-assistant">

            <div className="panel-heading">

  <div>
    <h2>FinInsight AI Assistant</h2>

    <p>
      Ask questions about your uploaded financial data
    </p>
  </div>

  <div className="chat-heading-actions">

    {datasetId && chatHistory.length > 0 && (

      <button
        type="button"
        className="clear-chat-button"
        onClick={handleClearChat}
        disabled={chatLoading}
      >
        Clear Chat
      </button>

    )}

    <MessageCircle size={25} />

  </div>

</div>

            {!datasetId ? (

              <div className="chat-empty">

                <Bot size={38} />

                <h3>Welcome to your AI Financial Assistant</h3>

                <p>
                  Upload a financial dataset first to start
                  asking questions about your business performance.
                </p>

              </div>

            ) : (

              <>

                <div className="chat-status">
                  <span className="status-dot"></span>
                  Connected to your uploaded dataset
                </div>

                <div className="chat-messages">

                  {chatHistory.length === 0 && (

                    <div className="chat-empty">

                      <Bot size={38} />

                      <h3>How can I help you?</h3>

                      <p>
                        Ask me about revenue, expenses, profit,
                        monthly trends and financial performance.
                      </p>

                      <div className="chat-suggestions">

                        <button
                          type="button"
                          onClick={() =>
                            setChatQuestion("What is my total net profit?")
                          }
                        >
                          What is my total net profit?
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setChatQuestion("Which month had the highest revenue?")
                          }
                        >
                          Which month had the highest revenue?
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setChatQuestion("Summarize my financial performance.")
                          }
                        >
                          Summarize my financial performance.
                        </button>

                      </div>

                    </div>

                  )}

                  {chatHistory.map((chat, index) => (

                    <div
                      key={index}
                      className={`chat-message ${
                        chat.role === "user"
                          ? "user-message"
                          : "assistant-message"
                      }`}
                    >

                      <div className="chat-avatar">

                        {chat.role === "user"
                          ? <User size={19} />
                          : <Bot size={19} />}

                      </div>

                      <div className="chat-bubble">

                        <span className="chat-sender">
                          {chat.role === "user"
                            ? "You"
                            : "FinInsight AI"}
                        </span>

                        <div className="chat-response">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {chat.content}
                          </ReactMarkdown>
                        </div>

                      </div>

                    </div>

                  ))}

                  {chatLoading && (

                    <div className="chat-message assistant-message">

                      <div className="chat-avatar">
                        <Bot size={19} />
                      </div>

                      <div className="chat-bubble">

                        <span className="chat-sender">
                          FinInsight AI
                        </span>

                        <p className="typing-indicator">
                          Analyzing your financial data...
                        </p>

                      </div>

                    </div>

                  )}

                </div>

                <form
                  className="chat-input-area"
                  onSubmit={handleSendMessage}
                >

                  <input
                    type="text"
                    value={chatQuestion}
                    onChange={(event) =>
                      setChatQuestion(event.target.value)
                    }
                    placeholder="Ask something about your finances..."
                    disabled={chatLoading}
                    maxLength={1000}
                  />

                  <button
                    type="submit"
                    disabled={
                      !chatQuestion.trim() ||
                      chatLoading
                    }
                  >

                    <Send size={19} />

                    {chatLoading ? "Sending..." : "Send"}

                  </button>

                </form>

                <p className="chat-disclaimer">
                  AI-generated answers are based on your uploaded dataset.
                  Verify important financial decisions independently.
                </p>

              </>

            )}

          </div>

          {/* FOOTER */}

          <footer>
            FinInsight AI © 2026 · AI-Powered Financial Report Generation
          </footer>

        </section>

      </main>

    </div>
  );
}

export default App;
