
import React from "react";

function SearchBar({ search, setSearch }) {

    return (
        <input
            type="text"
            placeholder="Search resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-box"
        />
    );
}

export default SearchBar;
