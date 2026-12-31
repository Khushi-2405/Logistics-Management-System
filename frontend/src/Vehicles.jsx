import { useState , useEffect } from "react";

function Vehicles() {
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [capacity, setCapacity] = useState("");

  const [vehicles, setVehicles] = useState([]);
  const [editingID, setEditingID] = useState(null);

useEffect(() => {
  fetch("https://YOUR-RENDER-URL.onrender.com.com/api/vehicles")
    .then((response) => response.json())
    .then((data) => setVehicles(data))
    .catch((error) => console.log("Error:", error));
}, []);
  
  async function handleSubmit(e) {
  e.preventDefault();

  try {
    const response = await fetch("https://YOUR-RENDER-URL.onrender.com.com/api/vehicles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        vehicleNumber,
        capacity
      })
    });

    const data = await response.json();

    if (response.ok) {
  alert("Vehicle added successfully!");
  setVehicleNumber("");
  setCapacity("");

  const updatedResponse = await fetch("https://YOUR-RENDER-URL.onrender.com.com/api/vehicles");
  const updatedVehicles = await updatedResponse.json();
  setVehicles(updatedVehicles);
}

     else {
      alert(data.message);
    }
  } catch (error) {
    alert("Backend connection failed!");
  }
}

async function handleEdit(vehicle) {
  const newNumber = prompt("Enter new vehicle number:", vehicle.vehicleNumber);
  if (newNumber === null) return;

  const newCapacity = prompt("Enter new cylinder capacity:", vehicle.capacity);
  if (newCapacity === null) return;

  try {
    const response = await fetch(
      `https://YOUR-RENDER-URL.onrender.com.com/api/vehicles/${vehicle._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          vehicleNumber: newNumber,
          capacity: newCapacity
        })
      }
    );

    const data = await response.json();

    if (response.ok) {
      alert("Vehicle updated successfully!");

      const updatedResponse = await fetch("https://YOUR-RENDER-URL.onrender.com.com/api/vehicles");
      const updatedVehicles = await updatedResponse.json();
      setVehicles(updatedVehicles);
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.log("Edit Error:", error);
    alert(error.message);
  }
}
async function handleDelete(vehicle) {
  const confirmed = window.confirm(
    `Delete vehicle ${vehicle.vehicleNumber}?`
  );

  if (!confirmed) return;

  try {
    const response = await fetch(
      `https://YOUR-RENDER-URL.onrender.com.com/api/vehicles/${vehicle._id}`,
      { method: "DELETE" }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    setVehicles((prev) =>
      prev.filter((item) => item._id !== vehicle._id)
    );

    alert("Vehicle deleted successfully!");
  } catch (error) {
    alert("Unable to delete vehicle!");
  }
}
  return (
    <div className="dashboard">
      <h1>Vehicle Management</h1>
      <p>Add new truck details</p>

      <form className="vehicle-form" onSubmit={handleSubmit}>
        <label>Vehicle Number</label>
        <input
          type="text"
          placeholder="Enter truck number"
          value={vehicleNumber}
          onChange={(e) => setVehicleNumber(e.target.value)}
          required
        />

        <label> Cylinder Capacity</label>
        <input
          type="number"
          placeholder="Enter cylinder capacity"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          min="1"
          required
        />

        <button type="submit">Add Vehicle</button>
      </form>

      <h2 style={{ marginTop: "35px", color: "#172554" }}>
  Saved Vehicles
</h2>

<div className="stats">
  {vehicles.map((vehicle) => (
    <div className="stat-card" key={vehicle._id}>
  <h3>{vehicle.vehicleNumber}</h3>

  <p>Cylinder Capacity: {vehicle.capacity}</p>

  <button
    onClick={() => handleEdit(vehicle)}
    style={{
      marginTop: "10px",
      padding: "10px 20px",
      background: "#2563eb",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer"
    }}
  >
    Edit
  </button>
  <button
  onClick={() => handleDelete(vehicle)}
  style={{
    marginTop: "10px",
    marginLeft: "10px",
    padding: "10px 20px",
    background: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }}
>
  Delete
</button>
</div>

  ))}
</div>
    </div>
  );
}

export default Vehicles;