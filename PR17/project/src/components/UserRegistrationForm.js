import React, { useState } from 'react';

export default function UserRegistrationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    gender: '',
    subscribe: false,
    age: '',
    about: ''
  });

  const [submittedData, setSubmittedData] = useState(null);

  // Единый обработчик для всех текстовых полей, select и textarea
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
  };

  return (
    <div className="form-container">
      <h2>Регистрация</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Имя:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Пароль:</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Подтверждение пароля:</label>
          <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Пол:</label>
          <div className="radio-group">
            <label>
              <input type="radio" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleChange} /> Мужской
            </label>
            <label>
              <input type="radio" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleChange} /> Женский
            </label>
          </div>
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input type="checkbox" name="subscribe" checked={formData.subscribe} onChange={handleChange} /> Подписаться на рассылку
          </label>
        </div>

        <div className="form-group">
          <label>Возраст:</label>
          <select name="age" value={formData.age} onChange={handleChange}>
            <option value="">Выберите возраст</option>
            <option value="18-25">18-25</option>
            <option value="26-35">26-35</option>
            <option value="36-50">36-50</option>
            <option value="50+">50+</option>
          </select>
        </div>

        <div className="form-group">
          <label>О себе:</label>
          <textarea name="about" value={formData.about} onChange={handleChange} rows="3" />
        </div>

        <button type="submit" className="submit-btn">Отправить</button>
      </form>

      {submittedData && (
        <div className="result-box">
          <h3>Данные отправлены:</h3>
          <pre>{JSON.stringify(submittedData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}