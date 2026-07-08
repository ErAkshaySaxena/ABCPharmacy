import React, { useState } from "react";
import { addMedicine } from "../services/api";
import "./MedicineForm.css";

export default function MedicineForm({ onMedicineAdded }) {
  const [form, setForm] = useState({
    fullName: "",
    notes: "",
    expiryDate: "",
    quantity: "",
    price: "",
    brand: ""
  });

  const [showDialog, setShowDialog] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");


  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

   const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await addMedicine(form);
      console.log(response)

      // Only show dialog if API call was successful
      if (response && response.status ===200) {
       

        // Clear form
        setForm({
          fullName: "",
          notes: "",
          expiryDate: "",
          quantity: "",
          price: "",
          brand: ""
        });
       
       
        setShowDialog(true);
        setErrorMessage("");
        onMedicineAdded();
        
      } else {
        setErrorMessage("Failed to add medicine. Please try again.");
      }
    } catch (err) {
      setErrorMessage("Error connecting to server. Please try again.");
    }
  };

  return (
    <>
    <form className="medicine-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Medicine Name</label>
        <input name="fullName" value={form.fullName} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Notes</label>
        <input name="notes" value={form.notes} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Expiry Date</label>
        <input
          type="date"
          name="expiryDate"
          value={form.expiryDate}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Quantity</label>
        <input
          type="number"
          name="quantity"
          value={form.quantity}
         onChange={(e) => {
     
      const value = e.target.value;
      if (/^\d*$/.test(value)) {
        setForm({ ...form, quantity: value });
      }
    }}
    min="0"
    step="1"
               
        />
      </div>

      <div className="form-group">
        <label>Price</label>
        <input
          type="number"
          step="0.01"
          name="price"
          value={form.price}
        onChange={(e) => {
            const value = e.target.value;
            if (/^\d*\.?\d{0,2}$/.test(value)) {
            setForm({ ...form, price: value });
            }
        }}
        />
      </div>

      <div className="form-group">
        <label>Brand</label>
        <input name="brand" value={form.brand} onChange={handleChange} />
      </div>

      <button type="submit">Add Medicine</button>
    </form>

     {/* Success Dialog */}
      {showDialog && (
        <div className="dialog-overlay">
          <div className="dialog-box">
            <p>Medicine added successfully!</p>
            <button onClick={() => setShowDialog(false)}>OK</button>
          </div>
        </div>
      )}
      {/* Error Message */}
      {errorMessage && (
        <div className="error-message">
          <p>{errorMessage}</p>
        </div>
      )}
    </>
  );
}
