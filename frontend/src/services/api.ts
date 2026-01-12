const BASE_URL = "http://localhost:5000/api";

export const fetchProperties = async () => {
  const res = await fetch(`${BASE_URL}/properties`);
  return res.json();
};

export const submitEnquiry = async (data: any) => {
  const res = await fetch(`${BASE_URL}/enquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};
