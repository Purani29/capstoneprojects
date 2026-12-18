
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { adminLogin } from "../services/api";

function AdminLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            alert("Enter a valid email address.");
            return;
        }
        if (password.length < 12) {
            alert("Password must be at least 12 characters.");
            return;
        }

        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminName");

        try {

            const result = await adminLogin({ email, password });

            sessionStorage.setItem("adminToken", result.data.token);
            sessionStorage.setItem("adminName", result.data.admin.name);

            alert("Login successful!");

            navigate("/dashboard");

        } catch (error) {

            alert(error.response?.data?.message || "Login failed");

        }

    };

    return (
        <div className="form-container">

            <h2>Admin Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength="12"
                    required
                />

                <button type="submit">Login</button>

            </form>

        </div>
    );
}

export default AdminLogin;
