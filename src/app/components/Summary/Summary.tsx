import LegendLabelCard from "@/app/components/sharedComponents/LegendLabelCard";
import { getSummary } from "@/app/components/utils/GetSummary";
import React from "react";
interface SummaryProps {
  seatTypes?: Record<string, { price: number; color: string; rows?: number[] }>;
  selectedSeats: string[];
}
const Summary = ({ seatTypes = {}, selectedSeats = [] }: SummaryProps) => {
  if (selectedSeats.length === 0) return null;
  const { summary, total } = getSummary(selectedSeats, seatTypes);
  return (
    <div className="p-3">
      <h2 className="text-lg font-bold mb-2">Summary</h2>
      {Object.entries(summary).map(([type, info]) => (
        <div key={type} className="flex justify-between mb-1">
          <LegendLabelCard color={info.color}>
            {type} x {info.count}
          </LegendLabelCard>
          <span>{info.price * info.count}</span>
        </div>
      ))}
      <div className="border-t mt-2 pt-2 flex justify-between font-bold">
        <span>Total</span>
        <span>{total}</span>
      </div>
    </div>
  );
};

export default Summary;
