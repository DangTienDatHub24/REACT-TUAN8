// src/components/HeroSection.jsx
import React from "react";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="recipe-card">
        <div className="recipe-header">
          <h2>Recipe of the day</h2>
        </div>
        <h3 className="recipe-name">Salad Caprese</h3>
        <p className="recipe-desc">
          Classic Italian Salad Caprese: ripe tomatoes, fresh mozzarella, herbs,
          olive oil, and balsamic vinegar create a refreshing dish for lunch or
          appetizer.
        </p>
        <div className="recipe-footer">
          <div className="author-info">
            <img
              src="https://via.placeholder.com/50"
              alt="author"
              className="author-img"
            />
            <span className="author-name">Salad Caprese</span>
          </div>
          <button className="btn-primary">View now →</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
