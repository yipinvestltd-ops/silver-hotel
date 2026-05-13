import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Silver Hotel Kigali",
  description: "Get in touch with Silver Hotel Kigali. Book your stay, ask questions, or plan your visit — we're available 24/7.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <div className="relative h-72 md:h-80 overflow-hidden">
        <Image
          src="/images/reception/reception.png"
          alt="Silver Hotel Reception"
          fill
          className="object-cover hero-zoom"
          priority
        />
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-20">
          <p className="section-label text-gold/80 mb-4">Get in Touch</p>
          <h1 className="font-playfair text-4xl md:text-6xl text-white">Contact Us</h1>
          <div className="w-14 h-0.5 bg-gold mt-5" />
        </div>
      </div>

      {/* Contact info + Map */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info */}
            <div>
              <SectionHeading
                label="We're Here For You"
                title="Your Questions Answered"
                center={false}
                subtitle="Whether you're ready to book or simply want to learn more, our team is always happy to help."
              />

              <div className="space-y-8 mb-12">
                {[
                  {
                    icon: <Phone size={20} />,
                    label: "Phone & WhatsApp",
                    lines: [
                      <a key="p" href="tel:+250781088725" className="hover:text-gold transition-colors">+250 781 088 725</a>,
                    ],
                  },
                  {
                    icon: <Mail size={20} />,
                    label: "Email",
                    lines: [
                      <a key="e" href="mailto:silvermotelreservations@gmail.com" className="hover:text-gold transition-colors break-all">
                        silvermotelreservations@gmail.com
                      </a>,
                    ],
                  },
                  {
                    icon: <MapPin size={20} />,
                    label: "Address",
                    lines: [<span key="a">Kibagabaga, Kigali, Rwanda</span>],
                  },
                  {
                    icon: <Clock size={20} />,
                    label: "Reception Hours",
                    lines: [<span key="h">Open 24 hours, 7 days a week</span>],
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-charcoal/50 text-xs tracking-widest uppercase font-poppins mb-1">{item.label}</p>
                      {item.lines.map((line, i) => (
                        <p key={i} className="text-charcoal font-poppins text-sm">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Check-in info */}
              <div className="bg-cream p-8 border-l-2 border-gold">
                <h3 className="font-playfair text-xl text-charcoal mb-5">Check-In Information</h3>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { label: "Check-In", val: "From 11:30 AM" },
                    { label: "Check-Out", val: "Until 10:00 AM" },
                    { label: "Early Check-In", val: "Upon request" },
                    { label: "Late Check-Out", val: "Upon request" },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="text-charcoal/50 text-xs tracking-wider uppercase font-poppins">{item.label}</p>
                      <p className="text-charcoal font-poppins text-sm font-medium mt-1">{item.val}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/250781088725?text=Hello%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Silver%20Hotel."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 font-poppins font-semibold text-sm tracking-wider hover:bg-[#1da854] transition-colors duration-300 w-fit"
              >
                <MessageCircle size={20} />
                Book via WhatsApp
              </a>
            </div>

            {/* Map + quick booking */}
            <div className="space-y-8">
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

              {/* Quick booking */}
              <div className="bg-charcoal p-8">
                <p className="section-label text-gold/80 mb-3">Quick Booking</p>
                <h3 className="font-playfair text-2xl text-white mb-6">Reserve Your Room</h3>
                <div className="space-y-4 mb-6">
                  {[
                    { label: "Two Bedroom Apartment", price: "$70 / night" },
                    { label: "Double Deluxe Bedroom", price: "$40 / night" },
                    { label: "Twin Bedroom", price: "$40 / night" },
                    { label: "Single Standard Room", price: "$30 / night" },
                  ].map((room) => (
                    <a
                      key={room.label}
                      href={`https://wa.me/250781088725?text=Hello%2C%20I%20would%20like%20to%20book%20the%20${encodeURIComponent(room.label)}%20at%20Silver%20Hotel.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 border border-white/10 hover:border-gold group transition-all duration-300"
                    >
                      <span className="text-white/80 text-sm font-poppins group-hover:text-white transition-colors">{room.label}</span>
                      <span className="text-gold text-sm font-poppins font-semibold">{room.price}</span>
                    </a>
                  ))}
                </div>
                <p className="text-white/40 text-xs font-poppins text-center">
                  All bookings confirmed via WhatsApp • Breakfast Included
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
