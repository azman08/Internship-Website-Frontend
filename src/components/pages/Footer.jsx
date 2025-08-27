import { FaLinkedinIn, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6 md:px-12">
        {/* Company Info */}
        <div className="md:col-span-1">
          <h2 className="text-2xl font-bold mb-4">Victorieux Technologies</h2>
          <p className="text-gray-400 mb-4">
            Building pathways for freshers to gain real-world experience through
            Industry-grade Internships.
          </p>
          <div className="flex space-x-4">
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
        </div>

        {/* Quick Links */}
        <div className="md:col-span-1">
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="/internship" className="hover:text-gray-400 transition">
                Internships
              </a>
            </li>
            <li>
              <a href="/contactus" className="hover:text-gray-400 transition">
                Contact Us
              </a>
            </li>
            <li>
              <a href="/blogs" className="hover:text-gray-400 transition">
                Blogs
              </a>
            </li>
            <li>
              <a href="/aboutus" className="hover:text-gray-400 transition">
                About Us
              </a>
            </li>
          </ul>
        </div>

        {/* Terms and conditions*/}
        <div className="md:col-span-1">
          <a
            href="/termsandconditions"
            className="pb-4 hover:text-gray-400 transition"
          >
            Terms and Conditions-Internship
          </a>
          <br />
          <a
            href="/privacypolicy"
            className="pt-4 hover:text-gray-400 transition"
          >
            Privacy Policy
          </a>
        </div>

        {/* Contact Info */}
        <div className="md:col-span-1">
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <p className="text-gray-400">Email: info@internshiphub.com</p>
          <p className="text-gray-400">Phone: +1 123 456 7890</p>
          <p className="text-gray-400">Prayagraj , UttarPradesh</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-600 mt-8 pt-4">
        <p className="text-center text-gray-400">
          © 2024 Victorieux Technologies. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
