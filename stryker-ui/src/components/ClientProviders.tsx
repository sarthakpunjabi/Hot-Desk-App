"use client";

import React from "react";
import { AuthProvider } from "@/context/AuthContext";
import CursorFollower from "@/components/CursorFollower";

export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <CursorFollower />
      {children}
    </AuthProvider>
  );
}
