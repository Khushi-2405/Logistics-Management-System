import { useState } from "react";
import axios from "axios";

function VerifyOTP({ email, onVerified, onBack }) {
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const handleVerify = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://logistics-management-system-1-yizp.onrender.com/api/auth/verify-otp",
        { email, otp }
      );

      alert(res.data.message || "OTP verified!");
      onVerified();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "OTP verification failed"
      );
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleVerify}>
        <h2>Verify OTP</h2>
        <p>Enter the OTP sent to {email}</p>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        <button type="submit">Verify OTP</button>

        <p>{message}</p>

        <button type="button" onClick={onBack}>
          Back to Login
        </button>
      </form>
    </div>
  );
}

export default VerifyOTP;