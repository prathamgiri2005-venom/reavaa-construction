import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function MagneticButton({
  children,
  onClick,
  variant = "ghost",
  className = "",
  type = "button",
  disabled = false,
  "data-testid": testId,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const labelX = useTransform(sx, (v) => v * 0.4);
  const labelY = useTransform(sy, (v) => v * 0.4);

  const handleMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 26);
    y.set(((e.clientY - r.top) / r.height - 0.5) * 18);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      data-testid={testId}
      className={`magnetic-btn ${variant === "solid" ? "magnetic-btn--solid" : ""} ${className} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      <motion.span style={{ x: labelX, y: labelY }} className="inline-flex items-center gap-2">
        {children}
      </motion.span>
    </motion.button>
  );
}
