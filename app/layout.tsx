import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Silver Hotel Kigali | Luxury Boutique Hotel in Rwanda",
  description:
    "Experience comfort in modern luxury at Silver Hotel, Kigali's premier boutique hotel in Kibagabaga. Elegant rooms with balcony views, fine dining, and exceptional service.",
  keywords:
    "Silver Hotel Kigali, luxury hotel Kigali, boutique hotel Rwanda, Kibagabaga hotel, hotel Kigali, accommodation Kigali Rwanda",
  authors: [{ name: "Silver Hotel" }],
  openGraph: {
    title: "Silver Hotel Kigali | Experience Comfort in Modern Luxury",
    description:
      "Kigali's finest boutique hotel offering elegant rooms, balcony views, and premium hospitality in the heart of Rwanda.",
    url: "https://silverhotelkigali.com",
    siteName: "Silver Hotel Kigali",
    images: [
      {
        url: "/images/hero/hero-1.png",
        width: 1200,
        height: 630,
        alt: "Silver Hotel Kigali — Luxury Boutique Experience",
      },
    ],
    locale: "en_RW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Silver Hotel Kigali",
    description: "Experience Comfort in Modern Luxury",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Poppins:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
