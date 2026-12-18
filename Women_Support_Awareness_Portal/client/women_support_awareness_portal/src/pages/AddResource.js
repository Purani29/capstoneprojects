
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { addResource } from "../services/api";

function AddResource() {

    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [websiteLink, setWebsiteLink] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        const resource = {
            title,
            category,
            description,
            contactNumber,
            websiteLink
        };

        try {

            await addResource(resource);

            alert("Resource added successfully!");

            navigate("/dashboard");

        } catch (error) {

            alert(error.response?.data?.message || "Unable to add resource");

        }

    };

    return (
        <div className="form-container">

            <h2>Add New Resource</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Resource Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                >
                    <option value="">Select Category</option>
                    <option value="Women's Rights">Women's Rights</option>
                    <option value="Government Schemes">Government Schemes</option>
                    <option value="Helplines">Helplines</option>
                    <option value="Support Organizations">Support Organizations</option>
                </select>

                <textarea
                    placeholder="Enter Description (minimum 20 characters)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Contact Number"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter Website Link"
                    value={websiteLink}
                    onChange={(e) => setWebsiteLink(e.target.value)}
                />

                <button type="submit">Add Resource</button>

            </form>

        </div>
    );
}

export default AddResource;
