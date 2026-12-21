import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section className="page">
      <h2>404 — Страница не найдена</h2>
      <p>Похоже, такой страницы не существует.</p>
      <Link to="/" className="btn">Вернуться на главную</Link>
    </section>
  );
};

export default NotFound;