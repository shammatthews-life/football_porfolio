import React, { useState, useEffect } from "react";
import './login.css';

export const SimpleLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const staticEmail = "shammatthew04@gmail.com";
  const staticPassword = "12345678";

  useEffect(() => {
    if (email.length === 0 && password.length === 0) {
      setMessage("");
    } else if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
    } else {
      setMessage("Looks good ✅");
    }
  }, [email, password]);

  const handleLogin = () => {
    if (email === staticEmail && password === staticPassword) {
      setSuccess(true);
      setMessage("Login successful 🎉");
      setEmail("");
      setPassword("");
    } else {
      setSuccess(false);
      setMessage("Invalid email or password ❌");
    }
  };

  return (
    <div className="login-page">
      <h2>Simple Login</h2>

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      <p style={{ color: success ? "#39ff14" : "#ff4d4d" }}>{message}</p>

      {success && (
        <div className="success-box">
          <h4>✅ User Logged In</h4>
          <p>Welcome, {staticEmail}!</p>
        </div>
      )}
    </div>
  );
};