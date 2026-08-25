import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mafizul Khan | Embedded Systems, IoT & Full Stack Developer",
  description: "Portfolio of Mafizul Khan - Embedded Systems Engineer, IoT Solutions Architect, and Full Stack Web Developer. Specializing in STM32, ESP32, React, Next.js, and PCB Design.",
  keywords: ["Embedded Systems", "IoT", "Full Stack Developer", "STM32", "ESP32", "PCB Design", "KiCad", "Next.js", "React"],
  authors: [{ name: "Mafizul Khan" }],
  openGraph: {
    title: "Mafizul Khan | Embedded Systems, IoT & Full Stack Developer",
    description: "Portfolio of Mafizul Khan - Embedded Systems Engineer, IoT Solutions Architect, and Full Stack Web Developer.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
