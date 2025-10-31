import React, { useState } from "react";

const WalletUpdate = () => {
 const [employeeName, setEmployeeName] = useState("");
  const [employeeCode, setEmployeeCode] = useState("");
  const [mealType, setMealType] = useState("Breakfast/Snacks");
  const [coupons, setCoupons] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Map mealType to the correct DB columns
      const isBreakfast = mealType === "Breakfast/Snacks";

      // Prepare request body for Employee System API
    const body = {
  employee_code: employeeCode.trim(),
  employee_name: employeeName.trim(),
  breakfast_credits: isBreakfast ? parseInt(coupons) : 0,
  lunch_dinner_credits: !isBreakfast ? parseInt(coupons) : 0,
};

      const res = await fetch("http://localhost:8081/admin/update-wallet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage(`✅ ${data.message}`);
      } else {
        setMessage(`❌ ${data.error || "Update failed"}`);
      }
    } catch (err) {
      console.error("Error:", err);
      setMessage("❌ Server connection failed.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Wallet Update</h2>
      <form onSubmit={handleSubmit} className="space-y-4 w-96">
        <input
          type="text"
          placeholder="Employee Name"
          value={employeeName}
          onChange={(e) => setEmployeeName(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <input
          type="text"
          placeholder="Employee Code"
          value={employeeCode}
          onChange={(e) => setEmployeeCode(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <select
          value={mealType}
          onChange={(e) => setMealType(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option>Breakfast/Snacks</option>
          <option>Lunch/Dinner</option>
        </select>
        <input
          type="number"
          placeholder="No. of Coupons"
          value={coupons}
          onChange={(e) => setCoupons(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <button
          type="submit"
          className="btn btn-primary bg-blue-600 text-white py-2 w-full rounded hover:bg-blue-700"
        >
          Add to Wallet
        </button>
      </form>

      {message && (
        <p className="mt-4 text-sm font-medium text-center">{message}</p>
      )}
    </div>
  );
};

export default WalletUpdate;
