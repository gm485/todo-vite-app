import { Link } from 'react-router';


function getTitle(todo) {
  return todo.title ?? todo.task ?? todo.name ?? todo.description ?? 'Untitled todo';
}

export default function TodoList({ todos }) {
  if (!todos.length) {
    return <p className="empty-state">Nothing here yet. You’re all caught up.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo, index) => {
        const key = todo.id ?? `${getTitle(todo)}-${index}`;
        const priority = todo.priority;
        const complete = todo.completed ?? todo.is_complete ?? todo.done;

        return (
          <li className="todo-item" key={key}>
            <span className={`todo-mark${complete ? ' is-complete' : ''}`} aria-hidden="true">
              {complete ? '✓' : ''}
            </span>
            <div className="todo-copy">
              <Link to={`/todos/${todo.id}`} className={`todo-title${complete ? ' is-complete' : ''}`}>{getTitle(todo)}</Link>
              {todo.created_at && (
                <span className="todo-date">
                  Added {new Date(todo.created_at).toLocaleDateString()}
                </span>
              )}
            </div>
            {priority != null && (
              <span className={`priority-badge${Number(priority) === 1 ? ' is-high' : ''}`}>
                {Number(priority) === 1 ? 'High priority' : `Priority ${priority}`}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
