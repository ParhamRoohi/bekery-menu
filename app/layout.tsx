import type { Metadata } from "next";
import { vazirmatn, FrederickatheGreat } from "./font";
import { CartProvider } from "../app/context/cart-context";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "US Cafe Bakery",
  description:
    "Discover the finest pastries, breads, and coffees at US Cafe Bakery. Freshly baked goods made with love and the best ingredients.",
  icons: {
    icon: "/images/icon.jpg",
  },
  openGraph: {
    title: "US Cafe Bakery",
    description:
      "Discover the finest pastries, breads, and coffees at US Cafe Bakery. Freshly baked goods made with love and the best ingredients.",
    images: [
      {
        url: "/images/logo 3.svg",
        width: 1200,
        height: 630,
        alt: "US Cafe Bakery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "US Cafe Bakery",
    description:
      "Discover the finest pastries, breads, and coffees at US Cafe Bakery. Freshly baked goods made with love and the best ingredients.",
    images: ["/images/logo 3.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ direction: "rtl" }}>
      <Analytics />
      <body
        className={`${vazirmatn.variable} ${FrederickatheGreat.variable} antialiased`}
      >
        <CartProvider>
          <main className="max-w-[450px] bg-[#f6e7ce]  overflow-clip mx-auto h-full">
            {children}
          </main>
        </CartProvider>
      </body>
    </html>
  );
}
