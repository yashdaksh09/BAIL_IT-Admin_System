import React, { useEffect, useState } from "react";

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:8081/admin/transactions") // 👈 your backend API
      .then((res) => res.json())
      .then((data) => {
        setTransactions(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching transactions:", err);
        setError("Failed to load transactions");
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Transaction History
      </h2>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : transactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300 shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="border p-2">#</th>
              <th className="border p-2">Employee Code</th>
              <th className="border p-2">Transaction Type</th>
              <th className="border p-2">Amount</th>
              <th className="border p-2">Category</th>
              <th className="border p-2">Done By</th>
              <th className="border p-2">Date & Time</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, index) => (
              <tr
                key={t.id}
                className="text-center hover:bg-gray-50 transition-all"
              >
                <td className="border p-2">{index + 1}</td>
                <td className="border p-2">{t.employee_code}</td>
                <td
                  className={`border p-2 font-semibold ${
                    t.transaction_type === "credit"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {t.transaction_type.toUpperCase()}
                </td>
                <td className="border p-2">{t.amount}</td>
                <td className="border p-2">{t.category}</td>
                <td className="border p-2">{t.done_by}</td>
                <td className="border p-2">
                  {new Date(t.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TransactionHistory;
