import type { Metadata } from "next";
import { Sora, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["300", "400", "600", "700"]
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "700"]
});

export const metadata: Metadata = {
  title: "Premium Scroll Hero",
  description: "Apple-level cinematic hero section using Next.js, GSAP, ScrollTrigger and Lenis"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${spaceGrotesk.variable}`}>
      <body className="font-[var(--font-sora)]">
        <SmoothScrollProvider>
          <div className="grain-overlay" aria-hidden />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
