import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ShopWave — Premium E-Commerce Product Catalog",
  description:
    "ShopWave is a modern, full-stack e-commerce product catalog featuring curated electronics, fashion, home goods, and more. Built with Next.js, TypeScript, and Tailwind CSS.",
  keywords: [
    "ecommerce",
    "online store",
    "product catalog",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
  ],
  authors: [{ name: "ShopWave Team" }],
  openGraph: {
    title: "ShopWave — Premium E-Commerce Product Catalog",
    description:
      "Curated electronics, fashion, home goods, and more, with a seamless shopping experience.",
    siteName: "ShopWave",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShopWave",
    description: "Premium e-commerce product catalog.",
  },
};

export const viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
