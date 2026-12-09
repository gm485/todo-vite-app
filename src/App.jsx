import { Link, Route, Routes } from 'react-router';
import TodosPage from './pages/TodosPage';
import PriorityTodosPage from './pages/PriorityTodosPage';
import TodoPage from './pages/TodoPage';
import CategoriesPage from './pages/CategoriesPage';

export default function App() {
  return (
    <>
      <nav className="topbar" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Daylist home"><span className="brand-mark">✓</span> daylist</Link>
        <div className="nav-links">
          <Link to="/">All todos</Link>
          <Link to="/priority">Priority</Link>
          <Link to="/categories">Categories</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<TodosPage />} />
        <Route path="/priority" element={<PriorityTodosPage />} />
        <Route path="/todos/:id" element={<TodoPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
      </Routes>
    </>
  );
}
