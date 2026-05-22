import { Routes, Route, Navigate, useNavigate } from "react-router-dom"

import LearningPage from "./pages/LearningPage.jsx"
import RegisterPage from "./pages/RegisterPage.jsx"

/* ================= APP ================= */

function App() {
  return (
    <div className="App">
      <Routes>

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Pages */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/learning" element={<LearningPage />} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />

      </Routes>
    </div>
  )
}

/* ================= LOGIN PAGE ================= */

function LoginPage() {

  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    navigate("/dashboard")
  }

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <h1>Login</h1>

        <form onSubmit={handleLogin}>

          <input type="email" placeholder="Email" required style={styles.input} />
          <input type="password" placeholder="Password" required style={styles.input} />

          <button style={styles.button}>
            Login
          </button>

        </form>

        <p>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            style={styles.link}
          >
            Register
          </span>
        </p>

      </div>

    </div>
  )
}

/* ================= DASHBOARD ================= */

function DashboardPage() {

  const navigate = useNavigate()

  return (
    <div style={styles.container}>

      <h1>AI Adaptive Learning Dashboard</h1>

      <p>Emotion-based personalized learning system</p>

      <div style={styles.box}>

        <div style={styles.cardBox}>
          <h3>Emotion Status</h3>
          <p>Waiting...</p>
        </div>

        <div style={styles.cardBox}>
          <h3>Progress</h3>
          <p>70%</p>
        </div>

      </div>

      <button
        style={styles.button}
        onClick={() => navigate("/learning")}
      >
        Start Learning
      </button>

    </div>
  )
}

/* ================= 404 ================= */

function NotFoundPage() {
  return (
    <div style={styles.container}>
      <h1>404 - Page Not Found</h1>
    </div>
  )
}

/* ================= STYLES ================= */

const styles = {

  container: {
    padding: "40px",
    textAlign: "center",
    minHeight: "100vh",
    backgroundColor: "#f4f7fc"
  },

  card: {
    width: "320px",
    margin: "auto",
    padding: "25px",
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },

  button: {
    padding: "10px 20px",
    marginTop: "10px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },

  link: {
    color: "blue",
    cursor: "pointer"
  },

  box: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
    flexWrap: "wrap"
  },

  cardBox: {
    width: "200px",
    padding: "20px",
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  }
}

export default App