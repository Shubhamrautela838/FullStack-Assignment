import React from "react";
import previewImage from "../../assets/component2Images/projectPreview.png";
import nftIcon from "../../assets/component2Images/nft.png";
import gameplayIcon from "../../assets/component2Images/gameplay.png";

const featureCards = [
  {
    icon: nftIcon,
    title: "NFT CARS",
    description:
      "Every vehicle is a unique digital asset with immutable traits and high-fidelity voxel aesthetics.",
  },
  {
    icon: gameplayIcon,
    title: "RACING GAMEPLAY",
    description:
      "Precision physics meet arcade fun. Compete in high-stakes tournaments for rewards.",
  },
];

const ProjectOverview = () => {
  return (
    <section className="w-full bg-black py-16 md:py-20 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12">

        {/* =========================
              Section Heading
        ========================= */}

        <div className="flex items-center gap-4 mb-12">

          <div className="w-12 h-[1px] bg-[#A0D1C0]" />

          <h2
            className="
              font-minecrafter
              text-[16px]
              leading-6
              tracking-[2px]
              uppercase
              text-[#A0D1C0]
            "
          >
            PROJECT OVERVIEW
          </h2>

        </div>

        {/* =========================
              Main Content
        ========================= */}

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* =========================
                Left Preview Card
          ========================= */}

          <div className="lg:col-span-2">

            <div
              className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-[#2D3A36]
                h-[420px]
                md:h-[550px]
                lg:h-[700px]
              "
            >

              <img
                src={previewImage}
                alt="Game Preview"
                className="w-full h-full object-cover"
              />

              {/* Gradient */}

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              {/* Bottom Content */}

              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  w-full
                  p-8
                  lg:px-10
                  lg:py-10
                "
              >

                <h3
                  className="
                    font-minecrafter
                    text-[#D8E6E0]
                    text-[16px]
                    tracking-[1px]
                    uppercase
                  "
                >
                  GAME WORLD PREVIEW
                </h3>

                <p
                  className="
                    mt-3
                    font-space
                    text-[#C0C4C8]
                    text-[16px]
                    leading-6
                  "
                >
                  A sprawling digital frontier designed with architectural
                  precision.
                </p>

              </div>

            </div>

          </div>

          {/* =========================
                Right Cards
          ========================= */}

          <div className="flex flex-col gap-6">

            {featureCards.map((card, index) => (

              <div
                key={index}
                className="
                  flex-1
                  rounded-3xl
                  border
                  border-[#2D3A36]
                  bg-[#111D19]
                  p-8
                  flex
                  flex-col
                  justify-center
                "
              >

                <img
                  src={card.icon}
                  alt={card.title}
                  className="w-[30px] h-[30px] object-contain"
                />

                <h3
                  className="
                    mt-6
                    font-minecrafter
                    text-[16px]
                    uppercase
                    text-[#D8E6E0]
                  "
                >
                  {card.title}
                </h3>

                <p
                  className="
                    mt-5
                    font-space
                    text-[16px]
                    leading-6
                    text-[#C0C4C8]
                  "
                >
                  {card.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default ProjectOverview;