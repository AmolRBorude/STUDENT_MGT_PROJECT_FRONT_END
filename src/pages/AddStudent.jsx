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
    <div className="container">
      <h1>Add Student</h1>
      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Department</label>
        <input
          type="text"
          name="department"
          value={form.department}
          onChange={handleChange}
          required
        />

        <label>City</label>
        <input
          type="text"
          name="city"
          value={form.city}
          onChange={handleChange}
          required
        />

        {error && <p className="error-msg">{error}</p>}

        <div>
          <button type="submit" className="btn">
            Save Student
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ marginLeft: "10px" }}
            onClick={() => navigate("/students")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
