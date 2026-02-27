import React, { useState, useEffect } from "react";
import "./App.css"; // Imports the responsive styles

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 1. Loading State
  if (loading) return <div className="status-message">Loading user data...</div>;

  // 2. Error State
  if (error) return <div className="status-message error-text">Error: {error}</div>;

  // 3 & 4. Clean UI & Responsive Grid
  return (
    <div className="app-container">
      <h1>Customer Directory</h1>
      <div className="card-grid">
        {users.map((user) => (
          <div key={user.id} className="card">
            <h2>{user.name}</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Company:</strong> {user.company.name}</p>
            <p><strong>City:</strong> {user.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}