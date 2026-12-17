import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { EditorialCanvas } from "@/components/EditorialCanvas";
import { EditorialPreloader } from "@/components/EditorialPreloader";
import { CustomCursor } from "@/components/CustomCursor";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arush Srivastava — Digital Product & UX Designer",
  description:
    "UI/UX & Product Design portfolio of Arush Srivastava based in Gurugram, Haryana. Featuring MedTrack, Harvestly, Pawsitively Perfect, Specscart.co.uk Redesign, Days Ahead, and SKINQ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <EditorialPreloader />
        <EditorialCanvas />
        <CustomCursor />
        <Header />
        <div className="page-shell">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
