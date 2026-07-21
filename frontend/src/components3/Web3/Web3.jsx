import React from "react";

const steps = [
  {
    number: "01",
    title: "Login",
    description: "Sign in with email. No seed phrase required.",
  },
  {
    number: "02",
    title: "Race",
    description: "Compete in high-stakes matches instantly.",
  },
  {
    number: "03",
    title: "Win",
    description: "Rewards sent directly to your in-game vault.",
  },
  {
    number: "04",
    title: "Own",
    description: "Export assets as NFTs whenever you choose.",
  },
];

const Web3 = () => {
  return (
    <section className="w-full bg-[#0E1714] border-t border-[#24302B] py-20 lg:py-[128px]">

      {/* Main Container */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

        {/* Heading */}

        <div className="text-center">

          <h2
            className="
              font-minecrafter
              text-3xl
              sm:text-4xl
              lg:text-[48px]
              tracking-[2px]
              uppercase
              text-[#D8E6E0]
            "
          >
            WEB3 WITHOUT COMPLEXITY
          </h2>

        </div>

        {/* Cards */}

        <div
          className="
            mt-16
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-4
          "
        >

          {steps.map((step, index) => (

            <div
              key={index}
              className="
                bg-[#16221F]
                border
                border-[#FFFFFF0D]
                rounded-2xl
                p-8
                text-center
                transition-all
                duration-300
                hover:border-[#2F5D50]
                hover:-translate-y-1
              "
            >

              {/* Number */}

              <h3
                className="
                  font-space
                  font-bold
                  text-[42px]
                  leading-none
                  text-[#A0D1C0]
                "
              >
                {step.number}
              </h3>

              {/* Title */}

              <h4
                className="
                  mt-4
                  font-space
                  font-bold
                  text-[22px]
                  text-white
                "
              >
                {step.title}
              </h4>

              {/* Description */}

              <p
                className="
                  mt-4
                  text-base
                  leading-8
                  text-[#C0C8C4]
                "
              >
                {step.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Web3;