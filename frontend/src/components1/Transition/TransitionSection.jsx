import React from "react";
import { CheckCircle } from "lucide-react";
import transitionImg from "../../assets/component1Images/TransitionImg.gif"; // replace with your image

const features = [
  "Real-time light and material simulation",
  "Multi-user VR collaboration mode",
];

const TransitionSection = () => {
  return (
    <section className="w-full bg-[#090B2D] py-[60px]">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-[72px] items-center">

          {/* Left Image */}

          <div className="w-full flex justify-center">
            <img
              src={transitionImg}
              alt="Virtual Experience"
              className="
                w-full
                max-w-[622px]
                h-auto
                lg:h-[466px]
                object-cover
                rounded-lg
                border
                border-[#2F3C73]
              "
            />
          </div>

          {/* Right Content */}

          <div className="max-w-[640px]">

            {/* Small Heading */}

            <p
              className="
                font-inter
                uppercase
                tracking-[3.2px]
                text-[16px]
                leading-6
                text-[#98A5E6]
              "
            >
              The Transition
            </p>

            {/* Main Heading */}

            <h2
              className="
                mt-4
                font-playfair
                text-white
                text-[36px]
                md:text-[42px]
                lg:text-[48px]
                font-semibold
                leading-[1.2]
              "
            >
              From Static Imagery to
              <br />
              Spatial Living
            </h2>

            {/* Paragraph */}

            <p
              className="
                mt-6
                font-inter
                text-[18px]
                leading-[29px]
                text-[#C8CCE3]
              "
            >
              In an industry bound by 2D renders, Marina Landings introduced
              a paradigm shift through advanced architectural visualization.
              We transformed architectural blueprints into living, breathing
              spatial environments where potential investors can walk through
              their future homes before the first stone is laid.
            </p>

            {/* Feature Cards */}

            <div className="mt-8 space-y-4">

              {features.map((feature, index) => (

                <div
                  key={index}
                  className="
                    flex
                    items-center
                    gap-4
                    border
                    border-[#2F3C73]
                    rounded-lg
                    bg-[#12183C]
                    px-4
                    py-4
                  "
                >
                  <CheckCircle
                    size={20}
                    className="text-[#90A8FF] flex-shrink-0"
                    fill="#90A8FF"
                  />

                  <p
                    className="
                      font-inter
                      text-[16px]
                      leading-6
                      text-[#E8EBFF]
                    "
                  >
                    {feature}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default TransitionSection;