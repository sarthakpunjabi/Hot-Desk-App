"use client";

import { motion } from "framer-motion";
import { FaChair } from "react-icons/fa";

export default function AnimatedLogo() {
  return (
    <div className="flex flex-col items-center justify-center mb-8">
      {/* Glowing Pulsing Logo */}
      <motion.div
        className="relative flex items-center justify-center"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: [0.7, 1.1, 1], opacity: [0, 1, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute w-36 h-36 rounded-full bg-[#FFB600]/20 animate-pulse shadow-xl"></div>
        <div className="absolute w-28 h-28 rounded-full bg-[#FFB600]/40 animate-ping shadow-lg"></div>
        <FaChair className="text-[#FFB600] text-[100px] md:text-[140px] z-10 drop-shadow-lg" />
      </motion.div>

      {/* Main Title */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="text-black text-4xl md:text-6xl font-extrabold tracking-wide mt-6 text-center drop-shadow-md"
      >
        Stryker <span className="text-[#FFB600]">NexDesk</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.8 }}
        className="text-gray-600 text-lg md:text-xl mt-2 text-center"
      >
        Real-time Hot Desk Booking
      </motion.p>

      {/* Subtle pulse loader below */}
      <motion.div
        className="w-5 h-5 rounded-full bg-[#FFB600] mt-6"
        animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
