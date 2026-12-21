import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <section className="page">
      <h2>Добро пожаловать в TechnoShop!</h2>
      <p>Здесь вы найдёте лучшие гаджеты и не только по доступным ценам.</p>
      <Link to="/products" className="btn">Перейти в каталог →</Link>
    </section>
  );
};

export default Home;