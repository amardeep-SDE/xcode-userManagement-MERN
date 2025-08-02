// src/features/auth/authAPI.js
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/auth';

export const loginUser = async (email, password) => {
  const response = await axios.post(`${API_BASE}/login`, { email, password });
  return response.data;
};
