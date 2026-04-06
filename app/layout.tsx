import "./globals.css";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import Navbar from "@/components/navigation/Navbar";
import AppToaster from "@/components/ui/AppToaster";
import { AuthProvider } from "@/lib/auth-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PulseDesk | Social-style Feedback Platform",
  description: "Платформа для сбора и обсуждения фидбека",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}
      >
        <AuthProvider>
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] bg-blue-500/5 blur-[160px] rounded-full" />
            <div className="absolute top-[20%] right-[-10%] w-[55vw] h-[55vw] bg-sky-400/5 blur-[160px] rounded-full" />
            <div className="absolute bottom-[-15%] left-[20%] w-[45vw] h-[45vw] bg-blue-600/5 blur-[140px] rounded-full" />
          </div>

          <div className="min-h-screen flex flex-col relative z-10">
            <Navbar />
            <main className="flex-1 w-full flex flex-col items-center">
              <div className="w-full px-0">
                {children}
              </div>
            </main>
          </div>
          <AppToaster />
        </AuthProvider>
      </body>
    </html>
  );
}
