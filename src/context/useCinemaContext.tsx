"use client";

import React, { useState } from "react";

export interface CinemaContextType {
  bookedSeats: string[];
  setBookedSeats: React.Dispatch<React.SetStateAction<string[]>>;
  selectedSeats: string[];
  setSelectedSeats: React.Dispatch<React.SetStateAction<string[]>>;
  toggleSeat: (seatId: string) => void;
  summary: Record<string, { count: number; price: number; color: string }>; // replace `any`
  setSummary: React.Dispatch<
    React.SetStateAction<
      Record<string, { count: number; price: number; color: string }>
    >
  >;
}

// 👇 Provide strong typing here
export const CinemaContext = React.createContext<CinemaContextType | null>(null);

export const CinemaProvider = ({ children }: { children: React.ReactNode }) => {
  const [bookedSeats, setBookedSeats] = useState<string[]>([]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [summary, setSummary] = useState<
    Record<string, { count: number; price: number; color: string }>
  >({});

  const toggleSeat = (seatId: string) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  };

  const value: CinemaContextType = {
    bookedSeats,
    setBookedSeats,
    selectedSeats,
    setSelectedSeats,
    toggleSeat,
    summary,
    setSummary,
  };

  return (
    <CinemaContext.Provider value={value}>{children}</CinemaContext.Provider>
  );
};

// ✅ Strongly typed hook
export const useCinemaContext = (): CinemaContextType => {
  const context = React.useContext(CinemaContext);
  if (!context) {
    throw new Error("useCinemaContext must be used within a CinemaProvider");
  }
  return context;
};
