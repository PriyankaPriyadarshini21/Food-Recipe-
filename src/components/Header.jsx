import React, { useState, useEffect } from 'react';
import { FaBars, FaSearch, FaTimes } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userName, setUserName] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem('token');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.name) {
      setUserName(user.name);
    }
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  if (!isAuthenticated) {
    return null;
  }

  const navLinkStyle = {
    textDecoration: 'none',
    color: '#333',
    fontWeight: '500',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    transition: 'all 0.3s ease'
  };

  const activeNavLinkStyle = {
    ...navLinkStyle,
    color: '#4caf50',
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    fontWeight: '600'
  };

  const mobileMenuStyle = {
    position: 'fixed',
    top: 0,
    left: isMenuOpen ? 0 : '-100%',
    width: '250px',
    height: '100vh',
    backgroundColor: 'white',
    padding: '80px 20px 20px',
    transition: 'all 0.3s ease-in-out',
    boxShadow: '2px 0 4px rgba(0, 0, 0, 0.1)',
    zIndex: 1000
  };

  return (
    <header className="d-flex align-items-center justify-content-between px-4 py-2 shadow-sm bg-white position-fixed w-100" style={{ height: '70px', zIndex: 1000 }}>
      {/* Logo + Menu + User Greeting */}
      <div className="d-flex align-items-center gap-3">
        <FaBars 
          className="fs-4 d-md-none" 
          role="button" 
          onClick={toggleMenu}
          style={{ cursor: 'pointer', zIndex: 1001 }}
        />
        <div className="d-flex align-items-center gap-3">
          <Link to="/home">
            <img
              src="/assets/Cookpal 1.svg"
              alt="Cookpal"
              style={{ height: '30px' }}
            />
          </Link>
          <div className="d-none d-md-flex align-items-center gap-2">
            <img
              src="/assets/Profile.svg"
              alt="User Avatar"
              className="rounded-circle"
              style={{ width: '35px', height: '35px' }}
            />
            <span style={{ 
              color: '#333', 
              fontWeight: '500',
              fontSize: '1.1rem'
            }}>
              Hello, {userName}
            </span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div
        className="d-flex align-items-center flex-grow-1 mx-4"
        style={{
          maxWidth: '600px',
          border: '1px solid #ccc',
          borderRadius: '5px',
          overflow: 'hidden'
        }}
      >
        <select className="form-select border-0 bg-light" style={{ width: '150px' }}>
          <option>All Categories</option>
          <option>Veg</option>
          <option>Non-Veg</option>
        </select>
        <input
          type="text"
          className="form-control border-0"
          placeholder="Search for recipes..."
        />
        <button
          className="btn"
          style={{ backgroundColor: '#4caf50', color: 'white', padding: '8px 16px' }}
        >
          <FaSearch />
        </button>
      </div>

      {/* Web Navigation */}
      <div className="d-none d-md-flex align-items-center gap-4">
        <Link 
          to="/home" 
          style={isActive('/home') ? activeNavLinkStyle : navLinkStyle}
        >
          Home
        </Link>
        <Link 
          to="/explore" 
          style={isActive('/explore') ? activeNavLinkStyle : navLinkStyle}
        >
          Explore
        </Link>
        <Link 
          to="/help" 
          style={isActive('/help') ? activeNavLinkStyle : navLinkStyle}
        >
          Help
        </Link>
        <button 
          onClick={handleLogout}
          className="btn btn-outline-danger btn-sm"
        >
          Logout
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav 
        className="d-md-none"
        style={mobileMenuStyle}
      >
        <FaTimes 
          className="position-absolute" 
          onClick={toggleMenu}
          style={{ 
            cursor: 'pointer',
            top: '20px',
            right: '20px',
            fontSize: '1.5rem'
          }}
        />
        <div className="d-flex flex-column w-100">
          <div className="d-flex align-items-center gap-2 mb-4">
            <img
              src="/assets/Profile.svg"
              alt="User Avatar"
              className="rounded-circle"
              style={{ width: '35px', height: '35px' }}
            />
            <span style={{ 
              color: '#333', 
              fontWeight: '500',
              fontSize: '1.1rem'
            }}>
              Hello, {userName}
            </span>
          </div>
          <Link 
            to="/home" 
            style={isActive('/home') ? activeNavLinkStyle : navLinkStyle}
            className="mb-3"
          >
            Home
          </Link>
          <Link 
            to="/explore" 
            style={isActive('/explore') ? activeNavLinkStyle : navLinkStyle}
            className="mb-3"
          >
            Explore
          </Link>
          <Link 
            to="/help" 
            style={isActive('/help') ? activeNavLinkStyle : navLinkStyle}
            className="mb-3"
          >
            Help
          </Link>
          <button
            onClick={handleLogout}
            className="btn btn-outline-danger btn-sm mt-3"
          >
            Logout
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
