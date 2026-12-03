import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Keshav Chaudhary — Creative Frontend Architect & 3D Web Engineer",
  description:
    "Interactive 3D portfolio of Keshav Chaudhary. Engineering high-craft web applications, real-time WebGL experiences, and fluid motion systems.",
  keywords: [
    "Keshav Chaudhary",
    "Frontend Architect",
    "Creative Developer",
    "3D Web Developer",
    "Three.js",
    "React Three Fiber",
    "Next.js",
    "TypeScript",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#0D0D0B] text-[#F7F4EA] flex flex-col selection:bg-[#FFD43B]/25 selection:text-[#FFF8E7]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
