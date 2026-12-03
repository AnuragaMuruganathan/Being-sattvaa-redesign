import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const faunaOne = localFont({
  src: "../public/fonts/fauna-one-latin.woff2",
  display: "swap",
  variable: "--font-fauna",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "BeingSattvaa | Sustainable Healing Retreat in Ubud, Bali",
  description:
    "An eco-friendly Balinese retreat with garden villas, plant-based dining, yoga and restorative wellness experiences in Ubud.",
  keywords: ["Ubud retreat", "Bali wellness retreat", "eco friendly villas", "vegetarian retreat Bali"],
  openGraph: {
    title: "BeingSattvaa — Sustainable Healing Retreat in Ubud",
    description: "Reconnect with yourself and nature in Bali's rainforest.",
    images: ["/images/hero-yoga.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={faunaOne.variable}>
      <body>{children}</body>
    </html>
  );
}
