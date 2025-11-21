// src/components/dashboard/AlertBanner.jsx
import React from "react";
import { FiInfo } from "react-icons/fi";
import "./AlertBanner.css"; // Create this CSS file next

const AlertBanner = ({ message }) => {
  return (
    <div className="alert-banner">
      <FiInfo className="alert-icon" />
      <span className="alert-message">{message}</span>
    </div>
  );
};

export default AlertBanner;
