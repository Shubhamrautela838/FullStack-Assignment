import React from "react";

import journey1 from "../../assets/component1Images/j1.png";
import journey2 from "../../assets/component1Images/j2.png";
import journey3 from "../../assets/component1Images/j3.gif";
import journey4 from "../../assets/component1Images/j4.png";


const journeyData = [
  {
    step: "01",
    title: "Concept & Planning",
    description:
      "Defining the architectural vision and spatial goals.",
    image: journey1,
  },
  {
    step: "02",
    title: "3D Creation",
    description:
      "Transforming blueprints into high-fidelity models.",
    image: journey2,
  },
  {
    step: "03",
    title: "Optimization",
    description:
      "Ensuring high performance and visual fidelity.",
    image: journey3,
  },
  {
    step: "04",
    title: "VR Integration and Final Launch",
    description:
      "Developing the interactive spatial experience.",
    image: journey4,
  },
];

const JourneySection = () => {
  return (
    <section className="w-full bg-[#1D213A] py-16 md:py-18 lg:pt-[78px] lg:pb-[144px]">

      {/* Main Container */}
     <div className="max-w-[1670px] mx-auto px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-[115px]">

        {/* Heading */}
        <h2 className="text-white text-center text-4xl md:text-5xl lg:text-6xl font-semibold mb-14
md:mb-16
lg:mb-20">
          The Journey
        </h2>

        {/* Timeline Container */}
        <div className="relative flex flex-col items-center">

          {/* Vertical Line */}
   

          {/* Timeline Items */}
  <div className="relative space-y-12 md:space-y-16 lg:space-y-[49px]">

  {/* Vertical Line */}
  <div
    className="
      hidden
      lg:block
      absolute
      top-0
      bottom-0
      left-[42px]
      w-[2px]
      bg-[#6FC4FF]
    "
  ></div>

            {journeyData.map((item, index) => (

              <div
                key={index}
             className="
flex
flex-col
lg:flex-row
items-center
justify-center
w-full
gap-1
md:gap-10
lg:gap-[49px]
"
              >

                {/* Timeline Circle */}
                <div className="hidden lg:flex w-[84px] justify-center relative z-10">

                  <div
                    className="
                    w-14
                    h-14
                    rounded-full
                    border
                    bg-[#1B1F2B]
                    border-[0.96px]
                      border-[#8DC8FF]
                     shadow-[0px_0px_19.2px_0px_#33B1FF33]
                    flex
                    items-center
                    justify-center
                    text-[#8CCFFF]
                    text-2xl
                    font-semibold
                  "
                  >
                    {item.step}
                  </div>

                </div>

                {/* Card */}
                <div
                 className="
w-full
max-w-[440px]
lg:flex-[0_1_440px]
min-h-[162px]
bg-[#2D3148]
border
border-[#454B6A]
rounded-2xl
p-5
sm:p-6
lg:p-8
flex
flex-col
justify-center


"
                >

                  {/* Step */}
                  <div className="w-full mb-3">
                    <p className="
  font-inter
  font-normal
  text-[16px]
  leading-[24px]
  tracking-[0px]
  align-middle
  text-[#BBC3FF]
">
                      Step {item.step}
                    </p>
                  </div>

                  {/* Title */}
                  <div className="w-full mb-2">
                   <h3 className=" font-playfair
  font-normal
  text-[24px]
  leading-[32px]
  tracking-normal
  align-middle
  text-white">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <div className="w-full mt-2">
                    <p     className="
  font-inter
  font-normal
  text-[16px]
  leading-[24px]
  tracking-normal
  align-middle
  text-[#C5C5D9]
">

                      {item.description}
                    </p>
                  </div>

                </div>

                {/* Image */}
                <div
                className="
w-full
max-w-[604px]
lg:flex-[1_1_604px]
h-[220px]
sm:h-[240px]
md:h-[270px]
lg:h-[308px]
rounded-xl
overflow-hidden
border
border-[#4A4F70]
"
                >

                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default JourneySection;