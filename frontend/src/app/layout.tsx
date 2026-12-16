import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://immanuelteaches.co.uk"),

  title: "Immanuel Teaches | Academic Tutoring",

  description:
    "Personalised Mathematics, Computer Science and Science tutoring. Helping students understand difficult concepts, build confidence and achieve their goals.",

  openGraph: {
    title: "Immanuel Teaches | Academic Tutoring",
    description:
      "Personalised Mathematics, Computer Science and Science tutoring. Helping students understand difficult concepts, build confidence and achieve their goals.",
    url: "https://immanuelteaches.co.uk",
    siteName: "Immanuel Teaches",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Immanuel Teaches | Academic Tutoring",
      },
    ],
    locale: "en_GB",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Immanuel Teaches | Academic Tutoring",
    description:
      "Personalised Mathematics, Computer Science and Science tutoring.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
