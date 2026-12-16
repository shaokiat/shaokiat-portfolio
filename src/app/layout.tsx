import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Shao Kiat | AI Engineer",
  description:
    "Shao Kiat is an AI engineer at Micron in Singapore who delivers AI projects from discovery to adoption. Open to forward deployed and solutions engineering roles in AI.",
  keywords: [
    "Forward Deployed Engineer",
    "Solutions Engineer",
    "AI Engineer",
    "Data Scientist",
    "LLM",
    "Generative AI",
    "GCP",
    "Portfolio",
  ],
  icons: {
    icon: `${basePath}/icon.svg`,
  },
  openGraph: {
    title: "Shao Kiat | AI Engineer",
    description:
      "AI engineer at Micron in Singapore. I lead AI projects from discovery to adoption and automate the work around them.",
    url: "https://shaokiat.github.io/shaokiat-portfolio",
    siteName: "Shao Kiat Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground selection:bg-primary/20 flex flex-col min-h-screen`}
      >
        <Navbar />
        <main className="flex-grow pt-[72px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
