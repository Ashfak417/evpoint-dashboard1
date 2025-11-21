// src/components/layout/DashboardLayout.jsx
import React from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import "./DashboardLayout.css"; // Import the layout specific styles

const DashboardLayout = ({ children }) => {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content-area">
        <Topbar />
        <div className="dashboard-body">
          {children}{" "}
          {/* This is where the actual dashboard widgets will be rendered */}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
