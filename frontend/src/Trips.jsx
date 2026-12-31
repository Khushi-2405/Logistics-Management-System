import { useState, useEffect } from "react";
import axios from "axios";
import "./Trips.css";

function Trips() {
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [driverName, setDriverName] = useState("");
  const [agencyName, setAgencyName] = useState("");
  const [loadingDate, setLoadingDate] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [cylinderQuantity, setCylinderQuantity] = useState("");
  const [freightAmount, setFreightAmount] = useState("");
  const [status, setStatus] = useState("Pending");

  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [trips, setTrips] = useState([]);
  const [editingID, setEditingID] = useState(null);

  const API = "https://logistics-management-system-1-ydzp.onrender.com/api";

  const fetchTrips = async () => {
    try {
      const res = await axios.get(`${API}/trips`);
      setTrips(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    axios.get(`${API}/vehicles`)
      .then((res) => setVehicles(res.data))
      .catch((err) => console.log(err));

    axios.get(`${API}/drivers`)
      .then((res) => setDrivers(res.data))
      .catch((err) => console.log(err));

    fetchTrips();
  }, []);

  const resetForm = () => {
    setVehicleNumber("");
    setDriverName("");
    setAgencyName("");
    setLoadingDate("");
    setDeliveryDate("");
    setCylinderQuantity("");
    setFreightAmount("");
    setStatus("Pending");
    setEditingID(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const tripData = {
      vehicleNumber,
      driverName,
      agencyName,
      loadingDate,
      deliveryDate: deliveryDate || null,
      cylinderQuantity: Number(cylinderQuantity),
      freightAmount: Number(freightAmount),
      status
    };

    try {
      if (editingID) {
        await axios.put(`${API}/trips/${editingID}`, tripData);
        alert("Trip updated successfully!");
      } else {
        await axios.post(`${API}/trips`, tripData);
        alert("Trip added successfully!");
      }

      resetForm();
      fetchTrips();
    } catch (error) {
      alert("Unable to save trip");
    }
  };

  const handleEdit = (trip) => {
    setEditingID(trip._id);
    setVehicleNumber(trip.vehicleNumber);
    setDriverName(trip.driverName);
    setAgencyName(trip.agencyName);
    setLoadingDate(trip.loadingDate?.slice(0, 10) || "");
    setDeliveryDate(trip.deliveryDate?.slice(0, 10) || "");
    setCylinderQuantity(trip.cylinderQuantity);
    setFreightAmount(trip.freightAmount);
    setStatus(trip.status);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this trip?")) {
      return;
    }

    try {
      await axios.delete(`${API}/trips/${id}`);
      alert("Trip deleted successfully!");

      if (editingID === id) {
        resetForm();
      }

      fetchTrips();
    } catch (error) {
      alert("Unable to delete trip");
    }
  };

  return (
    <div className="trip-container">
      <h1>Trip Management</h1>
      <p>{editingID ? "Update trip details" : "Enter new trip details"}</p>

      <form className="trip-form" onSubmit={handleSubmit}>

        <label>Vehicle Number</label>
        <select
          value={vehicleNumber}
          onChange={(e) => setVehicleNumber(e.target.value)}
          required
        >
          <option value="">Select Vehicle</option>
          {vehicles.map((vehicle) => (
            <option key={vehicle._id} value={vehicle.vehicleNumber}>
              {vehicle.vehicleNumber}
            </option>
          ))}
        </select>

        <label>Driver Name</label>
        <select
          value={driverName}
          onChange={(e) => setDriverName(e.target.value)}
          required
        >
          <option value="">Select Driver</option>
          {drivers.map((driver) => (
            <option key={driver._id} value={driver.name}>
              {driver.name}
            </option>
          ))}
        </select>

        <label>Agency Name</label>
        <input
          placeholder="Enter agency name"
          value={agencyName}
          onChange={(e) => setAgencyName(e.target.value)}
          required
        />

        <label>Loading Date</label>
        <input
          type="date"
          value={loadingDate}
          onChange={(e) => setLoadingDate(e.target.value)}
          required
        />

        <label>Delivery Date</label>
        <input
          type="date"
          value={deliveryDate}
          onChange={(e) => setDeliveryDate(e.target.value)}
        />

        <label>Cylinder Quantity</label>
        <input
          type="number"
          min="1"
          placeholder="Enter quantity"
          value={cylinderQuantity}
          onChange={(e) => setCylinderQuantity(e.target.value)}
          required
        />

        <label>Freight Amount</label>
        <input
          type="number"
          min="0"
          placeholder="Enter freight amount"
          value={freightAmount}
          onChange={(e) => setFreightAmount(e.target.value)}
          required
        />

        <label>Trip Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>

        <button type="submit">
          {editingID ? "Update Trip" : "Add Trip"}
        </button>

        {editingID && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      <div className="saved-trips">
        <h2>Saved Trips</h2>

        {trips.length === 0 ? (
          <p>No trips found.</p>
        ) : (
          trips.map((trip) => (
            <div className="trip-card" key={trip._id}>
              <h3>{trip.agencyName}</h3>

              <p>Vehicle: {trip.vehicleNumber}</p>
              <p>Driver: {trip.driverName}</p>
              <p>Loading Date: {trip.loadingDate?.slice(0, 10)}</p>
              <p>Delivery Date: {trip.deliveryDate?.slice(0, 10) || "Not delivered"}</p>
              <p>Cylinders: {trip.cylinderQuantity}</p>
              <p>Freight: ₹{trip.freightAmount}</p>
              <p>Status: {trip.status}</p>

              <div className="trip-actions">
                <button type="button" onClick={() => handleEdit(trip)}>
                  Edit
                </button>

                <button
                  type="button"
                  className="delete-trip"
                  onClick={() => handleDelete(trip._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Trips;