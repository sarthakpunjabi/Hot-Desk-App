"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export interface Desk {
  id: string;
  number: string;
  x: number;
  y: number;
  status: "available" | "occupied" | "reserved" | "maintenance";
  user?: string;
  timeSlot?: string;
  equipment?: string[];
}

type Props = {
  desks: Desk[];
  onDeskClick: (desk: Desk) => void;
  selectedDesk?: Desk | null;
};

const statusColors: Record<Desk["status"], string> = {
  available: "bg-green-500 hover:bg-green-400",
  occupied: "bg-red-500 hover:bg-red-400",
  reserved: "bg-yellow-500 hover:bg-yellow-400",
  maintenance: "bg-gray-500 hover:bg-gray-400",
};

export const DeskMap: React.FC<Props> = ({
  desks,
  onDeskClick,
  selectedDesk,
}) => {
  const [hoveredDesk, setHoveredDesk] = useState<string | null>(null);
  return (
    <div className="p-6 h-full bg-white rounded-xl shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl text-text-primary">Floor Plan - Office 1</h3>
        <div className="flex gap-2 text-xs">
          <span className="px-2 py-0.5 rounded-md bg-green-100 text-green-800 border border-green-200">
            Available
          </span>
          <span className="px-2 py-0.5 rounded-md bg-red-100 text-red-800 border border-red-200">
            Occupied
          </span>
          <span className="px-2 py-0.5 rounded-md bg-yellow-100 text-yellow-800 border border-yellow-200">
            Reserved
          </span>
          <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-800 border border-gray-200">
            Maintenance
          </span>
        </div>
      </div>
      <div className="relative w-full h-96 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 overflow-hidden">
        <div className="absolute top-4 left-4 right-4 h-8 bg-gray-300 rounded flex items-center justify-center">
          <span className="text-sm text-gray-600">Conference Room A</span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 h-8 bg-gray-300 rounded flex items-center justify-center">
          <span className="text-sm text-gray-600">Kitchen & Break Area</span>
        </div>
        <div className="absolute top-16 left-4 w-8 bottom-16 bg-gray-300 rounded flex items-center justify-center">
          <span className="text-xs text-gray-600 -rotate-90">Reception</span>
        </div>

        {desks.map((desk) => (
          <motion.div
            key={desk.id}
            className={`absolute w-12 h-8 rounded cursor-pointer transition-all duration-200 ${
              statusColors[desk.status]
            } ${selectedDesk?.id === desk.id ? "ring-4 ring-blue-400" : ""}`}
            style={{ left: `${desk.x}%`, top: `${desk.y}%` }}
            whileHover={{ scale: 1.1, zIndex: 10 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDeskClick(desk)}
            onHoverStart={() => setHoveredDesk(desk.id)}
            onHoverEnd={() => setHoveredDesk(null)}
            animate={{ scale: hoveredDesk === desk.id ? 1.1 : 1 }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-xs text-white">{desk.number}</span>
            </div>
            {hoveredDesk === desk.id && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: -5 }}
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap z-20"
              >
                <div className="flex items-center gap-1">
                  Desk {desk.number}
                </div>
                {desk.user && (
                  <div className="flex items-center gap-1">{desk.user}</div>
                )}
                {desk.timeSlot && (
                  <div className="flex items-center gap-1">{desk.timeSlot}</div>
                )}
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black" />
              </motion.div>
            )}
          </motion.div>
        ))}

        <motion.div
          className="absolute top-2 right-2 flex items-center gap-2 bg-white/90 rounded-full px-3 py-1"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-xs">Live Updates</span>
        </motion.div>
      </div>
    </div>
  );
};
