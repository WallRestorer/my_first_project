import React, { Component } from 'react';
import './LifecycleComponents.css';

// 5.1 Timer
class Timer extends Component {
  state = { seconds: 0, isRunning: false };

  componentDidMount() {
    this.interval = setInterval(() => {
      if (this.state.isRunning) {
        this.setState(s => ({ seconds: s.seconds + 1 }));
      }
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  start = () => this.setState({ isRunning: true });
  stop = () => this.setState({ isRunning: false });
  reset = () => this.setState({ seconds: 0, isRunning: false });

  render() {
    return (
      <div className="timer">
        <div className="timer-display">{this.state.seconds} сек.</div>
        <button onClick={this.start} disabled={this.state.isRunning}>Старт</button>
        <button onClick={this.stop} disabled={!this.state.isRunning}>Стоп</button>
        <button onClick={this.reset}>Сброс</button>
      </div>
    );
  }
}

// 5.2 WindowSizeTracker
class WindowSizeTracker extends Component {
  state = { width: window.innerWidth, height: window.innerHeight };

  handleResize = () => {
    this.setState({ width: window.innerWidth, height: window.innerHeight });
  };

  componentDidMount() {
    window.addEventListener('resize', this.handleResize);
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.handleResize);
  }

  render() {
    return (
      <div className="window-size">
        Размер окна: {this.state.width} × {this.state.height} px
      </div>
    );
  }
}

// 5.3 DataFetcher
class DataFetcher extends Component {
  state = { data: [], loading: false, error: null };

  fetchData = () => {
    this.setState({ loading: true, error: null });
    fetch(this.props.url)
      .then(res => {
        if (!res.ok) throw new Error('Ошибка загрузки');
        return res.json();
      })
      .then(data => this.setState({ data: data.slice(0, 5), loading: false }))
      .catch(err => this.setState({ error: err.message, loading: false }));
  };

  componentDidMount() {
    this.fetchData();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.url !== this.props.url) {
      this.fetchData();
    }
  }

  render() {
    const { data, loading, error } = this.state;
    if (loading) return <p>Загрузка...</p>;
    if (error) return <p className="error">{error}</p>;

    return (
      <ul className="data-list">
        {data.map(item => (
          <li key={item.id}>{item.name} — {item.email}</li>
        ))}
      </ul>
    );
  }
}

export default class LifecycleComponents extends Component {
  render() {
    return (
      <section className="task-section">
        <h2>Жизненный цикл компонентов</h2>

        <div className="component-demo">
          <h3>Задание 5: Методы жизненного цикла</h3>
          <div id="lifecycle-output" className="output">
            <Timer />
            <WindowSizeTracker />
            <DataFetcher url="https://jsonplaceholder.typicode.com/users" />
          </div>
        </div>
      </section>
    );
  }
}