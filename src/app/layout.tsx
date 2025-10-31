import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { UserContextProvider } from "./providers/UserProvider";
import Link from "next/link";
import { Home, Search, PlusSquare, Heart, User } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Instagram",
  description: "A modern Instagram-like app built with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`bg-black text-white ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <UserContextProvider>
          

            {/* Main content */}
            <main className="flex-grow">
              <div className="max-w-[935px] mx-auto px-4">{children}</div>
            </main>

            {/* Footer (optional) */}
            <footer className="border-t border-gray-800 text-center py-4 text-sm text-gray-500">
              © {new Date().getFullYear()} Instagram — Built with Next.js
            </footer>
          

          <Toaster />
        </UserContextProvider>
      </body>
    </html>
  );
}
