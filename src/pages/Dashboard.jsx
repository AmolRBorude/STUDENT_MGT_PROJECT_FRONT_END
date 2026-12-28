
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

  const recent = students.slice(-5).reverse();

  return (
    <div className="container dashboard-page">

      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to your Student Management System.</p>
        </div>

        <Link to="/add-student" className="btn dashboard-add-btn">
          + Add Student
        </Link>
      </div>

      {/* Statistics */}
      <div className="dashboard-stats">

        <div className="dashboard-stat-card">
          <div className="stat-icon">👨‍🎓</div>

          <div className="stat-info">
            <p>Total Students</p>
            <h2>{total}</h2>
            <span>Registered students</span>
          </div>
        </div>

      </div>

      {/* Error */}
      {error && <p className="error-msg">{error}</p>}

      {/* Recent Students */}
      <div className="recent-section">

        <div className="recent-header">
          <div>
            <h2>Recently Added Students</h2>
            <p>Latest student records in your system.</p>
          </div>

          <Link to="/students" className="view-all-btn">
            View All Students →
          </Link>
        </div>

        <div className="dashboard-table-wrapper">

          <table className="dashboard-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Email Address</th>
                <th>Department</th>
                <th>City</th>
              </tr>
            </thead>

            <tbody>
              {recent.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-students">
                    No students added yet.
                  </td>
                </tr>
              ) : (
                recent.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <span className="student-id">#{s.id}</span>
                    </td>

                    <td>
                      <strong>{s.name}</strong>
                    </td>

                    <td>{s.email}</td>
                    <td>{s.department}</td>
                    <td>{s.city}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

        </div>

        <div className="dashboard-bottom-link">
          <Link to="/students">
            Explore all student records →
          </Link>
        </div>

      </div>

    </div>
  );
}
