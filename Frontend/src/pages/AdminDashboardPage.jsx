import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminDashboard from "../components/Admin/AdminDashboard";
import EmployeeList from "../components/Admin/EmployeeList";
import WalletUpdate from "../components/Admin/WalletUpdate";
import TransactionHistory from "../components/Admin/TransictionHistory";

const AdminDashboardPage = () => {
  return (
    <div className="flex">
    
      <div className="flex-1">

        {/* ✅ Nested Routes — notice NO leading "/" */}
        <Routes>
          <Route path="/" element={<AdminDashboard />} /> {/* default */}
          <Route path="employees" element={<EmployeeList />} />
          <Route path="wallet" element={<WalletUpdate />} />
          <Route path="transactions_history" element={<TransactionHistory />} />
        </Routes>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
