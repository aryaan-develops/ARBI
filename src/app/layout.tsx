import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

// Load premium typography using Next.js optimized Google Fonts
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ARBI | Advanced Research Business Intelligence",
  description: "Transforming complex data into digital dominance. Bespoke Business Intelligence consulting, high-fidelity 3D website design, and advanced market research.",
  keywords: [
    "Business Intelligence",
    "Data Consulting",
    "Market Research",
    "Bespoke 3D Web Design",
    "WebGL",
    "Interactive UI/UX",
    "Enterprise Analytics",
    "ARBI"
  ],
  authors: [{ name: "ARBI Agency" }],
  creator: "ARBI",
  publisher: "ARBI",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://arbi.intelligence",
    title: "ARBI | Advanced Research Business Intelligence",
    description: "Transform complex data into digital dominance. Premium Business Intelligence, high-fidelity 3D website engineering, and digital scaling services.",
    siteName: "ARBI",
  },
  twitter: {
    card: "summary_large_image",
    title: "ARBI | Advanced Research Business Intelligence",
    description: "Transform complex data into digital dominance. Premium data consulting & 3D WebGL architectures.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
