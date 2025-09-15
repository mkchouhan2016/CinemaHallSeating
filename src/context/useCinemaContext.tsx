"use client";
import React, { useState } from "react";
export const CinemaContext = React.createContext<null | {}>(null);
export const CinemaProvider = ({ children }: { children: React.ReactNode }) => {
  const [bookedSeats, setBookedSeats] = useState<string[]>([]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [summary, setSummary] = useState<any>({});
  const toggleSeat = (seatId: string) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  };
  const value: any = {
    bookedSeats,
    setBookedSeats,
    selectedSeats,
    setSelectedSeats,
    toggleSeat,
    setSummary,
  }; // Add your context value here
  return (
    <CinemaContext.Provider value={value}>{children}</CinemaContext.Provider>
  );
};
export const useCinemaContext = () => {
  const context = React.useContext(CinemaContext);
  if (context === null) {
    throw new Error("useCinemaContext must be used within a CinemaProvider");
  }
  return context;
};
