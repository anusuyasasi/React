import React, { useState } from "react";
import "./App.css";

export default function ManagerLogin({ goBack, onSuccess }) {
  const [mgrName, setMgrName] = useState("");

  const login = (e) => {
    e.preventDefault();
    onSuccess(mgrName || "Manager User");
  };

  return (
    <div className="container">
      <div className="left-box">
        <h2>Manager Register</h2>
        <form className="form-grid">
          <input type="text" placeholder="Manager Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />
          <input type="password" placeholder="Confirm Password" required />
          <button className="btn purple w100">Create Account</button>
        </form>
        <button className="btn back" onClick={goBack}>Back</button>
      </div>

      <div className="right-box">
        <h3>Manager Login</h3>
        <form onSubmit={login}>
          <input type="text" placeholder="Manager Username" required value={mgrName} onChange={(e) => setMgrName(e.target.value)} />
          <input type="password" placeholder="Password" required />
          <button className="btn purple w100">Login</button>
        </form>
      </div>
    </div>
  );
}
