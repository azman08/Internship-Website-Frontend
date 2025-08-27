import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import Wave from "./Wave";
import Footer from "./Footer";

const ContactUs = () => {
  return (
    <>
      <section className="bg-black text-white h-screen flex items-center relative overflow-hidden pb-16">
        <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between relative z-10">
          {/* Left Content */}
          <div className="md:w-1/2 text-center md:text-left pl-6 md:pl-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeIn">
              Would You Like To Contact Us?
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-6 animate-fadeIn">
              We are always open to connect with you in your Journey and help
              you out with your unsolved Queries
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <FaFacebookF className="text-white hover:text-gray-400 transition duration-200" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <FaTwitter className="text-white hover:text-gray-400 transition duration-200" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <FaLinkedinIn className="text-white hover:text-gray-400 transition duration-200" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <FaInstagram className="text-white hover:text-gray-400 transition duration-200" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <FaGithub className="text-white hover:text-gray-400 transition duration-200" />
              </a>
            </div>
            <div className="flex justify-center md:justify-start"></div>
          </div>

          {/* Right Side Div*/}
          <div className="pt-10 md:w-1/2 flex justify-center items-center space-x-4">
            <img
              src="../../../public/contactus.png"
              alt="ContactUs"
              className="h-26 w-auto"
            />
          </div>
        </div>
      </section>
      <Wave />
      <section className="bg-white text-black h-screen flex items-center relative overflow-hidden">
        <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between relative z-10">
          {/* Right Side Div*/}
          <div className="pt-10 md:w-1/2 flex justify-center items-center space-x-4 ">
            <img
              src="../../../public/contactusmail.png"
              alt="ContactUs"
              className=""
            />
          </div>
          {/* Left Content */}
          <div className="md:w-1/2 text-center md:text-left pl-6 md:pl-12">
            <h3 className="text-2xl font-semibold md:text-4xl mb-4 animate-fadeIn">
              Mail Us
            </h3>
            <p className="text-lg md:text-xl text-gray-600 mb-6 animate-fadeIn">
              Have something that you would like to Share with Us or Something
              you would like to know about, Feel free to write us over the Mail
            </p>
            <p className="text-2xl md:text-2xl font-bold text-gray-700 animate-fadeIn">
              victoriuxtechnologies@gmail.com
            </p>
            <div className="flex justify-center md:justify-start"></div>
          </div>
        </div>
      </section>
      <section className="bg-white text-black h-screen flex items-center relative overflow-hidden">
        <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between relative z-10">
          {/* Left Content */}
          <div className="md:w-1/2 text-center md:text-left pl-6 md:pl-12">
            <h3 className="text-2xl font-semibold md:text-4xl mb-4 animate-fadeIn">
              Call Us
            </h3>
            <p className="text-lg md:text-xl text-gray-600 mb-6 animate-fadeIn">
              If You have Important to ask about or have any queries you can
              Call on our Official Number and get your Problems Solved with our
              Professional Technical Team.
            </p>
            <p className="text-2xl md:text-2xl font-bold text-gray-700 animate-fadeIn">
              +91123456788
            </p>
            <div className="flex justify-center md:justify-start"></div>
          </div>

          {/* Right Side Div*/}
          <div className="pt-10 md:w-1/2 flex justify-center items-center space-x-4 ">
            <img
              src="../../../public/contactusnumber.png"
              alt="ContactUs"
              className=""
            />
          </div>
        </div>
      </section>
      <section className="bg-white text-black h-screen flex items-center relative overflow-hidden">
        <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between relative z-10">
          {/* Right Side Div*/}
          <div className="pt-10 md:w-1/2 flex justify-center items-center space-x-4 ">
            <img
              src="../../../public/join.png"
              alt="ContactUs"
              className="h-80 w-auto"
            />
          </div>
          {/* Left Content */}
          <div className="md:w-1/2 text-center md:text-left pl-6 md:pl-12">
            <h3 className="text-2xl font-semibold md:text-4xl mb-4 animate-fadeIn">
              Join Us
            </h3>
            <p className="text-lg md:text-xl text-gray-600 mb-6 animate-fadeIn">
              Join Our Internships Program to get Hands-On Practice on our
              Mordern Web Development Projects
            </p>
            {/* Button */}
            <div className="hidden md:flex">
              <button className="flex items-center bg-black text-white px-4 py-2 rounded">
                Explore
                <HiArrowRight className="ml-2 text-lg text-white" />
              </button>
            </div>
            <div className="flex justify-center md:justify-start"></div>
          </div>
        </div>
      </section>
      <Wave />
      <Footer />
    </>
  );
};

export default ContactUs;
