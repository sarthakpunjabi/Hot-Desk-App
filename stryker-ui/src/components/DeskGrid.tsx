import React, { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "./ui/badge";
import { Desk } from "@/types/desk";

interface DeskGridProps {
  onDeskSelect: (desk: Desk) => void;
  onNotification: (notification: any) => void;
}

const mockDesks: Desk[] = Array.from({ length: 32 }, (_, i) => ({
  id: `Desk-${i + 1}`,
  status: i % 8 === 0 ? "maintenance" : i % 3 === 0 ? "partially" : "available",
  consecutiveDaysBooked: Math.floor(Math.random() * 3),
  hasIssues: i % 7 === 0,
  utilities: {
    wifi: Math.random() > 0.1, // 90% have wifi
    monitor: Math.random() > 0.3, // 70% have monitor
    usb: Math.random() > 0.2, // 80% have usb ports
    coffee: Math.random() > 0.6, // 40% near coffee station
  },
  bookings: i % 4 === 0 ? [{ period: "half", user: "John Doe" }] : [],
  issues: i % 11 === 0 ? "Monitor needs replacement" : undefined,
}));

export const DeskGrid: React.FC<DeskGridProps> = ({
  onDeskSelect,
  onNotification,
}) => {
  const [hoveredDesk, setHoveredDesk] = useState<string | null>(null);

  const handleSelect = (desk: Desk) => {
    if (desk.status === "maintenance" || desk.hasIssues) {
      onNotification({
        type: "warning",
        message: `Desk ${desk.id} cannot be booked due to maintenance/issues!`,
      });
      return;
    }
    if ((desk.consecutiveDaysBooked ?? 0) >= 3) {
      onNotification({
        type: "warning",
        message: `Desk ${desk.id} already booked for 3 consecutive days!`,
      });
      return;
    }
    onDeskSelect(desk);
  };

  const getDeskColor = (status: Desk["status"]) => {
    switch (status) {
      case "available":
        return "bg-green-400";
      case "partially":
        return "bg-yellow-400";
      case "booked":
        return "bg-red-400";
      case "maintenance":
        return "bg-gray-400";
      default:
        return "bg-gray-200";
    }
  };

  return (
    <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
      {mockDesks.map((desk) => (
        <motion.div
          key={desk.id}
          className={`p-4 rounded-lg text-center cursor-pointer border relative ${getDeskColor(
            desk.status
          )} ${hoveredDesk === desk.id ? "scale-105 shadow-lg" : ""}`}
          whileHover={{ scale: 1.05 }}
          onMouseEnter={() => setHoveredDesk(desk.id)}
          onMouseLeave={() => setHoveredDesk(null)}
          onClick={() => handleSelect(desk)}
        >
          <div className="font-medium">{desk.id}</div>
          {desk.hasIssues && (
            <Badge className="absolute top-1 right-1 bg-red-600 text-white text-xs">
              !
            </Badge>
          )}
          {(desk.consecutiveDaysBooked ?? 0) > 0 && (
            <div className="mt-1 text-xs text-gray-700">
              {desk.consecutiveDaysBooked} day
              {(desk.consecutiveDaysBooked ?? 0) > 1 ? "s" : ""}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};
