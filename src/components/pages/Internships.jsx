import { HiArrowRight } from "react-icons/hi";
import Footer from "./Footer";
import ModernHr from "./MordernHr";

const Internships = () => {
  return (
    <>
      <section className="bg-black text-white py-20">
        <div className="container mx-auto px-6">
          {/* Motivational Heading */}
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-extrabold mb-4">Internships</h2>
            <p className="text-gray-400 text-lg">
              These Web Development Internships will enhance your skills and
              give you industry grade Experience.
            </p>
          </div>

          {/* Internship Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Internship Card 1 */}
            <div className="relative bg-white/30 backdrop-blur-lg border border-white/20 rounded-lg shadow-lg p-6 transform transition-transform duration-500 hover:scale-105 hover:rotate-1 hover:shadow-2xl group">
              {/* Icon at the top-right corner */}
              <div className="flex flex-col">
                <div className="absolute top-4 right-4 w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center rounded-full shadow-md group-hover:from-gray-500 group-hover:to-gray-700 transition-all duration-300">
                  {/* You can add your icon or PNG here */}
                  <img
                    src="../../../public/icon/js.png"
                    alt="Icon"
                    className="w-6 h-6"
                  />
                </div>
                <div className="absolute top-4 right-14 w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center rounded-full shadow-md group-hover:from-gray-500 group-hover:to-gray-700 transition-all duration-300">
                  {/* You can add your icon or PNG here */}
                  <img
                    src="../../../public/icon/css.png"
                    alt="Icon"
                    className="w-6 h-6"
                  />
                </div>
                <div className="absolute top-4 right-24 w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center rounded-full shadow-md group-hover:from-gray-500 group-hover:to-gray-700 transition-all duration-300">
                  {/* You can add your icon or PNG here */}
                  <img
                    src="../../../public/icon/html.png"
                    alt="Icon"
                    className="w-6 h-6"
                  />
                </div>
              </div>

              <h3 className="text-2xl font-semibold mb-4 text-black">
                Frontend Development
              </h3>
              <p className="text-black mb-6">
                Dive Deeper in Frontend Develpment using Vanilla Js and React Js
                and create Mordern UI
              </p>

              <a
                href="https://example.com/software-engineering"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-4 py-2 rounded-md flex items-center hover:bg-gray-700 transition duration-300"
              >
                Apply for Internship <HiArrowRight className="ml-2" />
              </a>
            </div>

            {/* Internship Card 2 */}
            <div className="relative bg-white/30 backdrop-blur-lg border border-white/20 rounded-lg shadow-lg p-6 transform transition-transform duration-500 hover:scale-105 hover:rotate-1 hover:shadow-2xl group">
              {/* Icon at the top-right corner */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center rounded-full shadow-md group-hover:from-gray-500 group-hover:to-gray-700 transition-all duration-300">
                {/* You can add your icon or PNG here */}
                <img
                  src="../../../public/icon/js.png"
                  alt="Icon"
                  className="w-6 h-6"
                />
              </div>

              <h3 className="text-2xl font-semibold mb-4 text-black">
                Javascript Development
              </h3>
              <p className="text-black mb-6">
                Get to know the core concepts of Javascript by performing
                Mordern Projects.
              </p>

              <a
                href="https://example.com/software-engineering"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-4 py-2 rounded-md flex items-center hover:bg-gray-700 transition duration-300"
              >
                Apply for Internship <HiArrowRight className="ml-2" />
              </a>
            </div>

            {/* Internship Card 3 */}
            <div className="relative bg-white/30 backdrop-blur-lg border border-white/20 rounded-lg shadow-lg p-6 transform transition-transform duration-500 hover:scale-105 hover:rotate-1 hover:shadow-2xl group">
              {/* Icon at the top-right corner */}
              <div className="flex flex-row">
                <div className="absolute top-2 right-6 w-16 h-16  bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center rounded-full shadow-md group-hover:from-gray-500 group-hover:to-gray-700 transition-all duration-300">
                  {/* You can add your icon or PNG here */}
                  <img
                    src="../../../public/icon/MERN.png"
                    alt="Icon"
                    className="w-14 h-6"
                  />
                </div>
              </div>

              <h3 className="text-2xl font-semibold mb-4 text-black mr-4">
                MERN Development
              </h3>
              <p className="text-black mb-6">
                MERN Development is the Mordern Trend to create website for
                Building Full Stack Development Websites
              </p>

              <a
                href="https://example.com/software-engineering"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-4 py-2 rounded-md flex items-center hover:bg-gray-700 transition duration-300"
              >
                Apply for Internship <HiArrowRight className="ml-2" />
              </a>
            </div>

            {/* Internship Card 4 */}
            <div className="relative bg-white/30 backdrop-blur-lg border border-white/20 rounded-lg shadow-lg p-6 transform transition-transform duration-500 hover:scale-105 hover:rotate-1 hover:shadow-2xl group">
              {/* Icon at the top-right corner */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center rounded-full shadow-md group-hover:from-gray-500 group-hover:to-gray-700 transition-all duration-300">
                {/* You can add your icon or PNG here */}
                <img
                  src="../../../public/icon/python.png"
                  alt="Icon"
                  className="w-6 h-6"
                />
              </div>

              <h3 className="text-2xl font-semibold mb-4 text-black">
                Python Development
              </h3>
              <p className="text-black mb-6">
                Dive Deep into Advanced Concepts Of Python.
              </p>

              <a
                href="https://example.com/software-engineering"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-4 py-2 rounded-md flex items-center hover:bg-gray-700 transition duration-300"
              >
                Apply for Internship <HiArrowRight className="ml-2" />
              </a>
            </div>

            {/* Internship Card 5 */}
            <div className="relative bg-white/30 backdrop-blur-lg border border-white/20 rounded-lg shadow-lg p-6 transform transition-transform duration-500 hover:scale-105 hover:rotate-1 hover:shadow-2xl group">
              {/* Icon at the top-right corner */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center rounded-full shadow-md group-hover:from-gray-500 group-hover:to-gray-700 transition-all duration-300">
                {/* You can add your icon or PNG here */}
                <img
                  src="../../../public/icon/backend (1).jpg"
                  alt="Icon"
                  className="w-6 h-6"
                />
              </div>

              <h3 className="text-2xl font-semibold mb-4 text-black">
                Backend Development
              </h3>
              <p className="text-black mb-6">
                Master Backend using Express and Node JS.
              </p>

              <a
                href="https://example.com/software-engineering"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-4 py-2 rounded-md flex items-center hover:bg-gray-700 transition duration-300"
              >
                Apply for Internship <HiArrowRight className="ml-2" />
              </a>
            </div>

            {/* Internship Card 6 */}
            <div className="relative bg-white/30 backdrop-blur-lg border border-white/20 rounded-lg shadow-lg p-6 transform transition-transform duration-500 hover:scale-105 hover:rotate-1 hover:shadow-2xl group">
              {/* Icon at the top-right corner */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center rounded-full shadow-md group-hover:from-gray-500 group-hover:to-gray-700 transition-all duration-300">
                {/* You can add your icon or PNG here */}
                <img
                  src="../../../public/icon/react.png"
                  alt="Icon"
                  className="w-6 h-6"
                />
              </div>

              <h3 className="text-2xl font-semibold mb-4 text-black">
                React JS Development
              </h3>
              <p className="text-black mb-6">
                Dive Deep into Advanced Concepts Of Python and create mordern UI
                using React JS
              </p>

              <a
                href="https://example.com/software-engineering"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-4 py-2 rounded-md flex items-center hover:bg-gray-700 transition duration-300"
              >
                Apply for Internship <HiArrowRight className="ml-2" />
              </a>
            </div>
            {/* Internship Card 7 */}
            <div className="relative bg-white/30 backdrop-blur-lg border border-white/20 rounded-lg shadow-lg p-6 transform transition-transform duration-500 hover:scale-105 hover:rotate-1 hover:shadow-2xl group">
              {/* Icon at the top-right corner */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center rounded-full shadow-md group-hover:from-gray-500 group-hover:to-gray-700 transition-all duration-300">
                {/* You can add your icon or PNG here */}
                <img
                  src="../../../public/icon/java.png"
                  alt="Icon"
                  className="w-10 h-8"
                />
              </div>

              <h3 className="text-2xl font-semibold mb-4 text-black">
                Java Programming
              </h3>
              <p className="text-black mb-6">
                Join our 4-week internship program and master Java from home,
                unlocking incredible job prospects with hands-on training in web
                development and deployment.
              </p>

              <a
                href="https://example.com/software-engineering"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-4 py-2 rounded-md flex items-center hover:bg-gray-700 transition duration-300"
              >
                Apply for Internship <HiArrowRight className="ml-2" />
              </a>
            </div>
            {/* Internship Card 8 */}
            <div className="relative bg-white/30 backdrop-blur-lg border border-white/20 rounded-lg shadow-lg p-6 transform transition-transform duration-500 hover:scale-105 hover:rotate-1 hover:shadow-2xl group">
              {/* Icon at the top-right corner */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center rounded-full shadow-md group-hover:from-gray-500 group-hover:to-gray-700 transition-all duration-300">
                {/* You can add your icon or PNG here */}
                <img
                  src="../../../public/icon/C++_logo.png"
                  alt="Icon"
                  className="w-8 h-8"
                />
              </div>

              <h3 className="text-2xl font-semibold mb-4 text-black">
                C++ Programming
              </h3>
              <p className="text-black mb-6">
                Master C++ programming from home and unlock amazing job
                opportunities with our 4-week certification internship.
              </p>

              <a
                href="https://example.com/software-engineering"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-4 py-2 rounded-md flex items-center hover:bg-gray-700 transition duration-300"
              >
                Apply for Internship <HiArrowRight className="ml-2" />
              </a>
            </div>
          </div>
        </div>

        {/* Tailwind Custom Styles */}
        <style>
          {`
          .group:hover .group-hover\\:opacity-25 {
            opacity: 0.25;
          }
          .group:hover .group-hover\\:text-purple-500 {
            color: #D61C4E;
          }
          .group:hover .group-hover\\:rotate-1 {
            transform: rotate(1deg);
          }
        `}
        </style>
      </section>
      <ModernHr />
      <Footer />;
    </>
  );
};

export default Internships;
