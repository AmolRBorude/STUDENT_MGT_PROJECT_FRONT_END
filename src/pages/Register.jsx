
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await api.post("/auth/register", form);
      setSuccess(res.data.message + ". Redirecting to login...");

      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="auth-container">

      <div className="login-card register-card">

        <h2>Create Account</h2>

        <p className="login-subtitle">
          Register to get started with Student Management System
        </p>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
            required
          />

          {error && (
            <p className="error-msg">{error}</p>
          )}

          {success && (
            <p className="success-msg">{success}</p>
          )}

          <button type="submit" className="btn login-submit">
            Create Account <span>→</span>
          </button>

        </form>

        <p className="small-note">
          Already have an account?
          <Link to="/login"> Login here</Link>
        </p>

      </div>

    </div>
  );
}
