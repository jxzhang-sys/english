import type { Metadata, Viewport } from "next";
import { Fraunces, Sora, Source_Serif_4 } from "next/font/google";
import { PhoneShell } from "@/components/PhoneShell";
import "./globals.css";
import "@/components/life/life.css";
import "@/interactions/interactions.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Life in English",
  description: "Live in English. Not study English.",
  applicationName: "Life in English",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Life in English",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#f4f0e8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${sourceSerif.variable} ${sora.variable}`}
    >
      <body
        style={
          {
            "--font-display": "var(--font-fraunces), Georgia, serif",
            "--font-body": "var(--font-source-serif), Georgia, serif",
            "--font-ui": "var(--font-sora), system-ui, sans-serif",
          } as React.CSSProperties
        }
      >
        <PhoneShell>{children}</PhoneShell>
      </body>
    </html>
  );
}
