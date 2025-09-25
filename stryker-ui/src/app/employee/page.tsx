"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DeskGrid } from "@/components/DeskGrid";
import { NewsSection } from "@/components/NewsSection";
import EmployeeSpotlight from "@/components/EmployeeSpotlight";
import ProfileSection from "@/components/ProfileSection";
import NotificationSystem from "@/components/NotificationSystem";
import DarkModeToggle from "@/components/DarkModeToggle";
import { BookingModal } from "@/components/BookingModal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star, TrendingUp } from "lucide-react";
import { Desk } from "@/types/desk";
import { Button } from "@/components/ui/button";

// Notification type
interface Notification {
  id: number;
  type: "success" | "warning" | "error" | "info";
  message: string;
  timestamp: Date;
}

export default function Page() {
  const [selectedDesk, setSelectedDesk] = useState<Desk | null>(null);
  const [userBookings, setUserBookings] = useState([
    {
      id: 1,
      desk: "A-12",
      date: "2024-01-15",
      duration: "Full Day",
      status: "active",
      createdAt: new Date("2024-01-15T09:00:00"),
    },
    {
      id: 2,
      desk: "B-08",
      date: "2024-01-16",
      duration: "Half Day",
      status: "active",
      createdAt: new Date("2024-01-16T09:00:00"),
    },
  ]);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: "success",
      message: "Desk A-12 booking confirmed!",
      timestamp: new Date(),
    },
    {
      id: 2,
      type: "warning",
      message: "Desk B-05 needs cleaning",
      timestamp: new Date(),
    },
  ]);
  const [userPoints, setUserPoints] = useState(1250);
  const [currentStreak, setCurrentStreak] = useState(7);

  // Mock user data
  const userData = {
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    department: "Product Design",
    avatar: "/api/placeholder/64/64",
    totalBookings: 47,
    favoriteDesks: ["A-12", "B-08", "C-15"],
    recentBookings: [
      {
        date: "2024-01-15",
        desk: "A-12",
        duration: "Full Day",
        status: "completed",
      },
      {
        date: "2024-01-14",
        desk: "B-08",
        duration: "Half Day",
        status: "completed",
      },
      {
        date: "2024-01-13",
        desk: "A-12",
        duration: "Full Day",
        status: "completed",
      },
    ],
  };

  const handleDeskSelect = (desk: Desk) => {
    setSelectedDesk(desk);
  };

  const handleBookingSuccess = (bookingData: {
    desk: string;
    date: string;
    duration: string;
    notes?: string;
  }) => {
    const newNotification: Notification = {
      id: Date.now(),
      type: "success",
      message: `Desk ${bookingData.desk} booked for ${bookingData.duration}!`,
      timestamp: new Date(),
    };
    setNotifications((prev) => [newNotification, ...prev]);
    setUserPoints((prev) => prev + 10);
    setSelectedDesk(null);
  };

  const addNotification = (
    notification: Omit<Notification, "id" | "timestamp">
  ) => {
    setNotifications((prev) => [
      { ...notification, id: Date.now(), timestamp: new Date() },
      ...prev,
    ]);
  };

  const cancelBooking = (bookingId: number) => {
    setUserBookings((prev) =>
      prev.filter((booking) => booking.id !== bookingId)
    );
    addNotification({
      type: "success",
      message: "Booking cancelled successfully!",
    });
    setUserPoints((prev) => Math.max(0, prev - 5)); // Deduct points for cancellation
  };

  const updateBooking = (
    bookingId: number,
    updates: Partial<(typeof userBookings)[0]>
  ) => {
    setUserBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId ? { ...booking, ...updates } : booking
      )
    );
    addNotification({
      type: "success",
      message: "Booking updated successfully!",
    });
  };

  return (
    <div className="min-h-screen bg-[color:var(--color-bg-start)] text-[color:var(--color-text-primary)] transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[color:var(--color-bg-start)]/80 backdrop-blur-sm border-b border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <MapPin className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-semibold">DeskBook</h1>
            </div>

            <div className="flex items-center space-x-4">
              {/* Gamification Stats */}
              <motion.div
                className="flex items-center space-x-4 bg-[color:var(--color-bg-card)] rounded-lg px-4 py-2 border border-[color:var(--color-border)]"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm font-medium text-[color:var(--color-text-primary)]">
                    {userPoints}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm font-medium text-[color:var(--color-text-primary)]">
                    {currentStreak} days
                  </span>
                </div>
              </motion.div>

              <NotificationSystem
                notifications={notifications.map((n) => ({
                  ...n,
                  timestamp: n.timestamp.toISOString(),
                }))}
                onClearNotifications={() => setNotifications([])}
              />
              <DarkModeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="booking" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 max-w-lg bg-[color:var(--color-bg-card)] border border-[color:var(--color-border)]">
            <TabsTrigger value="booking">Booking</TabsTrigger>
            <TabsTrigger value="my-bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="news">News</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="spotlight">Spotlight</TabsTrigger>
          </TabsList>

          {/* Booking Tab */}
          <TabsContent value="booking" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm text-[color:var(--color-text-primary)]">
                      Available (32)
                    </span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-sm text-[color:var(--color-text-primary)]">
                      Partial (8)
                    </span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-sm text-[color:var(--color-text-primary)]">
                      Booked (12)
                    </span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                    <span className="text-sm text-[color:var(--color-text-primary)]">
                      Maintenance (3)
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <DeskGrid
              onDeskSelect={handleDeskSelect}
              onNotification={addNotification}
            />
          </TabsContent>

          {/* My Bookings Tab */}
          <TabsContent value="my-bookings" className="space-y-6">
            <div className="space-y-4">
              {userBookings.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-[color:var(--color-text-secondary)]">
                      No active bookings found.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                userBookings.map((booking) => (
                  <Card key={booking.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                            <span className="text-black font-bold text-lg">
                              {booking.desk}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-[color:var(--color-text-primary)]">
                              Desk {booking.desk}
                            </h3>
                            <p className="text-sm text-[color:var(--color-text-secondary)]">
                              {booking.date} • {booking.duration}
                            </p>
                            <p className="text-xs text-[color:var(--color-text-secondary)]">
                              Booked on {booking.createdAt.toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              updateBooking(booking.id, {
                                duration:
                                  booking.duration === "Full Day"
                                    ? "Half Day"
                                    : "Full Day",
                              })
                            }
                          >
                            Update
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => cancelBooking(booking.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* News Tab */}
          <TabsContent value="news">
            <NewsSection />
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <ProfileSection userData={userData} />
          </TabsContent>

          {/* Spotlight Tab */}
          <TabsContent value="spotlight">
            <EmployeeSpotlight />
          </TabsContent>
        </Tabs>
      </main>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedDesk && (
          <BookingModal
            desk={selectedDesk}
            onClose={() => setSelectedDesk(null)}
            onBookingSuccess={handleBookingSuccess}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
