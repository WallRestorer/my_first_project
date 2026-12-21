import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const productsData = [
  { id: 1, name: 'Ноутбук', price: 50000, category: 'electronics', description: 'Мощный игровой ноутбук' },
  { id: 2, name: 'Смартфон', price: 30000, category: 'electronics', description: 'Смартфон с отличной камерой' },
  { id: 3, name: 'Книга', price: 500, category: 'books', description: 'Интересная книга о программировании' },
  { id: 4, name: 'Наушники', price: 4000, category: 'electronics', description: 'Беспроводные наушники' },
  { id: 5, name: 'Футболка', price: 1500, category: 'clothing', description: 'Хлопковая футболка' }
];

const categories = [
  { value: 'all', label: 'Все' },
  { value: 'electronics', label: 'Электроника' },
  { value: 'books', label: 'Книги' },
  { value: 'clothing', label: 'Одежда' }
];

const Products = () => {
  const [filter, setFilter] = useState('all');

  const visible = filter === 'all'
    ? productsData
    : productsData.filter(p => p.category === filter);

  return (
    <section className="page">
      <h2>Каталог товаров</h2>

      <div className="filter">
        <label htmlFor="category">Категория: </label>
        <select
          id="category"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          {categories.map(c => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {visible.map(p => (
          <article key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <p className="price">{p.price.toLocaleString()} ₽</p>
            <span className="badge">{p.category}</span>
            <Link to={`/products/${p.id}`} className="btn">Подробнее</Link>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Products;