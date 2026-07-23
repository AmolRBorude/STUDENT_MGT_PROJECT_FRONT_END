import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

const PAGE_SIZE = 5;

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  // search fields
  const [searchType, setSearchType] = useState("name");
  const [searchValue, setSearchValue] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  // pagination (only used when not searching)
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
    <div className="container">
      <h1>Students</h1>

      <div className="top-bar">
        <form className="search-bar" onSubmit={handleSearch}>
          <div>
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
          <div>
            <label>Value</label>
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder={`Enter ${searchType}`}
            />
          </div>
          <div>
            <button type="submit" className="btn btn-small">
              Search
            </button>
          </div>
          <div>
            <button
              type="button"
              className="btn btn-small btn-secondary"
              onClick={handleShowAll}
            >
              Show All
            </button>
          </div>
        </form>

        <Link to="/add-student" className="btn">
          + Add Student
        </Link>
      </div>

      {error && <p className="error-msg">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 && (
            <tr>
              <td colSpan="6">No students found.</td>
            </tr>
          )}
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.department}</td>
              <td>{s.city}</td>
              <td>
                <Link to={`/edit-student/${s.id}`} className="btn btn-small">
                  Edit
                </Link>
                <button
                  className="btn btn-small btn-danger"
                  onClick={() => handleDelete(s.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {!isSearching && totalPages > 0 && (
        <div className="pagination">
          <button
            className="btn btn-small btn-secondary"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </button>
          <span>
            Page {page + 1} of {totalPages}
          </span>
          <button
            className="btn btn-small btn-secondary"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
