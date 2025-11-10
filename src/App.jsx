import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Order from './pages/Order.jsx'
import Admin from './pages/Admin.jsx'

export default function App() {
  return (
    <div className="app">
      <nav className="nav">
        <div className="brand">Csimpi Büfé</div>
        <ul>
          <li><Link to="/">Főoldal</Link></li>
          <li><Link to="/menu">Étlap</Link></li>
          <li><Link to="/order">Rendelés</Link></li>
          <li><Link to="/admin">Admin</Link></li>
        </ul>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/order" element={<Order />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <footer className="footer">© {new Date().getFullYear()} Csimpi Büfé</footer>
    </div>
  )
}
