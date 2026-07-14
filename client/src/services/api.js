import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Fetches users from the backend.
 * @param {{ search?: string, sort?: 'asc' | 'desc' }} params
 */
export const fetchUsers = async (params = {}) => {
  const response = await apiClient.get("/users", { params });
  return response.data;
};

/**
 * Creates a new user.
 * @param {{ name: string, email: string, age: number|string, city: string }} payload
 */
export const createUser = async (payload) => {
  const response = await apiClient.post("/users", payload);
  return response.data;
};

export default apiClient;
