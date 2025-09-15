export const getSummary = (
  selectedSeats: string[] = [],
  seatTypes: Record<
    string,
    { price: number; color: string; rows?: number[] }
  > = {}
): {
  summary: Record<string, { count: number; price: number; color: string }>;
  total: number;
} => {
  let total = 0;
  const summary: Record<
    string,
    { count: number; price: number; color: string }
  > = {};

  selectedSeats.forEach((seatId) => {
    const parts = seatId.split("-");
    const rowLetter = parts[1]; // "A", "B", "C", etc.
    const rowIndex = rowLetter.charCodeAt(0) - 65 + 1; // A=1, B=2...

    for (const [type, info] of Object.entries(seatTypes)) {
      if (info.rows && info.rows.includes(rowIndex)) {
        if (!summary[type]) {
          summary[type] = {
            count: 0,
            price: info.price,
            color: info.color,
          };
        }
        summary[type].count += 1;
        total += info.price;
      }
    }
  });

  return { summary, total };
};
