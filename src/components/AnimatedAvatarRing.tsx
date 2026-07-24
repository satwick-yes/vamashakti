"use client";

import { motion } from "framer-motion";

interface AnimatedAvatarRingProps {
  color: string;
  size?: number;
}

export default function AnimatedAvatarRing({ color, size = 300 }: AnimatedAvatarRingProps) {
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
        zIndex: 1,
      }}
    >
      <svg viewBox="0 0 300 300" width="100%" height="100%">
        {/* Outer Rotating Dashed Ring */}
        <motion.circle
          cx="150"
          cy="150"
          r="142"
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeDasharray="8 12"
          strokeOpacity="0.45"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "150px 150px" }}
        />

        {/* Counter-Rotating Inner Ring */}
        <motion.circle
          cx="150"
          cy="150"
          r="134"
          fill="none"
          stroke={color}
          strokeWidth="1"
          strokeDasharray="18 8 2 8"
          strokeOpacity="0.3"
          animate={{ rotate: -360 }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "150px 150px" }}
        />

        {/* 4 Floating Sparkle Orbiters */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "150px 150px" }}
        >
          {[0, 90, 180, 270].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const cx = 150 + 142 * Math.cos(rad);
            const cy = 150 + 142 * Math.sin(rad);
            return (
              <motion.circle
                key={angle}
                cx={cx}
                cy={cy}
                r="3"
                fill={color}
                animate={{
                  scale: [0.8, 1.4, 0.8],
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: i * 0.35,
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
