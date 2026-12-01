import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CAROUSEL_1_DATA, CAROUSEL_2_DATA, TESTIMONIALS_DATA } from "../data/mockData";
import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";

const Carousel = ({ type = "buildings", className = "" }) => {
  let data;

  switch (type) {
    case "buildings":
      data = CAROUSEL_1_DATA;
      break;
    case "infrastructure":
      data = CAROUSEL_2_DATA;
      break;
    case "testimonials":
      data = TESTIMONIALS_DATA;
      break;
    default:
      data = CAROUSEL_1_DATA;
  }

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [direction, setDirection] = React.useState(1);

  // Auto-play
  React.useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((index) => (index + direction + data.length) % data.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPlaying, direction, data.length]);

  return (
    <ScrollReveal>
      <TiltCard
        className={`depth-card glass-panel relative min-h-48 overflow-hidden rounded-2xl p-6 text-offwhite md:p-8 ${className}`}
      >
        <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative z-10 flex min-h-36 flex-col justify-center pr-28 pt-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={data[currentIndex]?.id}
              initial={{ opacity: 0, x: direction * 32, filter: "blur(5px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: direction * -24, filter: "blur(4px)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start text-left"
            >
              {type === "testimonials" ? (
                <div>
                  <p className="mb-4 text-lg italic leading-relaxed text-gray-200">
                    “{data[currentIndex].review}”
                  </p>
                  <div className="flex gap-1">
                    {Array.from({ length: data[currentIndex].rating }).map((_, idx) => (
                      <span key={idx} className="text-gold" aria-hidden="true">★</span>
                    ))}
                  </div>
                  <p className="mt-3 text-right text-sm text-gray-400">
                    — {data[currentIndex].clientName}
                  </p>
                </div>
              ) : (
                <div className="w-full">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                    {type === "infrastructure" ? "Community & lifestyle" : "Project milestone"}
                  </p>
                  <h4 className="text-2xl font-medium text-offwhite">
                    {data[currentIndex].title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">
                    {data[currentIndex].description}
                  </p>
                  {type === "buildings" && (
                    <div className="mt-5">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-gold to-yellow-200"
                          initial={{ width: 0 }}
                          animate={{ width: `${data[currentIndex].progress}%` }}
                          transition={{ duration: 0.7, delay: 0.15 }}
                        />
                      </div>
                      <p className="mt-2 text-xs text-gray-400">
                        {data[currentIndex].progress}% complete
                      </p>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute right-5 top-5 z-20 flex gap-2">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => {
              setDirection(-1);
              setCurrentIndex((index) => (index - 1 + data.length) % data.length);
            }}
            className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm text-white transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => {
              setDirection(1);
              setCurrentIndex((index) => (index + 1) % data.length);
            }}
            className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm text-white transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
          >
            →
          </button>
          <button
            type="button"
            aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setIsPlaying((playing) => !playing)}
            className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs text-white transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
        </div>

        <div className="absolute bottom-5 right-6 z-10 flex gap-1.5">
          {data.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => {
                setDirection(index >= currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`h-1.5 rounded-full transition-all ${
                index === currentIndex ? "w-7 bg-gold" : "w-1.5 bg-white/30 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </TiltCard>
    </ScrollReveal>
  );
};

export default Carousel;