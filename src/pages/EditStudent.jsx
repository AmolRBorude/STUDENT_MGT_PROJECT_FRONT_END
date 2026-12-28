
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    city: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/students/${id}`)
      .then((res) => {
        setForm(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load student.");
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.put(`/students/${id}`, form);
      navigate("/students");
    } catch (err) {
      setError("Could not update student. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="container edit-student-page">
        <div className="edit-loading-card">
          <div className="loading-spinner"></div>
          <p>Loading student details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container edit-student-page">
      <div className="edit-student-header">
        <div>
          <span className="page-eyebrow">STUDENT MANAGEMENT</span>
          <h1>Edit Student</h1>
          <p>Update the student's information below.</p>
        </div>
      </div>

      <div className="student-form-card">
        <div className="form-heading">
          <div className="form-heading-icon">✎</div>
          <div>
            <h2>Student Information</h2>
            <p>Make changes to the student profile.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="student-form-grid">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter full name"
                value={form.name || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter email address"
                value={form.email || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="department">Department</label>
              <input
                id="department"
                type="text"
                name="department"
                placeholder="Enter department"
                value={form.department || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                id="city"
                type="text"
                name="city"
                placeholder="Enter city"
                value={form.city || ""}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {error && <p className="error-msg">{error}</p>}

          <div className="student-form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/students")}
            >
              Cancel
            </button>

            <button type="submit" className="btn">
              Update Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
