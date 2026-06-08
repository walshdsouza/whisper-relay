import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Whisper Relay",
  description: "Cryptographic Dashboard demonstrating Schnorr Digital Signatures",
};

import ParticleBackground from "@/components/ParticleBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${geistMono.variable}`}>
      <body className="min-h-screen bg-slate-950 text-slate-200 font-mono antialiased flex flex-col relative z-0">
        <ParticleBackground />
        {children}
      </body>
    </html>
  );
}
