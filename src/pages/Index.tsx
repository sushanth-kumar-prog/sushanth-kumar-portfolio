import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import SkillTree from "@/components/SkillTree";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { Helmet } from "react-helmet";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Sushanth Kumar | Data Analyst & CS Student Portfolio</title>
        <meta
          name="description"
          content="Portfolio of Sushanth Kumar - Second-year CS student specializing in data analytics, Python, SQL, and machine learning. Turning messy data into clear visual stories."
        />
        <meta
          name="keywords"
          content="Sushanth Kumar, Data Analyst, CS Student, Python, SQL, Machine Learning, Portfolio"
        />
        <meta property="og:title" content="Sushanth Kumar | Data Player Portfolio" />
        <meta
          property="og:description"
          content="CS Student & Data Storyteller - Transforming data into actionable insights"
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://sushanth.dev" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navigation />
        <main>
          <HeroSection />
          <SkillTree />
          <ProjectsSection />
          <ExperienceSection />
          <AboutSection />
          <ContactSection />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </>
  );
};

export default Index;
