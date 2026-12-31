import { useState , useEffect } from "react";

function Drivers() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");

const [drivers, setDrivers] = useState([]);

useEffect(() => {
  fetch("https://YOUR-RENDER-URL.onrender.com.com/api/drivers")
    .then((response) => response.json())
    .then((data) => setDrivers(data))
    .catch((error) => console.log("Driver list error:", error));
}, []);
  async function handleSubmit(e) {
  e.preventDefault();

  try {
    const response = await fetch("https://YOUR-RENDER-URL.onrender.com.com/api/drivers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, licenseNumber })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    alert("Driver added successfully!");
    setName("");
    setPhone("");
    setLicenseNumber("");
const updatedResponse = await fetch("https://YOUR-RENDER-URL.onrender.com.com/api/drivers");
const updatedDrivers = await updatedResponse.json();
setDrivers(updatedDrivers);

  } catch (error) {
    alert("Backend connection failed!");
  }
}
async function handleEdit(driver) {
  const name = prompt("Driver name:", driver.name);
  if (name === null) return;

  const phone = prompt("Phone number:", driver.phone);
  if (phone === null) return;

  const licenseNumber = prompt("License number:", driver.licenseNumber);
  if (licenseNumber === null) return;

  try {
    const response = await fetch(
      `https://YOUR-RENDER-URL.onrender.com.com/api/drivers/${driver._id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, licenseNumber })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    setDrivers((prev) =>
      prev.map((item) => item._id === driver._id ? data.driver : item)
    );

    alert("Driver updated successfully!");
  } catch (error) {
    alert("Unable to update driver!");
  }
}
const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this driver?"
  );

  if (!confirmDelete) return;

  try {
    await axios.delete(
      `https://YOUR-RENDER-URL.onrender.com.com/api/drivers/${id}`
    );

    setDrivers((prev) =>
      prev.filter((driver) => driver._id !== id)
    );

    alert("Driver deleted successfully!");
  } catch (error) {
    alert("Unable to delete driver");
  }
};
  return (
    <div className="dashboard">
      <h1>Driver Management</h1>
      <p>Add new driver details</p>

      <form className="vehicle-form" onSubmit={handleSubmit}>
        <label>Driver Name</label>
        <input
          type="text"
          placeholder="Enter driver name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <label>License Number</label>
        <input
          type="text"
          placeholder="Enter license number"
          value={licenseNumber}
          onChange={(e) => setLicenseNumber(e.target.value)}
          required
        />

        <button type="submit">Add Driver</button>
      </form>
      <h2 style={{ marginTop: "35px", color: "#172554" }}>
  Saved Drivers
</h2>

<div className="stats">
  {drivers.map((driver) => (
    <div className="stat-card" key={driver._id}>
      <h3>{driver.name}</h3>
      <p>Phone: {driver.phone}</p>
      <p>License Number: {driver.licenseNumber}</p>
      <button
  type="button"
  onClick={() => handleEdit(driver)}
  style={{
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
  type="button"
  onClick={() => handleDelete(driver._id)}
  style={{
    padding: "10px 20px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginLeft: "10px"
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

export default Drivers;
