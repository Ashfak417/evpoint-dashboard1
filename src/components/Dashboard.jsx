import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import MainContent from "./MainContent";
import "./Dashboard.css";

function Dashboard({ onLogout }) {
  return (
    <div className="dashboard">
      <Sidebar onLogout={onLogout} />
      <div className="main-content">
        <Header />
        <MainContent />
      </div>
    </div>
  );
}

export default Dashboard;
