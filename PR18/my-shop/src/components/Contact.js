import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const initialForm = {
  name: '',
  email: '',
  subject: 'general',
  message: ''
};

const Contact = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log('Отправка формы:', form);

    navigate('/contact/success', {
      state: { message: 'Сообщение успешно отправлено!', form }
    });
  };

  return (
    <section className="page">
      <h2>Свяжитесь с нами</h2>

      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Имя</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="subject">Тема</label>
          <select
            id="subject"
            name="subject"
            value={form.subject}
            onChange={handleChange}
          >
            <option value="general">Общий вопрос</option>
            <option value="support">Техподдержка</option>
            <option value="sales">Продажи</option>
            <option value="feedback">Обратная связь</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="message">Сообщение</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn">Отправить</button>
      </form>
    </section>
  );
};

export default Contact;