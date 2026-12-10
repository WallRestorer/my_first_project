import React, { useState, useEffect } from 'react';

export function useLocalStorage(key, defaultValue) {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState];
}

export default function CustomHooks() {
  const [name, setName] = useLocalStorage('user_name', 'Гость');

  return (
    <div className="section">
      <h2>Кастомные хуки</h2>
      <div className="task-box">
        <h4>Сохранение в localStorage</h4>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Введите имя..." />
        <p>Привет, <strong>{name}</strong>! Перезагрузи страницу, имя сохранится.</p>
      </div>
    </div>
  );
}