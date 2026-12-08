import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/todos';

const api = async (path, opts) => {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  });
  return res.status === 204 ? null : res.json();
};

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const load = () => api('').then(setTodos);

  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await api('', { method: 'POST', body: JSON.stringify({ title }) });
    setTitle('');
    load();
  };
  const toggle = (id) => api(`/${id}`, { method: 'PATCH' }).then(load);
  const remove = (id) => api(`/${id}`, { method: 'DELETE' }).then(load);

  return (
    <main>
      <h1>Todo</h1>
      <form onSubmit={add}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What needs doing?" />
        <button>Add</button>
      </form>
      <ul>
        {todos.map((t) => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
            <span>{t.title}</span>
            <button className="del" onClick={() => remove(t.id)} aria-label="delete">×</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
