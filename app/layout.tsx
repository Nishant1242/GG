import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

// Deliberately generic: nothing here hints at who the sender is.
export const metadata: Metadata = {
  title: "A little Christmas magic",
  description: "Something small and sparkly is waiting for you.",
  robots: { index: false, follow: false },
  openGraph: { title: "A little Christmas magic", description: "Something small and sparkly is waiting for you." },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFF7FB",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={nunito.variable}>
      <body>{children}</body>
    </html>
  );
}
