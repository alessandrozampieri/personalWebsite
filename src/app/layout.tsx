import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// 1. I tuoi metadati: questi appariranno su Google e sulle schede del browser
export const metadata: Metadata = {
  title: "Il mio Portfolio | Sviluppatore Web",
  description: "Portfolio personale con un focus su interfacce pulite e sviluppo moderno.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 2. Lingua impostata su italiano per l'accessibilità e la SEO
    <html lang="it">
      <body
        /* 3. La magia del layout:
          - max-w-3xl: larghezza massima per non far disperdere il testo (ottimo per la lettura)
          - mx-auto: centra il blocco nello schermo
          - px-6: dà respiro ai lati sugli schermi piccoli (smartphone)
          - min-h-screen: fa sì che la pagina prenda almeno tutta l'altezza dello schermo
          - flex flex-col: ci aiuterà a spingere il footer in basso in futuro
        */
        className={`${inter.variable} antialiased max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col`}
      >
        <Navbar />
        
        {/* main contiene il contenuto della pagina vera e propria, che occuperà lo spazio rimanente (flex-1) */}
        <main className="flex-1 py-8 sm:py-10 md:py-12 lg:py-16">
          {children}
        </main>
        
        {/* Qui in futuro inserirai il <Footer /> */}
      </body>
    </html>
  );
}