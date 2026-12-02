import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUCIFER — Marketing Communications",
  description:
    "루시퍼는 아이디어에 기반한 마케팅 커뮤니케이션 에이전시입니다. BTL, 디지털 마케팅, 크리에이티브 콘텐츠, 브랜드 경험을 제공합니다.",
  keywords: ["마케팅", "BTL", "루시퍼", "광고", "브랜드", "커뮤니케이션"],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-ivory text-black font-sans">
        {children}
      </body>
    </html>
  );
}
