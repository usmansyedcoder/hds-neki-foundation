
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://api.hds-nekifoundation.com/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

API.interceptors.request.use(
  (config) => {
    try {
      const adminInfo = localStorage.getItem("adminInfo");

      if (adminInfo) {
        const { token } = JSON.parse(adminInfo);

        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
    } catch (error) {
      console.error("Invalid admin information:", error);
      localStorage.removeItem("adminInfo");
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
