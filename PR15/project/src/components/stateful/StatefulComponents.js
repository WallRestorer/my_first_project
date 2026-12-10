import React, { Component } from 'react';
import './StatefulComponents.css';

// 3.1 Counter
class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: props.initialValue || 0 };
  }

  increment = () => this.setState(s => ({ count: s.count + 1 }));
  decrement = () => this.setState(s => ({ count: s.count - 1 }));
  reset = () => this.setState({ count: this.props.initialValue || 0 });

  render() {
    return (
      <div className="counter-box">
        <div className="counter">{this.state.count}</div>
        <button onClick={this.increment}>+1</button>
        <button onClick={this.decrement}>-1</button>
        <button onClick={this.reset}>Сброс</button>
      </div>
    );
  }
}

// 3.2 LoginForm
class LoginForm extends Component {
  state = { email: '', password: '', errors: [] };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const errors = [];
    const { email, password } = this.state;

    if (!email.includes('@')) errors.push('Некорректный email');
    if (password.length < 6) errors.push('Пароль должен быть не менее 6 символов');

    this.setState({ errors });
    if (errors.length === 0) alert('Успешный вход!');
  };

  render() {
    const { email, password, errors } = this.state;
    return (
      <form onSubmit={this.handleSubmit} className="login-form">
        <input
          name="email"
          type="text"
          placeholder="Email"
          value={email}
          onChange={this.handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={this.handleChange}
        />
        <button type="submit">Войти</button>
        {errors.length > 0 && (
          <ul className="errors">
            {errors.map((err, i) => <li key={i}>{err}</li>)}
          </ul>
        )}
      </form>
    );
  }
}

// 3.3 ColorPicker
class ColorPicker extends Component {
  state = { selected: this.props.colors[0] };

  render() {
    const { colors } = this.props;
    const { selected } = this.state;
    return (
      <div className="color-picker">
        <div className="color-preview" style={{ background: selected }} />
        <div className="color-options">
          {colors.map(color => (
            <button
              key={color}
              className={`color-swatch ${selected === color ? 'active' : ''}`}
              style={{ background: color }}
              onClick={() => this.setState({ selected: color })}
            />
          ))}
        </div>
        <p>Выбран: {selected}</p>
      </div>
    );
  }
}

// 4.1 TodoList
class TodoList extends Component {
  state = { text: '', items: [] };

  addItem = (e) => {
    e.preventDefault();
    if (!this.state.text.trim()) return;
    this.setState(s => ({
      items: [...s.items, { id: Date.now(), text: s.text, done: false }],
      text: '',
    }));
  };

  toggleItem = (id) => {
    this.setState(s => ({
      items: s.items.map(item =>
        item.id === id ? { ...item, done: !item.done } : item
      ),
    }));
  };

  removeItem = (id) => {
    this.setState(s => ({ items: s.items.filter(i => i.id !== id) }));
  };

  render() {
    const { text, items } = this.state;
    return (
      <div className="todo-list">
        <form onSubmit={this.addItem}>
          <input
            value={text}
            onChange={e => this.setState({ text: e.target.value })}
            placeholder="Новая задача"
          />
          <button type="submit">Добавить</button>
        </form>
        <ul>
          {items.map(item => (
            <li key={item.id} className={item.done ? 'done' : ''}>
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => this.toggleItem(item.id)}
              />
              <span>{item.text}</span>
              <button onClick={() => this.removeItem(item.id)}>✕</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

// 4.2 SearchBox
class SearchBox extends Component {
  state = { query: '' };

  render() {
    const { items } = this.props;
    const { query } = this.state;
    const filtered = items.filter(item =>
      item.toLowerCase().includes(query.toLowerCase())
    );

    return (
      <div className="search-box">
        <input
          value={query}
          onChange={e => this.setState({ query: e.target.value })}
          placeholder="Поиск..."
        />
        {query && <button onClick={() => this.setState({ query: '' })}>Очистить</button>}
        <ul>
          {filtered.length > 0
            ? filtered.map(item => <li key={item}>{item}</li>)
            : <li>Ничего не найдено</li>}
        </ul>
      </div>
    );
  }
}

export default class StatefulComponents extends Component {
  render() {
    return (
      <section className="task-section">
        <h2>Компоненты с состоянием</h2>

        <div className="component-demo">
          <h3>Задание 3: Классовые компоненты</h3>
          <div id="stateful-output-1" className="output">
            <Counter initialValue={0} />
            <LoginForm />
            <ColorPicker colors={['#ff0000', '#00ff00', '#0000ff', '#f1c40f']} />
          </div>
        </div>

        <div className="component-demo">
          <h3>Задание 4: Обработка событий</h3>
          <div id="stateful-output-2" className="output">
            <TodoList />
            <SearchBox items={['React', 'JavaScript', 'HTML', 'CSS', 'TypeScript']} />
          </div>
        </div>
      </section>
    );
  }
}