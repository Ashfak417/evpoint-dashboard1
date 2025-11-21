import React from "react";

const Sidebar = ({ onLogout }) => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Dashboard</h2>
      </div>
      <ul className="sidebar-menu">
        <li className="menu-item active">Dashboard</li>
        <li className="menu-item">Users</li>
        <li className="menu-item">Analytics</li>
        <li className="menu-item">Settings</li>
        <li className="menu-item">Reports</li>
        <li className="menu-item logout-btn" onClick={onLogout}>
          Logout
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
