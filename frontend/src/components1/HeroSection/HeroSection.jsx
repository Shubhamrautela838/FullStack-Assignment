import heroImage from "../../assets/component1Images/imag1.png";

const HeroSection = () => {
  return (
    <section className="relative h-screen overflow-hidden">

      {/* Background Image */}
      <img
        src={heroImage}
        alt="Hero Background"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#090B2D]/65"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-screen flex items-center justify-center">

        <div className="w-full max-w-[953px] text-center">

          {/* Heading */}

          <h1
  className="
font-playfair
font-semibold
text-white
text-[38px]
sm:text-[48px]
lg:text-[64px]
leading-[1.1]
lg:leading-[70.4px]
tracking-[-1.28px]
text-center
w-full
lg:w-[945px]
mx-auto
"
>
  Marina Landings: Redefining Real
  <br />
  Estate with VR &amp; 3D Virtual Tours
</h1>

          {/* Paragraph */}

          <p
  className="
mt-10
font-inter
font-normal
text-[#F3F3F3]
text-center
w-full
lg:w-[850px]
mx-auto
text-[16px]
sm:text-[17px]
lg:text-[18px]
leading-7
lg:leading-[28.8px]
"
>
  Immersive VR-based environment for interactive property through a realistic
  3D virtual tour experience,
  <br />
  bridging the gap between architectural vision and digital reality.
</p>

          {/* Buttons */}

          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-6">

            <button
              className="
                w-full
                sm:w-[230px]
                h-[61px]
                rounded-xl
                bg-[#4963FF]
                text-white
                font-inter
                text-[18px]
                font-normal
                leading-[28px]
                transition-all
                duration-300
                hover:bg-[#3b55f5]
              "
            >
              Start Your Project
            </button>

            <button
              className="
                w-full
               sm:w-[248px]
                h-[61px]
                rounded-xl
                border
                border-white
                text-white
                font-inter
                text-[18px]
                font-normal
                leading-[28px]
                transition-all
                duration-300
                hover:bg-white
                hover:text-black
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