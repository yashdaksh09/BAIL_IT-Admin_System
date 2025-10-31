import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/admin/login");
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light w-100">
      {/* Hero Section */}
      <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center p-4 w-100">
        <h1 className="display-4 fw-bold text-primary mb-3">
          BAIL IT Admin System
        </h1>
        <p className="lead text-secondary mb-4">
          Manage employees, canteen system, and transactions efficiently.
        </p>
        <button
          className="btn btn-primary btn-lg px-5 shadow-sm"
          onClick={handleLogin}
        >
          Admin Login
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-white text-center py-3 border-top w-100">
        <p className="mb-0 text-muted small">
          © {new Date().getFullYear()} BAIL IT Admin System | Designed by Yash Kumar Daksh
        </p>
      </footer>
    </div>
  );
};

export default Home;
