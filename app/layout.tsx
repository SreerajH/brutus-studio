import type { Metadata } from "next";
import { Cormorant_Garamond, Space_Mono } from "next/font/google";
import "../styles/globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brutus Studio — Architecture & Interior Design",
  description:
    "Award-winning architecture and interior design studio. Residential, commercial, and adaptive reuse projects.",
  openGraph: {
    type: "website",
    title: "Brutus Studio — Architecture & Interior Design",
    description:
      "Award-winning architecture and interior design studio.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${spaceMono.variable} dark`}>
      <body className="bg-void text-paper antialiased">
        {children}
      </body>
    </html>
  );
}
