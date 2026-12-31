import { useState, useEffect } from "react";
import axios from "axios";
import "./Depots.css";

function Depots() {
  const [depotName, setDepotName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [depots, setDepots] = useState([]);
  const [editingID, setEditingID] = useState(null);

  const API = "https://logistics-management-system-1-yizp.onrender.com/api/depots";

  const fetchDepots = async () => {
    try {
      const res = await axios.get(API);
      setDepots(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDepots();
  }, []);

  const resetForm = () => {
    setDepotName("");
    setContactPerson("");
    setPhone("");
    setAddress("");
    setEditingID(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = { depotName, contactPerson, phone, address };

    try {
      if (editingID) {
        await axios.put(`${API}/${editingID}`, data);
        alert("Depot updated successfully!");
      } else {
        await axios.post(API, data);
        alert("Depot added successfully!");
      }

      resetForm();
      fetchDepots();
    } catch (error) {
      alert("Unable to save depot");
    }
  };

  const handleEdit = (depot) => {
    setEditingID(depot._id);
    setDepotName(depot.depotName);
    setContactPerson(depot.contactPerson);
    setPhone(depot.phone);
    setAddress(depot.address);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this depot?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      alert("Depot deleted successfully!");
      if (editingID === id) resetForm();
      fetchDepots();
    } catch (error) {
      alert("Unable to delete depot");
    }
  };

  return (
    <div className="depot-container">
      <h1>Depot Management</h1>
      <p>Add and manage company depots</p>

      <form className="depot-form" onSubmit={handleSubmit}>
        <label>Depot Name</label>
        <input
          value={depotName}
          onChange={(e) => setDepotName(e.target.value)}
          placeholder="Enter depot name"
          required
        />

        <label>Contact Person</label>
        <input
          value={contactPerson}
          onChange={(e) => setContactPerson(e.target.value)}
          placeholder="Enter contact person"
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          pattern="[0-9]{10}"
          maxLength="10"
          placeholder="Enter 10 digit phone number"
          required
        />

        <label>Address</label>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter depot address"
          required
        />

        <button type="submit">
          {editingID ? "Update Depot" : "Add Depot"}
        </button>

        {editingID && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      <div className="saved-depots">
        <h2>Saved Depots</h2>

        {depots.length === 0 ? (
          <p>No depots found.</p>
        ) : (
          depots.map((depot) => (
            <div className="depot-card" key={depot._id}>
              <h3>{depot.depotName}</h3>
              <p>Contact: {depot.contactPerson}</p>
              <p>Phone: {depot.phone}</p>
              <p>Address: {depot.address}</p>

              <button type="button" onClick={() => handleEdit(depot)}>
                Edit
              </button>

              <button
                type="button"
                className="delete-depot"
                onClick={() => handleDelete(depot._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Depots;