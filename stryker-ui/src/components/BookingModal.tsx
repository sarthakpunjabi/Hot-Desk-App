"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import {
  Calendar as CalendarIcon,
  Clock,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import { Desk } from "@/types/desk";

interface BookingModalProps {
  desk: Desk;
  onClose: () => void;
  onBookingSuccess: (bookingData: any) => void;
}

export function BookingModal({
  desk,
  onClose,
  onBookingSuccess,
}: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [duration, setDuration] = useState("full");
  const [halfDayPeriod, setHalfDayPeriod] = useState("morning");
  const [notes, setNotes] = useState("");
  const [isBooking, setIsBooking] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  const existingBookings = [
    { date: "2024-01-16", desk: "A-12", user: "current-user" },
    { date: "2024-01-17", desk: "B-05", user: "current-user" },
    { date: "2024-01-18", desk: "C-10", user: "current-user" },
  ];

  const getDeskUtilities = () => {
    const utilities = [];
    if (desk.utilities.wifi) utilities.push("WiFi");
    if (desk.utilities.monitor) utilities.push("Monitor");
    if (desk.utilities.usb) utilities.push("USB Ports");
    if (desk.utilities.coffee) utilities.push("Coffee Station Nearby");
    return utilities;
  };

  const handleBooking = async () => {
    setIsBooking(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const bookingData = {
      desk: desk.id,
      date: selectedDate,
      duration:
        duration === "full" ? "Full Day" : `Half Day (${halfDayPeriod})`,
      notes,
    };
    setBookingComplete(true);
    setTimeout(() => onBookingSuccess(bookingData), 2000);
  };

  if (bookingComplete) {
    return (
      <Dialog open={true} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md frosted rounded-[var(--radius-xl)] shadow-card p-6 animate-in fade-in-50 zoom-in-95 duration-200">
          <div className="flex flex-col items-center space-y-4 py-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <CheckCircle className="h-16 w-16 text-green-500" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center space-y-2"
            >
              <h3 className="text-lg font-semibold text-[color:var(--color-text-primary)]">
                Booking Confirmed!
              </h3>
              <p className="text-[color:var(--color-text-secondary)]">
                Desk {desk.id} has been successfully booked
              </p>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-2xl max-h-[90vh] overflow-y-auto frosted 
                   rounded-[var(--radius-xl)] shadow-card p-6 
                   animate-in fade-in-50 zoom-in-95 duration-200"
      >
        <DialogHeader className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] -mx-6 -mt-6 px-6 py-4 rounded-t-[var(--radius-xl)]">
          <DialogTitle className="flex items-center justify-between text-[color:var(--color-text-primary)]">
            <span className="text-lg font-semibold">Book Desk {desk.id}</span>
            <Badge className="bg-[color:var(--color-bg-card)] text-[color:var(--color-text-primary)] shadow-sm">
              {desk.status === "available" ? "Available" : "Partially Booked"}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Desk Info */}
          <div className="bg-[var(--color-bg-end)] rounded-md p-4 space-y-3 border border-gray-200">
            <h4 className="font-medium text-[color:var(--color-text-primary)]">
              Desk Information
            </h4>
            <div>
              <span className="text-sm text-[color:var(--color-text-secondary)]">
                Available Utilities
              </span>
              <div className="flex flex-wrap gap-2 mt-1">
                {getDeskUtilities().map((u) => (
                  <Badge
                    key={u}
                    className="bg-[var(--color-primary)] text-black shadow-sm"
                  >
                    {u}
                  </Badge>
                ))}
              </div>
            </div>

            {desk.issues && (
              <Alert className="bg-red-50 border border-red-300">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  Known issue: {desk.issues}
                </AlertDescription>
              </Alert>
            )}
          </div>

          {/* Date + Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Date */}
            <div className="space-y-3">
              <span className="font-medium text-[color:var(--color-text-primary)]">
                Select Date
              </span>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="input-base w-full"
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            {/* Duration */}
            <div className="space-y-4">
              <div className="space-y-3">
                <span className="font-medium text-[color:var(--color-text-primary)]">
                  Duration
                </span>
                <RadioGroup value={duration} onValueChange={setDuration}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="full" id="full" />
                    <span>Full Day (9 AM - 6 PM)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="half" id="half" />
                    <span>Half Day</span>
                  </div>
                </RadioGroup>
              </div>

              {duration === "half" && (
                <div className="space-y-3">
                  <span className="font-medium text-[color:var(--color-text-primary)]">
                    Half Day Period
                  </span>
                  <RadioGroup
                    value={halfDayPeriod}
                    onValueChange={setHalfDayPeriod}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="morning" id="morning" />
                      <span>Morning (9 AM - 1 PM)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="afternoon" id="afternoon" />
                      <span>Afternoon (1 PM - 6 PM)</span>
                    </div>
                  </RadioGroup>
                </div>
              )}

              <Alert className="bg-yellow-50 border border-yellow-300">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <AlertDescription className="text-yellow-800">
                  Maximum 3 consecutive days booking allowed. You currently have{" "}
                  {existingBookings.length} recent bookings.
                </AlertDescription>
              </Alert>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <span className="font-medium text-[color:var(--color-text-primary)]">
              Notes (Optional)
            </span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Any special requirements or notes..."
              className="input-base w-full"
            />
          </div>

          {/* Summary */}
          <div className="bg-[var(--color-bg-start)] rounded-md p-4 space-y-2 border border-gray-200 shadow-inner">
            <h4 className="font-medium text-[color:var(--color-text-primary)]">
              Booking Summary
            </h4>
            <div className="text-sm space-y-1 text-[color:var(--color-text-secondary)]">
              <p>
                <span className="font-medium text-[color:var(--color-text-primary)]">
                  Desk:
                </span>{" "}
                {desk.id}
              </p>
              <p>
                <span className="font-medium text-[color:var(--color-text-primary)]">
                  Date:
                </span>{" "}
                {selectedDate}
              </p>
              <p>
                <span className="font-medium text-[color:var(--color-text-primary)]">
                  Duration:
                </span>{" "}
                {duration === "full"
                  ? "Full Day"
                  : `Half Day (${halfDayPeriod})`}
              </p>
              {notes && (
                <p>
                  <span className="font-medium text-[color:var(--color-text-primary)]">
                    Notes:
                  </span>{" "}
                  {notes}
                </p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button onClick={onClose} variant="outline" className="flex-1">
              Cancel
            </Button>
            <Button
              onClick={handleBooking}
              className="flex-1 btn-primary"
              disabled={!selectedDate || isBooking}
            >
              {isBooking ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="mr-2"
                >
                  <Clock className="h-4 w-4" />
                </motion.div>
              ) : (
                <CalendarIcon className="h-4 w-4 mr-2" />
              )}
              {isBooking ? "Booking..." : "Confirm Booking"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
