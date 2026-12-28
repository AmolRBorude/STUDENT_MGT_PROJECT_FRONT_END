
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

const PAGE_SIZE = 5;

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  const [searchType, setSearchType] = useState("name");
  const [searchValue, setSearchValue] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    if (!isSearching) {
      loadPage(page);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const loadPage = async (pageNum) => {
    setError("");

    try {
      const res = await api.get("/students/page", {
        params: { page: pageNum, size: PAGE_SIZE },
      });

      setStudents(res.data.content);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      setError("Could not load students. Is the backend running?");
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!searchValue.trim()) {
      setIsSearching(false);
      setPage(0);
      loadPage(0);
      return;
    }

    setError("");

    try {
      const res = await api.get(`/students/search/${searchType}`, {
        params: { [searchType]: searchValue },
      });

      setStudents(res.data);
      setIsSearching(true);
    } catch (err) {
      setError("Search failed. Please try again.");
    }
  };

  const handleShowAll = () => {
    setSearchValue("");
    setIsSearching(false);
    setPage(0);
    loadPage(0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      await api.delete(`/students/${id}`);

      if (isSearching) {
        handleSearch({ preventDefault: () => {} });
      } else {
        loadPage(page);
      }
    } catch (err) {
      setError("Could not delete student.");
    }
  };

  return (
    <div className="container student-list-page">

      {/* Page Header */}
      <div className="students-page-header">
        <div>
          <span className="page-eyebrow">STUDENT MANAGEMENT</span>
          <h1>Students</h1>
          <p>Manage, search and organize your student records.</p>
        </div>

        <Link to="/add-student" className="btn add-student-list-btn">
          <span>＋</span> Add Student
        </Link>
      </div>

      {/* Search Section */}
      <div className="student-search-card">
        <div className="search-card-heading">
          <div className="search-heading-icon">⌕</div>
          <div>
            <h3>Search Students</h3>
            <p>Find students using their information.</p>
          </div>
        </div>

        <form className="student-search-form" onSubmit={handleSearch}>
          <div className="search-field">
            <label>Search By</label>
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="name">Name</option>
              <option value="email">Email</option>
              <option value="department">Department</option>
              <option value="city">City</option>
            </select>
          </div>

          <div className="search-field search-value-field">
            <label>Search Value</label>
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder={`Enter ${searchType}`}
            />
          </div>

          <div className="search-buttons">
            <button type="submit" className="btn search-submit-btn">
              <span>⌕</span> Search
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleShowAll}
            >
              Show All
            </button>
          </div>
        </form>
      </div>

      {/* Error Message */}
      {error && <p className="error-msg">{error}</p>}

      {/* Student Table */}
      <div className="students-table-card">
        <div className="students-table-header">
          <div>
            <h2>Student Records</h2>
            <p>
              {isSearching
                ? "Search results"
                : "All registered students"}
            </p>
          </div>

          <span className="student-count-badge">
            {students.length} {students.length === 1 ? "Student" : "Students"}
          </span>
        </div>

        <div className="students-table-wrapper">
          <table className="students-list-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Email Address</th>
                <th>Department</th>
                <th>City</th>
                <th className="actions-column">Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 && (
                <tr>
                  <td colSpan="6" className="no-students-found">
                    <div className="empty-student-icon">♧</div>
                    <strong>No students found</strong>
                    <span>There are no student records to display.</span>
                  </td>
                </tr>
              )}

              {students.map((s) => (
                <tr key={s.id}>
                  <td>
                    <span className="student-id-badge">#{s.id}</span>
                  </td>

                  <td>
                    <div className="student-name-cell">
                      <div className="student-avatar">
                        {s.name ? s.name.charAt(0).toUpperCase() : "S"}
                      </div>
                      <strong>{s.name}</strong>
                    </div>
                  </td>

                  <td className="student-email-cell">{s.email}</td>

                  <td>
                    <span className="department-badge">
                      {s.department}
                    </span>
                  </td>

                  <td>{s.city}</td>

                  <td>
                    <div className="student-action-buttons">
                      <Link
                        to={`/edit-student/${s.id}`}
                        className="btn btn-small edit-student-btn"
                      >
                        Edit
                      </Link>

                      <button
                        className="btn btn-small btn-danger"
                        onClick={() => handleDelete(s.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!isSearching && totalPages > 0 && (
          <div className="students-pagination">
            <span className="pagination-info">
              Page <strong>{page + 1}</strong> of{" "}
              <strong>{totalPages}</strong>
            </span>

            <div className="pagination-controls">
              <button
                className="btn btn-small btn-secondary"
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
              >
                ← Previous
              </button>

              <button
                className="btn btn-small btn-secondary"
                disabled={page + 1 >= totalPages}
                onClick={() => setPage(page + 1)}
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
