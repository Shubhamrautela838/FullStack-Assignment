import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import h1 from "../../assets/hall-of-home/Jio.png";
import h2 from "../../assets/hall-of-home/Cloud.png";
import h3 from "../../assets/hall-of-home/CocaCola.png";
import h4 from "../../assets/hall-of-home/Jio.png";
import h5 from "../../assets/hall-of-home/Ogilvy.png";
import h6 from "../../assets/hall-of-home/Phillips.png";
import h7 from "../../assets/hall-of-home/Studds.png";
import h8 from "../../assets/hall-of-home/Vaseline.png";
import h9 from "../../assets/hall-of-home/bajaj.png";

const HallOfFame = () => {
  // 3 different pages
  const pages = [
    [h1, h2, h3, h4, h5, h6, h7, h8, h9],
    [h2, h3, h5, h6, h7, h8, h9, h1, h4],
    [h6, h7, h8, h9, h1, h2, h3, h4, h5],
  ];

  const [currentPage, setCurrentPage] = useState(0);

  // Auto change every 4 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % pages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-[#11113D] py-6 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

        {/* Heading */}
        <h2 className="text-center text-white font-black uppercase leading-[100%]
          text-2xl sm:text-[48px] md:text-[56px] lg:text-[70px] xl:text-6xl">
          OUR HALL{" "}
          <span className="text-transparent [-webkit-text-stroke:1px_white]">
            OF FAME
          </span>
        </h2>

        {/* Description */}
        <p className="text-center text-white/90 mt-2 max-w-4xl mx-auto text-sm md:text-xl leading-relaxed">
          “Innovation delivered. Trust earned” Meet our amazing clients and
          the brands that trusted us and partnered with us for their dream
          projects.
        </p>

        {/* Animated Grid */}
        <div className="mt-10 p-10 relative min-h-[450px]">

          <AnimatePresence mode="wait">

            <motion.div
              key={currentPage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="grid grid-cols-2 md:grid-cols-3"
            >
              {pages[currentPage].map((logo, index) => (
                <div
                  key={index}
                  className="
                    h-[100px]
                    md:h-[130px]
                    flex
                    items-center
                    justify-center
                    border
                    border-white/10
                    p-6
                  "
                >
                  <img
                    src={logo}
                    alt="company-logo"
                    className="
                      max-h-[70px]
                      md:max-h-[90px]
                      object-contain
                      opacity-90
                      hover:opacity-100
                      transition
                    "
                  />
                </div>
              ))}
            </motion.div>

          </AnimatePresence>

        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-6">
          {pages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                currentPage === index
                  ? "bg-white scale-125"
                  : "bg-white/30"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default HallOfFame;