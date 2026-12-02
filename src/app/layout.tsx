import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lucifer Agency | Digital Marketing & Branding",
  description: "A digital agency specializing in branding, design, video, and content creation.",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body className="bg-ivory text-black font-sans">
        {children}
      </body>
    </html>
  );
}
