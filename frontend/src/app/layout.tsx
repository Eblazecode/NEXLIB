import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "NEXLIB — Intelligent Library Infrastructure",
    template: "%s | NEXLIB",
  },
  description:
    "NEXLIB connects library operations, academic collections and institutional research through one digital platform.",
  applicationName: "NEXLIB",
  metadataBase: new URL("https://nexlib.example.com"),
  openGraph: {
    title: "NEXLIB — Intelligent Library Infrastructure",
    description:
      "A connected platform for library operations, resource discovery and institutional knowledge.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#102C3B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={montserrat.variable}>{children}</body>
    </html>
  );
}
