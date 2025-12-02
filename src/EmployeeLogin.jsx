import React, { useState } from "react";
import "./App.css";

export default function EmployeeLogin({ goBack, onSuccess }) {
  const [empName, setEmpName] = useState("");

  const login = (e) => {
    e.preventDefault();
    onSuccess(empName || "Employee User");
  };

  return (
    <div className="container">
      <div className="left-box">
        <h2>Employee Register</h2>

        <form className="form-grid">
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />
          <input type="password" placeholder="Confirm Password" required />
          <button className="btn green w100">Register</button>
        </form>

        <button className="btn back" onClick={goBack}>Back</button>
      </div>

      <div className="right-box">
        <h3>Employee Login</h3>
        <form onSubmit={login}>
          <input type="text" placeholder="Employee Name" required value={empName} onChange={(e) => setEmpName(e.target.value)} />
          <input type="password" placeholder="Password" required />
          <button className="btn green w100">Sign In</button>
        </form>
      </div>
    </div>
  );
}
