import React, { useEffect, useState } from "react";
import { getMedicines } from "../services/api";
import "./MedicineList.css"; 

export default function MedicineList({ refreshFlag }) {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getMedicines().then(setMedicines);
  }, [refreshFlag]);

  const getRowStyle = (medicine) => {
    const daysLeft = (new Date(medicine.expiryDate) - new Date()) / (1000*60*60*24);
    if (daysLeft < 30) return { backgroundColor: "#ff4d4d", color: "white" }; // red
    if (medicine.quantity < 10) return { backgroundColor: "#fff176" }; // yellow
    return {};
  };

  const filtered = medicines.filter(m =>
    m.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="medicine-list">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <table className="medicine-table">
        <thead>
          <tr>
            <th>Name</th><th>Expiry</th><th>Qty</th><th>Price</th><th>Brand</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((m, i) => (
            <tr key={i} style={getRowStyle(m)}>
              <td>{m.fullName}</td>
              <td>{new Date(m.expiryDate).toLocaleDateString()}</td>
              <td>{m.quantity}</td>
              <td>{Number(m.price).toFixed(2)}</td>
              <td>{m.brand}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
