import type { Metadata } from "next";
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
  title: "LUCIFER — Marketing Communications",
  description:
    "루시퍼는 아이디어에 기반한 마케팅 커뮤니케이션 에이전시입니다. BTL, 디지털 마케팅, 크리에이티브 콘텐츠, 브랜드 경험을 제공합니다.",
  keywords: ["마케팅", "BTL", "루시퍼", "광고", "브랜드", "커뮤니케이션"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
