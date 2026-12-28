import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

// Primary sans-serif font for body copy and headings
const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

// Monospace font for section tags, dates, and technical metadata
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rochan H. Patwardhan — Portfolio",
  description:
    "Backend Engineering Intern and Entry-Level Developer portfolio featuring projects, technical skills, and verified credentials.",
};

// Root layout: loads fonts and wraps the application in ThemeProvider for Light/Dark mode support.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
