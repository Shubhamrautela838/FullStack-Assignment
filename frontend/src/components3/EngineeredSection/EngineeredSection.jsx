import React from "react";
import {
  Eye,
  Globe,
  SlidersHorizontal,
  Network,
  Wallet,
  Zap,
} from "lucide-react";

import earthLogo from "../../assets/component2Images/Earth.png";

const features = [
  {
    icon: Eye,
    title: "Immersive Gameplay",
    description:
      "A first-person voxel experience that puts you in the cockpit of high-speed block machinery.",
  },
  {
    icon: Globe,
    title: "Open World",
    description:
      "Explore vast voxel landscapes, from neon-lit urban hubs to dusty canyon circuits.",
  },
  {
    icon: SlidersHorizontal,
    title: "Customizable Cars",
    description:
      "Modify every voxel of your vehicle. Performance tuning meets aesthetic mastery.",
  },
  {
    icon: Network,
    title: "Custom Tracks",
    description:
      "Design, build, and mint your own racing tracks using our intuitive voxel editor.",
  },
  {
    icon: Wallet,
    title: "Wallet Abstraction",
    description:
      "Onboard without complexity. Experience Web3 gaming with the ease of Web2 logins.",
  },
  {
    icon: Zap,
    title: "Real-Time Racing",
    description:
      "This multiplayer game features low-latency sync for pixel-perfect overtakes and finishes.",
  },
];

const EngineeredSection = () => {
  return (
    <section className="w-full bg-black py-20 lg:py-32">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

        {/* Heading */}

        <div className="max-w-3xl mx-auto text-center">

          <h2
            className="
              font-minecrafter
              text-3xl
              sm:text-4xl
              lg:text-5xl
              tracking-[2px]
              uppercase
              text-[#D8E6E0]
            "
          >
            ENGINEERED FOR IMMERSION
          </h2>

          <p
            className="
              mt-6
              font-space
              text-base
              leading-7
              text-[#C0C8C4]
            "
          >
            Advanced systems designed for the next generation of digital
            competition.
          </p>

        </div>

        {/* Logo */}

        <div className="mt-16">

          <img
            src={earthLogo}
            alt="Unbounded Earth"
            className="w-[220px] sm:w-[280px] lg:w-[330px]"
          />

        </div>

        {/* Cards */}

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (

              <div
                key={index}
                className="
                  rounded-2xl
                  border
                  border-[#24302B]
                  bg-[#16221F]
                  p-10
                  transition-all
                  duration-300
                  hover:border-[#2F5D50]
                  hover:-translate-y-1
                "
              >

                {/* Icon */}

                <div className="w-12 h-12 rounded-lg bg-[#2F5D50] flex items-center justify-center">

                  <Icon
                    size={20}
                    className="text-[#A3D4C3]"
                  />

                </div>

                {/* Title */}

                <h3
                  className="
                    mt-6
                    font-space
                    font-bold
                    text-base
                    text-[#D8E6E0]
                  "
                >
                  {feature.title}
                </h3>

                {/* Description */}

                <p
                  className="
                    mt-5
                    font-space
                    text-base
                    leading-8
                    text-[#C0C8C4]
                  "
                >
                  {feature.description}
                </p>

              </div>

            );
          })}

        </div>

      </div>

    </section>
  );
};

export default EngineeredSection;