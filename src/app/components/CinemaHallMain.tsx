"use client";
import CinemaHallLayout from "@/app/components/Layout/CinemaHallLayout";
import Legends from "@/app/components/Screen/Legends";
import Screen from "@/app/components/Screen/Screen";
import SubmitButton from "@/app/components/Submit/SubmitButton";
import Summary from "@/app/components/Summary/Summary";
import { getSummary } from "@/app/components/utils/GetSummary";
import { seatTypesColors } from "@/constant/Colors";
import { useCinemaContext } from "@/context/useCinemaContext";
import React from "react";
export interface layoutProps {
  rows?: number;
  columns?: number;
}
interface CinemaHallMainProps {
  layout?: layoutProps;
  seatTypes?: Record<string, { price: number; color: string; rows?: number[] }>;
  bookedSeats?: string[];
  currency?: string;
}
const CinemaHallMain = ({
  layout = { rows: 10, columns: 10 },
  seatTypes = {
    VIP: { price: 300, color: seatTypesColors.VIP, rows: [1, 2, 3] },
    Premium: {
      price: 200,
      color: seatTypesColors.Premium,
      rows: [4, 5, 6],
    },
    Regular: {
      price: 100,
      color: seatTypesColors.Regular,
      rows: [7, 8, 9, 10],
    },
  },
  bookedSeats = ["seat-C-6", "seat-E-6", "seat-G-6", "seat-A-5"],
  currency = "INR",
}: CinemaHallMainProps) => {
  const { selectedSeats, setSummary }: any = useCinemaContext(); // Ensure these are provided by the context
  const subHandler = () => {
    const { summary, total } = getSummary(selectedSeats, seatTypes);
    console.log(" summary, total ", summary, total);
    alert(`Tickets booked successfully! Total: ${total} ${currency}`);
  };
  return (
    <CinemaHallLayout>
      <Screen
        layout={layout}
        seatTypes={seatTypes}
        bookedSeats={bookedSeats}
      ></Screen>
      <Legends seatTypes={seatTypes} currency={currency}></Legends>
      <Summary
        seatTypes={seatTypes}
        selectedSeats={selectedSeats}
      ></Summary>
      <SubmitButton
        selectedSeats={selectedSeats}
        subHandler={subHandler}
      ></SubmitButton>
    </CinemaHallLayout>
  );
};

export default CinemaHallMain;
