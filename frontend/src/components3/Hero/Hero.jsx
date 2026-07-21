import React from "react";

import heroBg from "../../assets/component2Images/hero-bg.png"; // Background Image
import logo from "../../assets/component2Images/UE.png"; // Logo

const Hero = () => {
  return (
    <section
      className="relative w-full min-h-[860px] bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/45"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 pt-20 lg:pt-24">

        {/* Logo */}
        <img
          src={logo}
          alt="Logo"
          className="mt-4 w-14 h-14 lg:w-[65px] lg:h-[65px]"
        />

        {/* Left Content */}
        <div className="mt-6 max-w-[673px]">

          {/* Heading + Subheading */}
          <div>

            <h1
              className="
                font-minecrafter
                text-[#F5F5F5]
                text-[36px]
                sm:text-[46px]
                lg:text-[60px]
                leading-tight
              "
            >
              VOXEL RACING GAME
            </h1>

            <h2
              className="
                mt-4
                font-space
                font-medium
                text-white
                text-[18px]
                lg:text-[22px]
              "
            >
              A Blockchain-Powered Metaverse Racing Experience
            </h2>

          </div>

          {/* Paragraph */}

         <div
  className="
    mt-6
    w-full
    lg:w-[500px]
    text-[#D6EED9]
    font-space
    text-[16px]
    lg:text-[18px]
    leading-7
  "
>
            <p>
              Voxel Games is a blockchain-based racing adventure developed
              through advanced blockchain game development practices that
              blends fast-paced gameplay with ownership-driven mechanics.
            

           
              Unlike traditional racing games, it introduces a play-to-own
              ecosystem, where every car, track, and upgrade becomes a valuable
              digital asset.
            </p>

            <p className="mt-4">
              Developed by Abhiwan, the goal was to create a metaverse racing
              experience that combines:
            </p>

            <ul className="mt-2 list-disc ml-6 space-y-0">
              <li>Immersive voxel-style 3D environments</li>
              <li>NFT-powered vehicle ownership</li>
              <li>Community-driven gameplay</li>
            </ul>

          </div>

          {/* Button */}

          <div className="mt-2">

            <button
              className="
                w-full
                sm:w-[298px]
                h-[54px]
                rounded-xl
                border
                border-white/20
                bg-[#A0D1C04D]
                backdrop-blur-xl
                font-space
                font-medium
                text-white
                text-[14px]
                tracking-[1.4px]
                uppercase
                transition
                hover:bg-[#A0D1C066]
              "
            >
              Explore Case Study
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;