
import axios from "axios";

const API = axios.create({
    baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000"
});

API.interceptors.request.use((config) => {
    const token = sessionStorage.getItem("adminToken");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (
            error.response?.status === 401 &&
            !error.config?.url?.startsWith("/admin/login")
        ) {
            sessionStorage.removeItem("adminToken");
            sessionStorage.removeItem("adminName");
            window.location.assign("/admin");
        }
        return Promise.reject(error);
    }
);

// Resource APIs

export const getResources = () =>
    API.get("/resources");

export const getResourceById = (id) =>
    API.get(`/resources/${id}`);

export const getResourcesByCategory = (category) =>
    API.get(`/resources/category/${encodeURIComponent(category)}`);

export const searchResources = (title) =>
    API.get(`/resources/search/${encodeURIComponent(title)}`);

export const addResource = (resource) =>
    API.post("/resources", resource);

export const updateResource = (id, resource) =>
    API.put(`/resources/${id}`, resource);

export const deleteResource = (id) =>
    API.delete(`/resources/${id}`);

// Admin APIs

export const adminLogin = (data) =>
    API.post("/admin/login", data);

export const adminLogout = () =>
    API.post("/admin/logout");
