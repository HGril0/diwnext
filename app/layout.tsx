import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header/Header";
import Relogio from "@/components/Relogio/Relogio";

export const metadata: Metadata = {
  title: "React & Next.js | DIW",
  description: "App em React e Next.js feita nos laboratórios de DIW",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = new Date();

  return (
    <html lang="pt">
      <body className="flex flex-col justify-start gap-4 p-20 items-center min-h-screen">
        <Header />
        <main className="bg-blue-200 text-gray-900 p-5 rounded-2xl max-w-2xl min-h-[70vh]">
          {children}
        </main>
        <footer className="flex gap-2">DIW {data.getFullYear()} - <Relogio /></footer>
      </body>
    </html>
  );
}
