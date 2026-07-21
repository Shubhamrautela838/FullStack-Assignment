import React from "react";

import showcase1 from "../../assets/component2Images/showcase1.png";
import showcase2 from "../../assets/component2Images/showcase2.png";
import showcase3 from "../../assets/component2Images/showcase3.png";
import showcase4 from "../../assets/component2Images/showcase4.png";

const showcaseImages = [
  showcase1,
  showcase2,
  showcase3,
  showcase4,
];

const WorldShowcase = () => {
  return (
    <section className="w-full bg-[#0E1714] py-20 lg:pt-[84px] lg:pb-[96px]">

      {/* Main Container */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-[65px]">

        {/* Heading */}

        <div className="text-center">

          <h2
            className="
              font-minecrafter
              text-3xl
              sm:text-4xl
              lg:text-[36px]
              tracking-[2px]
              uppercase
              text-[#D8E6E0]
            "
          >
            WORLD SHOWCASE
          </h2>

        </div>

        {/* Images */}
       <div className="mt-[61px] px-6 lg:px-8">
        <div className=" grid grid-cols-1 sm:grid-cols-2 gap-[60px]">

          {showcaseImages.map((image, index) => (

            <div
              key={index}
              className="
              
                overflow-hidden
                rounded-[30px]
                border
                border-[#24302B]
                bg-[#16221F]
                transition-all
                duration-300
                hover:scale-[1.02]
              "
            >
   


              <img
                src={image}
                alt={`World Showcase ${index + 1}`}
                className="
                  w-full
                  h-[260px]
                  sm:h-[320px]
                  lg:h-[466px]
                  object-cover
                "
              />

            </div>
           

          ))}

        </div>
        </div>

      </div>

    </section>
  );
};

export default WorldShowcase;