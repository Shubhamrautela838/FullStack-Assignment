import React from "react";
import { FaStar, FaRegStar } from "react-icons/fa";

const stats = [
  {
    value: "55%",
    title: "Increase in Engagement",
  },
  {
    value: "50%",
    title: "Higher Session Time",
  },
  {
    value: "40%",
    title: "Better Understanding",
  },
];

const QuantifiableImpact = () => {
  return (
    <section className="w-full bg-[#080B27] py-[60px]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* Heading */}

        <h2
         className="font-playfair text-[48px] font-semibold leading-[57.6px] tracking-normal text-center text-white"
        >
          Quantifiable Impact
        </h2>

        {/* Cards */}

        <div
          className="
            mt-16
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-8
          "
        >

          {/* Top Three Cards */}

          {stats.map((item, index) => (
            <div
              key={index}
              className="
w-full
max-w-[432px]
min-h-[202px]
rounded-lg
border
bg-[#0D112C]
p-6
md:p-10
backdrop-blur-[20px]
col-span-1
[border-image:linear-gradient(90deg,rgba(255,255,255,0.1)_0%,rgba(91,124,255,0.3)_100%)_1]
 flex
              flex-col
              items-center
              justify-center
"
            >
              <h3
               className="font-playfair text-[60px] font-bold leading-none text-center text-[#617FFF]"
              >
                {item.value}
              </h3>

              <p
               className="mt-4 font-inter text-base font-normal leading-6 text-center text-[#C5C5D9]"
              >
                {item.title}
              </p>
            </div>
          ))}

          {/* Bottom Left Big Card */}

         <div
  className="
    xl:col-span-2
    h-[229px]
    rounded-lg
    border
    px-10
    flex
    flex-col
    justify-center
    items-center
    text-center
    lg:items-start
    lg:text-left
    bg-[#0D112C]
    [border-image:linear-gradient(90deg,rgba(255,255,255,0.1)_0%,rgba(91,124,255,0.3)_100%)_1]
    backdrop-blur-[20px]
  "
>
            <h3
              className="
                font-playfair
                font-bold
                text-[#5F79FF]
                text-[60px]
                leading-none
              "
            >
              80%
            </h3>

            <p
              className="
                mt-4
               font-inter text-base font-normal leading-6  text-[#C5C5D9]
              "
            >
              Users Preferred VR over Traditional Models
            </p>
          </div>

          {/* Bottom Right Card */}

          <div
            className="
              h-[229px]
              rounded-lg
              border
             bg-[#0D112C]
              [border-image:linear-gradient(90deg,rgba(255,255,255,0.1)_0%,rgba(91,124,255,0.3)_100%)_1]
              backdrop-blur-[20px]
              flex
              flex-col
              items-center
              justify-center
              px-10
              text-center
            "
          >

            <div className="flex gap-1 text-[#A9B8FF] text-xl">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStar />
            </div>

            <h3
              
               
                className=" mt-8 font-playfair text-[36px] font-bold leading-none tracking-normal text-center text-[#617FFF]"
              
            >
              4.7 Rating
            </h3>

            <p
              className="
               mt-4 font-inter text-base font-normal leading-6 text-center text-[#C5C5D9]
              "
            >
              UX Satisfaction Score
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default QuantifiableImpact;