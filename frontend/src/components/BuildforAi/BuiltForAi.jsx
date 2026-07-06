import React from "react";
import AI from "../../assets/images/Ai.mp4";

const BuiltForAI = () => {
  return (
    <section className="w-full bg-white overflow-hidden">
      <div
        className="
          w-full
          max-w-7xl
          mx-auto
          bg-[#0B0A2A]
          px-4
          sm:px-6
          lg:px-12
          py-10
          lg:py-0
          flex
          flex-col
          lg:flex-row
          items-center
          justify-between
          gap-10
          rounded-tr-[80px]
          lg:rounded-tr-[200px]
          min-h-auto
          lg:h-[500px]
        "
      >
        {/* Left Content */}
        <div className="flex-1 text-white">

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[100%]">
            BUILT FOR{" "}
            <span className="bg-gradient-to-r
              from-violet-900
              to-blue-500 bg-clip-text text-transparent">
              THE AI ERA
            </span>
          </h1>

          <div className="mt-5 space-y-4 max-w-2xl">

            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              Built for the AI-driven future, Abhiwan Technology excels in
              delivering intelligent, immersive digital solutions. As a trusted
              Software Development Company, we integrate AI with Gaming,
              Immersive Tech, and Web3 to create intelligent, scalable product
              experiences.
            </p>

            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              From custom platforms to next-gen experiences, our skilled teams
              design secure, high-performance systems.
            </p>

            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              As the Best Software Development Company in India, we design
              immersive solutions across Gaming, XR, AI, and enterprise
              platforms that are built to scale, adapt, and lead.
            </p>

          </div>

          <button
            className="
            leading-[100%]
            
              mt-6
              px-6
              py-3
              rounded-full
              bg-gradient-to-r
              from-violet-700
              to-blue-600
              text-white
              text-sm
              md:text-base
              font-medium
            "
          >
            Let’s Build Smarter →
          </button>

        </div>

        {/* Right Video */}
        <div className="flex-1 flex justify-center items-center">

      <video
  src={AI}
  autoPlay
  loop
  muted
  playsInline
  className="
    w-full
    max-w-[280px]
    sm:max-w-[350px]
    md:max-w-[420px]
    lg:max-w-[450px]
    object-contain
    bg-transparent
    mix-blend-lighten
  "
/>

        </div>
      </div>
    </section>
  );
};

export default BuiltForAI;