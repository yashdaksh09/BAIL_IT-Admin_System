import React, { useEffect, useState } from "react";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  // ✅ Fetch employee data from backend
  useEffect(() => {
    fetch("http://localhost:8081/api/employees") // fetch employee system backend
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Error fetching employees:", err));
  }, []);

  // ✅ Filter logic for search by name/code
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.employee_name.toLowerCase().includes(search.toLowerCase()) ||
      emp.employee_code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Employee List</h2>

      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="Search by name or code..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-gray-400 rounded-md px-4 py-2 mb-4 w-full max-w-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* 📋 Table */}
      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Employee Code</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Department</th>
            <th className="border p-2">Designation</th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployees.length > 0 ? (
            filteredEmployees.map((emp) => (
              <tr key={emp.employee_code}>
                <td className="border p-2">{emp.employee_code}</td>
                <td className="border p-2">{emp.employee_name}</td>
                <td className="border p-2">{emp.employee_department}</td>
                <td className="border p-2">{emp.employee_designation}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center py-4 text-gray-500">
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList;
