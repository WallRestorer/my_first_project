import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const ContactSuccess = () => {
  const location = useLocation();
  const { message, form } = location.state || {};

  if (!message) {
    return (
      <section className="page">
        <h2>Данных нет</h2>
        <p>Похоже, вы попали сюда напрямую.</p>
        <Link to="/contact" className="btn">К форме</Link>
      </section>
    );
  }

  return (
    <section className="page">
      <h2>Готово!</h2>

      <div className="success-box">
        <p className="success-text">{message}</p>

        {form && (
          <div className="sent-data">
            <h4>Отправленные данные:</h4>
            <p><strong>Имя:</strong> {form.name}</p>
            <p><strong>Email:</strong> {form.email}</p>
            <p><strong>Тема:</strong> {form.subject}</p>
            <p><strong>Сообщение:</strong> {form.message}</p>
          </div>
        )}
      </div>

      <div className="actions">
        <Link to="/contact" className="btn">Отправить ещё</Link>
        <Link to="/" className="btn btn-outline">На главную</Link>
      </div>
    </section>
  );
};

export default ContactSuccess;