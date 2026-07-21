import React from "react";

import leftImage from "../../assets/component2Images/car.gif";
import topImage from "../../assets/component2Images/story1.png";
import bottomImage from "../../assets/component2Images/story2.png";

const StoryGallery = () => {
  return (
    <section className="w-full bg-[#0E1714] py-16 lg:py-[93px]">

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[48px]">

        {/* Main Two Column Layout */}

      <div
  className="
    grid
    grid-cols-1
    lg:grid-cols-[1.55fr_1fr]
    gap-10
    lg:gap-[53px]
    items-start
  "
>

          {/* ================= LEFT COLUMN ================= */}

          <div>

            {/* Heading */}

            <div className="max-w-[678px]">

              <h2
                className="
                  font-minecrafter
                  text-[#D8E6E0]
                  uppercase
                  tracking-[2px]
                  text-[28px]
                  sm:text-[38px]
                  lg:text-[48px]
                  leading-[1.15]
                "
              >
                EVERY CAR IS A STORY
              </h2>

              <p
                className="
                  mt-2
                  max-w-[672px]
                  font-space
                  text-[#C0C8C4]
                  text-[15px]
                  sm:text-[16px]
                  leading-7
                "
              >
                In Voxel Games, cars aren't just assets. They're characters.
              </p>

            </div>

            {/* Large Preview Image */}

            <div className="mt-2 lg:mt-3">

              <img
                src={leftImage}
                alt="Game Story"
                className="
                  w-full
                  
                  h-[260px]
                  sm:h-[420px]
                  lg:h-[558px]
                  rounded-[24px]
                  object-cover
                "
              />

            </div>

          </div>

          {/* ================= RIGHT COLUMN ================= */}

          <div
            className="
              flex
              flex-col
              gap-9
            "
          >
                        {/* Top Image */}

            <div>

            <img
  src={topImage}
  alt="Garage"
  className="
    w-full
    
    h-[220px]
    sm:h-[280px]
    lg:h-[336px]
    rounded-[24px]
    object-cover
  "
/>
            </div>

            {/* Bottom Image */}

            <div>

              <img
  src={topImage}
  alt="Garage"
  className="
    w-full
   
    h-[220px]
    sm:h-[280px]
    lg:h-[336px]
    rounded-[24px]
    object-cover
  "
/>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default StoryGallery;