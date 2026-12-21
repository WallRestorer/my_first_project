import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Products from './components/Products';
import ProductDetail from './components/ProductDetail';
import Contact from './components/Contact';
import ContactSuccess from './components/ContactSuccess';
import NotFound from './components/NotFound';
import './App.css';

const navStyle = ({ isActive }) => ({
  color: isActive ? '#e63946' : '#333',
  fontWeight: isActive ? 'bold' : 'normal',
  textDecoration: 'none'
});

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <h1>TechnoShop</h1>
          <nav>
            <ul className="nav-list">
              <li><NavLink to="/" style={navStyle}>Главная</NavLink></li>
              <li><NavLink to="/about" style={navStyle}>О нас</NavLink></li>
              <li><NavLink to="/products" style={navStyle}>Товары</NavLink></li>
              <li><NavLink to="/contact" style={navStyle}>Контакты</NavLink></li>
            </ul>
          </nav>
        </header>

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/contact/success" element={<ContactSuccess />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;