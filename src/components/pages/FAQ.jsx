import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqData = [
  {
    question: "1 . What is the Victorieux Technologies Internship Program?",
    answer:
      "The Victorieux Technologies Internship Program is a structured learning experience designed to provide students and individuals with hands-on exposure to real-world projects in the field of Web Development",
  },
  {
    question: "2 . Who is eligible to apply for the Internship Program?",
    answer:
      "The internship program is open to students and individuals with varying levels of experience and educational backgrounds. Specific eligibility criteria may be outlined in individual internship postings.",
  },
  {
    question: "3 .How can i Apply for the Internship Program?",
    answer:
      "To Apply for the Internship Program you just have to visit on our Home page of Website then at the right top corner you can click on INTERNSHIP button to Apply and then fill your Details",
  },
  {
    question: "4 . How are interns Selected?",
    answer:
      "Interns are selected based on their Application, Resume, and an Interview. The selection process may vary for different internship positions.",
  },

  {
    question: "5 . What is the duration of the Internship?",
    answer:
      "The duration of the internship is specified in the internship offer letter provided to selected candidates. ",
  },
  {
    question: "6 . Can i apply for multiple internship positions?",
    answer:
      "Yes, you can apply for multiple internship positions if you meet the eligibility criteria for each position. Ensure that you submit separate applications for each role.",
  },
  {
    question: "7 . Can i Apply if i am an international student?",
    answer: "Yes , you can Apply",
  },
  {
    question: "8 . Are the additional Cost of interns?",
    answer:
      "The internship itself is free, there may be nominal document fees associated with services such as offer letter generation, internship certificate issuance, and administrative costs. Details will be communicated as needed.",
  },
  // Add more FAQ items here
];

const FAQ = () => {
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

export default FAQ;
