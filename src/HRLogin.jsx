import React, { useState } from "react";
import "./App.css";

export default function HRLogin({ goBack, onSuccess }) {
  const [hrName, setHrName] = useState("");

  const login = (e) => {
    e.preventDefault();
    onSuccess(hrName || "HR User");
  };

  return (
    <div className="container">
      <div className="left-box">
        <h2>HR Registration</h2>
        <form className="form-grid">
          <input type="text" placeholder="HR Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />
          <input type="password" placeholder="Confirm Password" required />
          <button className="btn blue w100">Create Account</button>
        </form>
        <button className="btn back" onClick={goBack}>Back</button>
      </div>

      <div className="right-box">
        <h3>HR Login</h3>
        <form onSubmit={login}>
          <input type="text" placeholder="HR Name" required value={hrName} onChange={(e) => setHrName(e.target.value)} />
          <input type="password" placeholder="Password" required />
          <button className="btn blue w100">Login</button>
        </form>
      </div>
    </div>
  );
}
