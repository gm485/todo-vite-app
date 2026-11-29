import { useEffect, useState } from 'react';
import { loadPriorityTodos } from '../lib/api/loadPriorityTodos.js';
import TodoList from '../components/TodoList';

export default function PriorityTodosPage() {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPriorityTodos()
      .then(setTodos)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">FOCUS ON WHAT MATTERS</p>
        <h1>Priority todos</h1>
        <p className="page-description">The important things to tackle first.</p>
      </header>
      <section className="todo-panel" aria-label="Priority todos">
        <div className="panel-heading">
          <h2>High priority</h2>
          {!loading && !error && <span className="todo-count">{todos.length} {todos.length === 1 ? 'task' : 'tasks'}</span>}
        </div>
        {loading ? <p className="empty-state">Loading your todos…</p> : null}
        {error ? <p className="error-state" role="alert">Couldn’t load todos: {error}</p> : null}
        {!loading && !error ? <TodoList todos={todos} /> : null}
      </section>
    </main>
  );
}
