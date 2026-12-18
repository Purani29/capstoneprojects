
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
        const loadResource = async () => {
            const result = await getResourceById(id);

            setTitle(result.data.title);
            setCategory(result.data.category);
            setDescription(result.data.description);
            setContactNumber(result.data.contactNumber);
            setWebsiteLink(result.data.websiteLink);
        };

        loadResource();
    }, [id]);

    const handleUpdate = async (e) => {

        e.preventDefault();

        if (!title.trim() || description.trim().length < 20) {
            alert("Enter a title and a description of at least 20 characters.");
            return;
        }
        if (
            ["Helplines", "Support Organizations"].includes(category) &&
            !contactNumber.trim()
        ) {
            alert("Contact number is required for this category.");
            return;
        }
        if (websiteLink && !/^https?:\/\/\S+$/i.test(websiteLink)) {
            alert("Enter a valid HTTP or HTTPS website URL.");
            return;
        }

        const resource = {
            title: title.trim(),
            category,
            description: description.trim(),
            contactNumber: contactNumber.trim(),
            websiteLink: websiteLink.trim()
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
                    maxLength="200"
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
                    minLength="20"
                    maxLength="10000"
                    required
                />

                <input
                    type="text"
                    placeholder="Contact Number"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    required={["Helplines", "Support Organizations"].includes(category)}
                />

                <input
                    type="url"
                    placeholder="Website Link"
                    value={websiteLink}
                    onChange={(e) => setWebsiteLink(e.target.value)}
                    pattern="https?://.+"
                />

                <button type="submit">Update Resource</button>

            </form>

        </div>
    );
}

export default EditResource;
