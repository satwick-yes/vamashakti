import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vamashakti Foundation — Recognize. Support. Empower.",
  description:
    "Vamashakti Foundation is committed to women empowerment and promoting gender & social equality for marginalized communities across India.",
  keywords: [
    "women empowerment",
    "NGO India",
    "gender equality",
    "Vamashakti Foundation",
    "women skills development",
    "social equality",
  ],
  openGraph: {
    title: "Vamashakti Foundation",
    description:
      "Recognize. Support. Empower. Join us in building a more equitable world for women.",
    type: "website",
    url: "https://vamashakti.org",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
