"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Item = {
  id: string;
  type: "booking" | "checkin" | "checkout" | "maintenance";
  user: string;
  deskNumber: string;
  timestamp: Date;
  description: string;
};

export const ActivityFeed: React.FC = () => {
  const [items, setItems] = useState<Item[]>([
    {
      id: "1",
      type: "checkin",
      user: "Sarah Chen",
      deskNumber: "A-12",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      description: "Checked in",
    },
    {
      id: "2",
      type: "booking",
      user: "Mike Johnson",
      deskNumber: "B-07",
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      description: "Booked for 2-6 PM",
    },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const types: Item["type"][] = ["booking", "checkin", "checkout"];
      const id = Date.now().toString();
      const type = types[Math.floor(Math.random() * types.length)];
      const user = ["John Doe", "Jane Smith", "Alex Wilson", "Lisa Wang"][
        Math.floor(Math.random() * 4)
      ];
      const desk = `${
        ["A", "B", "C"][Math.floor(Math.random() * 3)]
      }-${Math.floor(Math.random() * 20 + 1)
        .toString()
        .padStart(2, "0")}`;
      setItems((prev) =>
        [
          {
            id,
            type,
            user,
            deskNumber: desk,
            timestamp: new Date(),
            description: type,
          },
          ...prev,
        ].slice(0, 20)
      );
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const fmt = (ts: Date) => {
    const m = Math.floor((Date.now() - ts.getTime()) / 60000);
    if (m < 1) return "Just now";
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    return ts.toLocaleDateString();
  };

  return (
    <div className="bg-white rounded-xl shadow-card p-4 h-full">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" /> Live
        Activity Feed
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {items.map((it) => (
            <motion.div
              key={it.id}
              initial={{ opacity: 0, x: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
            >
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs">
                {it.user
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 text-sm">
                  <span>{it.user}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200">
                    {it.type}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-1">
                  Desk {it.deskNumber} — {it.description}
                </p>
                <div className="text-xs text-gray-500">{fmt(it.timestamp)}</div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
