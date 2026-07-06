import React from "react";

const Scoreboard = () => {
  const stats = [
    {
      number: "7+",
      title: "YEARS OF EXPERIENCE",
    },
    {
      number: "100+",
      title: "TEAM MEMBERS",
    },
    {
      number: "70%",
      title: "REPEATED CLIENTS",
    },
    {
      number: "600+",
      title: "SUCCESSFUL PROJECTS",
    },
  ];

  return (
    <section className="w-full bg-[#f5f5f5] py-10 md:py-20 ">

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

    {/* Heading */}
    <h2 className="text-center font-black uppercase font-futura  leading-[100%] tracking-normal uppercase text-[16x] sm:text-[48px] md:text-[56px] lg:text-[70px] xl:text-6xl">
      SCOREBOARD OF{" "}
      <span className="text-transparent [-webkit-text-stroke:1px_black]">
        SUCCESS
      </span>
    </h2>

    {/* Description */}
    <p className="max-w-5xl mx-auto text-center text-gray-700 mt-6 text-sm sm:text-base md:text-lg leading-relaxed">
      Building future-ready software through immersive tech and intelligent
      software development. With global reach, hundreds of successful
      projects, and a reputation for innovation, our Software Application
      Development Services has come a long way. We're a team that loves
      pushing boundaries and never stops working hard to continue to be the
      best immersive tech experts.
    </p>

    {/* Stats Section */}
    <div className="mt-14 grid grid-cols-2 lg:grid-cols-4">

      {stats.map((item, index) => (
        <div
          key={index}
          className="
            text-center
            px-4
            py-8
            border-r
            border-gray-300
            last:border-r-0
          "
        >
          <h3
            className="
              text-3xl
              sm:text-4xl
              md:text-5xl
              lg:text-6xl
              xl:text-7xl
              font-black
              bg-gradient-to-r
              from-purple-700
              to-blue-500
              bg-clip-text
              text-transparent
            "
          >
            {item.number}
          </h3>

          <p
            className="
              mt-4
              font-black
              uppercase
              text-sm
              sm:text-base
              md:text-lg
              lg:text-xl
              leading-tight
              text-gray-800
            "
          >
            {item.title}
          </p>
        </div>
      ))}

    </div>

    {/* Bottom Gradient Line */}
    <div
      className="
        mt-16
        h-1
        w-full
        rounded-full
        bg-gradient-to-r
        from-purple-600
        to-blue-500
      "
    />
  </div>

</section>
  );
};

export default Scoreboard;