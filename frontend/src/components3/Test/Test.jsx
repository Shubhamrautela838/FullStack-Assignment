import React from "react";
import { Quote } from "lucide-react";

const Test = () => {
  return (
    <section className="bg-[#0E1714] py-16 sm:py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 flex justify-center">
        
        {/* Testimonial Card */}
        <div
          className="
            w-full
            max-w-[480px]
            lg:w-[480px]
            rounded-3xl
            bg-[#F5F5F0]
            p-6
            sm:p-8
            lg:p-14
            shadow-lg
          "
        >
          {/* Quote Icon */}
          <Quote
            size={20}
            strokeWidth={2.5}
            className="text-[#2F312E]"
          />

          {/* Testimonial Text */}
          <p
            className="
              mt-5
              font-space
              text-[14px]
              sm:text-[15px]
              lg:text-[16px]
              leading-6
              text-[#2F312E]
            "
          >
            "Finally, a Web3 game that focuses on the game first.
            The physics are tight and the world is stunning."
          </p>

          {/* Author */}
          <p
            className="
              mt-7
              pt-2
              font-space
              text-[14px]
              sm:text-[15px]
              lg:text-[16px]
              text-[#2F312E]
            "
          >
            Sarah Chen — Developer
          </p>
        </div>

      </div>
    </section>
  );
};

export default Test;