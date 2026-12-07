import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { OfflineNotice } from "@/components/OfflineNotice";
import { PwaRegister } from "@/components/PwaRegister";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: "Dentist Portfolio",
  description: "A sample portfolio for a dental clinic.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = { themeColor: "#0F766E" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}><PwaRegister /><OfflineNotice />{children}</body>
    </html>
  );
}
