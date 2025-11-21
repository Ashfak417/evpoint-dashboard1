// src/components/LoginForm.jsx
import React, { useState } from "react";
import "./LoginForm.css";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import EvImage from "../assets/ev_img.png";

const LoginForm = ({ onLoginSuccess }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login attempt");

    // For demo purposes - you can replace with actual authentication
    if (email && password) {
      onLoginSuccess(); // This triggers the dashboard display
    }
  };

  return (
    <div className="login-card">
      <div className="logo-container">
        <img src={EvImage} alt="EVPoint Logo" className="logo-image" />
      </div>
      <h1 className="app-name"></h1>
      <h2 className="admin-login-text">Admin Login</h2>

      <form onSubmit={handleSubmit} className="login-form">
        {/* Email Input */}
        <div className="input-group">
          <FiMail className="input-icon" />
          <input
            type="email"
            placeholder="Email"
            required
            aria-label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password Input */}
        <div className="input-group">
          <FiLock className="input-icon" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            required
            aria-label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            className="password-toggle"
            onClick={togglePasswordVisibility}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <FiEye /> : <FiEyeOff />}
          </span>
        </div>

        <div className="forgot-password-container">
          <a href="#" className="forgot-password">
            Forgot Password?
          </a>
        </div>

        <button type="submit" className="login-button">
          Login
        </button>
      </form>

      <p className="footer-text">
        Powered by{" "}
        <a href="https://example.com" target="_blank" rel="noopener noreferrer">
          EVPhone
        </a>
      </p>
    </div>
  );
};

export default LoginForm;
