import React from "react";
import "./App.css";

export default function HRDashboard({ user, logout }) {
  return (
    <div className="dashboard">
      <aside className="sidebar hr-color">
        <h2>HR Panel</h2>
        <ul>
          <li>Employee Management</li>
          <li>Leave Approvals</li>
          <li>Payroll</li>
          <li>Reports</li>
        </ul>
        <button className="logout" onClick={logout}>Logout</button>
      </aside>

      <main className="main-content">
        <h1>Welcome HR, {user}</h1>
        <p>Manage employees and company data effectively.</p>
      </main>
    </div>
  );
}
