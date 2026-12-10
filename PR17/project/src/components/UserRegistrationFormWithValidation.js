import React, { useState } from 'react';

export default function UserRegistrationFormWithValidation() {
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

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Сбрасываем ошибку поля при начале ввода
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Имя обязательно';
    if (!formData.email.trim()) {
      newErrors.email = 'Email обязателен';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Некорректный формат Email';
    }
    if (formData.password.length < 8) newErrors.password = 'Пароль должен быть не менее 8 символов';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Пароли не совпадают';
    if (!formData.gender) newErrors.gender = 'Выберите пол';
    if (!formData.age) newErrors.age = 'Выберите возраст';
    if (!formData.about.trim()) newErrors.about = 'Заполните поле "О себе"';
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitted(true);
      console.log('Успешно отправлено!', formData);
    } else {
      setIsSubmitted(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Регистрация (с валидацией)</h2>
      <form onSubmit={handleSubmit} noValidate>
        
        <div className="form-group">
          <label>Имя:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} className={errors.name ? 'error-input' : ''} />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} className={errors.email ? 'error-input' : ''} />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Пароль:</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} className={errors.password ? 'error-input' : ''} />
          {errors.password && <span className="error-text">{errors.password}</span>}
        </div>

        <div className="form-group">
          <label>Подтверждение пароля:</label>
          <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className={errors.confirmPassword ? 'error-input' : ''} />
          {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
        </div>

        <div className="form-group">
          <label>Пол:</label>
          <div className="radio-group">
            <label><input type="radio" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleChange} /> Мужской</label>
            <label><input type="radio" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleChange} /> Женский</label>
          </div>
          {errors.gender && <span className="error-text">{errors.gender}</span>}
        </div>

        <div className="form-group checkbox-group">
          <label><input type="checkbox" name="subscribe" checked={formData.subscribe} onChange={handleChange} /> Подписаться на рассылку</label>
        </div>

        <div className="form-group">
          <label>Возраст:</label>
          <select name="age" value={formData.age} onChange={handleChange} className={errors.age ? 'error-input' : ''}>
            <option value="">Выберите возраст</option>
            <option value="18-25">18-25</option>
            <option value="26-35">26-35</option>
            <option value="36-50">36-50</option>
            <option value="50+">50+</option>
          </select>
          {errors.age && <span className="error-text">{errors.age}</span>}
        </div>

        <div className="form-group">
          <label>О себе:</label>
          <textarea name="about" value={formData.about} onChange={handleChange} rows="3" className={errors.about ? 'error-input' : ''} />
          {errors.about && <span className="error-text">{errors.about}</span>}
        </div>

        <button type="submit" className="submit-btn">Зарегистрироваться</button>
      </form>

      {isSubmitted && <div className="success-message">Регистрация прошла успешно! Данные в консоли.</div>}
    </div>
  );
}