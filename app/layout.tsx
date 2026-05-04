import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Take Nothing — a freelance platform that takes 0% commission",
  description:
    "For designers, developers, writers, and VAs in Warsaw, Cairo, São Paulo, and Manila — keep every dollar you bill.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://rsms.me/" />
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
