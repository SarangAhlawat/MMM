import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export function CosmicBackground() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const newStars = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0118] via-[#1a0d2e] to-[#0a0118]" />
      
      {/* Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
          }}
        />
      ))}

      {/* Shooting stars */}
      <motion.div
        className="absolute w-1 h-1 bg-gradient-to-r from-transparent via-white to-transparent"
        style={{
          left: "0%",
          top: "20%",
          width: "100px",
          height: "2px",
          boxShadow: "0 0 10px rgba(255, 255, 255, 0.8)",
        }}
        animate={{
          x: ["0vw", "100vw"],
          y: ["20vh", "80vh"],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 5,
        }}
      />

      <motion.div
        className="absolute w-1 h-1 bg-gradient-to-r from-transparent via-white to-transparent"
        style={{
          left: "0%",
          top: "60%",
          width: "80px",
          height: "2px",
          boxShadow: "0 0 10px rgba(255, 255, 255, 0.8)",
        }}
        animate={{
          x: ["0vw", "100vw"],
          y: ["60vh", "100vh"],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          repeatDelay: 7,
          delay: 2,
        }}
      />
    </div>
  );
}
