import React from "react";
import LeftImg from "./LeftImg";
import RightText from "./RightText";

const ImgTextBox = () => {
  return (
    <div className="  flex w-full gap-10 mt-10">
      <LeftImg />
      <RightText />
    </div>
  );
};

export default ImgTextBox;
