import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqData = [
  {
    question:
      "What does the internship program at Victorieux Technologies involve?",
    answer:
      "Our internship program focuses on providing hands-on experience in web development. Interns work on real-world projects, receive mentorship from industry professionals, and gain skills in frontend, backend, and full-stack development.",
  },
  {
    question: "Who can apply for the internship?",
    answer:
      "Our internships are open to students and recent graduates with a passion for web development. We welcome candidates with varying levels of experience, though a basic understanding of HTML, CSS, and JavaScript is preferred.",
  },
  {
    question: "How long does the internship last?",
    answer:
      "The duration of our internship program typically ranges from 3 to 6 months, depending on the project and availability of the intern.",
  },
  {
    question: "Is the internship paid?",
    answer:
      "Yes, our internships are paid positions. Interns receive a stipend or hourly wage based on the duration and scope of their internship.",
  },
  {
    question: "What skills will I gain from the internship?",
    answer:
      "Interns will gain practical experience in web development technologies such as React, Node.js, and Tailwind CSS. You'll also improve your problem-solving skills, learn about project management, and gain insights into working in a professional environment.",
  },
  {
    question:
      "Will there be opportunities for full-time employment after the internship?",
    answer:
      "Outstanding interns may be offered full-time positions based on their performance during the internship and the company's hiring needs.",
  },
  {
    question: "How can I apply for the internship?",
    answer:
      "You can apply for our internship program by filling out the application form available on our website or by sending your resume and cover letter to our HR department.",
  },
  {
    question: "What kind of projects will I work on?",
    answer:
      "Interns work on a variety of projects related to web development, including building and enhancing websites, developing new features, and participating in collaborative coding tasks.",
  },
  {
    question: "Do I need to work on-site, or is remote work available?",
    answer:
      "We offer both on-site and remote internship opportunities, depending on the project's requirements and the intern's location.",
  },
  {
    question:
      "Will I receive feedback on my performance during the internship?",
    answer:
      "Yes, we provide regular feedback to help interns improve their skills and understand their progress. Mentorship and guidance are integral parts of our program.",
  },
];

const FAQAboutUs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section bg-white text-black py-8 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold">
            Frequently Asked Questions (FAQ) - Cognifyz Technologies Internship
            Program
          </h2>
        </div>
        <div className="flex flex-col items-center">
          {faqData.map((item, index) => (
            <div key={index} className="w-full max-w-2xl mb-4">
              <div
                className={`border p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                  openIndex === index ? "bg-gray-100" : "bg-white"
                }`}
                onClick={() => handleToggle(index)}
              >
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">{item.question}</span>
                  {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
                </div>
                <div
                  className={`overflow-hidden transition-max-height duration-300 ease-in-out ${
                    openIndex === index ? "max-h-screen" : "max-h-0"
                  }`}
                >
                  <p className="mt-2">{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQAboutUs;
