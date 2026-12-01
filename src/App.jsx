import { useEffect, useState } from "react";
import "./styles/globals.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectPortal from "./components/ProjectPortal";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Carousel from "./components/Carousel";
import Footer from "./components/Footer";
import { PROJECT_CARDS } from "./data/mockData";
import HouseDetails from "./pages/HouseDetails";

function App() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (path) => {
    window.history.pushState({}, "", path);
    setPathname(window.location.pathname);
    window.scrollTo(0, 0);
  };

  const houseRoute = pathname.match(/^\/houses\/(\d+)\/?$/);
  if (houseRoute) {
    const house = PROJECT_CARDS.find(
      (project) => project.type === "house" && project.id === Number(houseRoute[1]),
    );

    return <HouseDetails house={house} onBack={() => navigateTo("/")} />;
  }

  return (
    <div className="app-shell min-h-screen bg-charcoal text-offwhite">
        {/* Navbar */}
        <Navbar />

        {/* Hero Section */}
        <Hero />

        {/* Project Portal Section */}
        <ProjectPortal onViewDetails={(id) => navigateTo(`/houses/${id}`)} />

        {/* Carousels Section */}
        <section id="gallery" className="py-24 bg-slate-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gold mb-4">
                Featured Showcase
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Explore our featured buildings, construction milestones, and residential
                infrastructure through our interactive carousels.
              </p>
            </div>

            {/* Carousel 1: Featured Buildings & Construction Milestones */}
            <div className="mb-12">
              <h3 className="text-2xl font-medium text-gold mb-6">Featured Buildings &amp; Construction Milestones</h3>
              <Carousel type="buildings" />
            </div>

            {/* Carousel 2: Residential Plots & Infrastructure */}
            <div className="mb-12">
              <h3 className="text-2xl font-medium text-gold mb-6">Residential Plots &amp; Infrastructure</h3>
              <Carousel type="infrastructure" />
            </div>

            {/* Carousel 3: Client Testimonials */}
            <div>
              <h3 className="text-2xl font-medium text-gold mb-6">Client Testimonials &amp; Reviews</h3>
              <Carousel type="testimonials" />
            </div>
          </div>
        </section>

        {/* About Section */}
        <AboutSection />

        {/* Contact Section */}
        <ContactSection />

        {/* Footer */}
        <Footer />
    </div>
  );
}

export default App;