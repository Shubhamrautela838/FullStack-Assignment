import React from "react";
import { CheckCircle } from "lucide-react";
import transitionImg from "../../assets/component1Images/TransitionImg.gif"; // replace with your image
import righticon from "../../assets/component1Images/righticon.png";
const features = [
  "Real-time light and material simulation",
  "Multi-user VR collaboration mode",
];

const TransitionSection = () => {
  return (
    <section className="w-full bg-[#090B2D] py-[60px]">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">

      <div
  className="
    grid
    lg:grid-cols-[650px_1fr]
    gap-12
    lg:gap-[80px]
    items-center
  "
>

          

         {/* Left Image */}

<div className="w-full">

  {/* Outer Container */}

  <div
    className="
      w-full
      lg:w-[650px]
      h-auto
      lg:h-[484.5px]
      bg-[#BBC3FF0D]
      rounded-[12px]
      p-2
      
      flex
      items-center
      justify-center
      border
border-white/10
shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]
backdrop-blur-[20px]
    "
  >

    {/* Image Container */}

    <div
      className="
        w-full
        
        h-full
        
        
      "
    >

      <img
        src={transitionImg}
        alt="Virtual Experience"
        className="
          w-full
          h-full
          object-cover
          rounded-lg
          border
          border-[#2F3C73]
        "
      />

    </div>

  </div>

</div>

          {/* Right Content */}

          <div className="max-w-[640px]">

            {/* Small Heading */}

            <p
              className=" mt-8
                font-inter
                uppercase
                text-basefont-normal
                tracking-[3.2px]
                text-[16px]
                leading-6
                text-[#BBC3FF]
              "
            >
              The Transition
            </p>

            {/* Main Heading */}

            <h2
              className="mt-8 font-playfair text-[48px] font-semibold leading-[57.6px] tracking-normal text-white align-middle"
            >
              From Static Imagery to
              <br />
              Spatial Living
            </h2>

            {/* Paragraph */}

            <p
              className=" mt-8 font-inter text-[18px] font-normal leading-[29.25px] tracking-normal text-[#C5C5D9] align-middle"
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
                    border-[#191D37]
                    rounded-lg
                    bg-[#12183C]
                    px-4
                    py-4
                    border-white/10
shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]
backdrop-blur-[20px]
                  "
                >
                 
                  <img src={righticon} alt="" className="w-5 h-5 rotate-0 opacity-100"/>

                  <p
                   className="font-inter text-[16px] font-normal leading-6 tracking-normal text-[#DFE0FF] align-middle"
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