import React from "react";
import LeftAbout from "./LeftAbout";
import RightAbout from "./RightAbout.jsx";

const About = () => {
  return (
    <div className="w-full flex gap-10">
      <LeftAbout />
      <RightAbout />
    </div>
  );
};

export default About;
