import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await api.get("/students");
      setStudents(res.data);
      setTotal(res.data.length);
    } catch (err) {
      setError("Could not load dashboard data. Is the backend running?");
    }
  };

  // just show latest 5 on the dashboard
  const recent = students.slice(-5).reverse();

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <div className="stat-boxes">
        <div className="stat-box">
          <div className="num">{total}</div>
          <div>Total Students</div>
        </div>
      </div>

      {error && <p className="error-msg">{error}</p>}

      <div className="top-bar">
        <h3 style={{ marginBottom: 0 }}>Recently Added</h3>
        <Link to="/add-student" className="btn">
          + Add Student
        </Link>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {recent.length === 0 && (
            <tr>
              <td colSpan="5">No students added yet.</td>
            </tr>
          )}
          {recent.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.department}</td>
              <td>{s.city}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="small-note">
        <Link to="/students">View all students &rarr;</Link>
      </p>
    </div>
  );
}
