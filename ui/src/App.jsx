import React, { useState } from "react";
import MedicineForm from "./components/MedicineForm";
import MedicineList from "./components/MedicineList";

export default function App() {
  const [refreshFlag, setRefreshFlag] = useState(false);

  return (
    <div>
      <h3>ABC Pharmacy</h3>
      <MedicineForm onMedicineAdded={() => setRefreshFlag(!refreshFlag)} />
      <MedicineList refreshFlag={refreshFlag} />
    </div>
  );
}
