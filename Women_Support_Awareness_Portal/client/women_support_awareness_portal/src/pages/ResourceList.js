
import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import { getResources } from "../services/api";
import ResourceCard from "../components/ResourceCard";
import SearchBar from "../components/SearchBar";

function ResourceList() {

    const [resources, setResources] = useState([]);
    const [search, setSearch] = useState("");

    const [searchParams] = useSearchParams();

    const category = searchParams.get("category");

    useEffect(() => {
        loadResources();
    }, []);

    const loadResources = async () => {

        const result = await getResources();

        setResources(result.data);

    };

    const filteredResources = resources.filter((resource) => {

        const matchesCategory =
            !category || resource.category === category;

        const matchesSearch =
            resource.title.toLowerCase().includes(search.toLowerCase());

        return matchesCategory && matchesSearch;

    });

    return (
        <div className="container">

            <h2>Available Resources</h2>

            {category && <h3>Category: {category}</h3>}

            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            <div className="resource-container">

                {filteredResources.length > 0 ? (

                    filteredResources.map((resource) => (

                        <ResourceCard
                            key={resource._id}
                            resource={resource}
                        />

                    ))

                ) : (

                    <p>No resources available.</p>

                )}

            </div>

        </div>
    );
}

export default ResourceList;
