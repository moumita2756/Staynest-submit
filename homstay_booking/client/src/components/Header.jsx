
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SearchContext } from '../contexts/SearchContext';
import logo from '../assets/log.png';

const Header = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const logoutHandler = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const { searchTerm, setSearchTerm } = useContext(SearchContext);

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark px-4 py-3"
      style={{ backgroundColor: '	#2C3E50' }} // 🎨 Custom color
    >

      <div className="container-fluid">



        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img
            src={logo}
            alt="StayNest Logo"
            style={{ height: '45px', width: 'auto', marginRight: '10px' }}
          />
          <span
            style={{
              fontSize: '1.8rem',
              fontWeight: 'bold',
              color: '#FF6B35', // 💙 Your custom color
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
            }}
          >
            StayNest
          </span>

        </Link>


        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible content */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {!token ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/register">Register</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/login">Login</Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/home">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/about">About</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/contact">Contact</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/dashboard">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <Link to="/bookings" className="btn btn-secondary mx-2">My Bookings</Link>
                </li>
                <li className="nav-item">
                  <button className="btn btn-danger" onClick={logoutHandler}>Logout</button>
                </li>
              </>
            )}
          </ul>

          {/* Search bar only visible if token exists */}
          {token && (
            <form className="d-flex" role="search" onSubmit={(e) => e.preventDefault()}>
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search homestays"
                aria-label="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="btn btn-outline-success" type="submit">Search</button>
            </form>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;
