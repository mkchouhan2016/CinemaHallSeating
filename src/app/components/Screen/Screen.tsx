"use client";
import { layoutProps } from "@/app/components/CinemaHallMain";
import SeatGrid from "@/app/components/Screen/SeatGrid";
import { useCinemaContext } from "@/context/useCinemaContext";
import React from "react";

interface ScreenProps {
  layout: layoutProps;
  seatTypes: Record<string, { price: number; color: string; rows?: number[] }>;
  bookedSeats: string[];
}

const Screen = ({ layout, seatTypes, bookedSeats = [] }: ScreenProps) => {
  const { rows, columns } = layout;
  const { toggleSeat, selectedSeats }: any = useCinemaContext(); // Ensure these are provided by the context
  const toggleSeatHandler = (seatId: string) => {
    toggleSeat(seatId);
  };
  return (
    <div className="flex flex-col justify-center items-center text-black bg-amber-50 h-auto mb-4 rounded-lg w-full max-w-7xl mx-auto border-0 p-4 overflow-auto">
      {Array.from({ length: rows || 0 }).map((_, rowIndex) => {
        return (
          <SeatGrid
            key={rowIndex}
            columns={columns || 0}
            rowIndex={rowIndex}
            seatTypes={seatTypes}
            toggleSeatHandler={toggleSeatHandler}
            bookedSeats={bookedSeats}
          ></SeatGrid>
        );
      })}
    </div>
  );
};

export default Screen;
