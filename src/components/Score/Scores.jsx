import React from "react";
import Score1 from "./Score1";
import Score2 from "./Score2";
import Score3 from "./Score3";
import Score4 from "./Score4";

const Scores = () => {
  return (
    <div className="flex w-full justify-around">
      <Score1 />
      <Score2 />
      <Score3/>
      <Score4/>
    </div>
  );
};

export default Scores;
