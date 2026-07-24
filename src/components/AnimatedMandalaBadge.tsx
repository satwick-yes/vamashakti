"use client";

import { motion } from "framer-motion";

interface AnimatedMandalaBadgeProps {
  size?: number;
  color?: string;
  className?: string;
}

export default function AnimatedMandalaBadge({
  size = 280,
  color = "#E01F7A",
  className = "",
}: AnimatedMandalaBadgeProps) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      {/* Soft Radial Ambient Background */}
      <motion.div
        animate={{
          scale: [0.92, 1.1, 0.92],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          inset: "-10%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}22 0%, rgba(181, 23, 158, 0.08) 50%, transparent 75%)`,
          filter: "blur(18px)",
        }}
      />

      <svg viewBox="0 0 300 300" width="100%" height="100%">
        {/* Outer Rotating Dashed Ring */}
        <motion.circle
          cx="150"
          cy="150"
          r="135"
          fill="none"
          stroke={color}
          strokeWidth="1.2"
          strokeDasharray="6 10"
          strokeOpacity="0.4"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "150px 150px" }}
        />

        {/* Inner Counter-Rotating Ring */}
        <motion.circle
          cx="150"
          cy="150"
          r="120"
          fill="none"
          stroke="#0D9488"
          strokeWidth="1"
          strokeDasharray="16 8 3 8"
          strokeOpacity="0.35"
          animate={{ rotate: -360 }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "150px 150px" }}
        />

        {/* 8 Curved Petals */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "150px 150px" }}
        >
          {petals.map((angle) => (
            <g key={angle} transform={`rotate(${angle} 150 150)`}>
              <path
                d="M 150 150 C 130 95, 125 45, 150 25 C 175 45, 170 95, 150 150 Z"
                fill="rgba(224, 31, 122, 0.06)"
                stroke={color}
                strokeWidth="1.2"
                strokeOpacity="0.5"
              />
            </g>
          ))}
        </motion.g>

        {/* Orbiting Sparkle Dots */}
        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "150px 150px" }}
        >
          {petals.map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const cx = 150 + 135 * Math.cos(rad);
            const cy = 150 + 135 * Math.sin(rad);
            return (
              <motion.circle
                key={angle}
                cx={cx}
                cy={cy}
                r="3"
                fill={color}
                animate={{
                  scale: [0.7, 1.3, 0.7],
                  opacity: [0.3, 0.9, 0.3],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: i * 0.25,
                  ease: "easeInOut",
                }}
              />
            );
          })}
        </motion.g>

        {/* Core Glowing Orb */}
        <motion.circle
          cx="150"
          cy="150"
          r="18"
          fill="rgba(181, 23, 158, 0.15)"
          stroke={color}
          strokeWidth="1.5"
          animate={{
            scale: [0.9, 1.1, 0.9],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "150px 150px" }}
        />
      </svg>
    </div>
  );
}
