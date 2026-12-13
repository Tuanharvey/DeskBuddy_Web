import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DeskBuddy // Live Digital Twin & Aura Studio",
  description:
    "Zero-friction smart desk companion cockpit with 240x280 True OLED Digital Twin, 60 FPS Living Face, Aura Theme Gallery & Photo Watch Studio.",
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#09090B] text-zinc-100 font-sans selection:bg-sky-400/30 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
