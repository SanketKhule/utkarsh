import type { Metadata, Viewport } from "next";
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
  title: "Utkarsh Santosh Modhekar — BCS Student & Python Developer",
  description:
    "Portfolio of Utkarsh Santosh Modhekar, a Bachelor of Computer Science student at MGM University (class of 2026) focused on Python, computer science fundamentals and problem solving.",
  keywords: [
    "Utkarsh Santosh Modhekar",
    "Python developer",
    "BCS student",
    "MGM University",
    "portfolio",
    "online voting system",
  ],
  openGraph: {
    title: "Utkarsh Santosh Modhekar — BCS Student & Python Developer",
    description:
      "BCS student at MGM University (class of 2026) with a focus on Python, computer science fundamentals and problem solving.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
