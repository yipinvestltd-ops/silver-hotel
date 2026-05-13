import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Photo Gallery | Silver Hotel Kigali",
  description: "Explore Silver Hotel Kigali through our gallery — elegant rooms, stunning views, and the beauty of Rwanda's capital.",
};

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <div className="relative h-72 md:h-80 overflow-hidden">
        <Image
          src="/images/views/view-2.jpg"
          alt="Silver Hotel Gallery"
          fill
          className="object-cover hero-zoom"
          priority
        />
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-20">
          <p className="section-label text-gold/80 mb-4">Visual Journey</p>
          <h1 className="font-playfair text-4xl md:text-6xl text-white">Our Gallery</h1>
          <div className="w-14 h-0.5 bg-gold mt-5" />
        </div>
      </div>

      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Silver Hotel Kigali"
            title="Every Corner, a Story"
            subtitle="Step inside Silver Hotel and explore the elegance that awaits you in every room, every view, and every shared moment."
          />
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
