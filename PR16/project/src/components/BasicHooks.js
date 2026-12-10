import React, { useState, useEffect } from 'react';

// Задание 1.1: Счетчик
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="task-box">
      <h4>Счетчик</h4>
      <p>Значение: {count}</p>
      <div className="btn-group">
        <button onClick={() => setCount(count - 1)}>Уменьшить</button>
        <button onClick={() => setCount(count + 1)}>Увеличить</button>
        <button onClick={() => setCount(0)}>Сброс</button>
      </div>
    </div>
  );
}

// Задание 1.2: Форма пользователя
function UserForm() {
  const [formData, setFormData] = useState({ name: '', email: '', age: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="task-box">
      <h4>Профиль пользователя</h4>
      <div className="form-group">
        <input name="name" placeholder="Имя" value={formData.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input name="age" type="number" placeholder="Возраст" value={formData.age} onChange={handleChange} />
      </div>
      <div className="preview">
        <strong>Предпросмотр:</strong> {formData.name || 'Имя не указано'}, {formData.age || '?'} лет ({formData.email || 'email не указан'})
      </div>
    </div>
  );
}

// Задание 1.3: Список задач
function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  const addTodo = () => {
    if (!inputValue.trim()) return;
    setTodos([...todos, { id: Date.now(), text: inputValue, done: false }]);
    setInputValue('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'completed') return t.done;
    return true;
  });

  return (
    <div className="task-box">
      <h4>Задачи</h4>
      <div className="input-group">
        <input value={inputValue} onChange={e => setInputValue(e.target.value)} placeholder="Что нужно сделать?" />
        <button onClick={addTodo}>Добавить</button>
      </div>
      <div className="filters">
        <button onClick={() => setFilter('all')}>Все</button>
        <button onClick={() => setFilter('active')}>В процессе</button>
        <button onClick={() => setFilter('completed')}>Готово</button>
      </div>
      <ul className="todo-list">
        {filtered.map(todo => (
          <li key={todo.id} onClick={() => toggleTodo(todo.id)} className={todo.done ? 'done' : ''}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Задание 2.1: Таймер (используем setInterval)
function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    let timerId = null;
    if (active) {
      timerId = setInterval(() => setSeconds(s => s + 1), 1000);
    }
    return () => clearInterval(timerId);
  }, [active]);

  const reset = () => {
    setSeconds(0);
    setActive(false);
  };

  return (
    <div className="task-box">
      <h4>Секундомер</h4>
      <p>Время: {seconds} сек.</p>
      <button onClick={() => setActive(!active)}>{active ? 'Пауза' : 'Старт'}</button>
      <button onClick={reset}>Сброс</button>
    </div>
  );
}

// Задание 2.2: Размер окна
function WindowSize() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });

  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div className="task-box">
      <h4>Размер окна</h4>
      <p>Ширина: {size.w}px</p>
      <p>Высота: {size.h}px</p>
    </div>
  );
}

// Задание 2.3: Загрузка данных
function DataFetcher() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    
    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then(res => {
        if (!res.ok) throw new Error('Ошибка сети');
        return res.json();
      })
      .then(data => { if (isMounted) { setUser(data); setLoading(false); } })
      .catch(err => { if (isMounted) { setError(err.message); setLoading(false); } });

    return () => { isMounted = false; };
  }, []);

  return (
    <div className="task-box">
      <h4>Данные с сервера</h4>
      {loading && <p>Загрузка...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {user && (
        <div>
          <p><strong>Имя:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      )}
    </div>
  );
}

export default function BasicHooks() {
  return (
    <div className="section">
      <h2>Базовые хуки (useState, useEffect)</h2>
      <div className="grid">
        <Counter />
        <UserForm />
        <TodoList />
        <Timer />
        <WindowSize />
        <DataFetcher />
      </div>
    </div>
  );
}