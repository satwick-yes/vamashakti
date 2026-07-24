"use client";

import { motion } from "framer-motion";

interface AnimatedStatRingProps {
  color: string;
  size?: number;
}

export default function AnimatedStatRing({ color, size = 120 }: AnimatedStatRingProps) {
  const nodes = [0, 90, 180, 270];

  return (
    <div
      style={{
        position: "absolute",
        width: size,
        height: size,
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {/* Soft Breathing Ambient Glow */}
      <motion.div
        animate={{
          scale: [0.9, 1.15, 0.9],
          opacity: [0.25, 0.55, 0.25],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          inset: "-10%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}33 0%, ${color}11 50%, transparent 75%)`,
          filter: "blur(12px)",
        }}
      />

      <svg viewBox="0 0 120 120" width="100%" height="100%">
        {/* Outer Rotating Dashed Ring */}
        <motion.circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke={color}
          strokeWidth="1.2"
          strokeDasharray="6 8"
          strokeOpacity="0.4"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "60px 60px" }}
        />

        {/* Inner Counter-Rotating Ring */}
        <motion.circle
          cx="60"
          cy="60"
          r="44"
          fill="none"
          stroke={color}
          strokeWidth="0.8"
          strokeDasharray="14 10 3 10"
          strokeOpacity="0.3"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "60px 60px" }}
        />

        {/* Orbiting Pulsing Nodes */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "60px 60px" }}
        >
          {nodes.map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const cx = 60 + 54 * Math.cos(rad);
            const cy = 60 + 54 * Math.sin(rad);
            return (
              <motion.circle
                key={angle}
                cx={cx}
                cy={cy}
                r="2.5"
                fill={color}
                animate={{
                  scale: [0.8, 1.4, 0.8],
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.4,
                  ease: "easeInOut",
                }}
              />
            );
          })}
        </motion.g>
      </svg>
    </div>
  );
}
