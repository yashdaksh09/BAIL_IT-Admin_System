import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-3 flex justify-between">
      <h1 className="text-lg font-semibold">IT Admin Panel</h1>
      <button
        onClick={() => {
          localStorage.removeItem("adminToken");
          window.location.href = "/admin/login";
        }}
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
