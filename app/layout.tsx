import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Wedding Guest Photos",
  description: "Upload your candid photos from our wedding!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-slate-50 min-h-screen text-stone-800`}>
        <main className="max-w-md mx-auto min-h-screen p-4 sm:p-6 bg-white shadow-xl">
          {children}
        </main>
      </body>
    </html>
  );
}
