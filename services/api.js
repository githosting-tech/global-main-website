import axios from "axios";

const isBrowser = typeof window !== "undefined";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  (isBrowser ? "/api" : "http://localhost:3000/api");

const API_KEY = process.env.NEXT_PUBLIC_API_KEY || "global1212";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "x-api-key": API_KEY,
  },
  timeout: 15000,
});

export default api;
