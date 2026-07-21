import heroImage from "../../assets/component1Images/imag1.png";

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[700px] lg:min-h-screen overflow-hidden">

      {/* Background Image */}

      <img
        src={heroImage}
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-[#090B2D]/65" />

      {/* Content */}

      <div
  className="
    relative
    z-10
    flex
    min-h-[700px]
    lg:min-h-screen
    items-center
    justify-center
    px-5
    sm:px-8
    md:px-12
    lg:px-[80px]
    xl:px-[150px]
    2xl:px-[233px]
  "
>

       <div
  className="
    w-full
    max-w-[976px]
    mx-auto
    text-center
  "
>

          {/* Heading */}

          <h1
            className="
              font-playfair
              font-semibold
              text-white
              text-[34px]
              sm:text-[46px]
              md:text-[56px]
              lg:text-[64px]
              leading-[1.15]
              tracking-[-1px]
            "
          >
            Marina Landings:
            
            Redefining Real Estate
           
            with VR &amp; 3D Virtual Tours
          </h1>

          {/* Paragraph */}
          
          <div className="mt-8 lg:px-12">
          <p
            className="
              
              
              
              font-inter
              font-normal
              text-[#F4F4FF]
              

              text-[16px]
              sm:text-[17px]
              lg:text-[18px]
              leading-[28.8px]
              
            "
          >

            Immersive VR-based environment for interactive property through a
            realistic 3D virtual tour experience, bridging the gap between
            architectural vision and digital reality.
          </p>
          </div>

          {/* Buttons */}

          <div
            className="
              mt-8
              flex
              flex-col
              sm:flex-row
              justify-center
              items-center
              gap-5
            "
          >

            {/* Primary */}

            <button
              className="
                w-full
                sm:w-[230px]
                h-[60px]
                rounded-xl
                bg-[#4963FF]
                text-white
                font-inter
                text-[17px]
                font-medium
                transition
                duration-300
                hover:bg-[#3552FF]
              "
            >
              Start Your Project
            </button>

            {/* Secondary */}

            <button
              className="
                w-full
                sm:w-[240px]
                h-[60px]
                rounded-xl
                border
                border-white
                text-white
                font-inter
                text-[17px]
                font-medium
                transition
                duration-300
                hover:bg-white
                hover:text-[#090B2D]
              "
            >
              Explore Experience
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default HeroSection;