import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyMobileDonate from "@/components/StickyMobileDonate";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: 'swap',
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
});

export const metadata = {
  title: "HUNAR SIKHO FOUNDATION | Empowering Lives through Skills",
  description: "Join us in our mission to empower underprivileged kids and students through education and skill-building initiatives. Donate today for a better tomorrow.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body style={{ fontFamily: 'var(--font-inter)' }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyMobileDonate />
      </body>
    </html>
  );
}
