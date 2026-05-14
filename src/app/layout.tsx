import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "易 Destiny Chart — Chinese Astrology & BaZi Readings",
  description:
    "Discover your destiny through ancient Chinese astrology. Get personalized BaZi, I Ching, and Feng Shui readings based on your birth chart.",
  keywords: ["Chinese astrology", "BaZi", "I Ching", "Feng Shui", "birth chart", "destiny"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600;700&family=Noto+Sans+SC:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex flex-col min-h-full">
        <AuthProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
