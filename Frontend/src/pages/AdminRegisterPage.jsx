import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminRegister = () => {
  const [adminName, setadminName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!adminName || !username || !password) {
      setError("⚠️ Please fill all fields");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8321/admin/register", {
        adminName,
        username,
        password,
      });

      if (res.data.success) {
        setMessage("✅ Admin registered successfully!");
        setTimeout(() => navigate("/"), 1500);
      } else {
        setError(res.data.error || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      setError("⚠️ Error: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center vh-100">
      <div className="card shadow-lg border-0 p-4" style={{ maxWidth: "420px", width: "100%" }}>
        <h3 className="text-center mb-4 fw-bold text-primary">
          Admin Registration
        </h3>

        {message && (
          <div className="alert alert-success text-center py-2">{message}</div>
        )}
        {error && (
          <div className="alert alert-danger text-center py-2">{error}</div>
        )}

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Admin Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter admin name"
              value={adminName}
              onChange={(e) => setadminName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-semibold"
          >
            Register
          </button>
        </form>

        <p className="text-center mt-3 mb-0 text-muted">
          Already have an account?{" "}
          <span
            className="text-primary fw-semibold"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
};

export default AdminRegister;
