import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {Header} from "@/components/header";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Cluvion - Affordable Creative Digital Solutions",
  description: "Professional websites, social media content, and growth bundles for your business. Fast, clean, creative execution at startup-friendly prices.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header/>
        {children}
        <Footer />
      </body>
    </html>
  );
}
