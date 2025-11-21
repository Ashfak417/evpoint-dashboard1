import React from "react";

const Header = () => {
  return (
    <div className="header">
      <div className="header-content">
        <div className="header-left">
          <h1>Dashboard</h1>
          <div className="maintenance-notice">
            System Maintenance scheduled for tomorrow at 2:00 AM UTC. Expect
            brief interruptions.
          </div>
        </div>
        <div className="header-right">
          <div className="admin-profile">
            <div className="admin-name">Admin User</div>
            <div className="admin-email">admin@dashboard.com</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
