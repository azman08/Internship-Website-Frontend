import { Link } from "react-router-dom";
import {
  FiHome,
  FiBriefcase,
  FiInfo,
  FiMail,
  FiBookOpen,
} from "react-icons/fi";
import { HiArrowRight } from "react-icons/hi";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-black text-white p-4 border-b border-gray-600">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-3xl font-bold">
          <a href="/">
            {" "}
            <p className="w-auto h-10 pl-20 pt-2">Victorieux</p>
          </a>
        </div>
        {/* Menu Items */}
        <div className="hidden md:flex space-x-8 items-center">
          <Link
            to="/"
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition duration-200"
          >
            <FiHome className="text-lg" />
            <span className="text-sm">Home</span>
          </Link>
          <Link
            to="/internship"
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition duration-200"
          >
            <FiBriefcase className="text-lg" />
            <span className="text-sm">Internship</span>
          </Link>
          <Link
            to="/aboutus"
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition duration-200"
          >
            <FiInfo className="text-lg" />
            <span className="text-sm">About Us</span>
          </Link>
          <Link
            to="/contactus"
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition duration-200"
          >
            <FiMail className="text-lg" />
            <span className="text-sm">Contact Us</span>
          </Link>
          <Link
            to="/blogs"
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition duration-200"
          >
            <FiBookOpen className="text-lg" />
            <span className="text-sm">Blogs</span>
          </Link>
          {/* Social Media Icons */}
          <a
            href="https://www.instagram.com/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition duration-200"
          >
            <FaInstagram className="text-lg" />
          </a>
          <a
            href="https://www.linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition duration-200"
          >
            <FaLinkedin className="text-lg" />
          </a>
        </div>
        {/* Button */}
        <div className="hidden md:flex">
          <button className="flex items-center bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition duration-200">
            Internship
            <HiArrowRight className="ml-2 text-lg" />
          </button>
        </div>
        {/* Hamburger Menu */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-3xl focus:outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black absolute w-full z-10 p-4">
          <Link
            to="/"
            className="block py-2 text-gray-400 hover:text-white transition duration-200"
          >
            Home
          </Link>
          <Link
            to="/internship"
            className="block py-2 text-gray-400 hover:text-white transition duration-200"
          >
            Internship
          </Link>
          <Link
            to="/aboutus"
            className="block py-2 text-gray-400 hover:text-white transition duration-200"
          >
            About Us
          </Link>
          <Link
            to="/contactus"
            className="block py-2 text-gray-400 hover:text-white transition duration-200"
          >
            Contact Us
          </Link>
          <Link
            to="/blogs"
            className="block py-2 text-gray-400 hover:text-white transition duration-200"
          >
            Blogs
          </Link>

          {/* Button */}
          <div className="mt-4">
            <button className="w-full flex items-center justify-center bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition duration-200">
              Internship
              <HiArrowRight className="ml-2 text-lg" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
