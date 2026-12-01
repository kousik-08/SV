import { COLORS, NAV_LINKS, PRIMARY_CTA } from "../data/mockData";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import BrandLogo from "./BrandLogo";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  const handleScroll = () => {
    setIsScrolling(window.scrollY > 100);
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 transition-colors duration-300"
      animate={{
        backgroundColor: isScrolling ? "rgba(18, 20, 23, 0.94)" : "rgba(18, 20, 23, 0.42)",
        boxShadow: isScrolling ? "0 12px 32px rgba(0, 0, 0, 0.22)" : "0 0 0 rgba(0, 0, 0, 0)",
      }}
      transition={{ duration: 0.35 }}
      style={{ backdropFilter: "blur(20px)" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="rounded-md" aria-label="SV Dynamic Constro home">
          <BrandLogo />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`text-white transition-colors duration-300 ${isScrolling ? "text-gray-400" : "text-offwhite"}`}
              style={{ color: isScrolling ? "#8B8E94" : "#F8F7F4" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="motion-link rounded-full bg-gold px-4 py-2 font-medium text-charcoal"
            style={{ backgroundColor: COLORS.gold, color: COLORS.charcoal }}
          >
            {PRIMARY_CTA.label}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-charcoal bg-opacity-90 flex flex-col items-center justify-center gap-8 z-40">
            <a
              href="#home"
              className="text-offwhite text-2xl font-medium transition-colors"
              onClick={toggleMenu}
            >
              Home
            </a>
            <a
              href="#projects"
              className="text-offwhite text-2xl font-medium transition-colors"
              onClick={toggleMenu}
            >
              Project Portal
            </a>
            <a
              href="#plots"
              className="text-offwhite text-2xl font-medium transition-colors"
              onClick={toggleMenu}
            >
              Plots
            </a>
            <a
              href="#gallery"
              className="text-offwhite text-2xl font-medium transition-colors"
              onClick={toggleMenu}
            >
              Carousels/Gallery
            </a>
            <a
              href="#about"
              className="text-offwhite text-2xl font-medium transition-colors"
              onClick={toggleMenu}
            >
              About
            </a>
            <a
              href="#contact"
              className="text-offwhite text-2xl font-medium transition-colors"
              onClick={toggleMenu}
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </motion.nav>
  );
}