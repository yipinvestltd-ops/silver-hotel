import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { Utensils, Coffee, Wine, Wifi, Car, Phone, Plane, ShieldCheck, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Dining & Services | Silver Hotel Kigali",
  description: "Experience exceptional dining, premium services and authentic Rwandan hospitality at Silver Hotel Kigali.",
};

const diningOptions = [
  {
    icon: <Utensils size={28} />,
    title: "Restaurant",
    subtitle: "Refined Flavours, Warm Atmosphere",
    description:
      "Our on-site restaurant is a celebration of taste — a curated menu blending international classics with the vibrant flavours of East African cuisine. Dine in a warm, intimate setting where every meal is a sensory experience.",
    image: "/images/reception/reception.png",
    details: ["Breakfast • Lunch • Dinner", "International & Local Cuisine", "Private Dining Available"],
  },
  {
    icon: <Wine size={28} />,
    title: "Bar & Lounge",
    subtitle: "Unwind with Elegance",
    description:
      "As the Kigali sun sets and the city transforms into a tapestry of lights, our Bar & Lounge becomes the perfect retreat. Sip expertly crafted cocktails, fine wines, or premium spirits in an atmosphere of relaxed sophistication.",
    image: "/images/views/view-2.jpg",
    details: ["Curated Cocktail Menu", "Premium Wines & Spirits", "Light Snacks Available"],
  },
  {
    icon: <Coffee size={28} />,
    title: "Breakfast Experience",
    subtitle: "The Perfect Start to Your Day",
    description:
      "Each morning at Silver Hotel begins with a freshly prepared breakfast — a generous spread of local fruits, artisan breads, eggs your way, and freshly brewed Rwandan coffee. Because a great day begins with a great morning.",
    image: "/images/views/view-3.png",
    details: ["Complimentary for All Guests", "Freshly Prepared Daily", "Rwandan & Continental Options"],
  },
];

const services = [
  {
    icon: <Phone size={24} />,
    title: "24/7 Room Service",
    description: "Whatever you desire, whenever you desire it. Our attentive team delivers premium room service around the clock.",
  },
  {
    icon: <Wifi size={24} />,
    title: "High-Speed Wi-Fi",
    description: "Complimentary high-speed wireless internet access throughout the entire property — always fast, always reliable.",
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "24/7 Reception & Security",
    description: "Our front desk team and discreet security are always present, ensuring your comfort and peace of mind at all hours.",
  },
  {
    icon: <Plane size={24} />,
    title: "Airport Assistance",
    description: "We coordinate smooth, stress-free transfers to and from Kigali International Airport upon request.",
  },
  {
    icon: <Car size={24} />,
    title: "Secure Parking",
    description: "Complimentary, supervised on-site parking for all hotel guests — your vehicle is safe while you relax.",
  },
  {
    icon: <Star size={24} />,
    title: "Concierge Services",
    description: "Our knowledgeable concierge team is ready to arrange tours, restaurant reservations, and local experiences.",
  },
];

export default function DiningPage() {
  return (
    <>
      {/* Header */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <Image
          src="/images/views/view-1.jpg"
          alt="Dining at Silver Hotel Kigali"
          fill
          className="object-cover hero-zoom"
          priority
        />
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-20">
          <p className="section-label text-gold/80 mb-4">Dining & Services</p>
          <h1 className="font-playfair text-4xl md:text-6xl text-white">Taste the Silver Life</h1>
          <div className="w-14 h-0.5 bg-gold mt-5" />
        </div>
      </div>

      {/* Dining sections */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Our Dining"
            title="Culinary Excellence, Every Meal"
            subtitle="From dawn breakfasts to twilight cocktails, every dining moment at Silver Hotel is crafted with passion and precision."
          />

          <div className="space-y-24">
            {diningOptions.map((option, idx) => (
              <div
                key={option.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}
              >
                <div className={`relative h-80 md:h-96 img-zoom overflow-hidden ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <Image
                    src={option.image}
                    alt={option.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="text-gold mb-4">{option.icon}</div>
                  <p className="section-label mb-2">{option.subtitle}</p>
                  <h3 className="font-playfair text-3xl md:text-4xl text-charcoal mb-4">{option.title}</h3>
                  <div className="w-12 h-0.5 bg-gold mb-6" />
                  <p className="text-charcoal/65 font-poppins text-sm leading-relaxed mb-8">{option.description}</p>
                  <ul className="space-y-2">
                    {option.details.map((d) => (
                      <li key={d} className="flex items-center gap-3 text-charcoal/60 text-sm font-poppins">
                        <span className="w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 md:px-10 bg-cream">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Hotel Services"
            title="Your Every Need, Anticipated"
            subtitle="We believe great hospitality means anticipating what you need before you know you need it."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-white p-8 group border border-transparent hover:border-gold transition-all duration-500 hover:shadow-lg luxury-card"
              >
                <div className="text-gold mb-5 group-hover:scale-110 transition-transform duration-300">{s.icon}</div>
                <h4 className="font-playfair text-xl mb-3 text-charcoal">{s.title}</h4>
                <p className="text-charcoal/60 text-sm font-poppins leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 px-6 overflow-hidden">
        <Image src="/images/rooms/apartment/living-room-2.png" alt="Silver Hotel ambiance" fill className="object-cover" />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <p className="section-label text-gold/80 mb-4">Reserve Your Experience</p>
          <h3 className="font-playfair text-4xl md:text-5xl text-white mb-6">
            Dine, Relax, and Be Delighted
          </h3>
          <p className="text-white/65 font-poppins text-sm leading-relaxed mb-10">
            Book your stay today and discover why Silver Hotel is Kigali&apos;s most cherished boutique retreat.
          </p>
          <a
            href="https://wa.me/250781088725?text=Hello%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Silver%20Hotel."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-charcoal px-10 py-4 text-sm font-poppins font-semibold tracking-widest uppercase hover:bg-gold-light transition-colors duration-300"
          >
            Book Now via WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
