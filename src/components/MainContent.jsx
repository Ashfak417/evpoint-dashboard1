import React from "react";

const MainContent = () => {
  return (
    <div className="main-content-area">
      {/* Stats Cards Row */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3 className="stat-number">1,250</h3>
          <p className="stat-label">Total Stations</p>
          <span className="stat-change">+ $5 vs last month</span>
        </div>

        <div className="stat-card">
          <h3 className="stat-number">1,198</h3>
          <p className="stat-label">Active Stations</p>
          <span className="stat-detail">(93.4% Active)</span>
        </div>

        <div className="stat-card">
          <h3 className="stat-number">24,352</h3>
          <p className="stat-label">Total Users</p>
          <span className="stat-change">+ 120 new this week</span>
        </div>

        <div className="stat-card">
          <h3 className="stat-number">3,480</h3>
          <p className="stat-label">Reservations</p>
          <span className="stat-detail">($2 Funding)</span>
        </div>

        <div className="stat-card">
          <h3 className="stat-number">12k</h3>
          <p className="stat-label">Revenue</p>
          <div className="revenue-section">
            <span className="revenue-amount">$12k</span>
            <span className="stat-change">+ $25k vs last month</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="content-sections">
        <div className="section-card">
          <h3>Station Usage</h3>
          <p className="section-subtitle">Last 7 days</p>
          <div className="content-placeholder">{/* Chart will go here */}</div>
        </div>

        <div className="section-card">
          <h3>Peak Times</h3>
          <p className="section-subtitle">Today</p>
          <div className="content-placeholder">{/* Chart will go here */}</div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="section-card">
        <h3>Recent Bookings</h3>
        <div className="bookings-table">
          <div className="table-header">
            <div className="table-cell">User</div>
            <div className="table-cell">Station</div>
            <div className="table-cell">Status</div>
            <div className="table-cell">Time</div>
          </div>
          <div className="table-row">
            <div className="table-cell">
              <strong>Michael</strong>
            </div>
            <div className="table-cell">Station A - 123 Main St.</div>
            <div className="table-cell">
              <span className="status-badge completed">Completed</span>
            </div>
            <div className="table-cell">10:00 AM</div>
          </div>
          <div className="table-row">
            <div className="table-cell">
              <strong>David</strong>
            </div>
            <div className="table-cell">Station B - 456 Oak Ave</div>
            <div className="table-cell">
              <span className="status-badge probing">Probing</span>
            </div>
            <div className="table-cell">11:00 AM</div>
          </div>
          <div className="table-row">
            <div className="table-cell">
              <strong>Sarah</strong>
            </div>
            <div className="table-cell">Station C - 789 Pine Ln</div>
            <div className="table-cell">
              <span className="status-badge completed">Completed</span>
            </div>
            <div className="table-cell">12:00 PM</div>
          </div>
          <div className="table-row">
            <div className="table-cell">
              <strong>Emily</strong>
            </div>
            <div className="table-cell">Station D - 101 Elm Rd</div>
            <div className="table-cell">
              <span className="status-badge completed">Completed</span>
            </div>
            <div className="table-cell">01:00 PM</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section-card">
        <h3>Quick Actions</h3>
        <div className="quick-actions">
          <div className="action-item">
            <h4>Manage Actions</h4>
            <ul>
              <li>Share rights</li>
            </ul>
          </div>
          <div className="action-item">
            <h4>Approve Stations</h4>
          </div>
          <div className="action-item">
            <h4>Resolve Disputes</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
