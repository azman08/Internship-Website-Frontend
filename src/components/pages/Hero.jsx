import { HiArrowRight } from "react-icons/hi";
import { useState } from "react";

const Hero = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <>
      <section className="bg-black text-white h-screen flex items-center relative overflow-hidden">
        <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between relative z-10">
          {/* Left Content */}
          <div className="md:w-1/2 text-center md:text-left pl-6 md:pl-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeIn">
              Empowering Freshers with Real-World Experience – With Mordern
              Projects!
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-6 animate-fadeIn">
              Internships that Build Your Skills and Open New Opportunities for
              Job.
            </p>
            <div className="flex justify-center md:justify-start">
              <button className="bg-white text-black px-6 py-3 rounded-md flex items-center shadow-lg transform hover:scale-105 transition-transform duration-200 mr-4">
                Enroll Now
                <HiArrowRight className="ml-2 text-lg" />
              </button>
              <button className="bg-transparent border border-white text-white px-6 py-3 rounded-md shadow-lg hover:bg-white hover:text-black transition duration-200">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Side - Infinite Sign (Two Circles) */}
          <div className="md:w-1/2 flex justify-center items-center space-x-4">
            {/* First Circle */}
            <div
              className={`w-32 h-32 rounded-full border-4 border-transparent border-t-white animate-spin-slow ${
                hovered ? "glow" : ""
              }`}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            ></div>
            {/* Second Circle */}
            <div
              className={`w-32 h-32 rounded-full border-4 border-transparent border-t-white animate-spin-slow ${
                hovered ? "glow" : ""
              }`}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            ></div>
          </div>
        </div>
      </section>

      {/* Hero Classes */}
      <style>
        {`
          @keyframes spin-slow {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
          @keyframes float {
            0% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-20px);
            }
            100% {
              transform: translateY(0px);
            }
          }
          .animate-spin-slow {
            animation: spin-slow 8s linear infinite;
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
          .glow {
            box-shadow: 0px 0px 20px 10px rgba(255, 255, 255, 0.8);
          }
        `}
      </style>
    </>
  );
};

export default Hero;
