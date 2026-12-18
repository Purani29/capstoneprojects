
import React from "react";
import { Link } from "react-router-dom";

function Home() {

    const categories = [
        "Women's Rights",
        "Government Schemes",
        "Helplines",
        "Support Organizations"
    ];

    return (
        <div className="container">

            <div className="hero">
                <h1>Women Support and Awareness Portal</h1>

                <p>
                    A platform providing information about women's
                    rights, government schemes, helplines and
                    support organizations.
                </p>

                <Link to="/resources">
                    Explore Resources
                </Link>
            </div>

            <h2>Explore Categories</h2>

            <div className="category-container">

                {categories.map((category, index) => (

                    <div className="category-card" key={index}>

                        <h3>{category}</h3>

                        <Link to={`/resources?category=${encodeURIComponent(category)}`}>
                            View Resources
                        </Link>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Home;
