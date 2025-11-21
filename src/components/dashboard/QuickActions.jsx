// src/components/dashboard/QuickActions.jsx
import React from "react";
import { FiPlusCircle, FiMap, FiUsers } from "react-icons/fi";
import "./DashboardWidgets.css"; // Use a shared CSS file

const QuickActions = () => {
  const actions = [
    { name: "Add New Station", icon: FiPlusCircle, color: "#4f46e5" },
    { name: "View Station Map", icon: FiMap, color: "#10b981" },
    { name: "Manage Users", icon: FiUsers, color: "#f59e0b" },
  ];

  return (
    <div className="dashboard-widget actions-widget">
      <h3 className="widget-title">Quick Actions</h3>
      <div className="widget-content">
        {actions.map((action, index) => (
          <div key={index} className="quick-action-item">
            <action.icon
              className="action-icon"
              style={{ color: action.color }}
            />
            <span className="action-name">{action.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
