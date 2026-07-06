import React from "react";
import GridText from "../GridText";
import Grid from "../Grid";

const SecondSection = () => {
  return (
    <div className="relative h-[140vh] md:h-[150vh] overflow-hidden pt-14">

      <Grid />

      {/* Blue Overlay */}
      <div className="absolute inset-0 bg-blue-900/20 pointer-events-none"></div>

      <GridText />

      {/* Top Curve */}
      <div className="absolute top-14 left-0 w-full z-30">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-20"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 L1440,0 L1440,40 C1080,120 360,120 0,40 Z"
            fill="white"
          />
        </svg>
      </div>

      {/* Bottom Curve */}
      <div className="absolute bottom-0 left-0 w-full z-30">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-20"
          preserveAspectRatio="none"
        >
          <path
            d="M0,80 C360,0 1080,0 1440,80 L1440,120 L0,120 Z"
            fill="white"
          />
        </svg>
      </div>

    </div>
  );
};

export default SecondSection;