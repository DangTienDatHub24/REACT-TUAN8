// src/components/Navbar.jsx
import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Chefify</div>
      <div className="search-box">
        <input type="text" placeholder="What would you like to cook?" />
      </div>
      <ul className="nav-links">
        <li>What to cook</li>
        <li>Recipes</li>
        <li>Ingredients</li>
        <li>Occasions</li>
        <li>About Us</li>
      </ul>
     <div className="nav-actions">
  <button className="btn-secondary">Login</button>
  <button className="btn-primary">Subscribe</button>
</div>

    </nav>
  );
};

export default Navbar;
