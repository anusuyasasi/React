import React from "react";
import "./App.css";

export default function Welcome({ name, role, goBack }) {
  return (
    <div className="select-box">
      <h2>Welcome to our company</h2>
      <h3>{role}: {name}</h3>

      <button className="btn back" onClick={goBack}>Back</button>
    </div>
  );
}
