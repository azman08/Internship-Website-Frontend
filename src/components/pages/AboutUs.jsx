import FAQAboutUs from "./FAQAboutUs";
import Footer from "./Footer";

const AboutUs = () => {
  return (
    <>
      <div>
        <section className="bg-white text-black h-screen flex items-center relative overflow-hidden">
          <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between relative z-10">
            {/* Right Side Div*/}
            <div className="pt-10 md:w-1/2 flex justify-center items-center space-x-4 ">
              <img
                src="../../../public/rocket.png"
                alt="AboutUs"
                className=""
              />
            </div>
            {/* Left Content */}
            <div className="md:w-1/2 text-center md:text-left pl-6 md:pl-12">
              <h3 className="text-4xl font-semibold md:text-4xl mb-4 animate-fadeIn">
                About Us
              </h3>
              <p className="text-lg md:text-xl text-gray-600 pr-14 mb-6 animate-fadeIn">
                At <strong>Victorieux Technologies</strong>, we are dedicated to
                equipping freshers with hands-on experience through our
                exclusive web development internship programs. Our mission is to
                provide aspiring developers with the skills, knowledge, and
                practical experience needed to excel in the rapidly evolving
                tech industry. Through real-world projects, expert mentorship,
                and collaborative learning environments, we focus on building
                strong foundations in frontend, backend, and full-stack web
                development. <strong>Victorieux Technologies</strong>
                <span className="ml-1">is</span> committed to helping interns
                transition seamlessly from learners to professionals, preparing
                them to meet industry demands and kick-start their careers in
                web development.
              </p>
              <div className="flex justify-center md:justify-start"></div>
            </div>
          </div>
        </section>
        <section className="bg-white text-black h-screen flex items-center relative overflow-hidden">
          <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between relative z-10">
            {/* Left Content */}
            <div className="md:w-1/2 text-center md:text-left pl-6 md:pl-12">
              <p className="text-m md:text-m text-gray-600 pr-14 mb-6 animate-fadeIn">
                At Victorieux Technologies, we have recently embarked on hosting
                webinars to inspire and engage with a growing community of
                aspiring web developers. Though we are just getting started, our
                vision extends far beyond the present, as we work towards making
                a lasting impact in the tech world. Our future projects aim to
                provide valuable learning experiences, featuring insights from
                industry leaders who will share both their success stories and
                the lessons learned from their challenges. Even at this early
                stage, we are committed to growing alongside our community,
                fostering collective success and development for all involved
              </p>
              <div className="flex justify-center md:justify-start"></div>
            </div>
            {/* Right Side Div*/}
            <div className="pt-10 md:w-1/2 flex justify-center items-center space-x-4 ">
              <img
                src="../../../public/icon/aboutus2.png"
                alt="AboutUs"
                className=""
              />
            </div>
          </div>
        </section>
        <section className="bg-white text-black py-16 flex flex-col items-center">
          {/* Main Heading */}
          <h2 className="text-5xl font-bold text-center mb-6">Our Mission</h2>
          <p className="text-xl font-semibold text-center mb-12">
            “Embracing Challenges to Learn”
          </p>

          {/* 3 Divs Side by Side */}
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Div 1 */}
            <div className="p-6 bg-gray-100 shadow-lg rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-4">Empower Growth</h3>
              <p>
                Learning is a continual journey! We ensure there is always
                support available to guide you along the way.
              </p>
            </div>

            {/* Div 2 */}
            <div className="p-6 bg-gray-100 shadow-lg rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-4">
                Offer Learning Opportunities
              </h3>
              <p>
                At Victorieux Technologies, our goal is to create numerous
                opportunities for aspiring developers to advance their skills.
              </p>
            </div>

            {/* Div 3 */}
            <div className="p-6 bg-gray-100 shadow-lg rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-4">
                Shape a Brighter Future
              </h3>
              <p>
                By investing in learners and providing valuable resources, we
                are laying the groundwork for a better tomorrow.
              </p>
            </div>
          </div>
        </section>
      </div>
      <FAQAboutUs />
      <Footer />
    </>
  );
};

export default AboutUs;
