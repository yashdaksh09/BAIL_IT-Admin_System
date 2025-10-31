import React from "react";
import { Link, useLocation } from "react-router-dom";

const SideBar = () => {
  const location = useLocation();

  const linkClass = (path) =>
    `block py-2 px-4 rounded-lg mb-2 ${
      location.pathname === path
        ? "bg-blue-600 text-white"
        : "hover:bg-blue-100 text-gray-800"
    }`;

  return (
    <div className="bg-white shadow-md w-64 min-h-screen p-4">
      <h2 className="text-xl font-semibold mb-6 text-center">IT Admin</h2>
      <nav>
        <Link className={linkClass("/admin/dashboard")} to="/admin/dashboard">
          Dashboard
        </Link>
        <Link className={linkClass("/admin/employees")} to="/admin/employees">
          Employees
        </Link>
        <Link className={linkClass("/admin/wallet")} to="/admin/wallet">
          Wallet Update
        </Link>
        <Link
          className={linkClass("/admin/transactions")}
          to="/admin/transactions"
        >
          Transactions
        </Link>
      </nav>
    </div>
  );
};

export default SideBar;
