
import Navbar from "../components/Navbar";
import Experience from "../components/Experience";
import ProfessionalExperience from "../components/ProfessionalExperience";
import Footer from "../components/Footer";

function ExperiencePage() {
  return (
    <>
      <Navbar />
      <main>
        <Experience />
        <ProfessionalExperience />
      </main>
      <Footer />
    </>
  );
}

export default ExperiencePage;
