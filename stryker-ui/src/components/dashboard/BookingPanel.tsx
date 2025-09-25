"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { QrCode, Calendar as CalIcon, X, Check } from "lucide-react";
import type { Desk } from "./DeskMap";

type Props = {
  selectedDesk: Desk | null;
  onClose: () => void;
  onBook: (b: any) => void;
};

export const BookingPanel: React.FC<Props> = ({
  selectedDesk,
  onClose,
  onBook,
}) => {
  const [data, setData] = useState({
    userName: "",
    startTime: "",
    endTime: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [showQR, setShowQR] = useState(false);
  if (!selectedDesk) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.userName || !data.startTime || !data.endTime) return;
    onBook({
      deskId: selectedDesk.id,
      deskNumber: selectedDesk.number,
      ...data,
      id: Date.now().toString(),
    });
    setShowQR(true);
    setTimeout(() => {
      setShowQR(false);
      onClose();
    }, 3000);
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-xl shadow-card"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[color:theme(colors.border)]">
          <div className="flex items-center gap-2">
            <CalIcon className="w-5 h-5" /> Book Desk {selectedDesk.number}
          </div>
          <button
            className="h-8 w-8 rounded-md hover:bg-gray-100"
            onClick={onClose}
          >
            <X className="w-4 h-4 mx-auto" />
          </button>
        </div>
        <div className="p-5">
          {!showQR ? (
            <motion.form
              onSubmit={submit}
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm">Current Status</p>
                  <span
                    className={`text-xs px-2 py-0.5 rounded ${
                      selectedDesk.status === "available"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {selectedDesk.status}
                  </span>
                </div>
                {selectedDesk.equipment && (
                  <div className="text-right text-xs text-gray-600">
                    {selectedDesk.equipment.join(", ")}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm">Your Name</label>
                <input
                  className="input-base bg-white w-full"
                  value={data.userName}
                  onChange={(e) =>
                    setData((p) => ({ ...p, userName: e.target.value }))
                  }
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm">Date</label>
                <input
                  type="date"
                  className="input-base bg-white w-full"
                  value={data.date}
                  onChange={(e) =>
                    setData((p) => ({ ...p, date: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm">Start Time</label>
                  <select
                    className="input-base bg-white w-full"
                    value={data.startTime}
                    onChange={(e) =>
                      setData((p) => ({ ...p, startTime: e.target.value }))
                    }
                  >
                    <option value="">Start time</option>
                    {Array.from({ length: 10 }, (_, i) => 9 + i).map((h) => {
                      const t = `${String(h).padStart(2, "0")}:00`;
                      return (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm">End Time</label>
                  <select
                    className="input-base bg-white w-full"
                    value={data.endTime}
                    onChange={(e) =>
                      setData((p) => ({ ...p, endTime: e.target.value }))
                    }
                  >
                    <option value="">End time</option>
                    {Array.from({ length: 10 }, (_, i) => 10 + i).map((h) => {
                      const t = `${String(h).padStart(2, "0")}:00`;
                      return (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full h-10 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                disabled={selectedDesk.status !== "available"}
              >
                <CalIcon className="w-4 h-4 mr-2" />{" "}
                {selectedDesk.status === "available"
                  ? "Book Desk"
                  : "Desk Unavailable"}
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="text-center space-y-4"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1 }}
                className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto"
              >
                <Check className="w-8 h-8 text-white" />
              </motion.div>
              <div>
                <h3 className="text-lg text-text-primary mb-2">
                  Booking Confirmed!
                </h3>
                <p className="text-sm text-text-secondary">
                  Desk {selectedDesk.number} booked successfully
                </p>
              </div>
              <div className="w-32 h-32 bg-gray-900 mx-auto rounded-lg flex items-center justify-center">
                <QrCode className="w-24 h-24 text-white" />
              </div>
              <p className="text-xs text-text-secondary">
                Scan this QR code to check in at your desk
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
