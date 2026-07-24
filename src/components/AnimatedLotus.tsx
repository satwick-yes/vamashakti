"use client";

import { motion, MotionValue } from "framer-motion";

interface AnimatedLotusProps {
  size?: number;
  className?: string;
  scrollScale?: MotionValue<number>;
  scrollRotate?: MotionValue<number>;
}

export default function AnimatedLotus({
  size = 320,
  className = "",
  scrollScale,
  scrollRotate,
}: AnimatedLotusProps) {
  // 12 outer petals angles
  const outerPetals = Array.from({ length: 12 }, (_, i) => i * 30);
  // 8 middle petals angles
  const middlePetals = Array.from({ length: 8 }, (_, i) => i * 45 + 15);
  // 6 inner petals angles
  const innerPetals = Array.from({ length: 6 }, (_, i) => i * 60 + 30);

  return (
    <motion.div
      className={className}
      style={{
        width: size,
        height: size,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        scale: scrollScale,
        rotate: scrollRotate,
      }}
    >
      {/* Soft Background Radial Glow Aura */}
      <motion.div
        animate={{
          scale: [0.95, 1.12, 0.95],
          opacity: [0.4, 0.75, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          inset: "-12%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(224, 31, 122, 0.25) 0%, rgba(181, 23, 158, 0.14) 45%, rgba(13, 148, 136, 0.06) 70%, transparent 100%)",
          filter: "blur(24px)",
          pointerEvents: "none",
        }}
      />

      <svg
        viewBox="0 0 400 400"
        width="100%"
        height="100%"
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="petalGradOuter" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#6B0FA0" stopOpacity="0.15" />
            <stop offset="60%" stopColor="#B5179E" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#E01F7A" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="petalGradMid" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0D9488" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#B5179E" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#E01F7A" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id="petalGradInner" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#D97706" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#E01F7A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFF0F8" stopOpacity="0.98" />
          </linearGradient>

          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="35%" stopColor="#F59E0B" stopOpacity="0.9" />
            <stop offset="75%" stopColor="#E01F7A" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#6B0FA0" stopOpacity="0" />
          </radialGradient>

          <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Sacred Geometry Ring 1 */}
        <motion.circle
          cx="200"
          cy="200"
          r="180"
          fill="none"
          stroke="rgba(181, 23, 158, 0.3)"
          strokeWidth="1.5"
          strokeDasharray="4 8"
          animate={{ rotate: -360 }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "200px 200px" }}
        />

        {/* Outer Sacred Geometry Ring 2 */}
        <motion.circle
          cx="200"
          cy="200"
          r="165"
          fill="none"
          stroke="rgba(224, 31, 122, 0.25)"
          strokeWidth="1"
          strokeDasharray="18 12 4 12"
          animate={{ rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "200px 200px" }}
        />

        {/* Layer 1: Outer Petals (Continuous smooth rotation) */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "200px 200px" }}
        >
          {outerPetals.map((angle) => (
            <g key={angle} transform={`rotate(${angle} 200 200)`}>
              <path
                d="M 200 200 C 168 118, 158 48, 200 18 C 242 48, 232 118, 200 200 Z"
                fill="url(#petalGradOuter)"
                stroke="#E01F7A"
                strokeWidth="1.2"
                strokeOpacity="0.45"
              />
            </g>
          ))}
        </motion.g>

        {/* Layer 2: Middle Petals (Breathing Pulse + counter rotation) */}
        <motion.g
          animate={{
            rotate: -360,
            scale: [0.96, 1.04, 0.96],
          }}
          transition={{
            rotate: { duration: 45, repeat: Infinity, ease: "linear" },
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{ transformOrigin: "200px 200px" }}
        >
          {middlePetals.map((angle) => (
            <g key={angle} transform={`rotate(${angle} 200 200)`}>
              <path
                d="M 200 200 C 174 138, 166 72, 200 45 C 234 72, 226 138, 200 200 Z"
                fill="url(#petalGradMid)"
                stroke="#0D9488"
                strokeWidth="1.3"
                strokeOpacity="0.55"
                filter="url(#glowFilter)"
              />
            </g>
          ))}
        </motion.g>

        {/* Layer 3: Inner Petals (Blooming Pulse) */}
        <motion.g
          animate={{
            scale: [0.93, 1.07, 0.93],
          }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "200px 200px" }}
        >
          {innerPetals.map((angle) => (
            <g key={angle} transform={`rotate(${angle} 200 200)`}>
              <path
                d="M 200 200 C 180 152, 175 102, 200 75 C 225 102, 220 152, 200 200 Z"
                fill="url(#petalGradInner)"
                stroke="#F59E0B"
                strokeWidth="1.5"
                strokeOpacity="0.75"
              />
            </g>
          ))}
        </motion.g>

        {/* Golden Stamen Dots Ring */}
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i * 360) / 16;
          const rad = (a * Math.PI) / 180;
          const cx = 200 + 44 * Math.cos(rad);
          const cy = 200 + 44 * Math.sin(rad);
          return (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r="2.8"
              fill="#F59E0B"
              animate={{ opacity: [0.35, 1, 0.35], scale: [0.75, 1.25, 0.75] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: i * 0.12,
                ease: "easeInOut",
              }}
            />
          );
        })}

        {/* Center Glowing Core */}
        <motion.circle
          cx="200"
          cy="200"
          r="28"
          fill="url(#coreGlow)"
          animate={{
            r: [24, 32, 24],
            opacity: [0.85, 1, 0.85],
          }}
          transition={{
            duration: 2.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Core White Pearl Center */}
        <circle cx="200" cy="200" r="7.5" fill="#FFFFFF" />
      </svg>
    </motion.div>
  );
}
