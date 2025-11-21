// src/components/layout/Topbar.jsx
import React from "react";
import "./Topbar.css";
import { FiBell, FiSearch, FiChevronDown } from "react-icons/fi";

// You might want a default profile picture here
import DefaultAvatar from "../../assets/Admin_Avatar.png"; // Make sure you have a default-avatar.png in src/assets

const Topbar = () => {
  return (
    <div className="topbar">
      <div className="dashboard-title">Dashboard</div>{" "}
      {/* "Dashboard" text on the left */}
      <div className="topbar-right">
        {/* Search Bar (Optional for now, but placeholder shows) */}
        {/* <div className="search-bar">
          <FiSearch className="search-icon" />
          <input type="text" placeholder="Search..." />
        </div> */}

        <FiBell className="notification-icon" />
        <div className="user-profile">
          <img src={DefaultAvatar} alt="Admin User" className="user-avatar" />
          <div className="user-info">
            <span className="user-name">Admin User</span>
            <span className="user-email">admin@evhub.com</span>
          </div>
          <FiChevronDown className="dropdown-icon" />
        </div>
      </div>
    </div>
  );
};

export default Topbar;
