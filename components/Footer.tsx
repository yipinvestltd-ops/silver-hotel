import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold/30">
                <Image src="/images/logo/logo.png" alt="Silver Hotel" fill className="object-cover" />
              </div>
              <div>
                <p className="font-playfair text-lg">Silver Hotel</p>
                <p className="text-gold text-[10px] tracking-[0.25em] uppercase">Kigali, Rwanda</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed font-poppins">
              Experience comfort in modern luxury at Kigali&apos;s premier boutique hotel. Where elegance meets authentic Rwandan hospitality.
            </p>
            <div className="w-10 h-px bg-gold mt-6" />
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-lg mb-6">Explore</h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/rooms", label: "Rooms & Suites" },
                { href: "/dining", label: "Dining & Services" },
                { href: "/gallery", label: "Photo Gallery" },
                { href: "/attractions", label: "Nearby Attractions" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-gold transition-colors duration-300 font-poppins"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-playfair text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm font-poppins">Kibagabaga, Kigali, Rwanda</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <a href="tel:+250781088725" className="text-white/60 text-sm hover:text-gold transition-colors font-poppins">
                  +250 781 088 725
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold flex-shrink-0" />
                <a href="mailto:silvermotelreservations@gmail.com" className="text-white/60 text-sm hover:text-gold transition-colors font-poppins break-all">
                  silvermotelreservations@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-playfair text-lg mb-6">Stay Information</h3>
            <ul className="space-y-4">
              {[
                { icon: <Clock size={16} />, label: "Check-in", val: "From 11:30 AM" },
                { icon: <Clock size={16} />, label: "Check-out", val: "Until 10:00 AM" },
                { icon: <Phone size={16} />, label: "Reception", val: "24 / 7 Available" },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-gold mt-0.5">{item.icon}</span>
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wider font-poppins">{item.label}</p>
                    <p className="text-white/80 text-sm font-poppins">{item.val}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs font-poppins">
            © {new Date().getFullYear()} Silver Hotel Kigali. All rights reserved.
          </p>
          <p className="text-white/40 text-xs font-poppins">
            Designed with elegance for Silver Hotel
          </p>
        </div>
      </div>
    </footer>
  );
}
