import React from "react";
import logo from "../../assets/images/abhiwan.png"; 
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter
} from "react-icons/fa6";

const Footer = () => {
  const countries = [
    {
      country: "INDIA",
      address:
        "301, Syadwad Business Park, H32, Sector 63, Noida (Head Office)",
    },
    {
      country: "UNITED STATES",
      address:
        "711 S Glendora Ave West Covina, CA",
    },
    {
      country: "UNITED KINGDOM",
      address:
        "86-90 Paul Street, London, EC2A 4NE England",
    },
    {
      country: "UAE",
      address:
        "Ontario Tower Dubai, UAE",
    },
    {
      country: "CANADA",
      address:
        "7168 179 ST, Surrey BC, V3S8C5",
    },
  ];

  return (
    <footer className="w-full bg-black text-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10">

        {/* Logo */}
        <div className="flex justify-center ">
          <img
            src={logo}
            alt="logo"
            className="w-full max-w-[1254px] h-auto"
          />
        </div>

        {/* Global Presence */}
        <h2 className="text-center text-blue-500 font-bold text-xl mt-4">
          OUR GLOBAL PRESENCE
        </h2>

       
{/* Countries */}

<div className="lg:px-4">
<div className="grid grid-cols-2 md:grid-cols-5 mt-10">

  {countries.map((item, index) => (
    <div
      key={index}
      className={`
        relative
        text-center
        p-4 sm:p-5 md:p-6
        ${index === 0 ? "col-span-2 md:col-span-1" : ""}
      `}
    >

      {/* Mobile Horizontal Divider */}
      {index !== 0 && (
        <div
          className="
            md:hidden
            absolute
            top-0
            left-1/2
            -translate-x-1/2
            h-px
            w-[80%]
            bg-gradient-to-r
            from-transparent
            via-gray-500
            to-transparent
          "
        />
      )}

      <h3 className="font-bold text-sm sm:text-base md:text-lg mb-3">
        {item.country}
      </h3>

      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
        {item.address}
      </p>

      {/* Desktop Vertical Divider */}
      {index !== countries.length - 1 && (
        <div
          className="
            hidden md:block
            absolute
            top-1/2
            right-0
            -translate-y-1/2
            w-px
            h-[70%]
            bg-gradient-to-b
            from-transparent
            via-gray-500
            to-transparent
          "
        />
      )}

    </div>
  ))}

</div>
</div>
        

        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mt-12">

          {/* Company */}
          <div>
            <h3 className="text-blue-500 font-bold mb-4">
              OUR COMPANY
            </h3>

            <ul className="space-y-2 text-gray-300">
              <li>Home</li>
              <li>Services</li>
              <li>Portfolio</li>
              <li>Blogs</li>
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Careers ↗</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-blue-500 font-bold mb-4">
              SERVICES
            </h3>

            <ul className="space-y-2 text-gray-300">
              <li>Esports Games</li>
              <li>Adver Gaming</li>
              <li>3D Game Art</li>
              <li>3D Product Modelling</li>
              <li>Digital Twin</li>
              <li>Augmented Reality</li>
              <li>Virtual Reality</li>
            </ul>
          </div>

          {/* Services 2 */}
          <div>
            <h3 className="text-blue-500 font-bold mb-4">
              SERVICES
            </h3>

            <ul className="space-y-2 text-gray-300">
              <li>Blockchain Development</li>
              <li>Interactive Kiosks</li>
              <li>AI / ML</li>
              <li>Digital Marketing</li>
              <li>Web3 Games Development</li>
              <li>MVP Prototyping</li>
              <li>White Labelling</li>
            </ul>
          </div>

          {/* Social */}
        {/* Social */}
<div>
  <h3 className="text-blue-500 font-bold mb-4">
    FOLLOW US ON
  </h3>

  <div className="space-y-3 w-[180px]">

    <div className="bg-gray-800 rounded-lg px-4 py-2 flex items-center gap-3 w-full">
      <FaFacebookF />
      <span>Facebook</span>
    </div>

    <div className="bg-gray-800 rounded-lg px-4 py-2 flex items-center gap-3 w-full">
      <FaInstagram />
      <span>Instagram</span>
    </div>

    <div className="bg-gray-800 rounded-lg px-4 py-2 flex items-center gap-3 w-full">
      <FaXTwitter />
      <span>X (Twitter)</span>
    </div>

    <div className="bg-gray-800 rounded-lg px-4 py-2 flex items-center gap-3 w-full">
      <FaLinkedinIn />
      <span>LinkedIn</span>
    </div>

  </div>
</div>

          {/* Contact */}
          <div>
            <h3 className="text-blue-500 font-bold mb-4">
              CONTACT US
            </h3>

            <div className="space-y-3 text-gray-300">

              <p>
                <strong>For Sales :</strong>{" "}+91 95991458505
              </p>

              <p>
                <strong>For HR :</strong>{" "}+91 9910655805
              </p>

              <p>
                <strong>Mail Us :</strong>{" "}sales@company.com
              </p>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-10 pt-6">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <div className="flex gap-6 text-gray-400 text-sm">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
            </div>

            <p className="text-gray-400 text-sm text-center">
              ©2026 All Rights Reserved by Company Name
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;