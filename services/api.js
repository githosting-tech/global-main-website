import axios from "axios";

const isBrowser = typeof window !== "undefined";

function resolveBaseUrl() {
  if (process.env.NEXT_PUBLIC_API_BASE_URL) {
    return process.env.NEXT_PUBLIC_API_BASE_URL;
  }
  if (isBrowser) {
    return "/api";
  }
  // Server-side (SSR) on Vercel cannot reach localhost:3000; target the deployed host.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}/api`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}/api`;
  }
  return "http://localhost:3000/api";
}

const API_KEY = process.env.NEXT_PUBLIC_API_KEY || "global1212";

const api = axios.create({
  baseURL: resolveBaseUrl(),
  headers: {
    "x-api-key": API_KEY,
  },
  timeout: 15000,
});

// Ensure server-side SSR requests always use the server API_KEY (when set) and bypass intermediate caches.
if (!isBrowser) {
  api.interceptors.request.use((config) => {
    const serverKey = process.env.API_KEY;
    if (serverKey) {
      config.headers["x-api-key"] = serverKey;
    }
    config.headers["Cache-Control"] = "no-cache";
    config.headers["Pragma"] = "no-cache";
    return config;
  });
}

export default api;
