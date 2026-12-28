
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function AddStudent() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    city: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/students", form);
      navigate("/students");
    } catch (err) {
      setError("Could not add student. Please check the details and try again.");
    }
  };

  return (
    <div className="container add-student-page">

      <div className="add-student-header">
        <div>
          <h1>Add New Student</h1>
          <p>Enter student information to add a new record.</p>
        </div>
      </div>

      <div className="student-form-card">

        <div className="form-heading">
          <h2>Student Information</h2>
          <p>Please fill in all the required details below.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="student-form-grid">

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter student's full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter student's email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <input
                type="text"
                name="department"
                placeholder="Enter department"
                value={form.department}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                name="city"
                placeholder="Enter city"
                value={form.city}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {error && <p className="error-msg">{error}</p>}

          <div className="student-form-actions">

            <button type="button" className="btn btn-secondary"
              onClick={() => navigate("/students")}>
              Cancel
            </button>

            <button type="submit" className="btn save-student-btn">
              Save Student →
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}
