import { useState, useEffect } from "react";
import axios from "axios";
import "./Reports.css";

function Reports() {
  const [trips, setTrips] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [payments, setPayments] = useState([]);


  useEffect(() => {
    axios.get("https://logistics-management-system-1-ydzp-.onrender.com/api/trips")
      .then((res) => setTrips(res.data))
      .catch((error) => console.log("Trip report error:", error));
axios.get("https://logistics-management-system-1-ydzp-.onrender.com/api/expenses")
  .then((res) => setExpenses(res.data))
  .catch((error) => console.log("Expense report error:", error));
  axios.get("https://logistics-management-system-1-ydzp-.onrender.com/api/payments")
  .then((res) => setPayments(res.data))
  .catch((error) => console.log("Payment report error:", error));

  }, []);

  return (
  <div className="reports-container">
    <h1>Reports Management</h1>
    <button onClick={() => window.print()}>
        Print Report
    </button>

    <div className="report-card">
      <h2>Trip Summary</h2>
      <p>Total Trips: {trips.length}</p>
      <p>Completed Trips: {
        trips.filter((trip) => trip.status === "Completed").length
      }</p>
      <p>Pending Trips: {
        trips.filter((trip) => trip.status === "Pending").length
      }</p>
    </div>

    <div className="report-card">
  <h2>Expense Summary</h2>

  <p>Total Expenses: ₹{
    expenses.reduce(
      (sum, expense) => sum + Number(expense.amount || 0),
      0
    ).toLocaleString("en-IN")
  }</p>
</div>

<div className="report-card">
      <h2>Payment Summary</h2>

      <p>Total Received: ₹{
        payments.reduce(
          (sum, payment) => sum + Number(payment.paidAmount || 0),
          0
        ).toLocaleString("en-IN")
      }</p>

      <p>Pending Payment: ₹{
        payments.reduce(
          (sum, payment) =>
            sum + Number(payment.totalAmount || 0) - Number(payment.paidAmount || 0),
          0
        ).toLocaleString("en-IN")
      }</p>
    </div>

  </div>
  );
}

export default Reports;

