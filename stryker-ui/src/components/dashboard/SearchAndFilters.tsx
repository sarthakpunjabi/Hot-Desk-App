"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

type FilterOptions = {
  office: string;
  status: string;
  equipment: string[];
  timeSlot: string;
  capacity: string;
};

type Props = {
  onSearchChange: (s: string) => void;
  onFiltersChange: (f: FilterOptions) => void;
  totalResults: number;
};

const equipmentOptions = [
  "Monitor",
  "Laptop Stand",
  "Wireless Charger",
  "Webcam",
  "Headphones",
  "Standing Desk",
];
const officeOptions = [
  "Office 1 - Main Floor",
  "Office 2 - Second Floor",
  "Office 3 - East Wing",
  "Office 4 - West Wing",
];

export const SearchAndFilters: React.FC<Props> = ({
  onSearchChange,
  onFiltersChange,
  totalResults,
}) => {
  const [search, setSearch] = useState("");
  const [show, setShow] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    office: "",
    status: "",
    equipment: [],
    timeSlot: "",
    capacity: "",
  });

  const update = (nf: Partial<FilterOptions>) => {
    const f = { ...filters, ...nf };
    setFilters(f);
    onFiltersChange(f);
  };

  const addEquip = (e: string) => {
    if (!filters.equipment.includes(e))
      update({ equipment: [...filters.equipment, e] });
  };
  const removeEquip = (e: string) =>
    update({ equipment: filters.equipment.filter((x) => x !== e) });

  return (
    <div className="bg-white rounded-xl shadow-card p-4">
      <div className="space-y-4">
        <div className="relative">
          <input
            placeholder="Search desks, users, or locations..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              onSearchChange(e.target.value);
            }}
            className="input-base bg-white w-full pl-10"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            🔎
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShow(!show)}
              className="h-8 px-3 rounded-md border border-[color:theme(colors.border)] bg-white hover:bg-gray-50"
            >
              Filters
            </button>
            {filters.equipment.length ||
            filters.office ||
            filters.status ||
            filters.timeSlot ||
            filters.capacity ? (
              <button
                onClick={() => {
                  const empty = {
                    office: "",
                    status: "",
                    equipment: [],
                    timeSlot: "",
                    capacity: "",
                  };
                  setFilters(empty);
                  onFiltersChange(empty);
                  setSearch("");
                  onSearchChange("");
                }}
                className="h-8 px-3 rounded-md bg-gray-100 hover:bg-gray-200"
              >
                Clear All
              </button>
            ) : null}
          </div>
          <div className="text-sm text-text-secondary">
            {totalResults} desks found
          </div>
        </div>
        <motion.div
          initial={false}
          animate={{ height: show ? "auto" : 0, opacity: show ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          {show && (
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              className="space-y-4 p-4 bg-gray-50 rounded-lg"
            >
              <div className="space-y-2">
                <label className="text-sm">Office Location</label>
                <select
                  className="input-base bg-white w-full"
                  value={filters.office}
                  onChange={(e) => update({ office: e.target.value })}
                >
                  <option value="">Select office</option>
                  {officeOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm">Desk Status</label>
                <select
                  className="input-base bg-white w-full"
                  value={filters.status}
                  onChange={(e) => update({ status: e.target.value })}
                >
                  <option value="">Any status</option>
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                  <option value="reserved">Reserved</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm">Time Slot</label>
                <select
                  className="input-base bg-white w-full"
                  value={filters.timeSlot}
                  onChange={(e) => update({ timeSlot: e.target.value })}
                >
                  <option value="">Any time</option>
                  <option value="morning">Morning (9 AM - 12 PM)</option>
                  <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                  <option value="evening">Evening (5 PM - 8 PM)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm">Required Equipment</label>
                <div className="flex flex-wrap gap-2">
                  {equipmentOptions.map((e) => (
                    <button
                      key={e}
                      onClick={() => addEquip(e)}
                      disabled={filters.equipment.includes(e)}
                      className={`px-3 py-1 text-xs rounded-full ${
                        filters.equipment.includes(e)
                          ? "bg-blue-100 text-blue-800 cursor-not-allowed"
                          : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
                {filters.equipment.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {filters.equipment.map((e) => (
                      <div
                        key={e}
                        className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
                      >
                        {e}
                        <button
                          onClick={() => removeEquip(e)}
                          className="hover:bg-blue-200 rounded-full px-1"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
