// src/app/layout.tsx
import type { Metadata } from "next";
import {
  Caveat,
  Dancing_Script,
  Fraunces,
  Lora,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-fraunces",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-dancing-script",
});

export const metadata: Metadata = {
  title: {
    default: "Kopi Lembur",
    template: "%s | Kopi Lembur",
  },
  description: "Kopi Lembur Coffee & Eatery — Pamulang, Tangerang Selatan.",
  icons: {
    icon: [{ url: "/img/logo.jpg", type: "image/jpeg" }],
    shortcut: "/img/logo.jpg",
    apple: "/img/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${caveat.variable} ${lora.variable} ${jakarta.variable} ${dancingScript.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}