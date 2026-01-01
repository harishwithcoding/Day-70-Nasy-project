import React from "react";
import Designer from "./Designer";
import Collabes from "./Collabes";
import Events from "./Events";
import Blogs from "./Blogs";
import Card from "./Card";
import NavBtn from "./NavBtn";

const RightNav = () => {
  return (
    <div className="flex gap-10">
      <Designer />
      <Collabes />
      <Events />
      <Blogs />
      <Card />
      <NavBtn />
    </div>
  );
};

export default RightNav;
