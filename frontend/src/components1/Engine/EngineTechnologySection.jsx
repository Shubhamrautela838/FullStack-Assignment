import React from "react";
import techGif from "../../assets/component1Images/techno.gif";
import { FaStar } from "react-icons/fa";
import { PiTrendDownBold } from "react-icons/pi";
import { PiRocketLaunchBold } from "react-icons/pi";
// Icons
import unrealIcon from "../../assets/component1Images/unreal.png";
import maxIcon from "../../assets/component1Images/max.png";
import mayaIcon from "../../assets/component1Images/maya.png";
import xdIcon from "../../assets/component1Images/xd.png";
import figmaIcon from "../../assets/component1Images/figma.png";
import vrIcon from "../../assets/component1Images/vr.png";

const technologies = [
  {
    icon: unrealIcon,
    title: "Unreal Engine",
    subtitle: "Engine",
  },
  {
    icon: maxIcon,
    title: "3Ds Max",
    subtitle: "3D Tool",
  },
  {
    icon: mayaIcon,
    title: "Maya",
    subtitle: "3D Tool",
  },
  {
    icon: xdIcon,
    title: "Adobe XD",
    subtitle: "UI/UX Tool",
  },
  {
    icon: figmaIcon,
    title: "Figma",
    subtitle: "UI/UX Tool",
  },
  {
    icon: vrIcon,
    title: "PC-Based VR",
    subtitle: "Platform",
  },
];

const EngineTechnologySection = () => {
  return (
    

    <section className="w-full bg-[#080B27] py-16 md:py-20 lg:py-[79px]">
     {/* =========================
      Challenge & Solution
========================= */}

<div className="px-5 sm:px-8 lg:px-10">

  <div
    className="
      max-w-[1360px]
      mx-auto
      grid
      grid-cols-1
      lg:grid-cols-2
      gap-[1px]
      overflow-hidden
      rounded-2xl
      border
      border-[#2B335F]
      bg-[#2B335F]
    "
  >

    {/* ================= Left Card ================= */}

    <div
      className="
      relative
    overflow-hidden
        bg-[#242844]
       

       px-6
py-8
sm:px-10
sm:py-10
lg:px-16
lg:py-16
      "
    >
      {/* Pink Glow */}

<div
  className="
    absolute
    -top-10
    -right-10
    w-40
    h-40
    rounded-full
    bg-white;

    blur-[80px]
    pointer-events-none
  "
></div>

      {/* Heading */}
 <div className="relative z-10">
      <h3
        className="
          font-playfair
          font-bold
          text-[18px]
          leading-[24px]
          text-white
        "
      >
        The Challenge
      </h3>

      {/* Paragraph */}

      <div className="mt-6 max-w-[500px]">

        <p
          className="
            font-inter
            italic
            font-normal
            text-[16px]
            leading-[30px]
            text-[#BFC5DD]
          "
        >
          "Buyers struggled to visualize spatial dimensions and
          material quality through standard flat renders,
          leading to long decision cycles and high friction."
        </p>

      </div>

      {/* Bottom Row */}

      <div className="mt-10 flex items-center gap-3">

        {/* Icon comes here */}

       <PiTrendDownBold
    size={20}
    className="text-[#FFB3A7] flex-shrink-0"
  />

        <p
          className="
            font-inter
            text-[16px]
            leading-[24px]
            text-[#FFB7B0]
          "
        >
          Low spatial perception
        </p>

      </div>
      </div>

    </div>
    

    {/* ================= Right Card ================= */}

    <div
      className="
        bg-[#2F334F]
        
         relative 
         overflow-hidden 
        px-8
        py-10
        sm:px-12
        sm:py-12
        lg:px-16
        lg:py-16
      "
    >
     

<div
  className="
    absolute
    -bottom-10
    -left-10
    w-40
    h-40
    rounded-full
    bg-white

    blur-[80px]
    pointer-events-none
  "
></div>
   <div className="relative z-10">

      {/* Heading */}

      <h3
        className="
          font-playfair
          font-bold
          text-[18px]
          leading-[24px]
          text-white
        "
      >
        The Solution
      </h3>

      {/* Paragraph */}

      <div className="mt-6 max-w-[520px]">

        <p
          className="
            font-inter
            font-normal
            text-[16px]
            leading-[30px]
            text-[#BFC5DD]
          "
        >
          An immersive Unreal Engine 5 walkthrough with
          real-time interactivity, allowing users to
          physically step into the frame and own the
          space.
        </p>

      </div>

      {/* Bottom Row */}

      <div className="mt-10 flex items-center gap-3">

        {/* Icon comes here */}

         <PiRocketLaunchBold
    size={20}
    className="text-[#BFC4FF] flex-shrink-0"
  />

        <p
          className="
            font-inter
            text-[16px]
            leading-[24px]
            text-[#C6C8FF]
          "
        >
          Instant Emotional Connection
        </p>

      </div>
      </div>

    </div>

  </div>

</div>




      {/* Main Container */}
   
     <div className="w-full mx-auto px-5 sm:px-8 lg:px-[82px] mt-16 sm:mt-20 lg:mt-24">

        {/* =========================
              Heading
        ========================== */}

        <div className="w-full max-w-[552px] mx-auto">

          <h2
            className="
              font-playfair
              font-bold
              text-white
              text-center
              text-[30px]
sm:text-[38px]
lg:text-[45px]
leading-[1.2]
            "
          >
            Engine & Technology
          </h2>

        </div>

        {/* =========================
              Technology Cards
        ========================== */}

        <div className="mt-12 sm:mt-14 lg:mt-16">

          {/* Fixed Width Wrapper */}

          <div className="w-full lg:px-[90px] xl:px-[127px]">
<div
  className="
    grid
   grid-cols-1
sm:grid-cols-2
xl:grid-cols-[302px_302px_302px]

gap-8
sm:gap-10
lg:gap-12
xl:gap-[56px]

justify-center
    
  "
>

              {technologies.map((tech, index) => (

                <div
                  key={index}
                  className="
                   w-full
max-w-[302px]
                    min-h-[156px]
                    rounded-2xl
                    border
                    border-[#2B335F]
                    bg-[#11163A]
                    flex
                    flex-col
                    items-center
                    justify-center
                    transition-all
                    duration-300
                    hover:border-[#5FAEFF]
                    hover:-translate-y-1
                  "
                >

                  {/* Icon */}

                  <img
                    src={tech.icon}
                    alt={tech.title}
                    className="
                      w-[47px]
                      h-[48px]
                      object-contain
                    "
                  />

                  {/* Title */}

                  <h3
                    className="
                      mt-4
                      font-inter
                      font-bold
                      text-[16px]
                      leading-[26px]
                      text-center
                      text-white
                    "
                  >
                    {tech.title}
                  </h3>

                  {/* Subtitle */}

                  <p
                    className="
                      font-inter
                      font-bold
                      text-[16px]
                      leading-[26px]
                      text-center
                      text-[#9AA4C7]
                    "
                  >
                    {tech.subtitle}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>
      
            {/* =========================
            Technology Preview
      ========================== */}

      <div className="max-w-[1277px] mx-auto px-5 sm:px-8 lg:px-[120px] xl:px-[187px] mt-12 sm:mt-14 lg:mt-24">

        {/* Figma Width */}

       

          <div
            className="
              relative
              w-full
              max-w-[1067px]
              overflow-hidden
              rounded-xl 
              sm:rounded-2xl
              border
              border-[#2F365E]
            "
          >

            {/* Image / GIF */}

            <img
              src={techGif}
              alt="Technology Preview"
              className="
                w-full
               h-[240px]
sm:h-[360px]
md:h-[460px]
lg:h-[600px]
                object-cover
              "
            />

            {/* Dark Gradient */}

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-[#090B2D]
                via-[#090B2D]/20
                to-transparent
              "
            />

            {/* Bottom Content */}

          <div
  className="
    absolute
    inset-0
    flex
    items-end
    justify-center
   pb-6
sm:pb-8
md:pb-12
lg:pb-20
    px-6
  "
>
  <div className="w-full max-w-[666px] text-center">

    <h3
      className="
        font-playfair
        font-bold
        text-white
        text-[22px]
sm:text-[28px]
md:text-[32px]
lg:text-[36px]

leading-[40px]
        
      "
    >
                Crafting the Future of Presence
                </h3>

             

            </div>

          </div>

        </div>

      </div>
     
     <div className="px-5 sm:px-8 lg:px-[120px] xl:px-[209px] mt-12 sm:mt-16 lg:mt-20">
        <div className=" relative
         w-full
max-w-[1020px]
         mx-auto
          
          
           rounded-[28px]
sm:rounded-[36px]
lg:rounded-[48px]
            border-2 
            border-[#2B335F]
             bg-white/[0.02] 
             backdrop-blur-sm 
           px-5
sm:px-8
md:px-10
lg:px-[96px]

py-8
sm:py-10
md:py-12
lg:py-20
                  text-center " >
                     {/* Quote Icon */} 
                     <span className="
                      absolute 
                      top-6
                       left-6
                        sm:top-8
                         sm:left-8 
                         lg:top-2
                          lg:left-4
                           font-playfair
                            font-bold
                             text-[48px]
                              sm:text-[56px]
                               lg:text-[68px]
                                leading-none
                                 text-[#7C86FF]
                                  opacity-10 select-none " > 
                                  99 </span>
                                  
                                   {/* Quote */} 
                                   <p className="
                                   
                                     
                                      w-full
                                      w-full
max-w-[828px]
                                       mx-auto 
                                       font-playfair 
                                       italic 
                                       font-normal
                                        text-white 
                                        text-[16px] 
                                        sm:text-[18px] 
                                        lg:text-[22px] 
                                        leading-[30px] 
                                        sm:leading-[34px] 
                                        lg:leading-[38px] " >
                                           "The experience delivered exactly what we were looking for. The level of detail and smooth VR performance made it easy for us to present our project effectively." 
                                           </p> 
                                           {/* Client */} 
                                           <div className="mt-8 sm:mt-10 lg:mt-10">
                                             <p className=" font-inter text-white text-[20px] sm:text-[22px] lg:text-[24px] leading-[32px] " >
                                               — Client Team
                                                </p>
                                                 <div className="flex justify-center gap-2 mt-4 sm:mt-5"> 
                                                  {[...Array(5)].map((_, index) => ( <FaStar key={index} size={20} fill="#FFFFFF" color="#FFFFFF" /> ))}
                                                   </div>
                                    </div>
         </div> 
         </div> 


         {/* =========================
      CTA SECTION
========================= */}

<div className="px-5 sm:px-8 lg:px-10 mt-14 sm:mt-16 lg:mt-20">

  <div
    className="
      relative
      max-w-[1358px]
      mx-auto
      overflow-hidden
      rounded-3xl
      border
      border-[#5E74D6]
      bg-[#27409333]
     

     

     px-5
sm:px-8
md:px-10
lg:px-[104px]

py-10
sm:py-14
lg:py-[80px]
    "
  >

    {/* Background Glow */}

    <div
      className="
        absolute
        inset-0
        bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.35),transparent_65%)]
        pointer-events-none
      "
    />

    {/* Content */}

    <div className="relative z-10 flex flex-col items-center">

      {/* Heading */}

      <h2
        className="
          w-full
max-w-[1150px]
          font-playfair
          font-semibold
          text-white
          text-center
          tracking-[1px]
          text-[28px]
sm:text-[40px]
md:text-[48px]
lg:text-[60px]

leading-[1.2]
        "
      >
        Build Immersive Real Estate Solutions
      </h2>

      {/* Description */}

     <div className="w-full flex justify-center mt-7 lg:px-[209px]">
  <div className="w-full max-w-[720px]">
    <p
      className="
        font-inter
        font-normal
        text-center
        text-white/85
        text-[16px]
sm:text-[17px]
lg:text-[18px]

leading-7
lg:leading-[29px]
      "
    >
      Partner with Abhiwan Technology to create high-quality 3D virtual tours,
      VR experiences, and interactive property visualization solutions.
    </p>
  </div>
</div>

      {/* Buttons */}

      <div
        className="
          mt-7
          flex
          flex-col
          sm:flex-row
          items-center
          gap-5
        "
      >

        {/* Primary Button */}

        <button
          className="
            w-full
            sm:w-[227px]
            h-[58px]
sm:h-[66px]
            rounded-xl
            bg-[#4964FF]
            text-white
            font-inter
            font-medium
            text-[18px]
            transition-all
            duration-300
            hover:bg-[#5D74FF]
          "
        >
          Start Your Project
        </button>

        {/* Secondary Button */}

        <button
          className="
            w-full
            sm:w-[248px]
            h-[66px]
            rounded-xl
            border
            border-white
            text-white
            font-inter
            font-medium
            text-[18px]
            
            transition-all
            duration-300
            hover:bg-white
            hover:text-[#334A9D]
          "
        >
          View More Case Studies
        </button>

      </div>

    </div>

  </div>

</div>

    </section>
  );
};

export default EngineTechnologySection;