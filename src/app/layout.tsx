import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/layout/LayoutWrapper";

const inter = Inter({
  subsets: ["latin", "thai"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DogWorld - โลกของสุนัข",
  description: "เว็บไซต์ข้อมูลสุนัขสำหรับคนรักสุนัขชาวไทย | Dog information website for Thai dog lovers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${inter.variable} font-sans antialiased`}>
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}