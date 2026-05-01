const BASE_URL = "https://fakestoreapi.com";

export const apiFetch = async (endpoint, options = {}) => {
  const res = await fetch(`${BASE_URL}${endpoint}`, options);

  if (!res.ok) {
    throw new Error("Something went wrong");
  }

  return res.json();
};