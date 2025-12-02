import React, { useState } from "react";
import "./App.css";

import HRLogin from "./HRLogin";
import EmployeeLogin from "./EmployeeLogin";
import ManagerLogin from "./ManagerLogin";
import HRDashboard from "./HRDashboard";
import EmployeeDashboard from "./EmployeeDashboard";
import ManagerDashboard from "./ManagerDashboard";

export default function App() {
  const [page, setPage] = useState("select");
  const [userName, setUserName] = useState("");
  const [role, setRole] = useState("");

  const loginSuccess = (user, roleName) => {
    setUserName(user);
    setRole(roleName);

    if (roleName === "HR") setPage("hr-dashboard");
    if (roleName === "Employee") setPage("emp-dashboard");
    if (roleName === "Manager") setPage("mgr-dashboard");
  };

  return (
    <div className="app-wrapper">

      {page === "select" && (
        <div className="select-box-vertical-line">
          <h2>Select Login Page</h2>
          <button onClick={() => setPage("hr")} className="btn blue">HR Login</button>
          <button onClick={() => setPage("emp")} className="btn green">Employee Login</button>
          <button onClick={() => setPage("mgr")} className="btn purple">Manager Login</button>
          </div>
      )}

      {page === "hr" && (
        <HRLogin
          goBack={() => setPage("select")}
          onSuccess={(name) => loginSuccess(name, "HR")}
        />
      )}

      {page === "emp" && (
        <EmployeeLogin
          goBack={() => setPage("select")}
          onSuccess={(name) => loginSuccess(name, "Employee")}
        />
      )}

      {page === "mgr" && (
        <ManagerLogin
          goBack={() => setPage("select")}
          onSuccess={(name) => loginSuccess(name, "Manager")}
        />
      )}

      {page === "hr-dashboard" && (
        <HRDashboard user={userName} logout={() => setPage("select")} />
      )}

      {page === "emp-dashboard" && (
        <EmployeeDashboard user={userName} logout={() => setPage("select")} />
      )}

      {page === "mgr-dashboard" && (
        <ManagerDashboard user={userName} logout={() => setPage("select")} />
      )}

    </div>
  );
}
