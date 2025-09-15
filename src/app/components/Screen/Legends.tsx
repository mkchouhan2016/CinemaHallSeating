import LegendLabelCard from "@/app/components/sharedComponents/LegendLabelCard";
import React from "react";
interface LegendsProps {
  seatTypes?: Record<string, { price: number; color: string; rows?: number[] }>;
  currency?: string;
}
const Legends = ({ seatTypes = {}, currency = "INR" }: LegendsProps) => {
  return (
    <div>
      <div className="flex justify-center space-x-4 mt-4">
        {Object.entries(seatTypes || {}).map(([type, info]) => (
          <LegendLabelCard
            key={type}
            color={info.color}
          >{`${type} - ${currency} ${info.price}`}</LegendLabelCard>
        ))}
        <LegendLabelCard color="bg-gray-400">Booked</LegendLabelCard>
        <LegendLabelCard color="bg-green-500">Selected</LegendLabelCard>
      </div>
    </div>
  );
};

export default Legends;
