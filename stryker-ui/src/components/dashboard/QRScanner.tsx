"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QrCode, Camera, Check, Smartphone } from "lucide-react";

type Props = { onScanResult: (r: any) => void };

export const QRScanner: React.FC<Props> = ({ onScanResult }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<any>(null);

  const start = () => {
    setIsScanning(true);
    setTimeout(() => {
      const r = {
        deskNumber: "A-12",
        action: "checkin",
        userId: "user123",
        timestamp: new Date().toISOString(),
      };
      setResult(r);
      setIsScanning(false);
      onScanResult(r);
      setTimeout(() => setResult(null), 3000);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <QrCode className="w-5 h-5" /> QR Code Scanner
      </div>
      <div className="space-y-4">
        <div className="text-center p-6 border-2 border-dashed border-gray-300 rounded-lg">
          <AnimatePresence mode="wait">
            {!isScanning && !result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="space-y-4"
              >
                <Smartphone className="w-16 h-16 mx-auto text-gray-400" />
                <div>
                  <h3 className="text-lg text-text-primary mb-2">
                    Scan QR Code
                  </h3>
                  <p className="text-sm text-text-secondary">
                    Point your camera at the QR code to check in/out
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={start}
                  className="h-9 px-4 rounded-md bg-primary text-black hover:bg-primary-dark"
                >
                  <Camera className="w-4 h-4 inline-block mr-2" /> Start
                  Scanning
                </motion.button>
              </motion.div>
            )}
            {isScanning && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="relative w-32 h-32 mx-auto">
                  <div className="w-full h-full border-4 border-blue-500 rounded-lg relative overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/20 to-transparent h-4"
                      animate={{ y: [0, 120, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </div>
                </div>
                <div>
                  <motion.h3
                    className="text-lg text-text-primary mb-2"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    Scanning...
                  </motion.h3>
                  <p className="text-sm text-text-secondary">
                    Hold your device steady
                  </p>
                </div>
                <button
                  onClick={() => setIsScanning(false)}
                  className="h-9 px-4 rounded-md border bg-white hover:bg-gray-50"
                >
                  Cancel
                </button>
              </motion.div>
            )}
            {result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="space-y-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
                  className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto"
                >
                  <Check className="w-8 h-8 text-white" />
                </motion.div>
                <div className="text-sm text-text-secondary">
                  Desk {result.deskNumber} — {result.action} —{" "}
                  {new Date(result.timestamp).toLocaleTimeString()}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
