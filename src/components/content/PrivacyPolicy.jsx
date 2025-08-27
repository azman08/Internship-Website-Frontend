import Footer from "../pages/Footer";

const PrivacyPolicy = () => {
  return (
    <>
      <div className="bg-white">
        <div className="bg-white text-black px-6 py-12 max-w-6xl mx-auto shadow-md rounded-lg">
          <h1 className="text-4xl font-extrabold mb-8 text-center text-gray-800">
            Privacy Policy - Victorieux Technologies
          </h1>
          <p className="mb-6 text-gray-600 leading-relaxed">
            At Victorieux Technologies, we are committed to protecting the
            privacy and confidentiality of our users’ personal information. Our
            Privacy Policy outlines how we collect, use, disclose, and protect
            the information gathered through our website, applications, and
            services.
          </p>

          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Information Collection
          </h2>
          <p className="mb-6 text-gray-600 leading-relaxed">
            We collect personal information such as name, email address, contact
            details, etc., only when voluntarily provided by users. We may also
            collect non-personal information through cookies and similar
            technologies to enhance user experience.
          </p>

          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Use of Information
          </h2>
          <p className="mb-6 text-gray-600 leading-relaxed">
            The information collected is used to provide and improve our
            services, personalize user experience, communicate with users, and
            comply with legal obligations.
          </p>

          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Information Sharing
          </h2>
          <p className="mb-6 text-gray-600 leading-relaxed">
            We do not sell, trade, or rent users’ personal information to third
            parties. However, we may share information with trusted service
            providers who assist us in operating our website and delivering
            services.
          </p>

          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Data Security
          </h2>
          <p className="mb-6 text-gray-600 leading-relaxed">
            We implement appropriate security measures to protect users’
            personal information from unauthorized access, alteration,
            disclosure, or destruction.
          </p>

          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Access and Control
          </h2>
          <p className="mb-6 text-gray-600 leading-relaxed">
            Users have the right to access, update, or delete their personal
            information. They can also opt-out of certain communications or
            withdraw consent for data processing.
          </p>

          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Policy Updates
          </h2>
          <p className="mb-6 text-gray-600 leading-relaxed">
            Our Privacy Policy may be updated periodically to reflect changes in
            our practices or legal requirements. Users will be notified of any
            significant changes.
          </p>

          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Contact Information
          </h2>
          <p className="mb-6 text-gray-600 leading-relaxed">
            For questions or concerns regarding our Privacy Policy, users can
            contact us through the provided contact information.
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
