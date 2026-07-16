
          import React from "react";
import { CircleCheck } from "lucide-react";

import carImage from "../../assets/component2Images/car.png";

const problems = [
  {
    number: "01",
    text: "Traditional games lack real ownership. Players spend thousands with no exit liquidity.",
  },
  {
    number: "02",
    text: "Closed ecosystems stifle community creativity and track creation.",
  },
];

const solutions = [
  {
    title: "NFT-Based Ownership",
    description:
      "True asset ownership in this NFT game, allowing players to trade and sell their tuned vehicles.",
  },
  {
    title: "Play-to-Earn Economy",
    description:
      "Sustainable rewards for top racers and track creators through generalized abstraction.",
  },
];

const ProblemSolution = () => {
  return (
    <section className="w-full bg-[#0E1714] border-y border-[#24302B] py-16 md:py-14 lg:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ================= LEFT SIDE ================= */}

          <div
            className="
              relative
              flex
              flex-col
              min-h-auto
              lg:min-h-[560px]
            "
          >

            {/* Problem Content */}

            <div className="pt-0 lg:pt-40">

              <h2
                className="
                  font-minecrafter
                  text-[20px]
                  sm:text-[22px]
                  lg:text-[28px]
                  tracking-[2px]
                  uppercase
                  text-[#D8E6E0]
                "
              >
                THE PROBLEM
              </h2>

              <div className="mt-8 lg:mt-10 space-y-6 lg:space-y-8">

                {problems.map((item, index) => (
                  <div
                    key={index}
                    className="flex gap-5 sm:gap-6 items-start"
                  >

                    <span
                      className="
                        min-w-[28px]
                        font-space
                        text-base
                        text-[#FF6C5B]
                      "
                    >
                      {item.number}
                    </span>

                    <p
                      className="
                        font-space
                        text-[15px]
                        sm:text-base
                        leading-7
                        lg:leading-8
                        text-[#C0C8C4]
                        max-w-full
                        lg:max-w-[520px]
                      "
                    >
                      {item.text}
                    </p>

                  </div>
                ))}

              </div>

            </div>

            {/* Car Image */}

            <div
              className="
                mt-10
                sm:mt-12
                lg:mt-0
                relative
                lg:absolute
                lg:bottom-0
                lg:left-0
                flex
                justify-center
                pointer-events-none
              "
            >

              <img
                src={carImage}
                alt="Car"
                className="
                  w-[260px]
                  sm:w-[340px]
                  md:w-[430px]
                  lg:w-[650px]
                  object-contain
                "
              />

            </div>

          </div>

          {/* ================= RIGHT SIDE ================= */}

          <div
            className="
              rounded-[24px]
              lg:rounded-[32px]
              bg-[#2F5D50]
              p-6
              sm:p-8
              lg:p-12
              shadow-[0_20px_60px_rgba(0,0,0,0.25)]
            "
          >

            <h2
              className="
                font-minecrafter
                text-[20px]
                sm:text-[22px]
                lg:text-[28px]
                tracking-[2px]
                uppercase
                text-[#A3D4C3]
              "
            >
              THE SOLUTION
            </h2>

            <div className="mt-8 lg:mt-14 space-y-8 lg:space-y-12">

              {solutions.map((item, index) => (

                <div key={index}>

                  <div className="flex items-center gap-4">

                    <CircleCheck
                      size={22}
                      className="text-[#A3D4C3] shrink-0"
                    />

                    <h3
                      className="
                        font-space
                        font-bold
                        text-[15px]
                        sm:text-base
                        tracking-[1px]
                        text-[#A3D4C3]
                      "
                    >
                      {item.title}
                    </h3>

                  </div>

                  <p
                    className="
                      mt-4
                      ml-9
                      lg:ml-10
                      max-w-full
                      lg:max-w-[470px]
                      font-space
                      text-[15px]
                      sm:text-base
                      leading-7
                      lg:leading-8
                      text-[#A3D4C3CC]
                    "
                  >
                    {item.description}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ProblemSolution;