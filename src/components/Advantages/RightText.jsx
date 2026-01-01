import React from "react";
import RightTop from "./RightTop";
import RightBottom from "./RightBottom";

const RightText = () => {
  return (
    <div className=" w-[50%] flex flex-col gap-10">
      <RightTop />
      <RightBottom />
    </div>
  );
};

export default RightText;
