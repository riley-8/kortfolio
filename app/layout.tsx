import type { Metadata, Viewport } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KORTFOLIO — Avant-Garde Digital Experience",
  description:
    "An interactive, narrative-driven portfolio operating as an immersive digital experience. Professional craft meets kreative vision.",
  keywords: [
    "portfolio",
    "creative developer",
    "3D",
    "WebGL",
    "GSAP",
    "Three.js",
  ],
  authors: [{ name: "Kortfolio" }],
  openGraph: {
    title: "KORTFOLIO",
    description: "The portfolio is not a resume — it is an experience.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-kort-void text-kort-white min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
