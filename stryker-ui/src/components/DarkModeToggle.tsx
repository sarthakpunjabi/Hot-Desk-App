"use client";

import React, { useEffect, useState } from "react";

interface DarkModeToggleProps {
  isDarkMode?: boolean;
  onToggle?: (isDark: boolean) => void;
}

export default function DarkModeToggle({
  isDarkMode,
  onToggle,
}: DarkModeToggleProps) {
  const [dark, setDark] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      document.documentElement.classList.contains("dark")
  );

  // Use prop value if provided, otherwise use internal state
  const currentDarkMode = isDarkMode !== undefined ? isDarkMode : dark;

  useEffect(() => {
    if (currentDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [currentDarkMode]);

  const handleToggle = () => {
    const newDarkMode = !currentDarkMode;

    if (onToggle) {
      // If parent provides onToggle, use it
      onToggle(newDarkMode);
    } else {
      // Otherwise, use internal state
      setDark(newDarkMode);
    }
  };

  return (
    <button
      aria-pressed={currentDarkMode}
      onClick={handleToggle}
      className="px-3 py-2 rounded-md bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors duration-200 text-sm font-medium"
    >
      {currentDarkMode ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
