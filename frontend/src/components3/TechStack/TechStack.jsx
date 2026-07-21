import React from "react";

// Tech Stack Images
import unity from "../../assets/component2Images/unity.png";
import reactLogo from "../../assets/component2Images/react.png";
import nodejs from "../../assets/component2Images/nodejs.png";
import webgl from "../../assets/component2Images/webgl.png";
import cardano from "../../assets/component2Images/cardano.png";
import figma from "../../assets/component2Images/figma.png";
import blender from "../../assets/component2Images/blender.png";

const techStack = [
  {
    name: "Unity 3D",
    image: unity,
  },
  {
    name: "React.js",
    image: reactLogo,
  },
  {
    name: "Node Js",
    image: nodejs,
  },
  {
    name: "WebGL",
    image: webgl,
  },
  {
    name: "Cardano",
    image: cardano,
  },
  {
    name: "Figma",
    image: figma,
  },
  {
    name: "Blender",
    image: blender,
  },
];

const TechStack = () => {
  return (
    <section className="w-full bg-[#0E1714] border-t border-[#24302B] py-20 lg:py-[96px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-[48px]">
        
        {/* Heading */}
        <h2
          className="
            text-center
            font-minecrafter
            text-[24px]
            sm:text-[28px]
            lg:text-[32px]
            tracking-[2px]
            uppercase
            text-[#C0C8C4]
          "
        >
          BUILT WITH THE BEST TOOLS
        </h2>

        {/* Tech Stack */}
        <div
          className="
            mt-16
            flex
            flex-wrap
            justify-center
            gap-x-16
            gap-y-10
          "
        >
          {techStack.map((tech, index) => (
            <div
              key={index}
              className="
                flex
                flex-col
                items-center
                gap-4
                w-[86px]
              "
            >
              {/* Icon */}
              <img
                src={tech.image}
                alt={tech.name}
                className="
                  w-10
                  h-10
                  object-contain
                  transition-transform
                  duration-300
                  hover:scale-110
                "
              />

              {/* Name */}
              <p
                className="
                  font-space
                  text-[14px]
                  leading-[15px]
                  text-center
                  text-[#D8E6E0]
                "
              >
                {tech.name}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechStack;