import React from "react";

export default function Dashboard() {
  const role = localStorage.getItem("role");

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Dashboard</h1>
      <h3>Welcome, {role}</h3>

      {role === "maintainer" && (
        <button
          onClick={() => alert("Add Movie Coming Next...")}
          style={{ padding: "10px 20px", margin: "20px" }}
        >
          Add Movie
        </button>
      )}

      <button
        onClick={() => alert("View Movies Coming Soon...")}
        style={{ padding: "10px 20px", margin: "20px" }}
      >
        View Movies
      </button>
    </div>
  );
}
