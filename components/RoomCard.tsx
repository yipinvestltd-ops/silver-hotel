"use client";
import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Wifi, Tv, Coffee, Wind, Balcony } from "lucide-react";
import { UtensilsCrossed } from "lucide-react";

interface RoomCardProps {
  title: string;
  price: number;
  description: string;
  images: string[];
  amenities: string[];
}

const amenityIcons: Record<string, React.ReactNode> = {
  "Balcony View": <span title="Balcony">🏞️</span>,
  "Air Conditioning": <Wind size={14} />,
  "Smart TV": <Tv size={14} />,
  "Free Wi-Fi": <Wifi size={14} />,
  "Breakfast Included": <Coffee size={14} />,
  "Room Service": <UtensilsCrossed size={14} />,
};

export default function RoomCard({ title, price, description, images, amenities }: RoomCardProps) {
  const [imgIndex, setImgIndex] = useState(0);

  const prev = () => setImgIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setImgIndex((i) => (i + 1) % images.length);

  return (
    <div className="luxury-card bg-white shadow-md group">
      {/* Image slider */}
      <div className="relative h-64 md:h-72 img-zoom overflow-hidden">
        <Image
          src={images[imgIndex]}
          alt={title}
          fill
          className="object-cover transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
            >
              <ChevronRight size={16} />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setImgIndex(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === imgIndex ? "w-5 h-1.5 bg-gold" : "w-1.5 h-1.5 bg-white/60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
        {/* Price badge */}
        <div className="absolute top-4 right-4 bg-charcoal/90 text-white px-3 py-1.5 text-xs font-poppins">
          <span className="text-gold font-semibold">${price}</span>
          <span className="text-white/60"> / night</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-playfair text-xl mb-2 text-charcoal">{title}</h3>
        <p className="text-charcoal/60 text-sm font-poppins leading-relaxed mb-5">{description}</p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-6">
          {amenities.map((a) => (
            <span
              key={a}
              className="flex items-center gap-1.5 text-charcoal/70 text-xs font-poppins border border-charcoal/10 px-2.5 py-1 rounded-sm"
            >
              {amenityIcons[a] || null}
              {a}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href={`https://wa.me/250781088725?text=Hello%2C%20I%20would%20like%20to%20book%20the%20${encodeURIComponent(title)}%20at%20Silver%20Hotel.`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-charcoal text-white py-3 text-sm font-poppins font-medium tracking-widest uppercase hover:bg-gold hover:text-charcoal transition-colors duration-400"
        >
          Book This Room
        </a>
      </div>
    </div>
  );
}
