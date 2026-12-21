import type { Metadata } from "next";
import { Inter, Outfit, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import CartProviderWrapper from "@/components/shop/CartProviderWrapper";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kalkiwellness.com"),
  title: "Kalki Wellness",
  description: "A sanctuary for your mind and body.",
  openGraph: {
    type: "website",
    siteName: "Kalki Wellness",
    title: "Kalki Wellness",
    description: "A sanctuary for your mind and body.",
    url: "https://www.kalkiwellness.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW" suppressHydrationWarning>
      <body
        id="outstatic"
        className={`${inter.variable} ${outfit.variable} ${cormorant.variable} antialiased bg-sand text-charcoal`}
      >
        <CartProviderWrapper>{children}</CartProviderWrapper>
      </body>
    </html>
  );
}
