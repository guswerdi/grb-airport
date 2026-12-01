import type { Metadata } from "next";
import { HotelToHotelLandingPage } from "@/components/HotelToHotelLandingPage";

export const revalidate = 21600;

export const metadata: Metadata = {
  title: {
    absolute: "Bali Hotel to Hotel Transfer | Private Inter-Hotel Car",
  },
  description:
    "Private Bali hotel-to-hotel transfers between Seminyak, Ubud, Canggu, Uluwatu, Nusa Dua & Sanur. Door-to-door luggage help, optional stops, zero deposit.",
  keywords: [
    "bali hotel to hotel transfer",
    "bali transfer between hotels",
    "inter hotel transfer bali",
    "private hotel transfer bali",
    "ubud to seminyak transfer",
    "canggu to ubud private driver",
    "seminyak to uluwatu transfer",
    "bali hotel transfer with sightseeing stop",
  ],
  alternates: {
    canonical:
      "https://greatbaliairporttransfer.com/bali-hotel-to-hotel-transfer",
  },
  openGraph: {
    title: "Bali Hotel to Hotel Transfer | Private Inter-Hotel Chauffeur",
    description:
      "Door-to-door private transfers between hotels & villas across Seminyak, Ubud, Canggu, Uluwatu, Nusa Dua, Sanur, Munduk & Amed. Instant WhatsApp quote, zero deposit.",
    url: "https://greatbaliairporttransfer.com/bali-hotel-to-hotel-transfer",
    images: ["/images/innova-zenix.jpg"],
  },
};

export default function BaliHotelToHotelTransferPage() {
  return <HotelToHotelLandingPage />;
}
