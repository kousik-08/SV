import { useMemo } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

export default function TiltCard({ children, className, ...props }) {
  const shouldReduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springConfig = useMemo(
    () => ({ stiffness: 180, damping: 20, mass: 0.5 }),
    [],
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [7, -7]),
    springConfig,
  );
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [-7, 7]),
    springConfig,
  );
  const transform = useMotionTemplate`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      {...props}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={
        shouldReduceMotion
          ? props.style
          : {
              ...props.style,
              transform,
              transformStyle: "preserve-3d",
            }
      }
    >
      {children}
    </motion.div>
  );
}
