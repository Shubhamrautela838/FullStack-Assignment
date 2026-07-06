import React, { useState } from "react";
import caseImage from "../../assets/case-studies/thumsup.png";
import caseImage2 from "../../assets/case-studies/coca.png";
import caseImage3 from "../../assets/case-studies/IndianArmy.png";

const CaseStudies = () => {
  const caseStudies = [
  {
    image: caseImage,
    category: "THUMS UP'S BIRYANI HUNT",
    title: "Not Just A Game—A Flavorful Campaign Experience.",
    description:
      "Biryani Hunt for Thums Up is an engaging promotional game designed for food and beverage enthusiasts.",
    stats: [
      { value: "3x", text: "Longer average play sessions" },
      { value: "80%", text: "Players returned for repeat gameplay" },
      { value: "95%", text: "Positive response to game visuals" },
      { value: "99.9%", text: "Stable gameplay performance" },
    ],
  },

  {
    image: caseImage3,
    category: "coca cola face swap",
    title: "Real-Time Face Recognition AI with Vintage Face Swap.",
    description:
      "Coca-Cola FaceSwap offers a fun and interactive platform where users can instantly transform their selfies into popular celebrity faces.",
    stats: [
      { value: "85%", text: "Players shared their face-swap results" },
      { value: "1M+", text: "Faces processed during campaign usage" },
      { value: "< 3 Sec", text: "Average end-to-end experience time" },
      { value: "24X7", text: "Availability for uninterrupted brand access" },
    ],
  },

  {
    image: caseImage2,
    category: "imns",
    title: "VR Centenary Museum - Indian Military Nursing Services",
    description:
      "Immersive virtual museum celebrating 100 years of IMNS legacy.",
    stats: [
      { value: "15+", text: "Hours of VR narratives" },
      { value: "12", text: "Heritage zones recreated" },
      { value: "800+", text: "Visitors explored virtually" },
      { value: "98.5%", text: "Session success rate" },
    ],
  },
];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [animate, setAnimate] = useState(false);
 const nextCase = () => {
  if (currentIndex < caseStudies.length - 1) {
    setAnimate(true);

    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
      setAnimate(false);
    }, 150);
  }
};

const prevCase = () => {
  if (currentIndex > 0) {
    setAnimate(true);

    setTimeout(() => {
      setCurrentIndex((prev) => prev - 1);
      setAnimate(false);
    }, 150);
  }
};
  

  const currentCase = caseStudies[currentIndex];

  return (
    <section className="w-full bg-white py-6">
     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mt-6 ">

        {/* Heading */}
       <div className="flex items-center justify-between">

  <h2 className="font-futura font-futura font-bold  leading-[100%] tracking-normal uppercase text-2xl sm:text-[48px] md:text-[56px] lg:text-[70px] xl:text-6xl">
    Case Studies
  </h2>

  {/* Mobile & Tablet Arrows */}
  <div className="flex gap-3 text-3xl lg:hidden">

    <button
      onClick={prevCase}
      disabled={currentIndex === 0}
      className={currentIndex === 0 ? "opacity-30" : ""}
    >
      ←
    </button>

    <button
      onClick={nextCase}
      disabled={currentIndex === caseStudies.length - 1}
      className={
        currentIndex === caseStudies.length - 1
          ? "opacity-30"
          : ""
      }
    >
      →
    </button>

  </div>

</div>

        <div className="w-full h-[1px] bg-gray-300 mt-4 mb-8"></div>

        {/* Main Layout */}
        <div className="flex flex-col lg:flex-row gap-8 ">

          {/* LEFT SIDE */}
          <div className="flex-1 min-w-0">

            {/* Image */}
            <img
              src={currentCase.image}
              alt={currentCase.title}
              className="w-full  object-cover"
            />

            {/* Content */}
            <div className=" flex flex-col lg:flex-row lg:justify-between gap-6 ">

              <div className={` flex-1 transition-all duration-500 ${ animate? "opacity-0 translate-y-6": "opacity-100 translate-y-0"
    }
  `}
>
              
                <div className="flex items-center gap-4 text-2xl uppercase flex-wrap">
                  <h1 className="text-violet-600  leading-[100%] font-medium">
                    ● Featured
                  </h1>
                  

                 
                </div>
              
                 <h1 className="text-gray-500 mt-6 leading-[100%] font-medium uppercase">
                    {currentCase.category}
                  </h1>
                

                <h3 className="mt-4 text-2xl md:text-4xl  leading-[100%] font-medium ">
                  {currentCase.title}
                </h3>

                <p className="mt-4 text-gray-600 max-w-xl leading-[20px] tracking-[0] font-normal">
                  {currentCase.description}
                </p>
                

                {/* Desktop Button */}
               <button className="hidden lg:block mt-8 border border-violet-600 rounded-full px-6 py-3 text-sm transition-all duration-300 hover:bg-violet-600 hover:text-white leading-[20.7px] font-normal">
                  View Case Study ↗
                </button>
               

              </div>

              {/* Arrows */}
   <div className="hidden lg:flex gap-4 text-5xl lg:self-start lg:mt-10 lg:mr-10">

     <button onClick={prevCase}>←</button>

      <button onClick={nextCase}>→</button>

     </div>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full lg:w-[280px] xl:w-[480px] flex-shrink-0 lg:border-l lg:border-gray-300 lg:pl-8 mt-8 lg:mt-0">

            {/* Stats */}
           <div className={`grid grid-cols-2 gap-8 transition-all duration-500 ${animate ? "opacity-0 translate-y-6" : "opacity-100 translate-y-0"}`}>
              {currentCase.stats.map((stat, index) => (
                <div key={index}>
                  <h4 className="text-3xl font-bold text-violet-600">
                    {stat.value}
                  </h4>

                  <p className="text-sm text-gray-500 mt-1 leading-[20px] font-normal">
                    {stat.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Mobile / Tablet Button */}
            <button className="lg:hidden mt-8 border border-violet-600 rounded-full px-6 py-3 text-sm transition-all duration-300 hover:bg-violet-600 hover:text-white">
              View Case Study ↗
            </button>

            {/* Counter */}
            <div className="hidden lg:block mt-18">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-black font-semibold leading-[100%]">
                {String(currentIndex + 1).padStart(2, "0")}
                <span className="text-gray-300 font-semibold leading-[100%]">
                /{String(caseStudies.length).padStart(2, "0")}
                 </span>
              </h1>
            </div>

          </div>

        </div>

        {/* Bottom Line */}
        <div className="w-full h-[1px] bg-gray-300 mt-10"></div>

      </div>
    </section>
  );
};

export default CaseStudies;   