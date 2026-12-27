import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lectern — A deck that survives PowerPoint",
  description:
    "Lectern turns an idea into an editable presentation. Approve the outline first, then export native PowerPoint and PDF files that keep their layout.",
  openGraph: {
    title: "Lectern — A deck that survives PowerPoint",
    description: "Outline first. Editable export. No invented sources. Try the live editor demo in your browser.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F4F3EF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/assets/fonts/instrument-serif-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/assets/fonts/instrument-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
