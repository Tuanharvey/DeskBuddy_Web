import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const sourceCode = Source_Code_Pro({
  variable: "--font-source-code",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "Desk Buddy — Bạn đồng hành trên góc bàn",
  description:
    "Desk Buddy thế hệ đầu tiên: thân máy ngang bo góc R = 15 mm, mặt kính đen khói liền mạch, thanh cảm ứng đỉnh 48–52 mm và 6 sắc màu độc bản.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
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
      lang="vi"
      className={`${plusJakarta.variable} ${sourceCode.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-[#1D1D1F] font-sans selection:bg-[#E0F2FE] selection:text-[#1D1D1F] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
