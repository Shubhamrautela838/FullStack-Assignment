import React, { useState } from "react";
import ServiceDetails from "./ServiceDetails";

import img1 from "../../assets/grid/img1.png";
import img2 from "../../assets/grid/img2.png";
import img3 from "../../assets/grid/img3.png";
import img4 from "../../assets/grid/img3.png";
import img5 from "../../assets/grid/img4.png";






const Services = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const services = [
    {
      title: "Metaverse Solutions",
      image: img3,
      tags: [
        "Virtual Reality",
        "AR Development",
        "Digital Twins",
        "Metaverse Apps",
      ],
      description:
        "We create immersive metaverse experiences and virtual environments for businesses and users.",
    },

    {
      title: "Game Development",
      image: img2,
      tags: [
        "Unity",
        "Unreal Engine",
        "Mobile Games",
        "PC Games",
      ],
      description:
        "End-to-end game development solutions for mobile, PC and console platforms.",
    },

    {
      title: "Virtual Real Estate",
      image: img3,
      tags: ["3D Spaces", "NFT Property", "Virtual Tours"],
      description:
        "Build and showcase virtual properties in immersive digital environments.",
    },

    {
      title: "Interactive Marketing",
      image: img4,
      tags: ["Brand Campaigns", "AR Ads", "User Engagement"],
      description:
        "Interactive marketing campaigns that increase engagement and conversions.",
    },

    {
      title: "3D Art Services",
      image: img5,
      tags: ["3D Modeling", "Texturing", "Animation"],
      description:
        "Professional 3D assets and visual content for games and digital products.",
    },

    {
      title: "AI Development",
      image: img1,
      tags: [
        "AI/ML",
        "Chatbots",
        "Computer Vision",
        "Generative AI",
      ],
      description:
        "Custom AI solutions, intelligent automation and machine learning systems.",
    },
  ];



  return (
    <section className="w-full bg-[#090B2D] text-white py-12 sm:py-16 lg:py-20 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

     
        <div className="text-center mb-20">
          <h2 className=" font-futura font-bold  leading-[100%] tracking-normal uppercase text-2xl sm:text-[48px] md:text-[56px] lg:text-[70px] xl:text-6xl ">
            Our Services
          </h2>

          <p className="font-inter font-normal  leading-[100%] tracking-normal mt-4 text-sm sm:text-base md:text-lg text-gray-300 max-w-4xl mx-auto">
            We Are A Leading Software Development Agency That Provides
            Development Services On Various Platforms
          </p>
        </div>

       
        <div className="w-full">

          {services.map((service, index) => (
            <div key={index}>

              
              <div
                onMouseEnter={() => setActiveIndex(index)}
                className="
                  flex
                  items-center
                  justify-between
                  gap-4
                  py-6
                  border-b
                  border-white/20
                  cursor-pointer
                  transition-all
                  duration-300
                "
              >
                <h3 className=" font-medium leading-[100%] tracking-[0%]  text-lg sm:text-2xl md:text-3xl lg:text-5xl transition-all duration-300">
                  {service.title}
                </h3>

                <span className="text-xl sm:text-3xl md:text-4xl text-white/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              
              {activeIndex === index ? <ServiceDetails service={service} />: null}

            </div>
          ))}

        </div>
        
        

      </div>
     
     
    
      
    </section>

  );
};

export default Services;                                                                                                                     

                                                                                       