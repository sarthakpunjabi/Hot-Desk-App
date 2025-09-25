"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";
import { TrendingUp, Users, Calendar, Activity } from "lucide-react";

const occupancyData = [
  { time: "9AM", occupied: 15, available: 25 },
  { time: "10AM", occupied: 28, available: 12 },
  { time: "11AM", occupied: 35, available: 5 },
  { time: "12PM", occupied: 22, available: 18 },
  { time: "1PM", occupied: 18, available: 22 },
  { time: "2PM", occupied: 32, available: 8 },
  { time: "3PM", occupied: 38, available: 2 },
  { time: "4PM", occupied: 25, available: 15 },
  { time: "5PM", occupied: 12, available: 28 },
];

const weeklyData = [
  { day: "Mon", bookings: 142 },
  { day: "Tue", bookings: 156 },
  { day: "Wed", bookings: 178 },
  { day: "Thu", bookings: 165 },
  { day: "Fri", bookings: 134 },
  { day: "Sat", bookings: 45 },
  { day: "Sun", bookings: 23 },
];

const deskUtilization = [
  { name: "Available", value: 12, color: "#10b981" },
  { name: "Occupied", value: 25, color: "#ef4444" },
  { name: "Reserved", value: 8, color: "#f59e0b" },
  { name: "Maintenance", value: 3, color: "#6b7280" },
];

const stats = [
  { title: "Total Desks", value: "48", change: "+2", icon: Calendar },
  { title: "Current Occupancy", value: "67%", change: "+12%", icon: Users },
  { title: "Peak Hours", value: "2-4 PM", change: "89%", icon: TrendingUp },
  { title: "Active Users", value: "156", change: "+8", icon: Activity },
];

export const AnalyticsDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="bg-white rounded-xl shadow-card p-4 hover:shadow-elevation2 transition-shadow">
              <div className="flex items-center justify-between">
                <div className="text-sm text-text-secondary">{s.title}</div>
                <s.icon className="w-4 h-4 text-text-secondary" />
              </div>
              <div className="mt-2 text-2xl text-text-primary">{s.value}</div>
              <div className="text-xs text-text-secondary">
                {s.change} from last week
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="bg-white rounded-xl shadow-card p-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />{" "}
              Real-time Occupancy
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={occupancyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="occupied" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="available" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="bg-white rounded-xl shadow-card p-4">
            <div className="mb-2">Weekly Booking Trends</div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="bookings"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-white rounded-xl shadow-card p-4">
            <div className="mb-2">Current Desk Status</div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={deskUtilization}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }: any) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {deskUtilization.map((d, i) => (
                    <Cell key={i} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-white rounded-xl shadow-card p-4">
            <div className="mb-2">Activity Heatmap</div>
            <div className="space-y-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
                <div key={day} className="flex items-center gap-2">
                  <span className="text-sm w-8">{day}</span>
                  <div className="flex gap-1">
                    {Array.from({ length: 9 }).map((_, i) => {
                      const intensity = Math.random();
                      const color =
                        intensity > 0.7
                          ? "#ef4444"
                          : intensity > 0.4
                          ? "#f59e0b"
                          : intensity > 0.2
                          ? "#10b981"
                          : "#e5e7eb";
                      return (
                        <motion.div
                          key={i}
                          className="w-6 h-6 rounded"
                          style={{ backgroundColor: color }}
                          whileHover={{ scale: 1.2 }}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
