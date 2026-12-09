import {useEffect, useState} from "react";
import {loadCategories} from "../lib/api/loadCategories"

export default function CategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCategories()
            .then(setCategories)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));

    }, []);

    return (
        <main>
            <h1>Categories</h1>
            {loading && <p>Loading...</p>}
            {error && <p style={{color: 'red'}}>Error: {error}</p>}
            {!loading && !error && (
                <ul>
                    {categories.map((category) => (
                        <li key={category.id}>{category.name}</li>
                    ))}
                </ul>
            )}
        </main>
    )
}