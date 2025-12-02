import React from "react";
import "./App.css";

export default function ManagerDashboard({ user, logout }) {
  return (
    <div className="dashboard">
      <aside className="sidebar mgr-color">
        <h2>Manager Panel</h2>
        <ul>
          <li>Team Overview</li>
          <li>Project Status</li>
          <li>Assign Tasks</li>
          <li>Reports</li>
        </ul>
        <button className="logout" onClick={logout}>Logout</button>
      </aside>

      <main className="main-content">
        <h1>Welcome Manager, {user}</h1>
        <p>Manage your team, tasks, and monitor progress.</p>
      </main>
    </div>
  );
}
