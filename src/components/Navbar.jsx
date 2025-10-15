import React from 'react';
import logo from '../assets/logo.webp';
import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
    <>
      <div className="Navbar">
        <img src={logo} alt="Logo" className="logo" style={{ width: '120px' }}/>
      <div className="header-menu">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/product">Product</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/signin">Sign In</Link></li>
        </ul>
      </div>
      </div>
    </>
  );
}
export default Navbar;
