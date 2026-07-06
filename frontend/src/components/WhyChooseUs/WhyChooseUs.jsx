import React from "react";
import demoImage from "../../assets/images/whychooseus.png";

const WhyChooseUs = () => {
  return (
    <section className="w-full bg-[#f5f5f5] py-6">
      <div className="max-w-7xl mx-auto px-4 md:px-12">

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-center gap-10">

          {/* Left Side */}
          <div className="w-full lg:w-[70%]">

            {/* Heading + Paragraph */}
            <div className="mb-12">
              <h2 className="font-futura font-bold leading-[100%] uppercase text-2xl sm:text-[48px] md:text-[56px] lg:text-[70px] xl:text-6xl">
                WHY CHOOSE{" "}
                <span className="text-transparent [-webkit-text-stroke:1px_black]">
                  US?
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-gray-700 text-base md:text-lg leading-relaxed">
                Setting the pace in Immersive Tech — empowering software
                development for startups and brands to build smarter,
                scalable futures with meaningful technology.
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:mb-4">

              {/* Box 1 */}
              <div className="p-6">
                <h3 className="font-semibold  leading-[100%] tracking-[0%] uppercase font-black text-lg mb-3 ">
                  1. TRUSTED BY GLO<span className="
               bg-gradient-to-r
              from-purple-700
              to-blue-500 
              bg-clip-text text-transparent">BAL BRANDS</span>
                </h3>

                <p className="text-gray-700 font-semibold   tracking-normal text-sm md:text-base">
                  Institutions like <span className="text-yellow-600">The Indian Army</span> and <span className="text-red-700">Abu Dhabi Police</span> have
                  chosen us for important digital projects.
                </p>
              </div>

              {/* Box 2 */}
              <div className="p-6">
                <h3 className="font-semibold  leading-[100%] tracking-[0%] uppercase font-black text-lg mb-3">
                  2. <span className="
               bg-gradient-to-r
              from-purple-700
              to-blue-500
              bg-clip-text text-transparent">CREATIVE</span> THINKING THAT WORKS
                </h3>

                <p className="text-gray-700 font-semibold   tracking-normal text-sm md:text-base">
                  Brands such as <span className="text-red-700">Coca-Cola</span> and <span className="text-blue-950">Vaseline</span> have leveraged our
                  creativity and gamification expertise.
                </p>
              </div>

              {/* Box 3 */}
              <div className="p-6 ">
                <h3 className="font-semibold  leading-[100%] tracking-[0%] uppercase font-black text-lg mb-3">
                  3. STRONG ON <span className="
               bg-gradient-to-r
              from-purple-700
              to-blue-500
              bg-clip-text text-transparent">SECURITY</span>
                </h3>

                <p className="text-gray-700 font-semibold    tracking-normal text-sm md:text-base">
                  Your data and IPs are safe with us. Clients trust our security
                <span className="text-blue-500"> practices</span> and <span className="text-blue-950">standards.</span>
                </p>
              </div>

              {/* Box 4 */}
              <div className="p-6  ">
               <h3 className="font-semibold leading-[100%] tracking-[0%] uppercase font-black text-lg mb-3">
  4. EXPERIENCE ACR
  <span className="bg-gradient-to-r from-purple-700 to-blue-500 bg-clip-text text-transparent inline-block">
    OSS INDUSTRIES
  </span>
</h3>

                <p className="text-gray-700 font-semibold   tracking-normal text-sm md:text-base">
                  Working with global brands like <span className="text-red-500">Ogilvy</span> gives us a broader perspective of
                  business needs and user expectations.
                </p>
              </div>

            </div>
          </div>

          {/* Right Side */}
          <div className="w-full lg:w-[30%] flex justify-center items-center">

            <div className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px]">

              {/* Outer Orbit */}
              <div className="absolute inset-0 rounded-full border border-gray-300"></div>

              {/* Inner Orbit */}
              <div className="absolute inset-[55px] rounded-full border border-gray-300"></div>

              {/* Outer Rotating Ball */}
              <div className="absolute inset-0 animate-orbit">
                <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#E784FF]"></div>
              </div>

              {/* Inner Rotating Ball */}
              <div className="absolute inset-[55px] animate-orbit-reverse">
                <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#BFFFFF]"></div>
              </div>

              {/* Image */}
              <img
                src={demoImage}
                alt="Developer"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[190px] md:w-[280px] object-contain z-10"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;