import { FOOTER_LINKS, SOCIAL_LINKS } from "../data/mockData";
import ScrollReveal from "./ScrollReveal";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  return (
    <footer id="footer" className="bg-charcoal py-16">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="mb-12 grid grid-cols-2 gap-12 md:grid-cols-4">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <a href="#home" className="mb-6 inline-flex rounded-md" aria-label="SV Dynamic Constro home">
              <BrandLogo />
            </a>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium residential development and construction services. Creating
              architectural landmarks with quality, transparency, and sustainability.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-medium text-offwhite mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Project Portal Shortcuts */}
          <div>
            <h4 className="text-lg font-medium text-offwhite mb-4">Project Portal</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#projects"
                  className="text-gray-400 hover:text-gold transition-colors"
                >
                  House Buildings
                </a>
              </li>
              <li>
                <a
                  href="#plots"
                  className="text-gray-400 hover:text-gold transition-colors"
                >
                  Residential Plots
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="text-gray-400 hover:text-gold transition-colors"
                >
                  Carousels/Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-medium text-offwhite mb-4">
              Newsletter
            </h4>
            <p className="text-gray-400 text-sm mb-3">
              Get latest updates on new projects and exclusive offers.
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder="Enter email"
                className="w-full px-4 py-3 rounded-lg bg-slate text-offwhite placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <button
                className="absolute right-0 top-0 px-4 py-3 rounded-r-lg bg-gold text-charcoal"
              >
                Subscribe
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom Footer */}
        <ScrollReveal className="flex flex-col items-center justify-between gap-4 border-t border-slate-500 pt-8 md:flex-row">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} SV Dynamic Constro. All rights reserved.
          </p>
          <div className="flex gap-6">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}