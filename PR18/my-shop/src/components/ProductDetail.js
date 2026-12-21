import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productsData } from './Products';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = productsData.find(p => p.id === Number(id));

  if (!product) {
    return (
      <section className="page">
        <h2>Товар не найден</h2>
        <p>Товара с ID {id} не существует.</p>
        <button className="btn" onClick={() => navigate('/products')}>
          К списку товаров
        </button>
      </section>
    );
  }

  return (
    <section className="page">
      <button className="btn btn-outline" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <h2>{product.name}</h2>

      <div className="detail-card">
        <p><strong>Цена:</strong> {product.price.toLocaleString()} ₽</p>
        <p><strong>Описание:</strong> {product.description}</p>
        <p><strong>Категория:</strong> {product.category}</p>
        <p><strong>ID:</strong> {product.id}</p>
      </div>

      <Link to="/products" className="btn">К списку товаров</Link>
    </section>
  );
};

export default ProductDetail;