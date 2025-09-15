import CinemaHallMain from "@/app/components/CinemaHallMain";
import { CinemaProvider } from "@/context/useCinemaContext";
import Image from "next/image";

export default function Home() {
  return (
    <CinemaProvider>
      <CinemaHallMain></CinemaHallMain>
    </CinemaProvider>
  );
}
