import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import FrontendProjects from "@/components/FrontendProjects";
import BackendProjects from "@/components/BackendProjects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Experience />
        <FrontendProjects />
        <BackendProjects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
