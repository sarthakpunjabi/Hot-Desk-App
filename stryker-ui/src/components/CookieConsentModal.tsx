"use client";

import React, { useEffect, useState } from "react";

type ConsentValue = "accepted" | "declined";
type CookieConsentState = ConsentValue | null;

/**
 * Reusable Cookie Consent Modal
 *
 * Behavior:
 * - On mount checks localStorage key "cookieConsent".
 * - If missing, shows a centered modal with backdrop-blur and blocks background interactions.
 * - Accept -> sets "cookieConsent" = "accepted"
 * - Decline -> sets "cookieConsent" = "declined"
 * - Once set, modal won't reappear.
 */
export default function CookieConsentModal(): JSX.Element | null {
  const [consent, setConsent] = useState<CookieConsentState>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(
        "cookieConsent"
      ) as ConsentValue | null;
      if (!stored) {
        // First time: show modal immediately
        setVisible(true);
        setConsent(null);
      } else {
        setConsent(stored);
        setVisible(false);
      }
    } catch {
      // If localStorage unavailable, default to showing modal
      setVisible(true);
      setConsent(null);
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem("cookieConsent", "accepted");
    } catch {
      // ignore
    }
    setConsent("accepted");
    setVisible(false);
  }

  function decline() {
    try {
      localStorage.setItem("cookieConsent", "declined");
    } catch {
      // ignore
    }
    setConsent("declined");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    // Fullscreen overlay: backdrop-blur and semi-opaque bg, captures pointer events to disable background
    <div
      aria-modal="true"
      role="dialog"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 transform transition-all duration-200"
        style={{ opacity: 1 }}
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          We use cookies
        </h3>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
          We use cookies to improve your experience. By choosing Accept you
          agree to our cookie usage.
        </p>

        <div className="mt-4 flex gap-3 justify-end">
          <button
            type="button"
            onClick={decline}
            className="px-3 py-2 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            Decline
          </button>

          <button
            type="button"
            onClick={accept}
            className="px-4 py-2 rounded-md bg-[#FFB600] text-black font-medium hover:brightness-95 transition"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
