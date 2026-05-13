import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FlowBot — Automate Your Business Conversations",
  description:
    "FlowBot helps teams automate sales, support, and marketing conversations across every channel. Build chat flows, qualify leads, and close more deals on autopilot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#0A1628] text-white font-sans">
        {children}
      </body>
    </html>
  );
}
