import { useState } from "react";
import axios from "axios";
import VerifyOTP from "./VerifyOTP";

function Register({ onBack }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showOTP, setShowOTP] = useState(false);
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://logistics-management-system-1-yizp.onrender.com/api/auth/register",
        { name, email, password }
      );

      setShowOTP(true);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed"
      );
    }
  };
  if (showOTP) {
  return (
    <VerifyOTP
      email={email}
      onVerified={onBack}
      onBack={onBack}
    />
  );
}

  return (
    <div className="login-container">
      <form onSubmit={handleRegister}>
        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>

        <p>{message}</p>

        <button type="button" onClick={onBack}>
          Back to Login
        </button>
      </form>
    </div>
  );
}

export default Register;