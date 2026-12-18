import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DarkEditorialBackground } from "@/components/DarkEditorialBackground";
import { ResumeModalProvider } from "@/components/ResumeModal";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-geist",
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
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <ResumeModalProvider>
          <DarkEditorialBackground />
          <Header />
          <div className="page-shell">
            {children}
            <Footer />
          </div>
        </ResumeModalProvider>
      </body>
    </html>
  );
}
