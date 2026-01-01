import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/HeroSection/Hero";
import Cards from "./components/Cards/Cards";
import Scores from "./components/Score/Scores";
import About from "./components/About/About";
import Advantages from "./components/Advantages/Advantages";

const App = () => {
  return (
    <div className="bg-black px-10 py-5 text-white w-full ">
      <Navbar />
      <Hero />
      <Cards />
      <Scores />
      <About />
      <Advantages />
    </div>
  );
};

export default App;
