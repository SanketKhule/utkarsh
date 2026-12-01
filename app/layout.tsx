import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Utkarsh Modhekar — BCS Student & Python Developer",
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
    title: "Utkarsh Modhekar — BCS Student & Python Developer",
    description:
      "BCS student at MGM University (class of 2026) with a focus on Python, computer science fundamentals and problem solving.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
