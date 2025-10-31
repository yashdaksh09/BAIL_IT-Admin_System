import React from "react";
import AdminLogin from "../components/Admin/AdminLogin";
import { useNavigate } from "react-router-dom";

const AdminLoginPage = () => {
  const navigate = useNavigate();
  return <AdminLogin onLogin={() => navigate("/admin/dashboard")} />;
};

export default AdminLoginPage;
