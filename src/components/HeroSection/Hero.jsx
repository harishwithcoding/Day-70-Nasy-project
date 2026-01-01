import React from "react";

const Hero = () => {
  return (
    <div className="w-full h-screen my-5 bg-[url(https://dvsy-ui.netlify.app/assets/hero-uf3nLNuc.png)] rounded-2xl bg-cover relative ">
      <h1 className=" absolute bottom-50 left-30 uppercase text-9xl font-light ">
        Design <br />
        <span className="px-40">& freedom</span>
      </h1>
      <p className="absolute bottom-30 left-70 text-[20px] text-gray-600">
        Explore Independent Style by Embracing Uniqueness <br /> with Our
        Exclusive Designer Apparel
      </p>
      <p className="absolute bottom-30 right-40 text-[20px] ">Learn More</p>
    </div>
  );
};

export default Hero;
