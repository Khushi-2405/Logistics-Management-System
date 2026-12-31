import { useState, useEffect } from "react";
import axios from "axios";
import Vehicles from "./Vehicles";
import Drivers from "./Drivers";
import Trips from "./Trips";
import Agencies from "./Agencies";
import Depots from "./Depots";
import Expenses from "./Expenses";
import Payments from "./Payments";
import Reports from "./Reports";

import "./Dashboard.css";

function Dashboard({ onLogout}) {
  const [page, setPage] = useState("Dashboard");

  const [totalVehicles, setTotalVehicles] = useState(0);
  const [totalDrivers, setTotalDrivers] = useState(0);
  const [totalTrips, setTotalTrips] = useState(0);
  const [pendingTrips, setPendingTrips] = useState(0);
  const [completedTrips, setCompletedTrips] = useState(0);
  const [totalAgencies, setTotalAgencies] = useState(0);
const [totalDepots, setTotalDepots] = useState(0);
const [totalExpenses, setTotalExpenses] = useState(0);
const [totalReceived, setTotalReceived] = useState(0);
const [pendingPayment, setPendingPayment] = useState(0);

  const fetchDashboardData = async () => {
    try {
    const [vehicleRes, driverRes, tripRes, agencyRes, depotRes, expenseRes, paymentRes] = await Promise.all([

  axios.get("https://YOUR-RENDER-URL.onrender.com/api/vehicles"),
  axios.get("https://YOUR-RENDER-URL.onrender.com/api/drivers"),
  axios.get("https://YOUR-RENDER-URL.onrender.com/api/trips"),
  axios.get("https://YOUR-RENDER-URL.onrender.com/api/agencies"),
  axios.get("https://YOUR-RENDER-URL.onrender.com/api/depots"),
axios.get("https://YOUR-RENDER-URL.onrender.com/api/expenses"),
axios.get("https://YOUR-RENDER-URL.onrender.com/api/payments")

]);

      setTotalVehicles(vehicleRes.data.length);
      setTotalDrivers(driverRes.data.length);
      setTotalTrips(tripRes.data.length);
      setTotalAgencies(agencyRes.data.length);
setTotalDepots(depotRes.data.length);

setTotalExpenses(
  expenseRes.data.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  )
);
setTotalReceived(
  paymentRes.data.reduce(
    (sum, payment) => sum + Number(payment.paidAmount || 0),
    0
  )
);

setPendingPayment(
  paymentRes.data.reduce(
    (sum, payment) =>
      sum + Number(payment.totalAmount || 0) - Number(payment.paidAmount || 0),
    0
  )
);


      setPendingTrips(
        tripRes.data.filter((trip) => trip.status === "Pending").length
      );

      setCompletedTrips(
        tripRes.data.filter((trip) => trip.status === "Completed").length
      );

    } catch (error) {
      console.log("Dashboard data error:", error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [page]);

  return (
    <div className="dashboard-layout">

      <aside className="sidebar">
        <h2>Logistics ERP</h2>

        <nav>
          <ul>
            <li onClick={() => setPage("Dashboard")}>
              Dashboard
            </li>

            <li onClick={() => setPage("Vehicles")}>
              Vehicle Management
            </li>

            <li onClick={() => setPage("Drivers")}>
              Driver Management
            </li>

            <li onClick={ ()=> setPage("Agencies")}>Agency Management</li>
            <li onClick={() => setPage("Depots")}>Depot Management</li>

            <li onClick={() => setPage("Trips")}>
              Trip Entry
            </li>

            <li onClick={() => setPage("Expenses")}>Expenses</li>
            <li onClick={() => setPage("Payments")}>Payments</li>
            <li onClick={() => setPage("Reports")}>Reports</li>
            <li onClick={onLogout}>Logout</li>
          </ul>
        </nav>
      </aside>

      <main className="dashboard">

        {page === "Dashboard" && (
          <>
            <h1>Company Dashboard</h1>
            <p>Logistics Management System</p>

<div className="stats">

  <div className="stat-card">
    <h3>Total Vehicles</h3>
    <h2>{totalVehicles}</h2>
  </div>

  <div className="stat-card">
    <h3>Total Drivers</h3>
    <h2>{totalDrivers}</h2>
  </div>

  <div className="stat-card">
    <h3>Total Trips</h3>
    <h2>{totalTrips}</h2>
  </div>

  <div className="stat-card">
    <h3>Pending Trips</h3>
    <h2>{pendingTrips}</h2>
  </div>

  <div className="stat-card">
    <h3>Completed Trips</h3>
    <h2>{completedTrips}</h2>
  </div>

  <div className="stat-card">
    <h3>Total Agencies</h3>
    <h2>{totalAgencies}</h2>
  </div>

  <div className="stat-card">
    <h3>Total Depots</h3>
    <h2>{totalDepots}</h2>
  </div>
<div className="stat-card">
  <h3>Total Expenses</h3>
  <h2>₹{totalExpenses.toLocaleString("en-IN")}</h2>
</div>
<div className="stat-card">
  <h3>Total Received</h3>
  <h2>₹{totalReceived.toLocaleString("en-IN")}</h2>
</div>

<div className="stat-card">
  <h3>Pending Payment</h3>
  <h2>₹{pendingPayment.toLocaleString("en-IN")}</h2>
</div>


</div>

          </>
        )}

        {page === "Vehicles" && <Vehicles />}
        {page === "Drivers" && <Drivers />}
        {page === "Trips" && <Trips />}
         {page === "Agencies" && <Agencies />}
         {page === "Depots" && <Depots />}
         {page === "Expenses" && <Expenses />}
         {page === "Payments" && <Payments />}
         {page === "Reports" && <Reports />}
  

      </main>
    </div>
  );
}

export default Dashboard;