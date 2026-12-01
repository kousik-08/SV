import { ArrowLeft, ArrowUpRight, BedDouble, Building2, Ruler } from "lucide-react";
import { motion } from "framer-motion";
import { PROPERTY_IMAGES } from "../data/mockData";
import ScrollReveal from "../components/ScrollReveal";

export default function HouseDetails({ house, onBack }) {
  if (!house) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-charcoal px-6 text-center text-offwhite">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">Home not found</p>
          <h1 className="mb-6 text-3xl font-semibold">This residence is no longer available.</h1>
          <button onClick={onBack} className="motion-link rounded-full bg-gold px-6 py-3 font-semibold text-charcoal">
            Back to featured homes
          </button>
        </div>
      </main>
    );
  }

  const imageIndex = (house.id - 1 + PROPERTY_IMAGES.length) % PROPERTY_IMAGES.length;
  const gallery = [
    house.image,
    PROPERTY_IMAGES[(imageIndex + 3) % PROPERTY_IMAGES.length],
    PROPERTY_IMAGES[(imageIndex + 6) % PROPERTY_IMAGES.length],
  ];

  return (
    <main className="min-h-screen bg-charcoal pb-20 text-offwhite">
      <div className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-gold"
        >
          <ArrowLeft size={18} />
          Back to featured homes
        </button>

        <motion.section
          className="relative flex min-h-[420px] items-end overflow-hidden rounded-3xl md:min-h-[560px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <img
            src={house.image}
            alt={`${house.name} exterior`}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/35 to-black/5" />
          <div className="relative z-10 max-w-3xl p-7 md:p-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-gold">
              Block {house.block} · {house.status}
            </p>
            <h1 className="text-4xl font-bold md:text-6xl">{house.name}</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
              {house.highlight}. A thoughtfully designed {house.bedrooms} residence
              with generous living spaces and considered architectural details.
            </p>
          </div>
        </motion.section>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <ScrollReveal>
              <div className="grid grid-cols-3 gap-3 md:gap-5">
                {gallery.map((image, index) => (
                  <div key={image} className="h-28 overflow-hidden rounded-xl bg-slate md:h-48">
                    <img
                      src={image}
                      alt={`${house.name} view ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="mt-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">The residence</p>
              <h2 className="mb-4 text-2xl font-semibold md:text-3xl">Designed around the way you live</h2>
              <p className="max-w-3xl leading-relaxed text-white/65">
                {house.name} brings together refined materials, natural light and
                practical modern comforts. Explore the home in person with our
                project team and discover the details that make it your own.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="right">
            <aside className="glass-panel rounded-2xl p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">At a glance</p>
              <div className="mt-6 space-y-5">
                <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                  <BedDouble className="text-gold" size={21} />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/45">Layout</p>
                    <p className="mt-1 font-medium">{house.bedrooms}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                  <Ruler className="text-gold" size={21} />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/45">Area</p>
                    <p className="mt-1 font-medium">{house.area}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                  <Building2 className="text-gold" size={21} />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/45">Residence</p>
                    <p className="mt-1 font-medium">Block {house.block}</p>
                  </div>
                </div>
              </div>
              <a
                href="/#contact"
                className="motion-link mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-semibold text-charcoal"
              >
                Arrange a private tour <ArrowUpRight size={17} />
              </a>
              <p className="mt-4 text-center text-xs text-white/45">
                Our team will help you explore availability and next steps.
              </p>
            </aside>
          </ScrollReveal>
        </div>
      </div>
    </main>
  );
}
