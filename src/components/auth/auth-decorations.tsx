"use client";

import { motion } from "framer-motion";

const shapes = [
  { type: "circle", size: 8, x: "15%", y: "20%", delay: 0 },
  { type: "square", size: 6, x: "85%", y: "15%", delay: 0.5 },
  { type: "triangle", size: 10, x: "10%", y: "70%", delay: 1 },
  { type: "circle", size: 5, x: "90%", y: "75%", delay: 1.5 },
  { type: "square", size: 7, x: "75%", y: "25%", delay: 2 },
  { type: "circle", size: 4, x: "25%", y: "85%", delay: 2.5 },
];

export default function AuthDecorations() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-5" aria-hidden="true">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.3, 0],
            scale: [0, 1, 0],
            y: [0, -20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 6,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            left: shape.x,
            top: shape.y,
            width: shape.size * 4,
            height: shape.size * 4,
          }}
          className={`
            ${shape.type === "circle" ? "rounded-full border border-primary/20" : ""}
            ${shape.type === "square" ? "rounded-sm border border-violet-400/20 rotate-45" : ""}
            ${shape.type === "triangle" ? "border-transparent border-b-primary/20 border-l-transparent border-r-transparent" : ""}
          `}
        />
      ))}
    </div>
  );
}
