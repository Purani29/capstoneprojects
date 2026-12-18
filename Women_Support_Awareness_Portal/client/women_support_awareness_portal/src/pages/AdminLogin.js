
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { adminLogin } from "../services/api";

function AdminLogin() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        const data = {
            username,
            password
        };

        try {

            const result = await adminLogin(data);

            localStorage.setItem("isAdmin", "true");
            localStorage.setItem("username", result.data.username);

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
                    type="text"
                    placeholder="Enter Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Login</button>

            </form>

        </div>
    );
}

export default AdminLogin;
