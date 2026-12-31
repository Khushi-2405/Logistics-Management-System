import { useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard";
import Register from "./Register";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "https://logistics-management-system-1-ydzp.onrender.com/api/auth/login",
        { email, password }
      );

      setUser(res.data.user);
      setPassword("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to connect to backend"
      );
    } finally {
      setLoading(false);
    }
  }

  if (user) {
    return <Dashboard onLogout={() => setUser(null)} />;
  }
  if (showRegister) {
    return <Register onBack={() => setShowRegister (false)} />;
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>Logistics Management</h1>
        <p>Login to your company account</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
          <button type="button" onClick={() => setShowRegister(true)}
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;