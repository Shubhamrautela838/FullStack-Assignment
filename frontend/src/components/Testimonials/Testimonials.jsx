import React, { useState, useEffect } from "react";

const Testimonials = () => {
  const reviews = [
    {
      name: "Tanya Etessam",
      role: "CEO & Founder, Interior Design Company",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "Abhiwan Technology delivered a functional 3D visualizer which improved interaction and made the decision-making process much smoother.",
    },
    {
      name: "James Carter",
      role: "Product Manager",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "The team was professional, responsive, and delivered our project before the deadline. We are very happy with the results.",
    },
    {
      name: "Sarah Williams",
      role: "Marketing Director",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      review:
        "Excellent communication and strong technical expertise. The platform they built exceeded our expectations.",
    },
    {
      name: "Michael Brown",
      role: "Startup Founder",
      image: "https://randomuser.me/api/portraits/men/55.jpg",
      review:
        "Working with Abhiwan Technology was a great experience. Their dedication and attention to detail were outstanding.",
    },
  ];

  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) =>
        prev === reviews.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    
  }, []);

  return (
    <section className="w-full bg-[#070B2C] py-12 md:py-20">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* LEFT SIDE */}
          <div>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[1px] bg-gray-400"></div>
              <p className="text-gray-300 uppercase text-sm tracking-[4px]">
                What Our Clients Say
              </p>
            </div>

            <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold leading-[100%]">
              Real stories from
              <br />
              <span className="italic text-gray-300 ">
                brands we serve.
              </span>
            </h2>

            <p className="text-gray-300 mt-4 max-w-lg text-base md:text-lg leading-[100%] font-regular">
              Real stories from brands who partnered with our IT
              development company and experienced excellence through
              custom software development services.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 sm:gap-10 mt-10">

              <div>
                <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold">
                  98%
                </h3>
                <p className="text-gray-400 text-xs mt-2 tracking-[2px]">
                  CLIENT SATISFACTION
                </p>
              </div>

              <div>
                <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold">
                  4.8★
                </h3>
                <p className="text-gray-400 text-xs mt-2 tracking-[2px]">
                  AVERAGE RATING
                </p>
              </div>

              <div>
                <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold">
                  90%
                </h3>
                <p className="text-gray-400 text-xs mt-2 tracking-[2px]">
                  ON-TIME DELIVERY
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="overflow-hidden ">

            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentReview * 100}%)`,
              }}
            >
              {reviews.map((item, index) => (
                <div
                  key={index}
                  className="
                    min-w-full
                    bg-[#0B1238]
                    border
                    border-gray-800
                    rounded-[30px]
                    p-6
                    md:p-10
                  "
                >
                  <div className="text-violet-500 text-6xl leading-none">
                    "
                  </div>

                  <p className="text-white text-lg leading-9 mt-2">
                    {item.review}
                  </p>

                  <div className="flex items-center gap-4 mt-8">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="
                        w-14
                        h-14
                        rounded-full
                        
                      "
                    />

                    <div>
                      <h4 className="text-white font-semibold text-lg">
                        {item.name}
                      </h4>

                      <p className="text-gray-400 text-sm">
                        {item.role}
                      </p>
                    </div>

                  </div>

                </div>
              ))}
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-3 mt-6">

              {reviews.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full items-center transition-all duration-300 ${
                    currentReview === index
                      ? "w-8 bg-violet-500"
                      : "w-2 bg-gray-500"
                  }`}
                />
              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Testimonials;