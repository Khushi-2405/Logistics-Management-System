import { useState, useEffect } from "react";
import axios from "axios";
import "./Agencies.css";

function Agencies() {
  const [agencyName, setAgencyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [depotName, setDepotName] = useState("");
  const [agencies, setAgencies] = useState([]);
  const [editingID, setEditingID] = useState(null);

  const API = "https://logistics-management-system-1-yizp.onrender.com/api/agencies";

  const fetchAgencies = async () => {
    try {
      const res = await axios.get(API);
      setAgencies(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAgencies();
  }, []);

  const resetForm = () => {
    setAgencyName("");
    setContactPerson("");
    setPhone("");
    setAddress("");
    setDepotName("");
    setEditingID(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      agencyName,
      contactPerson,
      phone,
      address,
      depotName
    };

    try {
      if (editingID) {
        await axios.put(`${API}/${editingID}`, data);
        alert("Agency updated successfully!");
      } else {
        await axios.post(API, data);
        alert("Agency added successfully!");
      }

      resetForm();
      fetchAgencies();
    } catch (error) {
      alert("Unable to save agency");
    }
  };

  const handleEdit = (agency) => {
    setEditingID(agency._id);
    setAgencyName(agency.agencyName);
    setContactPerson(agency.contactPerson);
    setPhone(agency.phone);
    setAddress(agency.address);
    setDepotName(agency.depotName);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this agency?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      alert("Agency deleted successfully!");
      fetchAgencies();
    } catch (error) {
      alert("Unable to delete agency");
    }
  };

  return (
    <div className="agency-container">
      <h1>Agency Management</h1>
      <p>Add and manage company agencies</p>

      <form className="agency-form" onSubmit={handleSubmit}>
        <label>Agency Name</label>
        <input
          value={agencyName}
          onChange={(e) => setAgencyName(e.target.value)}
          placeholder="Enter agency name"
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
          placeholder="Enter phone number"
          pattern="[0-9]{10}"
          maxLength="10"
          required
        />

        <label>Address</label>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter agency address"
          required
        />

        <label>Depot Name</label>
        <input
          value={depotName}
          onChange={(e) => setDepotName(e.target.value)}
          placeholder="Enter depot name"
          required
        />

        <button type="submit">
          {editingID ? "Update Agency" : "Add Agency"}
        </button>

        {editingID && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      <div className="saved-agencies">
        <h2>Saved Agencies</h2>

        {agencies.length === 0 ? (
          <p>No agencies found.</p>
        ) : (
          agencies.map((agency) => (
            <div className="agency-card" key={agency._id}>
              <h3>{agency.agencyName}</h3>
              <p>Contact: {agency.contactPerson}</p>
              <p>Phone: {agency.phone}</p>
              <p>Address: {agency.address}</p>
              <p>Depot: {agency.depotName}</p>

              <button type="button" onClick={() => handleEdit(agency)}>
                Edit
              </button>

              <button
                type="button"
                className="delete-agency"
                onClick={() => handleDelete(agency._id)}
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

export default Agencies;