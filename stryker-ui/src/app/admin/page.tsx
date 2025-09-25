"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CursorFollower from "@/components/CursorFollower";
import {
  LayoutDashboard,
  MapPin,
  BarChart3,
  Calendar,
  QrCode,
  Plus,
  Zap,
} from "lucide-react";
import { DeskMap, type Desk } from "@/components/dashboard/DeskMap";
import { AnalyticsDashboard } from "@/components/dashboard/AnalyticsDashboard";
import { BookingPanel } from "@/components/dashboard/BookingPanel";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { SearchAndFilters } from "@/components/dashboard/SearchAndFilters";
import { QRScanner } from "@/components/dashboard/QRScanner";

// Mock desk generator
const generateMockDesks = (): Desk[] => {
  const desks: Desk[] = [];
  const statuses: Desk["status"][] = [
    "available",
    "occupied",
    "reserved",
    "maintenance",
  ];
  const equipment = ["Monitor", "Laptop Stand", "Wireless Charger", "Webcam"];
  const users = [
    "John Doe",
    "Jane Smith",
    "Alex Wilson",
    "Lisa Wang",
    "Mike Chen",
  ];
  for (let i = 1; i <= 48; i++) {
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    desks.push({
      id: i.toString(),
      number: `${["A", "B", "C"][Math.floor((i - 1) / 16)]}-${(
        ((i - 1) % 16) +
        1
      )
        .toString()
        .padStart(2, "0")}`,
      x: 20 + ((i - 1) % 8) * 11,
      y: 20 + Math.floor((i - 1) / 8) * 15,
      status,
      user:
        status === "occupied" || status === "reserved"
          ? users[Math.floor(Math.random() * users.length)]
          : undefined,
      timeSlot: status === "reserved" ? "2:00 PM - 6:00 PM" : undefined,
      equipment:
        Math.random() > 0.5
          ? equipment.slice(0, Math.floor(Math.random() * 3) + 1)
          : undefined,
    });
  }
  return desks;
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [desks, setDesks] = useState<Desk[]>(generateMockDesks());
  const [selectedDesk, setSelectedDesk] = useState<Desk | null>(null);
  const [showBookingPanel, setShowBookingPanel] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<any>({});

  // Live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDesks((prev) => {
        const updated = [...prev];
        const idx = Math.floor(Math.random() * updated.length);
        const statuses: Desk["status"][] = [
          "available",
          "occupied",
          "reserved",
        ];
        updated[idx] = {
          ...updated[idx],
          status: statuses[Math.floor(Math.random() * statuses.length)],
        };
        return updated;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleDeskClick = (desk: Desk) => {
    setSelectedDesk(desk);
    setShowBookingPanel(true);
  };

  const handleBooking = (booking: any) => {
    setDesks((prev) =>
      prev.map((d) =>
        d.id === booking.deskId
          ? {
              ...d,
              status: "reserved",
              user: booking.userName,
              timeSlot: `${booking.startTime} - ${booking.endTime}`,
            }
          : d
      )
    );
  };

  const handleQRScanResult = (result: any) => {
    console.log("QR Scan Result:", result);
  };

  const filteredDesks = useMemo(() => {
    return desks.filter((d) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (
          !d.number.toLowerCase().includes(q) &&
          !d.user?.toLowerCase().includes(q)
        )
          return false;
      }
      if (filters.status && d.status !== filters.status) return false;
      return true;
    });
  }, [desks, searchQuery, filters]);

  const availableDesks = desks.filter((d) => d.status === "available").length;
  const occupiedDesks = desks.filter((d) => d.status === "occupied").length;
  const reservedDesks = desks.filter((d) => d.status === "reserved").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-start to-bg-end">
      <CursorFollower />

      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="bg-white/80 backdrop-blur-lg border-b border-[color:theme(colors.border)] sticky top-0 z-40"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <div>
                <h1 className="text-xl text-text-primary">HotDesk Dashboard</h1>
                <p className="text-sm text-text-secondary">
                  Smart Workspace Management
                </p>
              </div>
            </motion.div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2">
                <Badge className="bg-green-100 text-green-800">
                  {availableDesks} Available
                </Badge>
                <Badge className="bg-red-100 text-red-800">
                  {occupiedDesks} Occupied
                </Badge>
                <Badge className="bg-yellow-100 text-yellow-800">
                  {reservedDesks} Reserved
                </Badge>
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Quick Book
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main */}
      <main className="container mx-auto px-6 py-8">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab as any}
          className="space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 bg-white/60 backdrop-blur-lg">
              <TabsTrigger
                value="dashboard"
                className="flex items-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" />{" "}
                <span className="hidden sm:inline">Dashboard</span>
              </TabsTrigger>
              <TabsTrigger
                value="floor-map"
                className="flex items-center gap-2"
              >
                <MapPin className="w-4 h-4" />{" "}
                <span className="hidden sm:inline">Floor Map</span>
              </TabsTrigger>
              <TabsTrigger
                value="analytics"
                className="flex items-center gap-2"
              >
                <BarChart3 className="w-4 h-4" />{" "}
                <span className="hidden sm:inline">Analytics</span>
              </TabsTrigger>
              <TabsTrigger value="bookings" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />{" "}
                <span className="hidden sm:inline">Bookings</span>
              </TabsTrigger>
              <TabsTrigger
                value="qr-scanner"
                className="flex items-center gap-2"
              >
                <QrCode className="w-4 h-4" />{" "}
                <span className="hidden sm:inline">QR Scanner</span>
              </TabsTrigger>
            </TabsList>
          </motion.div>

          <TabsContent value="dashboard" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              <div className="lg:col-span-2">
                <DeskMap
                  desks={filteredDesks}
                  onDeskClick={handleDeskClick}
                  selectedDesk={selectedDesk}
                />
              </div>
              <div>
                <ActivityFeed />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <AnalyticsDashboard />
            </motion.div>
          </TabsContent>

          <TabsContent value="floor-map" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-4 gap-6"
            >
              <div>
                <SearchAndFilters
                  onSearchChange={setSearchQuery}
                  onFiltersChange={setFilters}
                  totalResults={filteredDesks.length}
                />
              </div>
              <div className="lg:col-span-3">
                <DeskMap
                  desks={filteredDesks}
                  onDeskClick={handleDeskClick}
                  selectedDesk={selectedDesk}
                />
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="analytics">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <AnalyticsDashboard />
            </motion.div>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              <DeskMap
                desks={filteredDesks}
                onDeskClick={handleDeskClick}
                selectedDesk={selectedDesk}
              />
              <ActivityFeed />
            </motion.div>
          </TabsContent>

          <TabsContent value="qr-scanner">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-md mx-auto"
            >
              <QRScanner onScanResult={() => handleQRScanResult(null)} />
            </motion.div>
          </TabsContent>
        </Tabs>
      </main>

      <AnimatePresence>
        {showBookingPanel && selectedDesk && (
          <BookingPanel
            selectedDesk={selectedDesk}
            onClose={() => {
              setShowBookingPanel(false);
              setSelectedDesk(null);
            }}
            onBook={handleBooking}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
