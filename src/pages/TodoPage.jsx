
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import loadTodoId from '../lib/api/loadTodoId.js';

export default function TodoPage() {
    const {id} = useParams();
    const [todo, setTodo] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTodoId(id)
        .then(((todos) => setTodo(todos[0] ?? null)))
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
        
    }, [id]);

    //error handling and loading state
    if (loading) return <p>Loading todos...</p>
    if (error) return <p>Error loading todos: {error}</p>
    if (!todo) return <p>Todo not found</p>
    return (
        <main>
            <Link to="/" className="btn btn-primary">Back to all todos</Link>
            <h1>{todo.title}</h1>
            <p>{todo.description}</p>
        </main>
    )
}