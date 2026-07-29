import type { Metadata, Viewport } from "next";
import {
  Amiri,
  Cormorant_Garamond,
  Italiana,
  Mrs_Saint_Delafield,
} from "next/font/google";
import "./globals.css";
import { invitation } from "./invitation-data";

const italiana = Italiana({
  variable: "--font-italiana",
  weight: "400",
  subsets: ["latin"],
});

const delafield = Mrs_Saint_Delafield({
  variable: "--font-delafield",
  weight: "400",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
});

const names = `${invitation.groom.ar} و ${invitation.bride.ar}`;

export const metadata: Metadata = {
  title: `دعوة خطوبة — ${names}`,
  description: `يسعدنا دعوتكم لمشاركتنا فرحة خطوبة ${names} — ${invitation.date.ar}`,
  openGraph: {
    title: `دعوة خطوبة — ${names}`,
    description: `${invitation.date.ar} — ${invitation.time.ar}`,
    images: ["/couple.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#240810",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${italiana.variable} ${delafield.variable} ${amiri.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
