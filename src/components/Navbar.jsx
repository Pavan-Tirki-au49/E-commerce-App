import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Moon, Sun, Menu, X, LogOut, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import '../styles/navbar.css';

const Navbar = () => {
  const { cartCount, isDarkMode, toggleDarkMode } = useCart();
  const { user, isAdmin, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setIsMobileMenuOpen(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    closeMenu();
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          <ShoppingBag size={28} />
          <span>Pavan Tirki Store</span>
        </Link>
        
        <div className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
          {user && !isAdmin && (
            <>
              <Link to="/orders" className="nav-link" onClick={closeMenu}>Orders</Link>
              <Link to="/cart" className="nav-link" onClick={closeMenu}>Cart</Link>
            </>
          )}
          {isAdmin && (
            <Link to="/dashboard" className="nav-link" onClick={closeMenu}>Dashboard</Link>
          )}
          {isAdmin && (
            <Link to="/cart" className="nav-link" onClick={closeMenu}>Cart</Link>
          )}
        </div>

        <div className="nav-icons">
          <button className="theme-toggle" onClick={toggleDarkMode} aria-label="Toggle theme">
            {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>
          
          {user ? (
            <>
              <Link to="/cart" className="cart-icon-wrapper" onClick={closeMenu}>
                <ShoppingBag size={24} />
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
              <button 
                onClick={handleLogout} 
                className="theme-toggle" 
                title="Logout"
              >
                <LogOut size={24} />
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-link" onClick={closeMenu} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={20} /> Login
            </Link>
          )}

          <button 
            className="mobile-menu-btn" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
