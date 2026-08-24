"use client";

import React from "react";
import { DemoHotelProvider } from "@/context/DemoHotelContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return <DemoHotelProvider>{children}</DemoHotelProvider>;
}
