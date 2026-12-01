import {
  ABOUT_CONTENT,
  COLORS,
} from "../data/mockData";
import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <h2 className="text-4xl md:text-5xl font-bold text-gold mb-6">
              {ABOUT_CONTENT.title}
            </h2>
            <div className="gold-rule mb-6" />
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              {ABOUT_CONTENT.description}
            </p>

            {/* CTA Button */}
            <a
              href="#contact"
              className="bg-gold text-charcoal px-6 py-3 rounded-full font-medium transition-colors hover:bg-opacity-90"
              style={{ backgroundColor: COLORS.gold, color: COLORS.charcoal }}
            >
              Book a Site Visit
            </a>
          </ScrollReveal>

          {/* 4-Pillar Feature Grid */}
          <div className="space-y-6">
            {ABOUT_CONTENT.pillars.map((pillar, index) => (
              <ScrollReveal key={pillar.id} delay={index * 0.1} amount={0.2}>
                <TiltCard
                  className="depth-card rounded-xl border border-white/10 bg-gradient-to-br from-white to-offwhite p-8 text-charcoal transition-colors hover:bg-gold"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gold font-semibold"
                      style={{ color: COLORS.charcoal }}
                    >
                      {pillar.id}
                    </div>
                    <div>
                      <h4 className="mb-2 text-xl font-bold text-charcoal">
                        {pillar.title}
                      </h4>
                      <p className="leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}