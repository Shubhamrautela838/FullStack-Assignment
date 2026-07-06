const ServiceDetails = ({ service }) => {
  return (
    <div className="py-8 border-b border-white/20 animate-slideDown">
      <div
        className="
          flex flex-col lg:flex-row
          items-start
          justify-between
          gap-8 lg:gap-12
        "
      >
        {/* Left Side */}
        <div
          className="
            w-full
            lg:w-[55%]
            text-left
          "
        >
          {/* Tags */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
            {service.tags.map((tag, index) => (
              <span
                key={index}
                className="
                  px-2 sm:px-4 py-1 sm:py-2
                  border border-white/30
                  rounded-full
                  text-xs sm:text-sm
                  whitespace-nowrap
                "
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h2 className="font-medium leading-[100%] tracking-[0%] text-3xl md:text-5xl font-bold mb-5 text-left">
            {service.title}
          </h2>

          {/* Description */}
          <p className="font-inter font-normal text-gray-300 leading-relaxed text-left">
            {service.description}
          </p>
        </div>

        {/* Right Side */}
       {/* Right Side */}
<div
  className="
    w-full
    lg:w-[40%]
    flex
    justify-center
    lg:justify-start
    lg:pl-6
  "
>
  <img
    src={service.image}
    alt={service.title}
    className="
      rounded-2xl
      object-cover

      w-[260px]
      sm:w-[300px]
      md:w-[320px]
      lg:w-[380px]
      xl:w-[420px]

      h-auto
    "
  />
</div>
      </div>
    </div>
  );
};

export default ServiceDetails;