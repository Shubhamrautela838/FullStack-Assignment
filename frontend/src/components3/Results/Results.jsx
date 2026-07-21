import React from "react";

const stats = [
  {
    value: "10K+",
    label: "DOWNLOADS",
  },
  {
    value: "40+",
    label: "COUNTRIES' PLAYERS",
  },
  {
    value: "$1.3M+",
    label: "TRADING VOL",
  },
  {
    value: "4.8★",
    label: "APP RATING",
  },
];

const Results = () => {
  return (
    <section className="w-full bg-[#0E1714] border-t border-[#24302B] py-20 lg:pt-24 lg:pb-[89px]">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-[183px]">

        {/* Heading */}

        <h2
          className="
            text-center
            font-minecrafter
            text-[24px]
            sm:text-[28px]
            lg:text-[32px]
            tracking-[1.6px]
            uppercase
            text-[#C0C8C4]
          "
        >
          RESULTS THAT SPOKE VOLUMES
        </h2>

        {/* Cards */}
        <div className="mt-16 lg:px-20">
        <div
          className="
            
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-[34px]
          "
        >
          {stats.map((item, index) => (
            <div
              key={index}
              className="
                bg-[#283733]
                border
                border-[#78B49626]
                rounded-2xl
                h-[226px]
                flex
                items-center
                justify-center
                px-6
                transition-all
                duration-300
                hover:border-[#7ED1B255]
                hover:-translate-y-1
              "
            >
              <div className="w-full">

                {/* Number */}

                <h3
                  className="
                    font-space
                    font-bold
                    text-[42px]
                    lg:text-[48px]
                    leading-none
                    text-[#7ED1B2]
                    drop-shadow-[0_0_15px_rgba(126,209,178,0.30)]
                  "
                >
                  {item.value}
                </h3>

                {/* Label */}

                <p
                  className="
                    mt-3
                    font-space
                    text-[14px]
                    uppercase
                    tracking-[1.4px]
                    text-[#8A938E]
                  "
                >
                  {item.label}
                </p>

              </div>
            </div>
          ))}
          </div>
        </div>

      </div>

    </section>
  );
};

export default Results;