import Title from "@/app/components/Title/Title";
import React from "react";
interface CinemaHallLayoutProps {
  children?: React.ReactNode;
}
const CinemaHallLayout = ({ children }: CinemaHallLayoutProps) => {
  return (
    <div className="min-h-screen  bg-clip-padding">
      <Title title={"Cinema Hall.."}></Title>
      <>{children}</>
    </div>
  );
};

export default CinemaHallLayout;
