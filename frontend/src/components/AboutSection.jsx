import React from "react";
import groupImg from "../assets/images/group.png";
import iso from "../assets/images/Subtract.png";
import vector from "../assets/images/vector.png";

const AboutSection = () => {
  return (
    <section className="w-full py-6 lg:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 lg:mb-4">

        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* LEFT SIDE */}
          <div className="w-full lg:w-[45%]">
            <div className="relative w-full max-w-[580px] mx-auto pl-2 lg:pl-4 pb-20">

              {/* Main Image */}
              <img
                src={groupImg}
                alt="Team"
                className="w-full rounded-2xl"
              />

              {/* Experience Card */}
              <div
                className="
                  absolute
                  left-0
                  bottom-0

                  w-[130px]
                  h-[110px]

                  sm:w-[160px]
                  sm:h-[130px]

                  lg:w-[180px]
                  lg:h-[150px]

                  bg-gradient-to-r
                  from-purple-600
                  to-indigo-600
                  rounded-3xl
                  text-white
                  flex
                  flex-col
                  justify-center
                  px-5
                  shadow-xl
                  z-10
                "
              >
                <h2 className="text-4xl lg:text-5xl font-bold">
                  7+
                </h2>

                <p className="text-xs lg:text-base mt-2">
                  Years of Experience
                </p>
              </div>

              {/* ISO CARD */}
              <div
                className="
                  absolute
                  right-0
                  bottom-3

                  bg-white
                  rounded-2xl
                  shadow-lg

                  px-4
                  py-4

                  sm:px-5
                  sm:py-4
                "
              >
                {/* Ribbon */}
                <div
                  className="
                    absolute
                    -top-3
                    left-1/2
                    -translate-x-1/2
                  "
                >
                  <div className="relative">

                    <img
                      src={vector}
                      alt=""
                      className="w-32 sm:w-36"
                    />

                    <p
                      className="
                        absolute
                        inset-0
                        flex
                        items-center
                        justify-center
                        text-[8px]
                        sm:text-[10px]
                        text-white
                      "
                    >
                      WE ARE CERTIFIED
                    </p>

                  </div>
                </div>

                <div className="flex items-center gap-3">

                  <img
                    src={iso}
                    alt=""
                    className="w-14 sm:w-16"
                  />

                  <div>

                    <h3 className="text-lg lg:text-xl font-bold">
                      ISO/IEC
                    </h3>

                    <p className="text-xs lg:text-sm font-semibold">
                      27001 : 2022
                    </p>

                  </div>

                </div>

              </div>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full lg:w-[55%]">

            <h1
              className="
                text-2xl md:text-3xl lg:text-4xl
                font-black
                leading-tight
                mb-5
              "
            >
              IF YOU CAN DREAM IT,
              <br />
              WE CAN BUILD IT.
            </h1>

            <p className="text-gray-700 text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed mb-3">
              <span className="font-bold text-black">
                ABHIWAN
              </span>
              , the Best Software Development Company in India,
              was established with a deep commitment to technology
              and a strong passion for innovation. Since 2018,
              Abhiwan Technology, a Leading Immersive Tech Solution
              Provider, has been delivering the Best Custom Software
              Development Services to clients across the USA, UK,
              UAE, India, and beyond.
            </p>

            <p className="text-gray-700 text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed mb-3">
              Our evaluations match the Industry's Top IT Software
              Development Company and technological enterprises,
              positioning Abhiwan Technology at the lead of
              innovation and excellence.
            </p>

            <p className="text-gray-700 text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed mb-5">
              Let's collaborate and bring the future of tech to your
              fingertips!
            </p>

            <button
              className="
                font-bold
                text-black
                text-[16px]
                hover:underline
              "
            >
              Know More About Us
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;