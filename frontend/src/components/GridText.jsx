import React from "react";

const GridText = () => {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4">

      <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-center leading-tight max-w-5xl tracking-tighter">
        Where imagination become
      </h1>

      <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-center leading-tight max-w-5xl tracking-tighter">
        innovation
      </h1>

      <p
        className="
          mt-2
          text-white/90
          text-center
          font-bold
          w-full
          max-w-[90%]
          sm:max-w-[80%]
          md:max-w-[700px]
          lg:max-w-[850px]
          text-xs
          sm:text-sm
          md:text-base
          lg:text-lg
          px-4
          md:px-0
          leading-relaxed
          tracking-tight
        "
      >
        Transform your ideas into groundbreaking immersive experiences
        across industries such as Digital Twins, AI/ML, the Metaverse,
        AR/VR, Game Development, Blockchain, and more.
      </p>

      <button
        className="
          mt-8
          px-8
          py-4
          rounded-full
          bg-[#0f1629]
          hover:scale-110
          text-white
          font-semibold
          shadow-lg
          transition-all
          duration-300
        "
      >
        Let's Build Something Epic
      </button>

    </div>
  );
};

export default GridText;
