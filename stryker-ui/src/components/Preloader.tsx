"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FaChair } from "react-icons/fa";
import { ReactNode, useEffect, useState } from "react";

interface PreloaderProps {
  children: ReactNode;
}

export default function Preloader({ children }: PreloaderProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500); // Minimum 2.5s preloader
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading ? (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          {/* Rotating Glowing Circles */}
          <motion.div
            className="relative flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute w-72 h-72 rounded-full bg-[#FFB600]/20 animate-pulse shadow-xl"></div>
            <div className="absolute w-56 h-56 rounded-full bg-[#FFB600]/40 animate-ping shadow-lg"></div>
            <div className="absolute w-40 h-40 rounded-full bg-[#FFB600]/60 animate-pulse shadow-md"></div>
            <motion.div
              className="z-10"
              animate={{ y: [0, -15, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <FaChair className="text-[#FFB600] text-[120px] md:text-[160px] drop-shadow-lg" />
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="text-black text-5xl md:text-7xl font-extrabold tracking-wide mt-10 text-center drop-shadow-md"
          >
            Stryker <span className="text-[#FFB600]">NexDesk</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="text-gray-600 text-xl md:text-2xl mt-4 text-center"
          >
            Real-time Hot Desk Booking
          </motion.p>

          {/* Floating particle dots */}
          <div className="absolute top-10 left-10 w-full h-full pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 bg-[#FFB600] rounded-full"
                initial={{ opacity: 0, x: 0, y: 0 }}
                animate={{
                  x: [0, Math.random() * 300 - 150, 0],
                  y: [0, Math.random() * 300 - 150, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 4 + Math.random() * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                }}
              />
            ))}
          </div>

          {/* Subtle pulse loader below */}
          <motion.div
            className="w-5 h-5 rounded-full bg-[#FFB600] mt-12"
            animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.8, ease: "easeInOut" } }}
          exit={{ opacity: 0 }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
