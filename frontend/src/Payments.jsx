import { useState, useEffect } from "react";
import axios from "axios";
import "./Payments.css";

function Payments() {
  const [trips, setTrips] = useState([]);
  const [payments, setPayments] = useState([]);

  const [tripId, setTripId] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [paidAmount, setPaidAmount] = useState("");
  const [paymentMode, setPaymentMode] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchPayments = async () => {
    try {
      const res = await axios.get(
        "https://logistics-management-system-1-ydzp-.onrender.com/api/payments"
      );
      setPayments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    axios.get("https://logistics-management-system-1-ydzp-.onrender.com/api/trips")
      .then((res) => setTrips(res.data))
      .catch((error) => console.log(error));

    fetchPayments();
  }, []);

  const resetForm = () => {
    setTripId("");
    setTotalAmount("");
    setPaidAmount("");
    setPaymentMode("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(paidAmount) > Number(totalAmount)) {
      alert("Paid amount cannot exceed total amount!");
      return;
    }

    const data = {
      tripId,
      totalAmount: Number(totalAmount),
      paidAmount: Number(paidAmount),
      paymentMode,
      description
    };

    try {
      if (editingId) {
        await axios.put(
          `https://logistics-management-system-1-ydzp-.onrender.com/api/payments/${editingId}`,
          data
        );
        alert("Payment updated successfully!");
      } else {
        await axios.post(
          "https://logistics-management-system-1-ydzp-.onrender.com/api/payments",
          data
        );
        alert("Payment added successfully!");
      }

      resetForm();
      fetchPayments();
    } catch (error) {
      alert("Unable to save payment");
      console.log(error.response?.data || error.message);
    }
  };

  const handleEdit = (payment) => {
    setEditingId(payment._id);
    setTripId(payment.tripId?._id || "");
    setTotalAmount(payment.totalAmount);
    setPaidAmount(payment.paidAmount);
    setPaymentMode(payment.paymentMode);
    setDescription(payment.description || "");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this payment?")) return;

    try {
      await axios.delete(
        `https://logistics-management-system-1-ydzp-.onrender.com/api/payments/${id}`
      );

      if (editingId === id) resetForm();

      alert("Payment deleted successfully!");
      fetchPayments();
    } catch (error) {
      alert("Unable to delete payment");
      console.log(error);
    }
  };

  return (
    <div className="payment-container">
      <h1>Payment Management</h1>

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

        <input
          type="number"
          placeholder="Total Amount"
          min="0"
          step="0.01"
          value={totalAmount}
          onChange={(e) => setTotalAmount(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Paid Amount"
          min="0"
          step="0.01"
          value={paidAmount}
          onChange={(e) => setPaidAmount(e.target.value)}
          required
        />

        <select
          value={paymentMode}
          onChange={(e) => setPaymentMode(e.target.value)}
          required
        >
          <option value="">Select Payment Mode</option>
          <option value="Cash">Cash</option>
          <option value="UPI">UPI</option>
          <option value="Bank Transfer">Bank Transfer</option>
          <option value="Cheque">Cheque</option>
        </select>

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">
          {editingId ? "Update Payment" : "Add Payment"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      <h2>Saved Payments</h2>

      {payments.length === 0 ? (
        <p>No payments saved yet.</p>
      ) : (
        payments.map((payment) => {
          const balance =
            Number(payment.totalAmount) - Number(payment.paidAmount);

          const status =
            balance === 0 ? "Paid" :
            payment.paidAmount > 0 ? "Partial" : "Pending";

          return (
            <div className="payment-card" key={payment._id}>
              <h3>Payment Details</h3>

              <p><strong>Trip ID:</strong> {payment.tripId?._id || "Trip unavailable"}</p>
              <p><strong>Total Amount:</strong> ₹{payment.totalAmount}</p>
              <p><strong>Paid Amount:</strong> ₹{payment.paidAmount}</p>
              <p><strong>Remaining:</strong> ₹{balance}</p>
              <p><strong>Payment Mode:</strong> {payment.paymentMode}</p>
              <p><strong>Status:</strong> {status}</p>
              <p><strong>Description:</strong> {payment.description || "-"}</p>

              <button onClick={() => handleEdit(payment)}>
                Edit
              </button>

              <button onClick={() => handleDelete(payment._id)}>
                Delete
              </button>
            </div>
          );
        })
      )}
    </div>
  );
}

export default Payments;