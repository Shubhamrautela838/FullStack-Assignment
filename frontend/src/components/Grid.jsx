import React from "react";
import img1 from "../assets/grid/img1.png";
import img2 from "../assets/grid/img2.png";
import img3 from "../assets/grid/img3.png";
import img4 from "../assets/grid/img4.png";
import img5 from "../assets/grid/img5.png";

const Grid = () => {
  const images = [img1, img2, img3, img4, img5];

  return (
    <div className="w-full h-full flex flex-col gap-2 p-2 overflow-hidden">

      {[...Array(8)].map((_, rowIndex) => (
        <div
          key={rowIndex}
          className="flex-1 min-h-0 overflow-hidden"
        >
          <div className="flex gap-2 w-max h-full scroll-left">

            {[...Array(6)].map((_, colIndex) => (
              <img
                key={colIndex}
                src={images[(rowIndex + colIndex) % images.length]}
                alt=""
                className="
                  h-full
                  w-48
                  sm:w-56
                  md:w-64
                  lg:w-72
                  object-cover
                  rounded-lg
                  flex-shrink-0
                "
              />
            ))}

            {/* Duplicate for infinite animation */}
            {[...Array(6)].map((_, colIndex) => (
              <img
                key={`dup-${colIndex}`}
                src={images[(rowIndex + colIndex) % images.length]}
                alt=""
                className="
                  h-full
                  w-48
                  sm:w-56
                  md:w-64
                  lg:w-72
                  object-cover
                  rounded-lg
                  flex-shrink-0
                "
              />
            ))}

          </div>
        </div>
      ))}

    </div>
  );
};

export default Grid;   




