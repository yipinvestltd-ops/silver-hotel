import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import SectionHeading from "@/components/SectionHeading";
import RoomCard from "@/components/RoomCard";
import { Star, MapPin, Phone, Wifi, Coffee, Car, Clock, Utensils, Headphones, ShieldCheck } from "lucide-react";

const rooms = [
  {
    title: "Two Bedroom Apartment with Balcony",
    price: 70,
    description:
      "Indulge in our spacious two-bedroom apartment, a sanctuary of space and elegance. Featuring a private balcony with sweeping views of Kigali, a sunlit living area, and two beautifully appointed bedrooms.",
    images: [
      "/images/rooms/apartment/bedroom-1.png",
      "/images/rooms/apartment/living-room-1.png",
      "/images/rooms/apartment/balcony.png",
      "/images/rooms/apartment/living-room-2.png",
      "/images/rooms/apartment/bedroom-2.png",
    ],
    amenities: ["Balcony View", "Air Conditioning", "Smart TV", "Free Wi-Fi", "Breakfast Included", "Room Service"],
  },
  {
    title: "Double Deluxe Bedroom with Balcony",
    price: 40,
    description:
      "Our Double Deluxe Room is a refined retreat for couples and discerning travelers. Wake to golden Kigali light filtering through floor-to-ceiling windows and step onto your private balcony.",
    images: [
      "/images/rooms/deluxe/bedroom-1.png",
      "/images/rooms/deluxe/balcony.png",
      "/images/rooms/deluxe/bathroom.png",
      "/images/rooms/deluxe/bedroom-2.png",
    ],
    amenities: ["Balcony View", "Air Conditioning", "Smart TV", "Free Wi-Fi", "Breakfast Included"],
  },
  {
    title: "Twin Bedroom with Balcony",
    price: 40,
    description:
      "Perfectly designed for companions and colleagues, our Twin Room offers two plush beds and a shared balcony experience. Contemporary furnishings and warm tones create an inviting, relaxed atmosphere.",
    images: [
      "/images/rooms/twin/bedroom.png",
      "/images/rooms/twin/balcony.png",
      "/images/rooms/twin/bathroom.png",
    ],
    amenities: ["Balcony View", "Air Conditioning", "Smart TV", "Free Wi-Fi", "Breakfast Included"],
  },
  {
    title: "Single Standard Bedroom",
    price: 30,
    description:
      "Our Standard Single Room proves that sophistication need not be elaborate. Thoughtfully designed for solo travelers, every detail — from the premium bedding to the curated décor — speaks of quiet luxury.",
    images: [
      "/images/rooms/standard/room-1.png",
      "/images/rooms/standard/room-2.png",
    ],
    amenities: ["Air Conditioning", "Smart TV", "Free Wi-Fi", "Breakfast Included"],
  },
];

const reviews = [
  {
    name: "Amara Diallo",
    country: "Senegal",
    rating: 5,
    text: "Absolutely stunning. The balcony views of Kigali at sunrise are breathtaking. The staff made me feel like royalty from the moment I arrived. I will return.",
  },
  {
    name: "James Whitfield",
    country: "United Kingdom",
    rating: 5,
    text: "One of the finest boutique hotels I have stayed in across Africa. The rooms are impeccably clean, the breakfast is wonderful, and the service is warm and professional.",
  },
  {
    name: "Chidi Okafor",
    country: "Nigeria",
    rating: 5,
    text: "Silver Hotel exceeded every expectation. The Double Deluxe room was beautifully appointed and the balcony was my favorite place to unwind after a day of meetings.",
  },
  {
    name: "Isabelle Mercier",
    country: "France",
    rating: 5,
    text: "Magnifique! The attention to detail is extraordinary. Free Wi-Fi, 24/7 reception, complimentary breakfast — all delivered with genuine warmth. Truly a gem.",
  },
  {
    name: "David Nkurunziza",
    country: "Rwanda",
    rating: 5,
    text: "A source of pride for Kigali. The hotel blends modern design with authentic Rwandan hospitality. The apartment suite is perfect for families. Highly recommended.",
  },
];

const services = [
  { icon: <Utensils size={22} />, title: "Restaurant & Bar", desc: "Savour curated menus in our elegant dining lounge." },
  { icon: <Coffee size={22} />, title: "Breakfast Included", desc: "Start each morning with a freshly prepared breakfast." },
  { icon: <Wifi size={22} />, title: "Free High-Speed Wi-Fi", desc: "Stay connected throughout your entire stay." },
  { icon: <Clock size={22} />, title: "24/7 Reception", desc: "Our team is always available, day or night." },
  { icon: <Car size={22} />, title: "Secure Parking", desc: "Complimentary, secure on-site parking for guests." },
  { icon: <Headphones size={22} />, title: "Airport Assistance", desc: "Smooth transfers to and from Kigali International." },
];

const attractions = [
  {
    title: "Kigali City Centre",
    img: "/images/attractions/kigali-city.jpg",
    desc: "The vibrant heart of Rwanda's capital, with modern architecture, boutique shopping, and rooftop dining.",
    distance: "3 km",
  },
  {
    title: "Akagera National Park",
    img: "/images/attractions/akagera.webp",
    desc: "A premier safari destination — spot the Big Five against dramatic savanna landscapes.",
    distance: "150 km",
  },
  {
    title: "Volcanoes National Park",
    img: "/images/attractions/volcanoes.jpg",
    desc: "Home of the legendary mountain gorillas. An unparalleled wildlife experience.",
    distance: "115 km",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <HeroSlider />

      {/* About */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-4">About Silver Hotel</p>
              <h2 className="font-playfair text-4xl md:text-5xl text-charcoal leading-tight mb-6">
                A Sanctuary of Elegance<br />in the Heart of Kigali
              </h2>
              <div className="w-14 h-0.5 bg-gold mb-8" />
              <p className="text-charcoal/65 font-poppins text-sm leading-relaxed mb-5">
                Nestled in the serene Kibagabaga neighbourhood, Silver Hotel is Kigali&apos;s finest boutique retreat. We have crafted a space where contemporary design meets the warmth of authentic Rwandan hospitality — a place where every guest feels genuinely at home.
              </p>
              <p className="text-charcoal/65 font-poppins text-sm leading-relaxed mb-10">
                From our sunlit rooms with private balconies to our curated dining experiences, every detail at Silver Hotel is designed to elevate your stay. Whether you arrive for business or leisure, we ensure your time in Kigali is unforgettable.
              </p>
              <div className="grid grid-cols-3 gap-6 mb-10">
                {[
                  { num: "4", label: "Room Categories" },
                  { num: "24/7", label: "Guest Support" },
                  { num: "100%", label: "Satisfaction" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-playfair text-3xl text-gold">{stat.num}</p>
                    <p className="text-charcoal/50 text-xs font-poppins mt-1 tracking-wide">{stat.label}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2 border border-charcoal text-charcoal px-8 py-3 text-sm font-poppins font-medium tracking-widest uppercase hover:bg-charcoal hover:text-white transition-colors duration-300"
              >
                View Our Rooms
              </Link>
            </div>
            <div className="relative">
              <div className="relative h-96 md:h-[520px] img-zoom overflow-hidden">
                <Image
                  src="/images/reception/reception.png"
                  alt="Silver Hotel Reception"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-36 h-36 border-2 border-gold hidden md:block" />
              <div className="absolute -top-6 -right-6 bg-charcoal text-white p-6 hidden md:block">
                <p className="font-playfair text-2xl text-gold">★ 5.0</p>
                <p className="text-white/60 text-xs font-poppins mt-1">Guest Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-24 px-6 md:px-10 bg-cream">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Our Rooms"
            title="Crafted for Exceptional Rest"
            subtitle="Each room is a carefully designed sanctuary, where premium materials and thoughtful touches ensure every night is truly restorative."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rooms.map((room) => (
              <RoomCard key={room.title} {...room} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 bg-charcoal text-white px-10 py-4 text-sm font-poppins font-medium tracking-widest uppercase hover:bg-gold hover:text-charcoal transition-colors duration-300"
            >
              View All Rooms
            </Link>
          </div>
        </div>
      </section>

      {/* View Strip */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <Image
          src="/images/views/view-1.jpg"
          alt="Panoramic view from Silver Hotel Kigali"
          fill
          className="object-cover hero-zoom"
        />
        <div className="absolute inset-0 bg-charcoal/55 flex items-center justify-center">
          <div className="text-center px-6">
            <p className="section-label text-gold/80 mb-4">The Experience</p>
            <h3 className="font-playfair text-3xl md:text-5xl text-white">
              Waking Up to Kigali&apos;s<br />Morning Horizon
            </h3>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Services & Amenities"
            title="Everything You Need, Elegantly Delivered"
            subtitle="From the moment you arrive to the moment you depart, every service is crafted to make your experience seamless and exceptional."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <div
                key={s.title}
                className="border border-charcoal/8 p-8 group hover:border-gold transition-all duration-500 hover:shadow-lg"
              >
                <div className="text-gold mb-5 group-hover:scale-110 transition-transform duration-300">{s.icon}</div>
                <h4 className="font-playfair text-lg mb-2 text-charcoal">{s.title}</h4>
                <p className="text-charcoal/55 text-sm font-poppins leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/dining" className="text-gold font-poppins text-sm tracking-wider hover:underline">
              Explore All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 px-6 md:px-10 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Guest Experiences"
            title="Stories from Our Guests"
            light
            subtitle="Hear from the discerning travelers who have made Silver Hotel their Kigali home."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.slice(0, 3).map((r) => (
              <div
                key={r.name}
                className="bg-white/5 border border-white/10 p-8 hover:border-gold/40 transition-all duration-400 group"
              >
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="#d4af37" className="text-gold" />
                  ))}
                </div>
                <p className="text-white/70 text-sm font-poppins leading-relaxed mb-6 italic">
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                    <span className="font-playfair text-gold text-sm">{r.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-white font-poppins text-sm font-medium">{r.name}</p>
                    <p className="text-white/40 text-xs font-poppins">{r.country}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Attractions Preview */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Nearby Attractions"
            title="Discover Rwanda's Wonders"
            subtitle="Silver Hotel is your perfect gateway to explore the extraordinary beauty and culture that Rwanda has to offer."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {attractions.map((a) => (
              <div key={a.title} className="luxury-card group overflow-hidden">
                <div className="relative h-56 img-zoom overflow-hidden">
                  <Image
                    src={a.img}
                    alt={a.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-charcoal/30 group-hover:bg-charcoal/10 transition-colors duration-500" />
                  <div className="absolute top-4 left-4 flex items-center gap-1 bg-black/50 text-white text-xs px-2.5 py-1 font-poppins">
                    <MapPin size={10} />
                    {a.distance}
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-playfair text-xl mb-2">{a.title}</h4>
                  <p className="text-charcoal/60 text-sm font-poppins leading-relaxed">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/attractions"
              className="inline-flex items-center gap-2 border border-charcoal text-charcoal px-10 py-4 text-sm font-poppins font-medium tracking-widest uppercase hover:bg-charcoal hover:text-white transition-colors duration-300"
            >
              Explore All Attractions
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA + Map */}
      <section className="py-24 px-6 md:px-10 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-label mb-4">Find Us</p>
              <h2 className="font-playfair text-4xl text-charcoal mb-6">
                Your Kigali<br />Home Awaits
              </h2>
              <div className="w-14 h-0.5 bg-gold mb-8" />
              <div className="space-y-5">
                {[
                  { icon: <MapPin size={18} />, text: "Kibagabaga, Kigali, Rwanda" },
                  { icon: <Phone size={18} />, text: "+250 781 088 725", href: "tel:+250781088725" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                      {item.icon}
                    </div>
                    {item.href ? (
                      <a href={item.href} className="font-poppins text-charcoal/70 hover:text-gold transition-colors">{item.text}</a>
                    ) : (
                      <p className="font-poppins text-charcoal/70">{item.text}</p>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-10 flex gap-4">
                <a
                  href="https://wa.me/250781088725?text=Hello%2C%20I%20would%20like%20to%20book%20a%20room."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gold text-charcoal px-8 py-3 text-sm font-poppins font-semibold tracking-widest uppercase hover:bg-gold-light transition-colors"
                >
                  Book via WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="border border-charcoal text-charcoal px-8 py-3 text-sm font-poppins font-medium tracking-widest uppercase hover:bg-charcoal hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
            {/* Map */}
            <div className="h-80 md:h-96 overflow-hidden shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.5046!2d30.1240464!3d-1.9419374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca7178945764d%3A0xbb47d12b396ab3b1!2sSILVER%20HOTEL%20KIGALI!5e0!3m2!1sen!2srw!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Silver Hotel Kigali Location"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
