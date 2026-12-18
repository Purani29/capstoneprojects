
import React from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import ResourceList from "./pages/ResourceList";
import ResourceDetails from "./pages/ResourceDetails";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AddResource from "./pages/AddResource";
import EditResource from "./pages/EditResource";

import "./App.css";

function hasValidAdminToken() {
    const token = sessionStorage.getItem("adminToken");
    if (!token) return false;

    try {
        const encodedPayload = token.split(".")[1]
            .replace(/-/g, "+")
            .replace(/_/g, "/");
        const payload = JSON.parse(window.atob(encodedPayload));
        return payload.role === "admin" &&
            typeof payload.exp === "number" &&
            payload.exp * 1000 > Date.now();
    } catch {
        return false;
    }
}

function ProtectedRoute({ children }) {
    return hasValidAdminToken() ? children : <Navigate to="/admin" replace />;
}

function App() {

    return (
        <BrowserRouter>

            {/* Navigation Bar */}
            <nav className="navbar">
                <h2>Women Support Portal</h2>

                <div>
                    <Link to="/">Home</Link>
                    <Link to="/resources">Resources</Link>
                    <Link to="/admin">Admin Login</Link>
                    <Link to="/dashboard">Dashboard</Link>
                </div>
            </nav>

            {/* Application Routes */}
            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/resources" element={<ResourceList />} />

                <Route path="/resources/:id" element={<ResourceDetails />} />

                <Route path="/admin" element={<AdminLogin />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/addresource"
                    element={
                        <ProtectedRoute>
                            <AddResource />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/editresource/:id"
                    element={
                        <ProtectedRoute>
                            <EditResource />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
