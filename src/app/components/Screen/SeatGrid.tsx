import { useCinemaContext } from "@/context/useCinemaContext";
import React, { useCallback } from "react";

interface SeatGridProps {
  columns: number;
  rowIndex?: number;
  seatTypes: Record<string, { price: number; color: string; rows?: number[] }>;
  toggleSeatHandler: (seatId: string) => void;
  bookedSeats: string[];
}

const getRowLabel = (index: number) => String.fromCharCode(65 + index); // 65 = 'A'
const getId = (row: number, col: number) =>
  `seat-${getRowLabel(row)}-${col + 1}`;

const SeatGrid = ({
  columns,
  rowIndex = 0,
  seatTypes,
  toggleSeatHandler,
  bookedSeats = [],
}: SeatGridProps) => {
  const { selectedSeats } = useCinemaContext(); // Ensure these are provided by the context
  const isSeatBooked = useCallback(
    (seatId: string) => {
      return bookedSeats.includes(seatId);
    },
    [bookedSeats]
  );
  const baseSeatClass =
    "w-6 h-6 flex items-center justify-center text-xs m-2 rounded-t-sm cursor-pointer";

  const getCSS = (rowIndex: number, colIndex: number) => {
    const id = getId(rowIndex, colIndex);
    if (isSeatBooked(id)) {
      return `${baseSeatClass} bg-gray-400 text-white cursor-not-allowed`;
    }
    if (selectedSeats.includes(id)) {
      return `${baseSeatClass} bg-green-500 text-white`;
    }

    for (const [, info] of Object.entries(seatTypes)) {
      if (info.rows && info.rows.includes(rowIndex + 1)) {
        return `${baseSeatClass} ${info.color}`;
      }
    }

    return baseSeatClass;
  };

  return (
    <div className="flex items-center">
      <div className="w-6 text-center font-bold">{getRowLabel(rowIndex)}</div>

      {Array.from({ length: columns || 0 }).map((_, colIndex) => (
        <div
          key={colIndex}
          id={getId(rowIndex, colIndex)}
          className={getCSS(rowIndex, colIndex)}
          onClick={() => {
            if (!isSeatBooked(getId(rowIndex, colIndex))) {
              toggleSeatHandler(getId(rowIndex, colIndex));
            }
          }}
        >
          {colIndex + 1}
        </div>
      ))}
    </div>
  );
};

export default SeatGrid;
