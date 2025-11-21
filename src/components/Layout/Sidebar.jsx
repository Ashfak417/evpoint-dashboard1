// src/components/layout/Sidebar.jsx
import React from "react";
import "./Sidebar.css";
import {
  FiZap,
  FiHome,
  FiUsers,
  FiMapPin,
  FiBarChart2,
  FiBell,
  FiCalendar,
  FiSettings,
  FiDownload,
  FiInfo,
} from "react-icons/fi";

// Assuming you're still using ev_img.png for the logo
import EvImage from "../../assets/ev_img.png";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <img src={EvImage} alt="EVPoint Logo" className="sidebar-logo" />
        <span className="sidebar-app-name">EVPoint</span>
      </div>
      <nav className="sidebar-nav">
        <ul>
          <li className="nav-item active">
            <FiHome className="nav-icon" />
            <span className="nav-text">Dashboard</span>
          </li>
          <li className="nav-item">
            <FiUsers className="nav-icon" />
            <span className="nav-text">Users</span>
          </li>
          <li className="nav-item">
            <FiMapPin className="nav-icon" />
            <span className="nav-text">Stations</span>
          </li>
          <li className="nav-item">
            <FiBarChart2 className="nav-icon" />
            <span className="nav-text">Analytics</span>
          </li>
          <li className="nav-item">
            <FiBell className="nav-icon" />
            <span className="nav-text">Notifications</span>
          </li>
          <li className="nav-item">
            <FiCalendar className="nav-icon" />
            <span className="nav-text">Reservations</span>
          </li>
          <li className="nav-item">
            <FiSettings className="nav-icon" />
            <span className="nav-text">Settings</span>
          </li>
        </ul>
        <ul className="sidebar-bottom-nav">
          <li className="nav-item">
            <FiDownload className="nav-icon" />
            <span className="nav-text">Download App</span>
          </li>
          <li className="nav-item">
            <FiInfo className="nav-icon" />
            <span className="nav-text">Help & Support</span>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
