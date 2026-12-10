import React, { useState, useEffect, useContext, createContext } from 'react';
import './HooksComponents.css';

// 6.1 CounterWithHooks
function CounterWithHooks() {
  const [count, setCount] = useState(0);
  return (
    <div className="counter-box">
      <div className="counter">{count}</div>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
      <button onClick={() => setCount(c => c - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Сброс</button>
    </div>
  );
}

// 6.2 UserProfile
function UserProfile() {
  const [profile, setProfile] = useState({
    name: 'Анна Иванова',
    email: 'anna@example.com',
    city: 'Москва',
  });
  const [draft, setDraft] = useState(profile);

  const handleChange = (e) => {
    setDraft({ ...draft, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfile(draft);
  };

  return (
    <div className="profile">
      <div className="profile-view">
        <h4>{profile.name}</h4>
        <p>{profile.email}</p>
        <p>{profile.city}</p>
      </div>
      <form onSubmit={handleSave} className="profile-form">
        <input name="name" value={draft.name} onChange={handleChange} />
        <input name="email" value={draft.email} onChange={handleChange} />
        <input name="city" value={draft.city} onChange={handleChange} />
        <button type="submit">Сохранить</button>
      </form>
    </div>
  );
}

// 6.3 EffectDemo
function EffectDemo() {
  const [count, setCount] = useState(0);
  const [log, setLog] = useState([]);

  useEffect(() => {
    setLog(prev => [...prev, `Счётчик изменился: ${count}`]);
  }, [count]);

  return (
    <div>
      <p>Счётчик: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Увеличить</button>
      <ul>
        {log.map((entry, i) => <li key={i}>{entry}</li>)}
      </ul>
    </div>
  );
}

// 7.1 useLocalStorage
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// 7.2 useFetch
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Ошибка запроса');
        return res.json();
      })
      .then(result => {
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [url]);

  return { data, loading, error };
}

// 7.3 Theme Context
const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <div className={`theme-box ${isDark ? 'dark' : 'light'}`}>
      <p>Текущая тема: {isDark ? 'Тёмная' : 'Светлая'}</p>
      <button onClick={() => setTheme(isDark ? 'light' : 'dark')}>
        Переключить тему
      </button>
    </div>
  );
}

// Основной компонент
export default function HooksComponents() {
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users');

  return (
    <section className="task-section">
      <h2>React Hooks</h2>

      <div className="component-demo">
        <h3>Задание 6: useState и useEffect</h3>
        <div id="hooks-output-1" className="output">
          <CounterWithHooks />
          <UserProfile />
          <EffectDemo />
        </div>
      </div>

      <div className="component-demo">
        <h3>Задание 7: Кастомные хуки и Context</h3>
        <div id="hooks-output-2" className="output">
          <ThemeProvider>
            <ThemeToggle />
          </ThemeProvider>

          <div className="fetch-demo">
            <h4>useFetch demo</h4>
            {loading && <p>Загрузка...</p>}
            {error && <p className="error">{error}</p>}
            {data && data.slice(0, 3).map(user => (
              <p key={user.id}>{user.name} — {user.email}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}