import React from "react";
interface LegendLabelCardProps {
  color?: string;
  children?: React.ReactNode;
  title?: string;
}
const LegendLabelCard: React.FC<LegendLabelCardProps> = ({
  color = "bg-blue-100",
  title,
  children,
}) => {
  return (
    <div className="flex items-center space-x-2 rounded-t-sm">
      <div className={`w-6 h-6 ${color} rounded-t-md`}>{title}</div>
      <span className="text-sm">{children}</span>
    </div>
  );
};

export default LegendLabelCard;
