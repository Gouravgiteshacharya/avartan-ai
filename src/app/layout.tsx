import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Avartan AI — Ecommerce Intelligence",
  description:
    "Transform product URLs, customer review signals, and market gaps into stronger product listings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
