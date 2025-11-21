// src/components/dashboard/RecentBookingsTable.jsx
import React from "react";
import "./DashboardWidgets.css"; // Use a shared CSS file

const RecentBookingsTable = () => {
  return (
    <div className="dashboard-widget table-widget">
      <h3 className="widget-title">Recent Bookings</h3>
      <div className="widget-content placeholder">
        {/* Placeholder for a table with booking details */}
        <p>Placeholder: Table of recent bookings coming soon...</p>
      </div>
    </div>
  );
};

export default RecentBookingsTable;
