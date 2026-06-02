import type { Metadata, Viewport } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://eclypsaglobal.com"),
  title: {
    default: "ECLYPSA Global | Building Industries That Shape Tomorrow",
    template: "%s | ECLYPSA Global",
  },
  description:
    "ECLYPSA Global is building next-generation companies across artificial intelligence, mobility, aerospace, energy, and capital.",
  keywords: [
    "ECLYPSA Global",
    "ZDHOORKYA",
    "artificial intelligence",
    "mobility",
    "aerospace",
    "energy",
    "global industries",
  ],
  openGraph: {
    title: "ECLYPSA Global",
    description: "Building Industries That Shape Tomorrow.",
    url: "https://eclypsaglobal.com",
    siteName: "ECLYPSA Global",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ECLYPSA Global",
    description: "Building Industries That Shape Tomorrow.",
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${inter.variable}`}>{children}</body>
    </html>
  );
}
