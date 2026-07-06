import React, { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import p1 from "../../assets/Portfolio-images/p1.png";
import p2 from "../../assets/Portfolio-images/p2.png";
import p3 from "../../assets/Portfolio-images/p3.png";
import p4 from "../../assets/Portfolio-images/p4.png";
import p5 from "../../assets/Portfolio-images/p5.png";
import p6 from "../../assets/Portfolio-images/p6.png";
import p7 from "../../assets/Portfolio-images/p7.png";
import p8 from "../../assets/Portfolio-images/p8.png";

const Portfolio = () => {
  const projects = [p1, p2, p3, p4, p5, p6, p7, p8];

  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);

  const handleWheel = (e) => {
    e.preventDefault();
    scrollRef.current.scrollLeft += e.deltaY;
  };

  const nextSlide = () => {
    scrollRef.current.scrollLeft += 300;
  };

  const prevSlide = () => {
    scrollRef.current.scrollLeft -= 300;
  };

  return (
    <section className="w-full bg-white py-12 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

        {/* Heading */}
        <h2 className="font-futura font-bold leading-[100%] uppercase text-2xl sm:text-[48px] md:text-[56px] lg:text-[70px] xl:text-6xl mb-12">
          WHAT WE’VE{" "}
          <span className="text-transparent [-webkit-text-stroke:1px_black]">
            BUILT?
          </span>
        </h2>

        {/* Slider Wrapper */}
        <div className="relative w-full overflow-hidden">

          {/* Left Button */}
          <button
            onClick={prevSlide}
            className="
              absolute
              left-2
              lg:left-0
              top-1/2
              -translate-y-1/2
              z-20
              w-10
              h-10
              sm:w-12
              sm:h-12
              rounded-full
              bg-[#14154A]
              text-white
              flex
              items-center
              justify-center
            "
          >
            <ChevronLeft size={22} />
          </button>

          {/* Cards */}
          <div
            ref={scrollRef}
            onWheel={handleWheel}
            className="
              flex
              gap-4
              overflow-x-auto
              overflow-y-hidden
              scroll-smooth
              w-full
              px-0
              lg:px-14
              scrollbar-hide
            "
          >
            {projects.map((image, index) => (
              <div
                key={index}
                onMouseEnter={() => setActiveIndex(index)}
                className={`
                  relative
                  rounded-2xl
                  overflow-hidden
                  cursor-pointer
                  transition-all
                  duration-500
                  ease-in-out
                  h-[250px]
                  sm:h-[320px]
                  md:h-[380px]
                  lg:h-[420px]
                  flex-shrink-0

                  ${
                    activeIndex === index
                      ? "w-[240px] sm:w-[350px] lg:w-[580px]"
                      : "w-[120px] sm:w-[180px] lg:w-[220px]"
                  }
                `}
              >
                <img
                  src={image}
                  alt={`Project ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Right Button */}
          <button
            onClick={nextSlide}
            className="
              absolute
              right-2
              lg:right-0
              top-1/2
              -translate-y-1/2
              z-20
              w-10
              h-10
              sm:w-12
              sm:h-12
              rounded-full
              bg-[#14154A]
              text-white
              flex
              items-center
              justify-center
            "
          >
            <ChevronRight size={22} />
          </button>

        </div>

        {/* Button */}
        <div className="flex justify-center mt-12">
          <button
            className="
              border-2
              border-gray-500
              px-8
              py-3
              rounded-full
              font-medium
              hover:bg-black
              hover:text-white
              transition-all
            "
          >
            View Portfolio
          </button>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;

