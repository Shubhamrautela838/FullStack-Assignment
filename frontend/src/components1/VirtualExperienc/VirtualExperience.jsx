import React from "react";

import img1 from "../../assets/component1Images/gallery1.png";
import img2 from "../../assets/component1Images/gallery2.png";
import img3 from "../../assets/component1Images/gallery3.png";
import img4 from "../../assets/component1Images/gallery4.png";
import img5 from "../../assets/component1Images/gallery5.png";
import img6 from "../../assets/component1Images/gallery6.png";

const galleryImages = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
];

const VirtualExperience = () => {
  return (
    <section className="w-full bg-[#090B2D] py-16 md:py-20 lg:py-[72px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

        {/* Heading */}

        <div className="max-w-[764px] mx-auto text-center">

          <h2
            className="
              font-playfair
              font-semibold
              text-white
              text-[36px]
              md:text-[42px]
              lg:text-[48px]
              leading-[100%]
            "
          >
            Inside the Virtual Experience
          </h2>

          <p
            className="
              mt-4
              font-inter
              font-normal
              text-[16px]
              md:text-[17px]
              lg:text-[18px]
              leading-[100%]
              text-[#D7D9E5]
              max-w-[720px]
              mx-auto
            "
          >
            A glimpse into the 3D environment creation and immersive
            VR-based walkthroughs that define Marina Landing.
          </p>

        </div>

        {/* Gallery */}

        <div
          className="
            mt-16
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6
            justify-items-center
          "
        >
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="
                w-full
                max-w-[430px]
                h-[250px]
                sm:h-[270px]
                lg:w-[430px]
                lg:h-[300px]
                rounded-lg
                overflow-hidden
                border
                border-white/10
                bg-[#11163A]
                group
              "
            >
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="
                  w-full
                  h-full
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-105
                "
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default VirtualExperience;