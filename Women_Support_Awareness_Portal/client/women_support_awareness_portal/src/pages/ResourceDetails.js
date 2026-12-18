
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import { getResourceById } from "../services/api";

function ResourceDetails() {

    const { id } = useParams();

    const [resource, setResource] = useState(null);

    useEffect(() => {
        const loadResource = async () => {
            const result = await getResourceById(id);
            setResource(result.data);
        };

        loadResource();
    }, [id]);

    if (!resource) {
        return <p className="container">Loading resource...</p>;
    }

    return (
        <div className="container">

            <h2>{resource.title}</h2>

            <p><b>Category:</b> {resource.category}</p>

            <p><b>Description:</b> {resource.description}</p>

            <p><b>Contact Number:</b> {resource.contactNumber || "Not available"}</p>

            <p>
                <b>Website:</b>{" "}
                {resource.websiteLink ? (
                    <a href={resource.websiteLink}
                       target="_blank"
                       rel="noreferrer">
                        Visit Website
                    </a>
                ) : "Not available"}
            </p>

            <p>
                <b>Date Added:</b>{" "}
                {new Date(resource.dateAdded).toLocaleDateString()}
            </p>

            <Link to="/resources">Back to Resources</Link>

        </div>
    );
}

export default ResourceDetails;
