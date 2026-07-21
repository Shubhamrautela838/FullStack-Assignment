import React from "react";

const FinalCTA = () => {
  return (
    <section className="relative overflow-hidden bg-[#0E1714] py-24 lg:py-[100px]">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1B3A33_0%,#0E1714_65%)] opacity-70"></div>

      {/* Optional Vertical Light */}
      <div className="absolute left-1/2 top-0 h-40 w-[2px] -translate-x-1/2 bg-gradient-to-b from-white via-[#7ED1B2] to-transparent opacity-70"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:[128px]">

        {/* Content */}
        <div className="max-w-5xl mx-auto text-center">

          {/* Heading */}

          <h2
            className="
              font-minecrafter
              uppercase
              tracking-[2px]
              leading-[1.15]
              text-[#D8E6E0]
              text-[30px]
              sm:text-[42px]
              lg:text-[56px]
            "
          >
            READY TO BUILD YOUR NEXT
            <br />

            <span className="text-[#7ED1B2]">
              GAME-CHANGING
            </span>

            <br />

            <span className="text-[#7ED1B2]">
              EXPERIENCE?
            </span>

          </h2>

          {/* Description */}
   <p
  className="
    mt-6
    mx-auto
    text-center
    font-space
    text-[#EDFFDF]
    
    text-base
    sm:text-lg
    lg:text-[20px]
    font-light
    leading-8
  "
>
  From immersive voxel worlds to blockchain-powered ecosystems, we design
  <br className="hidden lg:block" />
   products that players don’t just use — they live in.
</p>

          {/* Buttons */}

          <div
            className="
              mt-6
              flex
              flex-col
              sm:flex-row
              items-center
              justify-center
              gap-6
            "
          >

            {/* Primary Button */}

            <button
              className="
                w-full
                sm:w-[290px]
                h-[68px]
                rounded-full
                bg-[#F5F5F0]
                text-[#0E1A17]
                font-inter
                font-medium
                text-[18px]
                transition
                duration-300
                hover:scale-105
              "
            >
              Start Your Project
            </button>

            {/* Secondary Button */}

            <button
              className="
                w-full
                sm:w-[330px]
                h-[68px]
                rounded-full
                border
                border-[#8A938E]
                text-[#F5F5F0]
                font-inter
                font-medium
                text-[18px]
                transition
                duration-300
                hover:bg-white
                hover:text-[#0E1714]
              "
            >
              View other Case Studies
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default FinalCTA;