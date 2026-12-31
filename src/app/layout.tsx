import type { Metadata } from "next";
import { Pinyon_Script } from "next/font/google";
import "./globals.css";
import { PinkModeButton } from "@/components/UI/PinkModeButton";
import { THEME_BOOT_SCRIPT } from "@/utils/themeBoot";

const script = Pinyon_Script({ weight: "400", subsets: ["latin"], variable: "--font-script", display: "swap" });

export const metadata: Metadata = {
  title: "Mica Danah Paris | Software Engineer & Business Analyst",
  description:
    "Interactive macOS/iOS portfolio of Mica Danah Paris. BSIT student at Batangas State University ARASOF. Featuring SEÑAS (AI-powered Filipino Sign Language platform), 3D ID Badge, Butter Days Bakery, and collaborative Secret Garden.",
  keywords: [
    "Mica Danah Paris",
    "Danah Paris",
    "Software Engineer",
    "Business Analyst",
    "Applied AI",
    "SEÑAS",
    "Filipino Sign Language",
    "MediaPipe",
    "React Native",
    "Expo",
    "Batangas State University",
  ],
  authors: [{ name: "Mica Danah Paris" }],
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Mica Danah Paris | Software Engineer & Business Analyst",
    description: "Explore my interactive macOS portfolio, flagship AI project SEÑAS, and interactive creative studio.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={script.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body className="antialiased selection:bg-pink-200 selection:text-pink-900">
        {children}
        <PinkModeButton />
      </body>
    </html>
  );
}

