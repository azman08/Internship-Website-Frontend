import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/pages/Navbar.jsx";
import Home from "./components/Home.jsx";
import ConactUs from "./components/pages/ConactUs.jsx";
import TermsAndConditions from "./components/content/Termsandcondition.jsx";
import PrivacyPolicy from "./components/content/PrivacyPolicy.jsx";
import AboutUs from "./components/pages/Aboutus.jsx";
import Internships from "./components/pages/Internships.jsx";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/internship" element={<Internships />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/contactus" element={<ConactUs />} />
        <Route path="/termsandconditions" element={<TermsAndConditions />} />
        <Route path="/privacypolicy" element={<PrivacyPolicy />} />
      </Routes>
    </Router>
  );
};

export default App;
