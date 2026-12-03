import type { Metadata } from "next";
import { Geist, Geist_Mono, Cinzel, Parisienne, Dancing_Script, Cormorant_Garamond, Tiro_Devanagari_Hindi } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["400", "500", "600"] });
const names = Dancing_Script({ variable: "--font-names", subsets: ["latin"], weight: ["500", "600"] });
const script = Parisienne({ variable: "--font-script", subsets: ["latin"], weight: "400" });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] });
const devanagari = Tiro_Devanagari_Hindi({ variable: "--font-devanagari", subsets: ["devanagari"], weight: "400" });

export const metadata: Metadata = {
  title: "Ujjawal & Srishti | Wedding Invitation",
  description: "You are invited to the wedding of Ujjawal & Srishti, 16th Feb 2027 at Wild Rose Resort, Pushkar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cinzel.variable} ${script.variable} ${names.variable} ${cormorant.variable} ${devanagari.variable} antialiased font-body`}
      >
        <TooltipProvider>
          <Toaster />
          {children}
        </TooltipProvider>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
