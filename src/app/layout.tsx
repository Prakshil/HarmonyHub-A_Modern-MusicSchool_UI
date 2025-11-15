import type { Metadata } from "next";
import { Inter, Playfair_Display, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HarmonyHub - Master Your Musical Journey",
  description: "Premier online music academy offering world-class courses in guitar, piano, vocals, production, and more. Learn from expert instructors and unlock your musical potential.",
  keywords: ["music school", "online music courses", "guitar lessons", "piano lessons", "music production", "vocal training"],
  authors: [{ name: "HarmonyHub" }],
  creator: "HarmonyHub",
  publisher: "HarmonyHub",
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/logo.svg', type: 'image/svg+xml' },
    ],
    apple: '/logo.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://harmonyhub.com',
    title: 'HarmonyHub - Master Your Musical Journey',
    description: 'Premier online music academy with expert instructors and comprehensive courses',
    siteName: 'HarmonyHub',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HarmonyHub - Master Your Musical Journey',
    description: 'Premier online music academy with expert instructors and comprehensive courses',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${playfair.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        <div className="relative w-full flex items-center justify-center">
          <Navbar />
        </div>
        {children}
      </body>
    </html>
  );
}
