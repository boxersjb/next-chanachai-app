import type { Metadata } from "next";
import { Inter, Space_Grotesk, Fira_Code, Kanit } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

const kanit = Kanit({
  variable: "--font-kanit",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["thai", "latin"],
});

export const metadata: Metadata = {
  title: "Chanachai | Full Stack Developer Portfolio ",
  description: "Personal Portfolio of Chanachai - Full Stack Developer ",
  keywords: ["Chanachai Pansarakam", "Full Stack Developer", "Portfolio", "boxersjb", "Chanachai Pansarakam"],
  authors: [{ name: "Chanachai Pansarakam", url: "https://github.com/boxersjb" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${firaCode.variable} ${kanit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030014] text-zinc-100 selection:bg-brand-indigo/30 selection:text-white">
        <LanguageProvider>
          {/* Ambient Glows */}
          <div className="pointer-events-none absolute top-0 left-1/4 h-[500px] w-[500px] ambient-glow-cyan opacity-40" />
          <div className="pointer-events-none absolute top-[20%] right-1/4 h-[600px] w-[600px] ambient-glow-indigo opacity-30" />
          <div className="pointer-events-none absolute top-[60%] left-1/3 h-[500px] w-[500px] ambient-glow-violet opacity-30" />

          <NavBar />
          <main className="flex-1 flex flex-col relative z-10 w-full">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
