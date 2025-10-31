import React, { useState, useEffect} from "react";
import { Link, useNavigate } from "react-router-dom";
import "./css/AdminDashboard.css";

const AdminDashboard = () => {
  const [totalEmployees, setTotalEmployees]= useState(0)

  useEffect(() => {
    fetch("http://localhost:8081/api/employees") // employee system API Fetch count 
      .then((res) => res.json())
      .then((data) => {
        setTotalEmployees(data.length); // count employees
      })
      .catch((err) => console.error("Error fetching employee count:", err));
  }, []);
  const navigate = useNavigate();

  const handleLogout = () => {
    // If you use any local storage or session data for admin
    localStorage.removeItem("adminLoggedIn"); // optional
    localStorage.removeItem("adminUsername"); // optional

    // Redirect to login page
    navigate("/admin/login");
  };

  return (
    <div className="admin-dashboard d-flex">
      {/* Sidebar */}
      <div className="sidebar bg-dark text-white p-3">
        <h3 className="text-center mb-4">IT Admin</h3>
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <Link to="/admin/dashboard" className="nav-link text-white">
              Dashboard
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="employees" className="nav-link text-white">
              Employees
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="wallet" className="nav-link text-white">
              Wallet Update
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="transactions_history" className="nav-link text-white">
              Transactions
            </Link>
          </li>
          <li className="nav-item">
            <button
              onClick={handleLogout}
              className="btn btn-link text-white text-start nav-link"
              style={{ textDecoration: "none" }}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="content flex-grow-1">
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-4">
          <div className="container-fluid">
            <span className="navbar-brand fw-bold">Admin Dashboard</span>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
        </nav>

        {/* Dashboard Content */}
        <div className="container mt-4">
          <h2 className="fw-bold mb-3">Welcome to IT Admin Panel</h2>
          <p className="text-muted mb-4">
            Manage employees, update wallet balances, and monitor all
            transactions in one place.
          </p>

          {/* Cards Section */}
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm dashboard-card">
                <div className="card-body text-center">
                  <h5 className="card-title text-primary">Total Employees</h5>
                  <p className="fs-4 fw-bold mb-0">{totalEmployees}</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm dashboard-card">
                <div className="card-body text-center">
                  <h5 className="card-title text-success">Total Transactions</h5>
                  <p className="fs-4 fw-bold mb-0">542</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm dashboard-card">
                <div className="card-body text-center">
                  <h5 className="card-title text-warning">Wallet Updates</h5>
                  <p className="fs-4 fw-bold mb-0">76</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm dashboard-card">
                <div className="card-body text-center">
                  <h5 className="card-title text-danger">Pending Requests</h5>
                  <p className="fs-4 fw-bold mb-0">12</p>
                </div>
              </div>
            </div>
          </div>

          {/* Chart Placeholder */}
          <div className="card shadow-sm mt-4 p-4">
            <h5 className="fw-bold mb-3">Recent Transactions Overview</h5>
            <div className="chart-placeholder text-center">
              📊 Chart Visualization (Coming Soon)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
