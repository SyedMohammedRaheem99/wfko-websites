import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "WFKO - World Freestyle Kickboxing Organization",
  description: "The premier global organization for Freestyle Kickboxing, featuring 9 competitive disciplines and promoting the sport worldwide.",
  keywords: "freestyle kickboxing, martial arts, WFKO, kickboxing organization, combat sports",
  authors: [{ name: "MiniMax Agent" }],
  openGraph: {
    title: "WFKO - World Freestyle Kickboxing Organization",
    description: "Join the World of Freestyle Kickboxing - Events, Rankings & Membership",
    url: "https://wfko.org",
    siteName: "WFKO",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "WFKO - World Freestyle Kickboxing Organization",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WFKO - World Freestyle Kickboxing Organization",
    description: "Join the World of Freestyle Kickboxing - Events, Rankings & Membership",
    images: ["/assets/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="smooth-scroll">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/assets/logo.svg" />
      </head>
      <body
        className={`${poppins.variable} ${inter.variable} antialiased bg-charcoal text-foreground min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
