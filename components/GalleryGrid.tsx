"use client";
import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

const images = [
  { src: "/images/rooms/apartment/bedroom-1.png", caption: "Modern comfort designed for restful nights.", category: "Rooms" },
  { src: "/images/views/view-1.jpg", caption: "Breathtaking panoramic views of Kigali.", category: "Views" },
  { src: "/images/rooms/deluxe/bedroom-1.png", caption: "Elegantly appointed Double Deluxe Bedroom.", category: "Rooms" },
  { src: "/images/views/view-2.jpg", caption: "Kigali's skyline from our private balconies.", category: "Views" },
  { src: "/images/rooms/apartment/living-room-1.png", caption: "Spacious living areas for ultimate comfort.", category: "Rooms" },
  { src: "/images/reception/reception.png", caption: "A warm welcome awaits at our reception.", category: "Hotel" },
  { src: "/images/rooms/twin/bedroom.png", caption: "Twin bedroom — perfect for companions.", category: "Rooms" },
  { src: "/images/rooms/deluxe/balcony.png", caption: "Relax and unwind with peaceful balcony views.", category: "Views" },
  { src: "/images/rooms/apartment/balcony.png", caption: "Step outside to golden Kigali light.", category: "Views" },
  { src: "/images/rooms/deluxe/bathroom.png", caption: "Finely tiled bathrooms with premium fixtures.", category: "Rooms" },
  { src: "/images/rooms/standard/room-1.png", caption: "Standard Single — quiet luxury distilled.", category: "Rooms" },
  { src: "/images/rooms/twin/balcony.png", caption: "Morning coffee on the twin balcony.", category: "Views" },
  { src: "/images/views/view-3.png", caption: "Peaceful twilight over Kibagabaga.", category: "Views" },
  { src: "/images/rooms/apartment/bedroom-2.png", caption: "Second bedroom — a sanctuary within a sanctuary.", category: "Rooms" },
  { src: "/images/rooms/apartment/living-room-2.png", caption: "The living room where memories are made.", category: "Rooms" },
];

export default function GalleryGrid() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Rooms", "Views", "Hotel"];
  const filtered = filter === "All" ? images : images.filter((img) => img.category === filter);

  return (
    <>
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-3 justify-center mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 text-xs font-poppins tracking-widest uppercase transition-all duration-300 ${
              filter === cat
                ? "bg-charcoal text-white"
                : "border border-charcoal/20 text-charcoal/60 hover:border-gold hover:text-gold"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <div className="masonry-grid">
        {filtered.map((img, i) => (
          <div
            key={img.src}
            className="masonry-item group cursor-pointer relative"
            onClick={() => setLightbox(images.indexOf(img))}
          >
            <div className="relative overflow-hidden">
              <Image
                src={img.src}
                alt={img.caption}
                width={600}
                height={400}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/50 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center text-center p-4">
                  <ZoomIn size={24} className="text-white mb-2" />
                  <p className="text-white text-xs font-poppins leading-snug">{img.caption}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={32} />
          </button>
          <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[60vh] md:h-[80vh]">
              <Image
                src={images[lightbox].src}
                alt={images[lightbox].caption}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>
            <p className="text-white/60 text-sm font-poppins text-center mt-4 italic">
              {images[lightbox].caption}
            </p>
            {/* Nav arrows */}
            <button
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 text-white/50 hover:text-gold transition-colors text-3xl hidden md:block"
              onClick={() => setLightbox((lightbox - 1 + images.length) % images.length)}
            >
              ‹
            </button>
            <button
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 text-white/50 hover:text-gold transition-colors text-3xl hidden md:block"
              onClick={() => setLightbox((lightbox + 1) % images.length)}
            >
              ›
            </button>
          </div>
        </div>
      )}
    </>
  );
}
