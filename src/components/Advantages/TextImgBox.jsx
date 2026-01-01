import React from "react";
import LeftImg from "./LeftImg";
import RightText from "./RightText";

const TextImgBox = () => {
  return (
    <div className="  flex w-full gap-10 mt-10">
      <RightText />
      <LeftImg />
    </div>
  );
};

export default TextImgBox;
