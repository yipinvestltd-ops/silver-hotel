"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/dining", label: "Dining & Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/attractions", label: "Attractions" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome
          ? "bg-charcoal/97 backdrop-blur-md shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold/30">
            <Image
              src="/images/logo/logo.png"
              alt="Silver Hotel Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <p className="font-playfair text-white text-lg leading-tight tracking-wide">Silver Hotel</p>
            <p className="text-gold text-[10px] tracking-[0.25em] uppercase font-poppins">Kigali, Rwanda</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`font-poppins text-sm tracking-wide transition-colors duration-300 hover:text-gold ${
                  pathname === link.href ? "text-gold" : "text-white/85"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Book Now CTA */}
        <a
          href="https://wa.me/250781088725?text=Hello%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Silver%20Hotel."
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex items-center gap-2 bg-gold text-charcoal px-6 py-2.5 text-sm font-semibold tracking-wider uppercase hover:bg-gold-light transition-colors duration-300"
        >
          Book Now
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-0 bg-charcoal z-40 transition-transform duration-500 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ top: "80px" }}
      >
        <div className="flex flex-col p-8 gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`font-playfair text-2xl transition-colors duration-300 ${
                pathname === link.href ? "text-gold" : "text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/250781088725?text=Hello%2C%20I%20would%20like%20to%20book%20a%20room."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-gold text-charcoal px-8 py-3 text-sm font-semibold tracking-wider uppercase text-center"
          >
            Book Now via WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
