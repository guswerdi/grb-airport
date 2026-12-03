"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeftRight,
  Baby,
  Briefcase,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  BABY_SEAT_PRICE_IDR,
  BALI_DESTINATIONS,
  FLEET_DETAILS,
} from "@/data/destinations";
import { PAYMENT_POLICY } from "@/data/policies";

const WHATSAPP_NUMBER = "6285190920033";

interface InterHotelCorridor {
  id: string;
  label: string;
  fromId: string;
  toId: string;
  distanceLabel: string;
  driveTime: string;
  enRouteIdea: string;
}

const POPULAR_CORRIDORS: InterHotelCorridor[] = [
  {
    id: "seminyak-ubud",
    label: "Seminyak / Kuta ↔ Ubud",
    fromId: "seminyak",
    toId: "ubud",
    distanceLabel: "~35 km",
    driveTime: "1.25 – 2 hrs",
    enRouteIdea: "Tegenungan Waterfall, Celuk Silver Village, or Coffee Plantation",
  },
  {
    id: "canggu-ubud",
    label: "Canggu ↔ Ubud",
    fromId: "canggu",
    toId: "ubud",
    distanceLabel: "~30 km",
    driveTime: "1 – 1.75 hrs",
    enRouteIdea: "Sangeh Monkey Forest, Taman Ayun Temple, or Tegallalang",
  },
  {
    id: "nusa-dua-ubud",
    label: "Nusa Dua / Jimbaran ↔ Ubud",
    fromId: "nusa-dua",
    toId: "ubud",
    distanceLabel: "~45 km",
    driveTime: "1.5 – 2.25 hrs",
    enRouteIdea: "Mandara Tollway, Batubulan Crafts, or Tegenungan Waterfall",
  },
  {
    id: "uluwatu-ubud",
    label: "Uluwatu ↔ Ubud",
    fromId: "uluwatu",
    toId: "ubud",
    distanceLabel: "~52 km",
    driveTime: "1.75 – 2.5 hrs",
    enRouteIdea: "GWK Cultural Park, Sanur lunch stop, or Ubud Art Market",
  },
  {
    id: "seminyak-uluwatu",
    label: "Seminyak / Canggu ↔ Uluwatu",
    fromId: "seminyak",
    toId: "uluwatu",
    distanceLabel: "~28 – 38 km",
    driveTime: "1 – 1.75 hrs",
    enRouteIdea: "Jimbaran Bay seafood lunch, Padang Padang, or Melasti Beach",
  },
  {
    id: "seminyak-nusa-dua",
    label: "Seminyak / Kuta ↔ Nusa Dua",
    fromId: "seminyak",
    toId: "nusa-dua",
    distanceLabel: "~18 km",
    driveTime: "30 – 50 mins",
    enRouteIdea: "Fast transit via Bali Mandara Ocean Tollway",
  },
  {
    id: "sanur-ubud",
    label: "Sanur / Harbor ↔ Ubud",
    fromId: "sanur",
    toId: "ubud",
    distanceLabel: "~25 km",
    driveTime: "45 – 75 mins",
    enRouteIdea: "Direct after Nusa Penida fast boat or Celuk / Mas woodcarving",
  },
  {
    id: "ubud-padangbai",
    label: "Ubud ↔ Padangbai Harbor / Candidasa",
    fromId: "ubud",
    toId: "sidemen-candidasa",
    distanceLabel: "~38 – 50 km",
    driveTime: "1 – 1.5 hrs",
    enRouteIdea: "Gili Islands fast-boat drop-off, Goa Lawah, or Sidemen Valley",
  },
  {
    id: "ubud-munduk",
    label: "Ubud ↔ Munduk / Bedugul",
    fromId: "ubud",
    toId: "munduk",
    distanceLabel: "~50 km",
    driveTime: "1.5 – 2.25 hrs",
    enRouteIdea: "Jatiluwih Rice Terraces, Ulun Danu Beratan, or Banyumala Waterfall",
  },
  {
    id: "ubud-lovina",
    label: "Ubud ↔ Lovina (North Bali)",
    fromId: "ubud",
    toId: "lovina-munduk",
    distanceLabel: "~68 km",
    driveTime: "2 – 2.75 hrs",
    enRouteIdea: "Handara Gate, Twin Lakes viewpoint, or Gitgit Waterfall",
  },
  {
    id: "ubud-amed",
    label: "Ubud ↔ Amed / Tulamben",
    fromId: "ubud",
    toId: "amed-tulamben",
    distanceLabel: "~70 – 78 km",
    driveTime: "2 – 2.75 hrs",
    enRouteIdea: "Tirta Gangga Water Palace, Lempuyang Temple, or Virgin Beach",
  },
];

const FAQS = [
  {
    question: "How does pricing work for a Bali hotel-to-hotel transfer?",
    answer:
      "Every inter-hotel transfer is quoted upfront as a 100% flat per-vehicle rate on WhatsApp before you travel—based on your pickup zone, drop-off zone, vehicle class, and any optional sightseeing stops. Fuel, parking, and tolls are included with zero hidden add-ons.",
  },
  {
    question: "Can we make sightseeing stops between 11 AM hotel check-out and 3 PM check-in?",
    answer:
      "Yes—turning transfer day into a sightseeing day is our most popular request. Your suitcases stay locked safely inside the air-conditioned vehicle with your chauffeur while you visit waterfalls, temples, rice terraces, or stop for lunch. Select the optional sightseeing toggle in the quote builder for an upfront multi-stop or full-day rate.",
  },
  {
    question: "Why book a private inter-hotel car instead of Grab or Gojek between Bali zones?",
    answer:
      "Ride-hailing apps often dispatch compact hatchbacks that cannot fit multiple large suitcases, and pickups are restricted or frequently canceled in Ubud, Uluwatu, Canggu back lanes, Munduk, Lovina, and Amed. A pre-booked private car guarantees trunk space, confirmed pickup, and luggage-safe stops.",
  },
  {
    question: "Which Bali areas and fast-boat harbors do you cover for hotel transfers?",
    answer:
      "We operate door-to-door across all 18 Bali zones—including Seminyak, Kuta, Legian, Canggu, Kerobokan, Ubud, Tegallalang, Uluwatu, Jimbaran, Nusa Dua, Tanjung Benoa, Sanur, Padangbai, Candidasa, Munduk, Lovina, and Amed—plus direct resort pickups to Sanur and Padangbai fast-boat harbors.",
  },
  {
    question: "Can we request baby car seats or a 12-seat van for surfboards and families?",
    answer:
      `Yes. Sanitized rear-facing baby seats (0–2 yrs) and booster seats (3–7 yrs) can be pre-installed for IDR ${BABY_SEAT_PRICE_IDR.toLocaleString("en-US")} per seat. For large families, groups, or surfboards up to 7'6", select our 12-seat Toyota HiAce van.`,
  },
  {
    question: "How do we pay and what is the cancellation policy?",
    answer:
      `Zero deposit required to reserve. ${PAYMENT_POLICY.shortSummary} ${PAYMENT_POLICY.cancellationRule}`,
  },
];

export const HotelToHotelLandingPage: React.FC = () => {
  const [currency, setCurrency] = useState("USD");
  const [fromZoneId, setFromZoneId] = useState("seminyak");
  const [toZoneId, setToZoneId] = useState("ubud");
  const [pickupHotel, setPickupHotel] = useState("");
  const [dropoffHotel, setDropoffHotel] = useState("");
  const [vehicleId, setVehicleId] = useState("comfort");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("11:00");
  const [passengers, setPassengers] = useState(2);
  const [luggage, setLuggage] = useState(2);
  const [babySeats, setBabySeats] = useState(0);
  const [wantSightseeing, setWantSightseeing] = useState(false);
  const [sightseeingNote, setSightseeingNote] = useState("");
  const [selectedNotice, setSelectedNotice] = useState("");

  const fromZone =
    BALI_DESTINATIONS.find((d) => d.id === fromZoneId) || BALI_DESTINATIONS[2];
  const toZone =
    BALI_DESTINATIONS.find((d) => d.id === toZoneId) || BALI_DESTINATIONS[10];
  const selectedVehicle =
    FLEET_DETAILS.find((v) => v.id === vehicleId) || FLEET_DETAILS[1];

  const handleSwapZones = () => {
    setFromZoneId(toZoneId);
    setToZoneId(fromZoneId);
    setPickupHotel(dropoffHotel);
    setDropoffHotel(pickupHotel);
  };

  const handlePickCorridor = (corridor: InterHotelCorridor) => {
    setFromZoneId(corridor.fromId);
    setToZoneId(corridor.toId);
    setSelectedNotice(`Loaded route: ${corridor.label}`);
    document
      .getElementById("hotel-quote-widget")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSelectVehicle = (id: string) => {
    setVehicleId(id);
    const v = FLEET_DETAILS.find((item) => item.id === id);
    if (v) setSelectedNotice(`Selected vehicle: ${v.name} (${v.model})`);
    document
      .getElementById("hotel-quote-widget")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      "Hello Great Bali Airport Transfer! I'd like an instant fixed quote for a Bali Hotel-to-Hotel Transfer:",
      "",
      `• Pickup Area: ${fromZone.metaName}${pickupHotel.trim() ? ` (${pickupHotel.trim()})` : ""}`,
      `• Drop-off Area: ${toZone.metaName}${dropoffHotel.trim() ? ` (${dropoffHotel.trim()})` : ""}`,
      `• Vehicle: ${selectedVehicle.name} (${selectedVehicle.model})`,
      `• Date & Time: ${pickupDate || "Flexible / TBD"} at ${pickupTime}`,
      `• Passengers & Bags: ${passengers} pax, ${luggage} suitcase(s)`,
    ];
    if (babySeats > 0) {
      lines.push(
        `• Baby / Booster Seats: ${babySeats} (+IDR ${(babySeats * BABY_SEAT_PRICE_IDR).toLocaleString("en-US")})`
      );
    }
    if (wantSightseeing) {
      lines.push(
        `• En-Route Sightseeing Stop: Yes${sightseeingNote.trim() ? ` (${sightseeingNote.trim()})` : " (please suggest stops / charter rate)"}`
      );
    } else {
      lines.push("• En-Route Sightseeing Stop: Direct hotel-to-hotel transfer");
    }
    lines.push("", "Please confirm total fixed price & driver availability. Thank you!");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Bali Hotel-to-Hotel Private Transfer",
    name: "Bali Hotel to Hotel Transfer & Private Inter-Hotel Chauffeur",
    description:
      "Private door-to-door Bali hotel-to-hotel transfers between Seminyak, Ubud, Canggu, Uluwatu, Nusa Dua, Sanur, Padangbai, Munduk, Lovina, and Amed with luggage handling, optional sightseeing stops, baby seats, and zero deposit.",
    areaServed: {
      "@type": "Place",
      name: "Bali, Indonesia",
    },
    provider: {
      "@type": ["LocalBusiness", "TaxiService"],
      "@id": "https://greatbaliairporttransfer.com/#organization",
    },
    url: "https://greatbaliairporttransfer.com/bali-hotel-to-hotel-transfer",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://greatbaliairporttransfer.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Bali Hotel-to-Hotel Transfer",
        item: "https://greatbaliairporttransfer.com/bali-hotel-to-hotel-transfer",
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar
        currentCurrency={currency}
        onCurrencyChange={setCurrency}
        onOpenBookingModal={() =>
          document
            .getElementById("hotel-quote-widget")
            ?.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      />

      {/* Breadcrumbs */}
      <div className="bg-white border-b border-slate-200 py-3 px-4 sm:px-6 lg:px-8 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <Link href="/" className="hover:text-emerald-700 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-semibold">
            Bali Hotel-to-Hotel Transfer
          </span>
        </div>
      </div>

      {/* Hero + Instant Quote Widget */}
      <header className="bg-slate-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-emerald-300">
              <Building2 className="w-3.5 h-3.5" />
              <span>Door-to-Door Inter-Hotel Transfers • All 18 Bali Zones</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Bali Hotel to Hotel Transfer{" "}
              <span className="text-emerald-400 block mt-1">
                Private Inter-Hotel Chauffeur
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Moving between hotels or villas in Bali? Book a reliable{" "}
              <strong>private Bali hotel-to-hotel transfer</strong> connecting{" "}
              <strong>
                Seminyak, Ubud, Canggu, Uluwatu, Nusa Dua, Jimbaran, Sanur,
                Padangbai, Munduk, Lovina, and Amed
              </strong>
              . Travel door-to-door with full luggage handling, guaranteed trunk
              space, optional en-route sightseeing stops between check-out and
              check-in, and zero upfront deposit.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs text-slate-200 font-medium">
              <div className="bg-white/10 px-3 py-2.5 rounded-lg border border-white/10 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Lobby-to-Lobby Luggage Assistance</span>
              </div>
              <div className="bg-white/10 px-3 py-2.5 rounded-lg border border-white/10 flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Optional En-Route Sightseeing Stops</span>
              </div>
              <div className="bg-white/10 px-3 py-2.5 rounded-lg border border-white/10 flex items-center gap-2">
                <Baby className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Baby &amp; Booster Seats (IDR 50K/Seat)</span>
              </div>
              <div className="bg-white/10 px-3 py-2.5 rounded-lg border border-white/10 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero Deposit • Cash or Online Link</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <span>Need an airport ride instead?</span>
              <Link
                href="/"
                className="text-emerald-300 hover:text-emerald-200 font-semibold underline underline-offset-2"
              >
                DPS Airport Arrival Rates (from IDR 250K) →
              </Link>
              <Link
                href="/bali-airport-departure-transfer"
                className="text-emerald-300 hover:text-emerald-200 font-semibold underline underline-offset-2"
              >
                Hotel to DPS Departure →
              </Link>
            </div>
          </div>

          {/* Right Instant WhatsApp Quote Builder */}
          <div
            id="hotel-quote-widget"
            className="lg:col-span-6 bg-white text-slate-900 rounded-2xl shadow-xl border border-slate-200 p-5 sm:p-6 scroll-mt-24"
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  Instant Upfront Quote • Zero Deposit
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                  Build Your Inter-Hotel Transfer Quote
                </h2>
              </div>
              <span className="shrink-0 text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full">
                24/7 WhatsApp
              </span>
            </div>

            {selectedNotice && (
              <div className="mb-4 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800 flex items-center justify-between gap-2">
                <span>{selectedNotice}</span>
                <button
                  type="button"
                  onClick={() => setSelectedNotice("")}
                  className="text-emerald-700 hover:text-emerald-900 font-bold cursor-pointer"
                  aria-label="Dismiss notice"
                >
                  ×
                </button>
              </div>
            )}

            <div className="space-y-4">
              {/* Pickup & Drop-off Zones with Swap */}
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2.5 items-end">
                <div>
                  <label
                    htmlFor="pickup-zone"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    Pickup Area
                  </label>
                  <select
                    id="pickup-zone"
                    value={fromZoneId}
                    onChange={(e) => setFromZoneId(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {BALI_DESTINATIONS.map((dest) => (
                      <option key={dest.id} value={dest.id}>
                        {dest.metaName}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleSwapZones}
                  aria-label="Swap pickup and drop-off areas"
                  title="Swap pickup and drop-off"
                  className="h-10 w-10 mx-auto rounded-lg border border-slate-300 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 text-slate-700 hover:text-emerald-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>

                <div>
                  <label
                    htmlFor="dropoff-zone"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    Drop-off Area
                  </label>
                  <select
                    id="dropoff-zone"
                    value={toZoneId}
                    onChange={(e) => setToZoneId(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {BALI_DESTINATIONS.map((dest) => (
                      <option key={dest.id} value={dest.id}>
                        {dest.metaName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Optional Exact Hotel / Villa Names */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="pickup-hotel"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Pickup Hotel / Villa (optional)
                  </label>
                  <input
                    id="pickup-hotel"
                    type="text"
                    value={pickupHotel}
                    onChange={(e) => setPickupHotel(e.target.value)}
                    placeholder={`e.g. ${fromZone.popularHotels[0] || "W Bali Seminyak"}`}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dropoff-hotel"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Drop-off Hotel / Villa (optional)
                  </label>
                  <input
                    id="dropoff-hotel"
                    type="text"
                    value={dropoffHotel}
                    onChange={(e) => setDropoffHotel(e.target.value)}
                    placeholder={`e.g. ${toZone.popularHotels[0] || "Four Seasons Sayan"}`}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              {/* Vehicle Class Selector */}
              <div>
                <span className="block text-xs font-bold text-slate-700 mb-1.5">
                  Choose Vehicle Class
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {FLEET_DETAILS.map((veh) => {
                    const active = veh.id === vehicleId;
                    return (
                      <button
                        key={veh.id}
                        type="button"
                        onClick={() => setVehicleId(veh.id)}
                        className={`text-left px-3 py-2 rounded-lg border text-xs transition-all cursor-pointer ${
                          active
                            ? "bg-emerald-50 border-emerald-600 ring-1 ring-emerald-600 text-slate-900"
                            : "bg-white border-slate-200 hover:border-slate-300 text-slate-700"
                        }`}
                      >
                        <div className="font-bold text-slate-900">
                          {veh.name}
                        </div>
                        <div className="text-[11px] text-slate-600">
                          {veh.model} • up to {veh.passengers} pax
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date, Time, Pax, Bags */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div>
                  <label
                    htmlFor="h2h-date"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Transfer Date
                  </label>
                  <input
                    id="h2h-date"
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="h2h-time"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Pickup Time
                  </label>
                  <input
                    id="h2h-time"
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="h2h-pax"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Passengers
                  </label>
                  <select
                    id="h2h-pax"
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900"
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Pax" : "Pax"}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="h2h-bags"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Suitcases
                  </label>
                  <select
                    id="h2h-bags"
                    value={luggage}
                    onChange={(e) => setLuggage(Number(e.target.value))}
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900"
                  >
                    {Array.from({ length: 13 }, (_, i) => i).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Bag" : "Bags"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Add-ons: Baby Seat & Optional Sightseeing Stop */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">
                      Baby / Booster Seat
                    </span>
                    <span className="text-[11px] text-slate-600">
                      +IDR 50,000 / seat
                    </span>
                  </div>
                  <select
                    aria-label="Number of baby or booster seats"
                    value={babySeats}
                    onChange={(e) => setBabySeats(Number(e.target.value))}
                    className="h-8 px-2 rounded border border-slate-300 bg-white text-xs font-semibold text-slate-900"
                  >
                    <option value={0}>None</option>
                    <option value={1}>1 Seat</option>
                    <option value={2}>2 Seats</option>
                    <option value={3}>3 Seats</option>
                  </select>
                </div>

                <label className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wantSightseeing}
                    onChange={(e) => setWantSightseeing(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">
                      Add Sightseeing Stop?
                    </span>
                    <span className="text-[11px] text-slate-600">
                      Waterfall, temple or lunch en route
                    </span>
                  </div>
                </label>
              </div>

              {wantSightseeing && (
                <div>
                  <label
                    htmlFor="sightseeing-note"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Desired Stops (optional)
                  </label>
                  <input
                    id="sightseeing-note"
                    type="text"
                    value={sightseeingNote}
                    onChange={(e) => setSightseeingNote(e.target.value)}
                    placeholder="e.g. Tegenungan Waterfall, Coffee Plantation, Tanah Lot"
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              )}

              {/* Primary WhatsApp Quote CTA */}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  Get Instant Quote: {fromZone.metaName} → {toZone.metaName}
                </span>
              </a>

              <p className="text-[11px] text-slate-600 text-center">
                Typical WhatsApp reply under 5 mins (24/7) • Fixed per-car rate
                confirmed upfront • Zero deposit required.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14 w-full">
        {/* AI Overview At-a-Glance Summary */}
        <section aria-labelledby="h2h-summary-heading">
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8">
            <h2
              id="h2h-summary-heading"
              className="text-lg sm:text-xl font-bold text-slate-900 mb-2"
            >
              Bali Hotel-to-Hotel Transfer at a Glance
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-5 max-w-4xl">
              Splitting your Bali trip between a beach resort (Seminyak,
              Canggu, Uluwatu, Nusa Dua, or Sanur) and the jungle hills of Ubud,
              Munduk, or East Bali? Our private inter-hotel chauffeur collects
              you directly at your hotel lobby or villa gate, loads your
              suitcases safely, and drives you straight to your next resort—with
              optional sightseeing stops between 11:00 AM check-out and 3:00 PM
              check-in.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="bg-white border border-emerald-200/80 rounded-xl p-4">
                <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  <span>All 18 Bali Zones</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  South Bali beaches, Ubud &amp; Payangan, Uluwatu cliffs,
                  Sanur &amp; Padangbai harbors, Munduk, Lovina &amp; Amed.
                </p>
              </div>
              <div className="bg-white border border-emerald-200/80 rounded-xl p-4">
                <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                  <Car className="w-4 h-4 text-emerald-700" />
                  <span>4 Private Vehicle Tiers</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Standard Avanza (1–4 pax), Comfort Toyota Innova (1–5 pax),
                  12-seat HiAce Van, and VIP Toyota Alphard.
                </p>
              </div>
              <div className="bg-white border border-emerald-200/80 rounded-xl p-4">
                <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                  <Compass className="w-4 h-4 text-emerald-700" />
                  <span>Luggage-Safe Stops</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Bridge the 11 AM–3 PM check-in gap by adding a waterfall,
                  temple, coffee plantation, or lunch stop with bags locked inside.
                </p>
              </div>
              <div className="bg-white border border-emerald-200/80 rounded-xl p-4">
                <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                  <Calendar className="w-4 h-4 text-emerald-700" />
                  <span>Zero Deposit Policy</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Pay cash (IDR, AUD, USD, EUR) on drop-off or prepay via
                  Visa/MC/Wise/PayPal link. Free cancellation 24h prior.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Bali Inter-Hotel Corridors Table */}
        <section id="popular-corridors" aria-labelledby="corridors-heading">
          <div className="mb-6">
            <h2
              id="corridors-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900"
            >
              Popular Bali Inter-Hotel Transfer Corridors
            </h2>
            <p className="text-sm text-slate-600 mt-1.5 max-w-3xl">
              Click any corridor below to pre-fill the quote builder with exact
              zones and receive your fixed all-inclusive per-car rate on WhatsApp.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
                    <th className="py-3.5 px-4 font-bold">
                      Hotel-to-Hotel Corridor
                    </th>
                    <th className="py-3.5 px-4 font-bold">Approx. Distance</th>
                    <th className="py-3.5 px-4 font-bold">Typical Drive</th>
                    <th className="py-3.5 px-4 font-bold">
                      Popular Optional En-Route Stops
                    </th>
                    <th className="py-3.5 px-4 font-bold text-right">
                      Instant Quote
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {POPULAR_CORRIDORS.map((corridor) => (
                    <tr
                      key={corridor.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">
                        {corridor.label}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                        {corridor.distanceLabel}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 font-medium whitespace-nowrap">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-emerald-700" />
                          {corridor.driveTime}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">
                        {corridor.enRouteIdea}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handlePickCorridor(corridor)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Quote Route
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Why Private Hotel Transfer vs Ride-Hailing */}
        <section aria-labelledby="why-private-heading">
          <div className="mb-6">
            <h2
              id="why-private-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900"
            >
              Why Book a Private Inter-Hotel Car vs. Grab or Gojek?
            </h2>
            <p className="text-sm text-slate-600 mt-1.5 max-w-3xl">
              Short local hops around Seminyak or Kuta are fine on apps, but
              moving hotels with full holiday luggage across Bali regions is
              far smoother with a pre-booked chauffeur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <h3>Guaranteed Luggage Space (Suitcases, Strollers &amp; Boards)</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Ride-hailing apps frequently send compact 4-seat hatchbacks
                (Agya/Brio) that struggle with two large suitcases. You choose
                your exact vehicle tier upfront—from spacious MPVs to 12-seat
                Toyota HiAce vans that carry up to 10 suitcases and 7&apos;6&quot;
                surfboards.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <h3>Zero App Cancellations in Ubud, Uluwatu &amp; North Bali</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Many villas in central Ubud, Uluwatu cliff corridors, Munduk,
                Lovina, and Amed fall inside local transport zones where Grab or
                Gojek pickups are restricted or drivers cancel long inter-area
                trips. Your assigned driver confirms via WhatsApp the evening
                before pickup.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <h3>Turn 11 AM Check-Out Into a Sightseeing Transfer</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Most Bali hotels require check-out by 11:00 AM while your next
                resort opens check-in at 2:00–3:00 PM. Leave your luggage locked
                safely with your driver while exploring Tanah Lot, Tegenungan
                Waterfall, Tegallalang, or Tirta Gangga along the way.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <h3>Pre-Installed Baby Seats &amp; Transparent Cash or Link Pay</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Traveling with toddlers? Reserve sanitized rear-facing baby
                seats or boosters (IDR 50,000/seat) installed before we pull up
                to your lobby. Book with zero deposit and pay cash on drop-off
                (IDR, AUD, USD, EUR) or prepay via Visa, Mastercard, Wise, or
                PayPal link.
              </p>
            </div>
          </div>
        </section>

        {/* 4-Tier Fleet Selection */}
        <section aria-labelledby="h2h-fleet-heading">
          <div className="mb-6">
            <h2
              id="h2h-fleet-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900"
            >
              Private Vehicles Available for Hotel-to-Hotel Transfers
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Clean, late-model air-conditioned cars with licensed English-speaking Balinese chauffeurs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FLEET_DETAILS.map((veh) => (
              <div
                key={veh.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col"
              >
                <div className="relative h-44 w-full bg-slate-100">
                  <Image
                    src={veh.image}
                    alt={`${veh.name} (${veh.model}) for Bali hotel-to-hotel transfer`}
                    fill
                    quality={75}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="font-bold text-slate-900 text-base">
                    {veh.name}
                  </h3>
                  <p className="text-xs text-slate-600 mb-3">{veh.model}</p>
                  <div className="flex items-center gap-3 text-xs font-semibold text-slate-700 mb-3 pb-3 border-b border-slate-100">
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-emerald-700" />
                      1–{veh.passengers} Pax
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5 text-emerald-700" />
                      Up to {veh.luggage} Bags
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-grow">
                    {veh.tagline}.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectVehicle(veh.id)}
                    className="w-full py-2.5 px-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Select for Instant Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-Links to Airport & Specialty Services */}
        <section
          aria-labelledby="related-services-heading"
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8"
        >
          <h2
            id="related-services-heading"
            className="text-xl font-bold text-slate-900 mb-2"
          >
            Combine With Fixed-Rate Airport &amp; Harbor Transfers
          </h2>
          <p className="text-sm text-slate-600 mb-5">
            Book your DPS airport arrival, inter-hotel move, fast-boat harbor
            drop-off, and return departure with one trusted local team.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
            {[
              {
                href: "/bali-airport-transfer-to-seminyak",
                label: "DPS Airport → Seminyak (IDR 250K)",
              },
              {
                href: "/bali-airport-transfer-to-ubud",
                label: "DPS Airport → Ubud (IDR 400K)",
              },
              {
                href: "/bali-airport-transfer-to-canggu",
                label: "DPS Airport → Canggu (IDR 325K)",
              },
              {
                href: "/bali-airport-transfer-to-uluwatu",
                label: "DPS Airport → Uluwatu (IDR 325K)",
              },
              {
                href: "/bali-airport-transfer-to-nusa-dua",
                label: "DPS Airport → Nusa Dua (IDR 250K)",
              },
              {
                href: "/bali-airport-to-fast-boat-harbor",
                label: "Sanur & Padangbai Fast-Boat Harbors",
              },
              {
                href: "/bali-airport-departure-transfer",
                label: "Hotel to Bali Airport (DPS) Departure",
              },
              {
                href: "/bali-airport-transfer-with-baby-seat",
                label: "Transfers With Pre-Installed Baby Seats",
              },
              {
                href: "/bali-airport-transfer-vip-alphard",
                label: "VIP Luxury Toyota Alphard Chauffeur",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 text-slate-800 font-medium transition-colors"
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-emerald-700 shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="h2h-faq-heading">
          <h2
            id="h2h-faq-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6"
          >
            Bali Hotel-to-Hotel Transfer FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQS.map((faq) => (
              <div
                key={faq.question}
                className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2"
              >
                <h3 className="font-bold text-slate-900 text-base leading-snug">
                  {faq.question}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
