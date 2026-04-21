import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsappButton from "@/components/Whatsapp";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quick Clean General Trading | Yasil Energy Group",
  description:
    "Quick Clean General Trading L.L.C – O.P.C is part of Yasil Energy Group, specializing in home appliances, electronics, cooling systems, and car care equipment across the UAE.",
  keywords: [
    "Quick Clean UAE",
    "General Trading UAE",
    "home appliances UAE",
    "electronics trading UAE",
    "car wash equipment UAE",
    "refrigeration systems UAE",
    "Yasil Energy Group subsidiaries",
  ],
  openGraph: {
    title: "Quick Clean General Trading",
    description:
      "Supplying high-demand home appliances, electronics, cooling systems, and car care equipment across the UAE.",
    url: "https://qc.yasilenergy.com/",
    siteName: "Quick Clean General Trading",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Quick Clean General Trading",
    description:
      "UAE-based trading company offering appliances, electronics, and cleaning equipment solutions.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased bg-white text-gray-900">
        <Navbar/>
        {children}
        <Footer/>
        <WhatsappButton/>
      </body>
    </html>
  );
}