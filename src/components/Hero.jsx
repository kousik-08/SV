import * as React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  HERO_CAROUSEL_DATA,
  STATS_DATA,
  COLORS,
} from "../data/mockData";
import BrandLogo from "./BrandLogo";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = (React.useState(0));
  const [isPreloaderVisible, setIsPreloaderVisible] = (React.useState(true));
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 900], [0, 120]);

  // Auto-play carousel
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((idx) => (idx + 1) % HERO_CAROUSEL_DATA.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [HERO_CAROUSEL_DATA.length]);

  // Preloader animation complete
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setIsPreloaderVisible(false);
    }, 2500);
    return () => clearTimeout(timeout);
  }, []);

  const carouselData = HERO_CAROUSEL_DATA[currentSlide];

  return (
    <>
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-hidden bg-charcoal px-4 pb-8 pt-24 sm:px-6 md:px-8"
    >
      {/* Preloader */}
      <AnimatePresence>
        {isPreloaderVisible && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-charcoal z-50"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.7 } }}
          >
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <BrandLogo className="scale-125" />
              </motion.div>
              <motion.div
                className="gold-rule mx-auto mt-5"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.25 }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Carousel Background */}
      <motion.div
        className="pointer-events-none absolute inset-0 h-[115%] w-full"
        style={shouldReduceMotion ? undefined : { y: backgroundY }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={carouselData.id}
            className="hero-image absolute inset-0"
            style={{ backgroundImage: `url('${carouselData.backgroundImage}')` }}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-charcoal/90" />

      <div className="relative z-10 mx-auto flex w-full flex-1 flex-col items-center justify-center py-10">
        <div className="hero-copy w-full max-w-5xl px-1 text-center sm:px-4">
          <motion.p
            className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold sm:tracking-[0.4em] md:text-sm"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Crafted for generations
          </motion.p>
          <motion.h2
            className="text-4xl font-bold tracking-wide text-offwhite sm:text-5xl md:text-7xl md:tracking-wider"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {carouselData.title}
          </motion.h2>
          <motion.p
            className="mx-auto mb-8 mt-5 max-w-2xl text-base text-white/80 sm:text-lg md:text-2xl"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            {carouselData.description}
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-3 sm:gap-4"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <a
              href="#projects"
              className="motion-link rounded-full bg-gold px-5 py-3 text-center text-sm font-medium text-charcoal sm:px-6 sm:text-base"
              style={{ backgroundColor: COLORS.gold, color: COLORS.charcoal }}
            >
              {carouselData.cta1}
            </a>
            <a
              href="#plots"
              className="motion-link rounded-full border border-gold/80 bg-black/20 px-5 py-3 text-center text-sm font-medium text-offwhite backdrop-blur-md hover:bg-gold hover:text-charcoal sm:px-6 sm:text-base"
            >
              {carouselData.cta2}
            </a>
          </motion.div>
        </div>

        <motion.a
          href="#projects"
          className="mt-10 flex min-h-12 flex-col items-center gap-2 px-4 text-[10px] font-medium uppercase tracking-[0.3em] text-white/70"
          animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={shouldReduceMotion ? undefined : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          Scroll to explore
          <span className="h-7 w-px bg-gradient-to-b from-gold to-transparent" />
        </motion.a>
      </div>
    </section>
    <section
      aria-label="Company highlights"
      className="relative z-10 w-full border-y border-white/10 bg-charcoal px-4 py-7 sm:px-6 md:py-8"
    >
      <motion.div
        className="mx-auto grid w-full max-w-6xl grid-cols-2 items-center gap-6 text-center md:grid-cols-4 md:gap-6"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {STATS_DATA.map((stat) => (
          <div key={stat.id} className="min-w-0 px-1 py-2 text-white">
            <div
              className="text-3xl font-bold leading-none text-gold sm:text-4xl md:text-5xl"
              style={{ color: COLORS.gold }}
            >
              {stat.number}
            </div>
            <div className="mx-auto mt-2 max-w-40 text-[10px] font-medium uppercase leading-tight tracking-[0.12em] text-gray-300 sm:text-xs">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
    </>
  );
}