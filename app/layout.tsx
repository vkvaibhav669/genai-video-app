import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Video, LayoutGrid, Sparkles } from "lucide-react";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GenAI Video App",
  description: "Generate and edit AI videos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <Script
          src="https://unpkg.com/@ffmpeg/ffmpeg@0.12.7/dist/umd/ffmpeg.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://unpkg.com/@ffmpeg/util@0.12.1/dist/umd/util.js"
          strategy="beforeInteractive"
        />
      </head>
      <body className={inter.className}>
        <nav className="border-b border-white/10 bg-background/50 backdrop-blur-md sticky top-0 z-50">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Video className="h-4 w-4 text-white" />
              </div>
              <span>GenAI Studio</span>
            </Link>

            <div className="flex items-center gap-4">
              <Link href="/studio">
                <Button variant="ghost" className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  Generate
                </Button>
              </Link>
              <Link href="/library">
                <Button variant="ghost" className="gap-2">
                  <LayoutGrid className="h-4 w-4" />
                  Library
                </Button>
              </Link>
            </div>
          </div>
        </nav>
        <main className="min-h-[calc(100vh-64px)]">
          {children}
        </main>
      </body>
    </html>
  );
}
