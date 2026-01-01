import React from "react";
import Logo from "../Navbar/Logo";
import RightNav from "../Navbar/RightNav";

const Navbar = () => {
  return (
    <div className=" w-full flex justify-between ">
      <Logo/>
      <RightNav />
    </div>
  );
};

export default Navbar;
