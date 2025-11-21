// src/components/dashboard/StationUsageChart.jsx
import React from "react";
import "./DashboardWidgets.css"; // Use a shared CSS file

const StationUsageChart = () => {
  return (
    <div className="dashboard-widget chart-widget">
      <h3 className="widget-title">Station Usage (Last 7 Days)</h3>
      <div className="widget-content placeholder">
        {/* Placeholder for a line or bar chart */}

        <p>Placeholder: Chart integration coming soon...</p>
      </div>
    </div>
  );
};

export default StationUsageChart;
