import axios from 'axios';

const API = axios.create({
  baseURL: localStorage.getItem('baseURL') || 'https://github.com/Zain-The-Coder/Apex_Wallet_frontend',
  withCredentials: true,
});

// Automatically inject JWT if present in localStorage as a fallback header
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default API;
