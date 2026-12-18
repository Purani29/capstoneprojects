
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000"
});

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
