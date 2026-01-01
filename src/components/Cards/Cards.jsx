import React from "react";
import Card1 from "./Card1";
import Card2 from "./Card2";
import Card3 from "./Card3";
import Card4 from "./Card4";

const Cards = () => {
  return (
    <div className=" flex w-[100% ] gap-10">
      <Card1 />
      <Card2 />
      <Card3 />
      <Card4 />
    </div>
  );
};

export default Cards;
