import { useEffect, useState } from 'react';
import { loadTodos } from '../lib/api/loadTodos';
import TodoList from '../components/TodoList';

export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTodos()
      .then(setTodos)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">YOUR DAY, IN ORDER</p>
        <h1>All todos</h1>
        <p className="page-description">A clear view of everything on your list.</p>
      </header>
      <section className="todo-panel" aria-label="All todos">
        <div className="panel-heading">
          <h2>Your list</h2>
          {!loading && !error && <span className="todo-count">{todos.length} {todos.length === 1 ? 'task' : 'tasks'}</span>}
        </div>
        {loading ? <p className="empty-state">Loading your todos…</p> : null}
        {error ? <p className="error-state" role="alert">Couldn’t load todos: {error}</p> : null}
        {!loading && !error ? <TodoList todos={todos} /> : null}
      </section>
    </main>
  );
}
