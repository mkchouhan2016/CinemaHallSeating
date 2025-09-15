import React from "react";
interface TitleProps {
  title?: string;
}
const Title = ({ title = "Cinema Hall Booking Application" }: TitleProps) => {
  return (
    <div className="text-3xl font-bold mb-4 text-center text-foreground bg-orange-200 p-4 rounded-lg">
      {title}
    </div>
  );
};

export default Title;
