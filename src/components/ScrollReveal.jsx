import { motion, useReducedMotion } from "framer-motion";

const directions = {
  up: { x: 0, y: 36 },
  left: { x: -36, y: 0 },
  right: { x: 36, y: 0 },
};

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  amount = 0.18,
}) {
  const shouldReduceMotion = useReducedMotion();
  const offset = directions[direction] ?? directions.up;

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, ...offset }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
