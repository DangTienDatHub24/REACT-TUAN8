
import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import RecipeOfTheDay from "../components/RecipeOfTheDay";
import Footer from "../components/Footer";
import "../styles.css"; 

const Home = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <main>
        <RecipeOfTheDay />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
