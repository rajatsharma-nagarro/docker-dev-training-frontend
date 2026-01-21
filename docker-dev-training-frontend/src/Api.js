import axios from "axios";
const API_BASE = "http://localhost:8080/api/user/v1";

export const registerUser = (data) =>
    axios.post(`${API_BASE}`, data);

export const loginUser = (data) =>
    axios.post(`${API_BASE}/login`, data);

export const getUserByUserName = (id) =>
    axios.get(`${API_BASE}/${id}`);
