import React from "react";

import m1 from "../../assets/Award/1.png";
import m2 from "../../assets/Award/2.png";
import m3 from "../../assets/Award/3.png";
import m4 from "../../assets/Award/4.png";
import m5 from "../../assets/Award/5.png";
import m6 from "../../assets/Award/6.png";
import m7 from "../../assets/Award/7.png";

const Award = () => {
  const images = [m1, m2, m3, m4, m5, m6, m7];

  return (
    <section className="w-full bg-[#0B0A2A]">
      <div className="w-full py-10 md:py-14">
        {/* Heading */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-10">
          <h1
            className="text-center font-bold uppercase whitespace-nowrap 
                       text-[18px] sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl
                       tracking-tight leading-tight md:leading-[60px] text-white"
          >
            CERTIFIED.

            <span
              className="
                mx-1
                text-white
                md:text-transparent
                md:[-webkit-text-fill-color:transparent]
                md:[-webkit-text-stroke:1px_white]
              "
            >
              RECOGNIZED
            </span>

            .TRUSTED
          </h1>
        </div>

        {/* Awards Row */}
        <div className="w-full bg-[#080821] py-5 mt-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-10">
            {images.map((image, index) => (
              <div
                key={index}
                className="flex items-center justify-center w-[90px] sm:w-[110px] md:w-[120px] lg:w-[130px] h-24 sm:h-28"
              >
                <img
                  src={image}
                  alt={`award-${index}`}
                  className="w-full h-20 sm:h-24 md:h-28 object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Award;
