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
    <section className="w-full bg-[#090B2D] py-[60px]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">

        {/* Heading */}

        <h2
          className="
            font-playfair
            text-white
            text-center
            font-semibold
            text-[36px]
            md:text-[42px]
            lg:text-[48px]
            leading-[57.6px]
          "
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
                h-[202px]
                rounded-lg
                border
                border-[#24306A]
                bg-[#11153B]
                flex
                flex-col
                items-center
                justify-center
                px-10
                text-center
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
                {item.value}
              </h3>

              <p
                className="
                  mt-5
                  font-inter
                  text-[16px]
                  leading-6
                  text-[#D6D8E5]
                "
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
              border-[#24306A]
              bg-[#11153B]
              px-10
              flex
              flex-col
              justify-center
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
                mt-5
                font-inter
                text-[16px]
                leading-6
                text-[#D6D8E5]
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
              border-[#24306A]
              bg-[#11153B]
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
              className="
                mt-8
                font-playfair
                font-bold
                text-[#5F79FF]
                text-[46px]
                leading-none
              "
            >
              4.7 Rating
            </h3>

            <p
              className="
                mt-5
                font-inter
                text-[16px]
                leading-6
                text-[#D6D8E5]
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