import CinemaHallMain from "@/app/components/CinemaHallMain";
import { CinemaProvider } from "@/context/useCinemaContext";

export default function Home() {
  return (
    <CinemaProvider>
      <CinemaHallMain></CinemaHallMain>
    </CinemaProvider>
  );
}
