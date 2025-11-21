// src/components/dashboard/StatCard.jsx
import React from "react";
import "./StatCard.css";

// Pass the entire props object instead of destructuring in the parameters
const StatCard = (props) => {
  // Destructure for readability, renaming props.icon to Icon
  const { title, value, change } = props;
  const Icon = props.icon; // Access the icon prop and store it as 'Icon'

  // Determine if the change is positive or negative for styling
  const isPositive = change && change.startsWith("+");

  return (
    <div className="stat-card">
      <div className="card-header">
        <span className="card-title">{title}</span>
        <div className="card-icon-container">
          {/* Use the capitalized component variable */}
          <Icon className="card-icon" />
        </div>
      </div>
      <p className="card-value">{value}</p>
      {change && (
        <span className={`card-change ${isPositive ? "positive" : "negative"}`}>
          {change}
        </span>
      )}
    </div>
  );
};

export default StatCard;
