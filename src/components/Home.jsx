import Hero from "../components/pages/Hero.jsx";
import FAQ from "./pages/FAQ.jsx";
import Footer from "./pages/Footer.jsx";
import Internships from "./pages/InternshipOverview.jsx";
import ModernHr from "./pages/MordernHr.jsx";

const Home = () => {
  return (
    <div>
      <Hero />
      <ModernHr />
      <Internships />
      <ModernHr />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Home;
