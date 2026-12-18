
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
    getResourceById,
    updateResource
} from "../services/api";

function EditResource() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [websiteLink, setWebsiteLink] = useState("");

    useEffect(() => {
        loadResource();
    }, [id]);

    const loadResource = async () => {

        const result = await getResourceById(id);

        setTitle(result.data.title);
        setCategory(result.data.category);
        setDescription(result.data.description);
        setContactNumber(result.data.contactNumber);
        setWebsiteLink(result.data.websiteLink);

    };

    const handleUpdate = async (e) => {

        e.preventDefault();

        const resource = {
            title,
            category,
            description,
            contactNumber,
            websiteLink
        };

        try {

            await updateResource(id, resource);

            alert("Resource updated successfully!");

            navigate("/dashboard");

        } catch (error) {

            alert(error.response?.data?.message || "Unable to update resource");

        }

    };

    return (
        <div className="form-container">

            <h2>Update Resource</h2>

            <form onSubmit={handleUpdate}>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                >
                    <option value="Women's Rights">Women's Rights</option>
                    <option value="Government Schemes">Government Schemes</option>
                    <option value="Helplines">Helplines</option>
                    <option value="Support Organizations">Support Organizations</option>
                </select>

                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Contact Number"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Website Link"
                    value={websiteLink}
                    onChange={(e) => setWebsiteLink(e.target.value)}
                />

                <button type="submit">Update Resource</button>

            </form>

        </div>
    );
}

export default EditResource;
