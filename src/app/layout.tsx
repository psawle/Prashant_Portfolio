import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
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
  title: "Prashant Sawle | Frontend Engineer Portfolio",
  description:
    "Frontend Engineer building fintech, enterprise, and ecommerce products using React, Next.js, TypeScript, and MERN stack.",
  keywords: [
    "Frontend Developer",
    "MERN Developer",
    "React Developer India",
    "Remote Frontend Engineer",
  ],
  openGraph: {
    title: "Prashant Sawle | Frontend Engineer Portfolio",
    description:
      "MERN / Frontend Engineer with enterprise delivery experience across global client markets.",
    type: "website",
    url: "https://prashantsawle.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
