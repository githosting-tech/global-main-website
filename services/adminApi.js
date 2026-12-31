import axios from "axios";

const adminApi = axios.create({
  baseURL: "/api",
  withCredentials: true,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export function extractApiError(error, fallbackMessage = "Something went wrong. Please try again.") {
  return (
    error?.response?.data?.error ||
    error?.response?.data?.message ||
    (error?.code === "ECONNABORTED" ? "Request timed out. Please retry." : null) ||
    (error?.code === "ERR_NETWORK" ? "Network error. Please check your connection." : null) ||
    error?.message ||
    fallbackMessage
  );
}

// Collection CRUD
export async function fetchCollection(collection) {
  const res = await adminApi.get(`/admin/collections/${encodeURIComponent(collection)}`);
  return res.data?.items || [];
}

export async function createCollectionRecord(collection, payload) {
  const res = await adminApi.post(
    `/admin/collections/${encodeURIComponent(collection)}`,
    payload
  );
  return res.data?.item;
}

export async function updateCollectionRecord(collection, payload) {
  const res = await adminApi.patch(
    `/admin/collections/${encodeURIComponent(collection)}`,
    payload
  );
  return res.data?.item;
}

export async function deleteCollectionRecord(collection, id) {
  const res = await adminApi.delete(
    `/admin/collections/${encodeURIComponent(collection)}`,
    { params: { id } }
  );
  return res.data;
}

// Dashboard Overview
export async function fetchAdminOverview() {
  const res = await adminApi.get("/admin/overview");
  return res.data;
}

// Website Content
export async function fetchWebsiteContent() {
  const res = await adminApi.get("/admin/website");
  return res.data?.websiteContent || {};
}

export async function updateWebsiteContent(payload) {
  const res = await adminApi.patch("/admin/website", payload);
  return res.data?.websiteContent || {};
}

// Admin Users
export async function fetchAdminUsers() {
  const res = await adminApi.get("/admin/users");
  return res.data;
}

export async function createAdminUser(payload) {
  const res = await adminApi.post("/admin/users", payload);
  return res.data?.user;
}

export async function updateAdminUser(payload) {
  const res = await adminApi.patch("/admin/users", payload);
  return res.data?.user;
}

export async function deleteAdminUser(id) {
  const res = await adminApi.delete("/admin/users", { params: { id } });
  return res.data;
}

// Profile
export async function updateAdminProfile(payload) {
  const res = await adminApi.patch("/admin/profile", payload);
  return res.data?.profile;
}

// Auth
export async function logoutAdmin() {
  const res = await adminApi.post("/auth/logout");
  return res.data;
}

// Media Library (Upload / List / Replace / Delete)
export async function fetchMediaFiles({ type = "", q = "", folder = "" } = {}) {
  const params = {};
  if (type && type !== "all") params.type = type;
  if (q) params.q = q;
  if (folder && folder !== "all") params.folder = folder;
  const res = await adminApi.get("/admin/media", { params });
  return res.data?.files || [];
}

export async function uploadMediaFile(
  file,
  { expectedType = "any", folder = "general", altText = "", onProgress } = {}
) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("expectedType", expectedType);
  formData.append("folder", folder);
  if (altText) formData.append("altText", altText);

  const res = await adminApi.post("/admin/media", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    timeout: 120000,
    onUploadProgress: (evt) => {
      if (onProgress && evt.total) {
        onProgress(Math.round((evt.loaded * 100) / evt.total));
      }
    },
  });
  return res.data?.file;
}

export async function replaceMediaFile(
  id,
  file,
  { folder, altText, onProgress } = {}
) {
  const formData = new FormData();
  formData.append("file", file);
  if (folder !== undefined) formData.append("folder", folder);
  if (altText !== undefined) formData.append("altText", altText);

  const res = await adminApi.patch(`/admin/media/${encodeURIComponent(id)}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
    timeout: 120000,
    onUploadProgress: (evt) => {
      if (onProgress && evt.total) {
        onProgress(Math.round((evt.loaded * 100) / evt.total));
      }
    },
  });
  return res.data?.file;
}

export async function deleteMediaFile(id) {
  const res = await adminApi.delete(`/admin/media/${encodeURIComponent(id)}`);
  return res.data;
}

export default adminApi;
