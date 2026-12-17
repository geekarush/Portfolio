import type { Metadata } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import { SvgBackgroundPreview } from "@/components/SvgBackgroundPreview";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arush Srivastava — Digital Product & UX Designer",
  description:
    "UI/UX & Product Design portfolio of Arush Srivastava based in Gurugram, Haryana. Featuring MedTrack, Harvestly, Pawsitively Perfect, and Specscart.co.uk Redesign.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${instrumentSans.variable}`}>
      <body>
        <Header />
        <div className="site-canvas">
          <SvgBackgroundPreview />
          <div className="page-shell">
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
