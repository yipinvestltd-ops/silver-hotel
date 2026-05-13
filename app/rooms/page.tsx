import type { Metadata } from "next";
import Image from "next/image";
import RoomCard from "@/components/RoomCard";
import SectionHeading from "@/components/SectionHeading";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Rooms & Suites | Silver Hotel Kigali",
  description: "Discover our elegant rooms and suites at Silver Hotel Kigali. From cozy single rooms to spacious two-bedroom apartments, each with premium amenities.",
};

const rooms = [
  {
    title: "Two Bedroom Apartment with Balcony",
    price: 70,
    description:
      "Our most expansive offering — a fully appointed two-bedroom apartment designed for families, extended stays, or those who simply desire more space. The private balcony frames sweeping views of Kigali's rolling hills, while the generous living area provides room to breathe, work, and unwind in total comfort.",
    images: [
      "/images/rooms/apartment/bedroom-1.png",
      "/images/rooms/apartment/living-room-1.png",
      "/images/rooms/apartment/balcony.png",
      "/images/rooms/apartment/living-room-2.png",
      "/images/rooms/apartment/bedroom-2.png",
    ],
    amenities: ["Balcony View", "Air Conditioning", "Smart TV", "Free Wi-Fi", "Breakfast Included", "Room Service"],
    features: [
      "Two elegantly furnished bedrooms",
      "Spacious private living room",
      "Private panoramic balcony",
      "Fully stocked en-suite bathroom",
      "Complimentary daily breakfast",
      "24/7 room service available",
    ],
  },
  {
    title: "Double Deluxe Bedroom with Balcony",
    price: 40,
    description:
      "Crafted for the discerning couple or solo traveler seeking a touch of luxury, our Double Deluxe Room offers a king-sized bed dressed in premium linens, and a private balcony with enchanting Kigali views. Elegant furnishings, warm ambient lighting, and a beautifully tiled bathroom complete this intimate retreat.",
    images: [
      "/images/rooms/deluxe/bedroom-1.png",
      "/images/rooms/deluxe/balcony.png",
      "/images/rooms/deluxe/bathroom.png",
      "/images/rooms/deluxe/bedroom-2.png",
    ],
    amenities: ["Balcony View", "Air Conditioning", "Smart TV", "Free Wi-Fi", "Breakfast Included"],
    features: [
      "King-size bed with premium bedding",
      "Private balcony with city views",
      "Elegantly designed en-suite bathroom",
      "Complimentary breakfast daily",
      "High-speed Wi-Fi throughout",
      "In-room climate control",
    ],
  },
  {
    title: "Twin Bedroom with Balcony",
    price: 40,
    description:
      "The ideal choice for travelling colleagues, friends, or siblings. Two finely dressed beds ensure everyone sleeps in comfort, while the shared balcony offers a perfect spot for morning coffee or an evening conversation as Kigali's lights come alive below.",
    images: [
      "/images/rooms/twin/bedroom.png",
      "/images/rooms/twin/balcony.png",
      "/images/rooms/twin/bathroom.png",
    ],
    amenities: ["Balcony View", "Air Conditioning", "Smart TV", "Free Wi-Fi", "Breakfast Included"],
    features: [
      "Two premium single beds",
      "Shared private balcony",
      "Modern en-suite bathroom",
      "Complimentary breakfast",
      "Smart TV with satellite channels",
      "Ample wardrobe and storage",
    ],
  },
  {
    title: "Single Standard Bedroom",
    price: 30,
    description:
      "A serene haven for the solo traveler. Our Standard Single Room distills luxury to its essence — a perfectly proportioned space with premium bedding, curated décor, and everything you need for a restful, productive stay in Kigali. Quiet, comfortable, and impeccably maintained.",
    images: [
      "/images/rooms/standard/room-1.png",
      "/images/rooms/standard/room-2.png",
    ],
    amenities: ["Air Conditioning", "Smart TV", "Free Wi-Fi", "Breakfast Included"],
    features: [
      "Premium single bed",
      "Thoughtfully designed space",
      "Private en-suite bathroom",
      "Complimentary breakfast",
      "High-speed Wi-Fi",
      "In-room A/C and Smart TV",
    ],
  },
];

export default function RoomsPage() {
  return (
    <>
      {/* Page Header */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <Image
          src="/images/rooms/apartment/living-room-1.png"
          alt="Silver Hotel Rooms"
          fill
          className="object-cover hero-zoom"
          priority
        />
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-20">
          <p className="section-label text-gold/80 mb-4">Rooms & Suites</p>
          <h1 className="font-playfair text-4xl md:text-6xl text-white">Our Accommodations</h1>
          <div className="w-14 h-0.5 bg-gold mt-5" />
        </div>
      </div>

      {/* Rooms */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Choose Your Sanctuary"
            title="Every Room Tells a Story"
            subtitle="From intimate single rooms to expansive two-bedroom apartments, each space at Silver Hotel is a thoughtfully curated world of its own."
          />

          <div className="space-y-24">
            {rooms.map((room, idx) => (
              <div
                key={room.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Room Card */}
                <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                  <RoomCard
                    title={room.title}
                    price={room.price}
                    description={room.description}
                    images={room.images}
                    amenities={room.amenities}
                  />
                </div>

                {/* Features */}
                <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                  <p className="section-label mb-4">${room.price} / Night</p>
                  <h3 className="font-playfair text-3xl md:text-4xl text-charcoal mb-4">{room.title}</h3>
                  <div className="w-12 h-0.5 bg-gold mb-6" />
                  <p className="text-charcoal/65 font-poppins text-sm leading-relaxed mb-8">{room.description}</p>
                  <h4 className="font-playfair text-lg text-charcoal mb-4">What&apos;s Included</h4>
                  <ul className="space-y-3 mb-8">
                    {room.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <Check size={14} className="text-gold flex-shrink-0" />
                        <span className="text-charcoal/65 text-sm font-poppins">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/250781088725?text=Hello%2C%20I%20would%20like%20to%20book%20the%20${encodeURIComponent(room.title)}%20at%20Silver%20Hotel.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gold text-charcoal px-8 py-3 text-sm font-poppins font-semibold tracking-widest uppercase hover:bg-gold-light transition-colors duration-300"
                  >
                    Book via WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Check-in info */}
      <section className="py-16 px-6 md:px-10 bg-charcoal">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label text-gold/80 mb-4">Important Information</p>
          <h3 className="font-playfair text-3xl text-white mb-8">Check-In & Check-Out</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { label: "Check-In", val: "From 11:30 AM" },
              { label: "Check-Out", val: "Until 10:00 AM" },
              { label: "Reception", val: "24 / 7 Always Open" },
            ].map((item) => (
              <div key={item.label} className="border border-white/10 p-8">
                <p className="text-white/40 text-xs tracking-widest uppercase font-poppins mb-2">{item.label}</p>
                <p className="font-playfair text-2xl text-gold">{item.val}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
