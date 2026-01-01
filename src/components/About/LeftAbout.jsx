import React from "react";

const LeftAbout = () => {
  return (
    <div className="w-[50%] bg-[#222222] p-10 flex flex-col gap-10 rounded-3xl">
      <h4 className="text-2xl uppercase">About us</h4>
      <p className="text-7xl">WHERE FASHION MEETS FREEDOM</p>
      <div className="para flex w-full gap-10">
        <p className="text-gray-400">
          We believe that fashion should be an expression of individuality. We
          encourage creativity and originality in every item we we offer,
          presenting customers with exclusive collections from Independent
          designers. With a commitement to fostering a community of creativity
          and innovation,
        </p>
        <p className="text-gray-400">
          we strive to connect designers with fashion enthusiasts who appreciate
          the artistry individuality behind each piece. Driven by our dedication
          to authenticity, we curate each collection with a keen eye for unique
          designs that inspire confidence and self-expression.
        </p>
      </div>
    </div>
  );
};

export default LeftAbout;
