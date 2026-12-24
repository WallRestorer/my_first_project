import React, { useState, useEffect, useCallback } from 'react';
import { tasksApi } from './api/tasksApi';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [notice, setNotice] = useState(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await tasksApi.list();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const flashNotice = (text) => {
    setNotice(text);
    setTimeout(() => setNotice(null), 2000);
  };

  // ---- СОЗДАНИЕ ----
  const handleCreate = async ({ title, description }) => {
    setError(null);
    const optimistic = {
      id: `temp-${Date.now()}`,
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTasks(prev => [...prev, optimistic]);

    try {
      const created = await tasksApi.create({ title, description });
      setTasks(prev => prev.map(t => (t.id === optimistic.id ? created : t)));
      flashNotice('Задача добавлена');
      setEditing(null);
    } catch (err) {
      setTasks(prev => prev.filter(t => t.id !== optimistic.id));
      setError(err.message);
    }
  };

  // ---- ПЕРЕКЛЮЧЕНИЕ completed (оптимистично) ----
  const handleToggle = async (task) => {
    if (busyId) return;
    const previous = tasks;
    const updated = { ...task, completed: !task.completed };

    setTasks(prev => prev.map(t => (t.id === task.id ? updated : t)));
    setBusyId(task.id);

    try {
      const saved = await tasksApi.patch(task.id, { completed: updated.completed });
      setTasks(prev => prev.map(t => (t.id === task.id ? saved : t)));
    } catch (err) {
      setTasks(previous);
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  // ---- РЕДАКТИРОВАНИЕ ----
  const handleUpdate = async ({ title, description }) => {
    if (!editing) return;
    const id = editing.id;
    const previous = tasks;

    const optimistic = { ...editing, title, description };
    setTasks(prev => prev.map(t => (t.id === id ? optimistic : t)));
    setEditing(null);

    try {
      const saved = await tasksApi.update(id, { ...optimistic });
      setTasks(prev => prev.map(t => (t.id === id ? saved : t)));
      flashNotice('Задача обновлена');
    } catch (err) {
      setTasks(previous);
      setError(err.message);
    }
  };

  // ---- УДАЛЕНИЕ ----
  const handleDelete = async (task) => {
    if (!window.confirm(`Удалить «${task.title}»?`)) return;

    const previous = tasks;
    setTasks(prev => prev.filter(t => t.id !== task.id));

    try {
      await tasksApi.remove(task.id);
      flashNotice('Задача удалена');
    } catch (err) {
      setTasks(previous);
      setError(err.message);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Менеджер задач</h1>
        <button className="btn btn-outline" onClick={loadTasks} disabled={loading}>
          {loading ? 'Загрузка...' : 'Обновить'}
        </button>
      </header>

      {error && (
        <div className="error-box">
          {error}
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      {notice && <div className="notice">{notice}</div>}

      <TaskForm
        initial={editing}
        onSubmit={editing ? handleUpdate : handleCreate}
        onCancel={() => setEditing(null)}
      />

      <TaskList
        tasks={tasks}
        loading={loading}
        onToggle={handleToggle}
        onEdit={(t) => setEditing(t)}
        onDelete={handleDelete}
        busyId={busyId}
      />
    </div>
  );
}

export default App;