import { useState, useEffect } from "react";
import axios from "axios";
import "./Expenses.css";

function Expenses() {
  const [trips, setTrips] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [tripId, setTripId] = useState("");
  const [expenseType, setExpenseType] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(
        "https://logistics-management-system-1-ydzp-.onrender.com/api/expenses"
      );
      setExpenses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    axios.get("https://logistics-management-system-1-ydzp-.onrender.com/api/trips")
      .then((res) => setTrips(res.data))
      .catch((error) => console.log(error));

    fetchExpenses();
  }, []);

  const resetForm = () => {
    setTripId("");
    setExpenseType("");
    setAmount("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      tripId,
      expenseType,
      amount: Number(amount),
      description
    };

    try {
      if (editingId) {
        await axios.put(
          `https://logistics-management-system-1-ydzp-.onrender.com/api/expenses/${editingId}`,
          data
        );
        alert("Expense updated successfully!");
      } else {
        await axios.post(
          "https://logistics-management-system-1-ydzp-.onrender.com/api/expenses",
          data
        );
        alert("Expense added successfully!");
      }

      resetForm();
      fetchExpenses();
    
} catch (error) {
  console.log("Expense update error:", error.message);
  alert("Unable to save expense");
}

  };

  const handleEdit = (expense) => {
    setEditingId(expense._id);
    setTripId(expense.tripId?._id || "");
    setExpenseType(expense.expenseType);
    setAmount(expense.amount);
    setDescription(expense.description || "");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this expense?")) return;

    try {
      await axios.delete(
        `https://logistics-management-system-1-ydzp-.onrender.com/api/expenses/${id}`
      );
      if (editingId === id) resetForm();
      alert("Expense deleted successfully!");
      fetchExpenses();
    } catch (error) {
      alert("Unable to delete expense");
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="expense-container">
      <h1>Expense Management</h1>

      <form onSubmit={handleSubmit}>
        <select
          value={tripId}
          onChange={(e) => setTripId(e.target.value)}
          required
        >
          <option value="">Select Trip</option>
          {trips.map((trip) => (
            <option key={trip._id} value={trip._id}>
              Trip - {trip._id}
            </option>
          ))}
        </select>

        <select
          value={expenseType}
          onChange={(e) => setExpenseType(e.target.value)}
          required
        >
          <option value="">Select Expense Type</option>
          <option value="Diesel">Diesel</option>
          <option value="Toll">Toll</option>
          <option value="Driver Allowance">Driver Allowance</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="number"
          placeholder="Amount"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">
          {editingId ? "Update Expense" : "Add Expense"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      <h2>Saved Expenses</h2>

      {expenses.length === 0 ? (
        <p>No expenses saved yet.</p>
      ) : (
        expenses.map((expense) => (
          <div className="expense-card" key={expense._id}>
            <h3>{expense.expenseType}</h3>
            <p><strong>Amount:</strong> ₹{expense.amount}</p>
            <p>
              <strong>Trip ID:</strong>{" "}
              {expense.tripId?._id || "Trip unavailable"}
            </p>
            <p>
              <strong>Description:</strong>{" "}
              {expense.description || "-"}
            </p>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(expense.expenseDate).toLocaleDateString("en-IN")}
            </p>

            <button onClick={() => handleEdit(expense)}>
              Edit
            </button>

            <button onClick={() => handleDelete(expense._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Expenses;