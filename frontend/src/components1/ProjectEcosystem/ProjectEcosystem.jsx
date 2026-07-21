import React from "react";
import {
  ScanSearch,
  Image as ImageIcon,
  SunMedium,
} from "lucide-react";

const features = [
  {
    icon: ScanSearch,
    title: "Realistic 3D\nEnvironment",
    description:
      "Photorealistic textures and physically based rendering for absolute fidelity.",
  },
  {
    icon: ImageIcon,
    title: "VR Compatibility",
    description:
      "Seamless integration with Meta Quest 3, Apple Vision Pro, and PC VR tethered kits.",
  },
  {
    icon: SunMedium,
    title: "Dynamic Lighting",
    description:
      "Interactive time-of-day simulation to see the property at sunrise, noon, or dusk.",
  },
];

const ProjectEcosystem = () => {
  return (
    <section className="w-full  py-20 lg:py-[79px] bg-[#0D112C]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">

        {/* Heading */}

        <div className="mb-16">

          <h2
            className="
              font-playfair
              text-white
              font-semibold
              text-[34px]
              sm:text-[40px]
              lg:text-[48px]
              leading-tight
            "
          >
            Project Ecosystem
          </h2>

          <div className="mt-4 w-24 h-[4px] bg-[#A8A7FF]" />

        </div>

        {/* Cards */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-8
            mt-16
            
          "
        >
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="
                  min-h-[272px]
                  rounded-lg
                  border
                  border-[#353C72]
                  bg-[linear-gradient(135deg,#2D3150_0%,#222542_100%)]
                  p-8
                  flex
                  flex-col
                  transition-all
                  duration-300
                  hover:border-[#7D8BFF]
                  hover:-translate-y-1
                "
              >
                {/* Icon */}

                <div className="mt-8">
                  <Icon
                    size={30}
                    strokeWidth={1.8}
                    className="text-[#C8CCFF]"
                  />
                </div>

                {/* Title */}

      <h3
  className="
    w-[250px]
    max-w-full
    font-playfair
    font-normal
    text-[24px]
    leading-[32px]
    text-white
    whitespace-pre-line
    mt-4
  "
>
                  {item.title}
                </h3>

                {/* Description */}

 <p
  className="
    mt-4
    w-[300px]
    max-w-full
    font-inter
    font-normal
    text-[16px]
    leading-[24px]
    text-[#C5C7D7]
  "
>
  {item.description}
</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectEcosystem;