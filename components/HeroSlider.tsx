"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    src: "/images/hero/hero-1.png",
    alt: "Silver Hotel Kigali — Elegant Exterior View",
  },
  {
    src: "/images/hero/hero-2.png",
    alt: "Silver Hotel Kigali — Stunning Interior",
  },
  {
    src: "/images/hero/hero-3.png",
    alt: "Silver Hotel Kigali — Scenic Balcony Views",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const next = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (c + 1) % slides.length);
      setIsAnimating(false);
    }, 100);
  }, [isAnimating]);

  useEffect(() => {
    const interval = setInterval(next, 5500);
    return () => clearInterval(interval);
  }, [next]);

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1500 ease-in-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDuration: "1.5s" }}
        >
          <div className={`absolute inset-0 ${i === current ? "hero-zoom" : ""}`}>
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={i === 0}
              quality={90}
            />
          </div>
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay z-10" />

      {/* Content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
        <p className="section-label text-gold/90 mb-6 tracking-[0.4em]">Kigali, Rwanda</p>
        <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl text-white leading-tight max-w-4xl mb-6">
          Experience Comfort in{" "}
          <em className="text-gold not-italic">Modern Luxury</em>
        </h1>
        <div className="w-16 h-px bg-gold/60 mb-6" />
        <p className="text-white/75 font-poppins text-base md:text-lg max-w-xl leading-relaxed mb-10">
          Relax in elegant rooms with balcony views in the heart of Kigali.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://wa.me/250781088725?text=Hello%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Silver%20Hotel."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-charcoal px-8 py-4 font-poppins font-semibold tracking-widest uppercase text-sm hover:bg-gold-light transition-colors duration-300"
          >
            Book Now
          </a>
          <Link
            href="/rooms"
            className="border border-white/50 text-white px-8 py-4 font-poppins font-medium tracking-widest uppercase text-sm hover:border-gold hover:text-gold transition-colors duration-300"
          >
            Explore Rooms
          </Link>
        </div>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            className={`transition-all duration-500 rounded-full ${
              i === current
                ? "w-8 h-2 bg-gold"
                : "w-2 h-2 bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 right-10 z-20 hidden md:flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-white/30 relative overflow-hidden">
          <div className="absolute top-0 w-full bg-gold animate-bounce" style={{ height: "40%" }} />
        </div>
        <p className="text-white/50 text-[10px] tracking-[0.2em] uppercase font-poppins rotate-90 mt-2">Scroll</p>
      </div>
    </section>
  );
}
