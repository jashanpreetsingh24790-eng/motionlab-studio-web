import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MotionLab — Prompt to Video",
  description: "A prompt-to-video AI studio prototype."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}