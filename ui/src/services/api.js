const API_URL = "http://localhost:5167/api/Medicines";

export async function getMedicines() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function addMedicine(medicine) {
 const response=  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(medicine),
  });

  return response;
}
