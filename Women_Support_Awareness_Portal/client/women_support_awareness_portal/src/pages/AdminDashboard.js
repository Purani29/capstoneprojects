
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
    getResources,
    deleteResource,
    adminLogout
} from "../services/api";

function AdminDashboard() {

    const [resources, setResources] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        loadResources();
    }, []);

    const loadResources = async () => {

        try {
            const result = await getResources();

            setResources(result.data);
        } catch (error) {
            alert(error.response?.data?.message || "Unable to load resources");
        }

    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this resource?"
        );

        if (confirmDelete) {
            try {
                await deleteResource(id);
                alert("Resource deleted successfully!");
                await loadResources();
            } catch (error) {
                alert(error.response?.data?.message || "Unable to delete resource");
            }

        }

    };

    const handleLogout = async () => {

        try {
            await adminLogout();
            alert("Logout successful!");
        } catch (error) {
            alert(error.response?.data?.message || "Unable to complete logout");
        } finally {
            sessionStorage.removeItem("adminToken");
            sessionStorage.removeItem("adminName");
            navigate("/admin");
        }

    };

    return (
        <div className="container">

            <h2>Admin Dashboard</h2>

            <button onClick={() => navigate("/addresource")}>
                Add Resource
            </button>

            <button onClick={handleLogout}>
                Logout
            </button>

            <h3>Resource Details</h3>

            <table>

                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Contact</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {resources.map((resource) => (

                        <tr key={resource._id}>

                            <td>{resource.title}</td>

                            <td>{resource.category}</td>

                            <td>{resource.contactNumber}</td>

                            <td>

                                <Link to={`/editresource/${resource._id}`}>
                                    <button>Edit</button>
                                </Link>

                                <button onClick={() => handleDelete(resource._id)}>
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            {resources.length === 0 && <p>No resources found.</p>}

        </div>
    );
}

export default AdminDashboard;
