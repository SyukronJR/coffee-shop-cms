// src/app/layout.tsx
import type { Metadata } from "next";
import { Lora } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kopi Lembur",
  description:
    "Temukan cita rasa kopi terbaik dari biji pilihan, diseduh dengan penuh dedikasi untuk menemani momen lembur dan istirahat Anda.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={lora.variable}>
      <body className="font-sans antialiased bg-[#F8F0E1]/45 text-[#1A2E24]">
        {children}
      </body>
    </html>
  );
}
