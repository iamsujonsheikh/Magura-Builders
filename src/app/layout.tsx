import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";
import { WhatsAppWidget } from "@/components/WhatsappWidget";
import { BaseDesign } from "@/lib/constants/BaseDesign";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Magura Builders | মাগুরা বিল্ডার্স",
  description:
    "মাগুরা বিল্ডার্স — মাগুরা সদরে চলমান আবাসিক প্রকল্প 'মারিয়ামস টাওয়ার'। মানসম্পন্ন নির্মাণ, সময়মতো হস্তান্তর ও স্বচ্ছ চুক্তির নিশ্চয়তায় সেমি ও ফুল কমপ্লিট ফ্ল্যাট বুকিং করুন।",
};

// ROOT LAYOUT PAGE
const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <BaseDesign />
        <Navbar />
        {children}
        <WhatsAppWidget />
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;