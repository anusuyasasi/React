import React from "react";
import "./App.css";

export default function EmployeeDashboard({ user, logout }) {
  return (
    <div className="dashboard">
      <aside className="sidebar emp-color">
        <h2>Employee Panel</h2>
        <ul>
          <li>My Profile</li>
          <li>Attendance</li>
          <li>Salary Slip</li>
          <li>Apply Leave</li>
        </ul>
        <button className="logout" onClick={logout}>Logout</button>
      </aside>

      <main className="main-content">
        <h1>Welcome Employee, {user}</h1>
        <p>View your attendance, leave status, and salary details.</p>
      </main>
    </div>
  );
}
