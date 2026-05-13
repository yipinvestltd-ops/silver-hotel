import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Nearby Attractions | Silver Hotel Kigali",
  description: "Discover Rwanda's extraordinary attractions from Silver Hotel Kigali — from mountain gorillas to lakeside retreats.",
};

const attractions = [
  {
    title: "Akagera National Park",
    img: "/images/attractions/akagera.webp",
    description:
      "Rwanda's only savanna park is a dramatic landscape of rolling hills, lakes, and vast plains. Home to the Big Five — lion, leopard, elephant, buffalo, and rhino — Akagera is one of Africa's most exciting safari destinations.",
    distance: "~150 km",
    duration: "2–3 hrs drive",
    category: "Wildlife",
    highlight: "Big Five Safari",
  },
  {
    title: "Kigali City Centre",
    img: "/images/attractions/kigali-city.jpg",
    description:
      "Africa's cleanest capital city is a testament to Rwanda's remarkable transformation. Explore vibrant markets, innovative art galleries, world-class restaurants, and the inspiring Kigali Innovation City.",
    distance: "~3 km",
    duration: "10 mins drive",
    category: "Urban",
    highlight: "Art, Food & Culture",
  },
  {
    title: "Kigali Convention Centre",
    img: "/images/attractions/convention-center.webp",
    description:
      "An architectural marvel and symbol of Rwanda's modern ambition, the KCC's distinctive dome is one of Kigali's most photographed landmarks. It hosts world-class conferences, concerts, and cultural events.",
    distance: "~5 km",
    duration: "15 mins drive",
    category: "Architecture",
    highlight: "Iconic Landmark",
  },
  {
    title: "Kigali Genocide Memorial",
    img: "/images/attractions/genocide-memorial.webp",
    description:
      "A profoundly moving memorial and museum that honours the memory of those lost in the 1994 Genocide against the Tutsi. A deeply important site for understanding Rwanda's history and its extraordinary journey of reconciliation.",
    distance: "~6 km",
    duration: "20 mins drive",
    category: "History",
    highlight: "Memorial Museum",
  },
  {
    title: "Lake Kivu",
    img: "/images/attractions/lake-kivu.webp",
    description:
      "One of Africa's Great Lakes, Lake Kivu stretches along Rwanda's western border and offers serene boat rides, charming lakeside towns, and spectacular sunsets over the Congo. A truly magical escape.",
    distance: "~160 km",
    duration: "2–3 hrs drive",
    category: "Nature",
    highlight: "Scenic Lake Retreat",
  },
  {
    title: "Nyandungu Urban Wetland Ecopark",
    img: "/images/attractions/nyandungu-ecopark.webp",
    description:
      "A pioneering urban eco-park right in the heart of Kigali — a lush sanctuary of wetlands, walking trails, and resident birdlife. Perfect for a morning stroll or afternoon escape without leaving the city.",
    distance: "~4 km",
    duration: "10 mins drive",
    category: "Nature",
    highlight: "Urban Sanctuary",
  },
  {
    title: "Nyungwe National Park",
    img: "/images/attractions/nyungwe.webp",
    description:
      "One of Africa's oldest rainforests, Nyungwe is home to chimpanzees, colobus monkeys, and over 300 bird species. The famous canopy walkway offers exhilarating views above the forest floor.",
    distance: "~200 km",
    duration: "3–4 hrs drive",
    category: "Wildlife",
    highlight: "Canopy Walk",
  },
  {
    title: "Volcanoes National Park",
    img: "/images/attractions/volcanoes.jpg",
    description:
      "The crown jewel of Rwanda tourism — home to the endangered mountain gorillas immortalised by Dian Fossey. A gorilla trekking experience here is a life-changing encounter with one of nature's most magnificent beings.",
    distance: "~115 km",
    duration: "2 hrs drive",
    category: "Wildlife",
    highlight: "Gorilla Trekking",
  },
];

const categoryColors: Record<string, string> = {
  Wildlife: "bg-green-100 text-green-800",
  Urban: "bg-blue-100 text-blue-800",
  Architecture: "bg-purple-100 text-purple-800",
  History: "bg-gray-100 text-gray-800",
  Nature: "bg-emerald-100 text-emerald-800",
};

export default function AttractionsPage() {
  return (
    <>
      {/* Header */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <Image
          src="/images/attractions/volcanoes.jpg"
          alt="Rwanda Attractions from Silver Hotel Kigali"
          fill
          className="object-cover hero-zoom"
          priority
        />
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-20">
          <p className="section-label text-gold/80 mb-4">Explore Rwanda</p>
          <h1 className="font-playfair text-4xl md:text-6xl text-white">Nearby Attractions</h1>
          <div className="w-14 h-0.5 bg-gold mt-5" />
        </div>
      </div>

      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Discover Rwanda"
            title="A World of Wonder Awaits"
            subtitle="From gorilla treks in volcanic forests to serene lakeside escapes, Rwanda is a land of extraordinary experiences. Silver Hotel is your perfect base."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
            {attractions.map((a) => (
              <div
                key={a.title}
                className="luxury-card group overflow-hidden bg-white border border-charcoal/8"
              >
                <div className="relative h-60 img-zoom overflow-hidden">
                  <Image
                    src={a.img}
                    alt={a.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {/* Distance badge */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white text-xs font-poppins">
                    <MapPin size={11} className="text-gold" />
                    <span>{a.distance}</span>
                    <span className="text-white/50">•</span>
                    <span className="text-white/75">{a.duration}</span>
                  </div>
                  {/* Highlight badge */}
                  <div className="absolute top-4 right-4 bg-gold text-charcoal text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 font-poppins">
                    {a.highlight}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-playfair text-xl text-charcoal leading-tight">{a.title}</h3>
                    <span className={`text-[10px] font-poppins px-2 py-0.5 rounded-sm flex-shrink-0 ${categoryColors[a.category] || "bg-gray-100 text-gray-700"}`}>
                      {a.category}
                    </span>
                  </div>
                  <p className="text-charcoal/60 text-sm font-poppins leading-relaxed">{a.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rwanda promo strip */}
      <section className="relative py-20 px-6 overflow-hidden">
        <Image src="/images/attractions/nyungwe.webp" alt="Rwanda's natural beauty" fill className="object-cover" />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <p className="section-label text-gold/80 mb-4">Plan Your Journey</p>
          <h3 className="font-playfair text-3xl md:text-4xl text-white mb-5">
            Let Us Help You Discover Rwanda
          </h3>
          <p className="text-white/65 font-poppins text-sm leading-relaxed mb-8">
            Our knowledgeable concierge team can arrange guided tours, transfers, and bespoke itineraries to help you explore the best of Rwanda with ease and elegance.
          </p>
          <a
            href="https://wa.me/250781088725?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20tours%20and%20attractions%20from%20Silver%20Hotel."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-charcoal px-10 py-4 text-sm font-poppins font-semibold tracking-widest uppercase hover:bg-gold-light transition-colors"
          >
            Enquire About Tours
          </a>
        </div>
      </section>
    </>
  );
}
