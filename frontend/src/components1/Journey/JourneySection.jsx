import React from "react";

import img1 from "../../assets/component1Images/j1.png";
import img2 from "../../assets/component1Images/j2.png";
import img3 from "../../assets/component1Images/j3.gif";
import img4 from "../../assets/component1Images/j4.png";

const journeyData = [
  {
    step: "01",
    title: "Concept & Planning",
    description:
      "Defining the architectural vision and spatial goals.",
    image: img1,
  },
  {
    step: "02",
    title: "3D Creation",
    description:
      "Transforming blueprints into high-fidelity models.",
    image: img2,
  },
  {
    step: "03",
    title: "Optimization",
    description:
      "Ensuring high performance and visual fidelity.",
    image: img3,
  },
  {
    step: "04",
    title: "VR Integration & Final Launch",
    description:
      "Developing the interactive spatial experience.",
    image: img4,
  },
];

const JourneySection = () => {
  return (
   

    <section className="w-full bg-[#1D213A] py-20 lg:py-[78px]">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">

        {/* Heading */}

        <div className="flex justify-center mb-16">

          <h2
            className="
              font-playfair
              text-white
              text-[36px]
              md:text-[42px]
              lg:text-[48px]
              font-semibold
              leading-[57.6px]
              text-center
            "
          >
            The Journey
          </h2>

        </div>

        {/* Desktop */}

        <div className="hidden lg:block relative lg:ml-8 px-20">

          {/* Timeline */}

          <div
            className="
              absolute
              left-[7.8%]
              top-[36px]
              bottom-[36px]
              w-[4px]
              bg-[#5FAEFF]
              rounded-full
            "
          />

          <div className="space-y-12">
                      {journeyData.map((item, index) => (
            <div
              key={item.step}
              className="relative h-[308px] flex items-center"
            >
              {/* Timeline Circle */}

              <div
                className="
                  absolute
                  left-0
                  top-1/2
                  -translate-y-1/2
                  z-20
                "
              >
                <div
                  className="
                    w-[72px]
                    h-[72px]
                    rounded-full
                    border
                    border-[#5FAEFF]
                    bg-[#090B2D]
                    flex
                    items-center
                    justify-center
                    font-inter
                    text-[22px]
                    font-medium
                    text-[#5FAEFF]
                  "
                >
                  {item.step}
                </div>
              </div>

              {/* Content */}

              <div
                className="
                  ml-[108px]
                  w-full
                  flex
                  items-center
                  
                  gap-18
                "
              >
                {/* Card */}

                <div
                  className="
                    w-[440px]
                    h-[162px]
                    rounded-2xl
                    border
                    border-[#3B4678]
                    bg-[#0F1436]
                    p-8
                    flex
                    flex-col
                    justify-center
                    flex-shrink-0
                  "
                >
                  {/* Step */}

                  <span
                    className="
                      font-inter
                      text-[16px]
                      leading-[24px]
                      text-[#8FA9FF]
                    "
                  >
                    Step {item.step}
                  </span>

                  {/* Title */}

                  <h3
                    className="
                      mt-2
                      font-playfair
                      font-normal
                      text-[24px]
                      leading-[32px]
                      text-white
                    "
                  >
                    {item.title}
                  </h3>

                  {/* Description */}

                  <p
                    className="
                      mt-4
                      w-[300px]
                      font-inter
                      text-[16px]
                      leading-[24px]
                      text-[#D2D7EA]
                    "
                  >
                    {item.description}
                  </p>
                </div>

                {/* Image */}

                <div
                  className="
                    w-[604px]
                    h-[308px]
                    rounded-xl
                    overflow-hidden
                    border
                    border-[#3B4678]
                    flex-shrink-0
                  "
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="
                      w-full
                      h-full
                      object-cover
                    "
                  />
                </div>
              </div>
            </div>
          ))}
                  </div>
                  </div>

        {/* ==========================
            Mobile / Tablet Layout
        =========================== */}

        <div className="lg:hidden relative">

          {/* Vertical Line */}

          <div className="absolute left-5 top-8 bottom-8 w-[2px] bg-[#5FAEFF]" />

          <div className="space-y-12">

            {journeyData.map((item) => (

              <div
                key={item.step}
                className="relative pl-16"
              >

                {/* Number */}

                <div
                  className="
                    absolute
                    left-0
                    top-3
                    w-10
                    h-10
                    rounded-full
                    border
                    border-[#5FAEFF]
                    bg-[#090B2D]
                    flex
                    items-center
                    justify-center
                    text-[#5FAEFF]
                    font-semibold
                    text-[16px]
                  "
                >
                  {item.step}
                </div>

                {/* Card */}

                <div
                  className="
                    rounded-2xl
                    border
                    border-[#3B4678]
                    bg-[#0F1436]
                    p-6
                  "
                >

                  <span
                    className="
                      font-inter
                      text-[#8FA9FF]
                      text-[15px]
                    "
                  >
                    Step {item.step}
                  </span>

                  <h3
                    className="
                      mt-2
                      font-playfair
                      text-white
                      text-[24px]
                      leading-[32px]
                      font-normal
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-4
                      max-w-[300px]
                      font-inter
                      text-[16px]
                      leading-[24px]
                      text-[#D2D7EA]
                    "
                  >
                    {item.description}
                  </p>

                </div>

                {/* Image */}

                <div
                  className="
                    mt-5
                    overflow-hidden
                    rounded-xl
                    border
                    border-[#3B4678]
                  "
                >

                  <img
                    src={item.image}
                    alt={item.title}
                    className="
                      w-full
                      h-[220px]
                      sm:h-[280px]
                      object-cover
                    "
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