import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rotas - Next.js",
  description: "Explicação sobre como funciona as rotas, params e queryparams no Next",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-linear-to-b from-gray-50 to-white text-gray-900 antialiased">
        <header className="sticky top-0 z-50 border-b border-white/60 bg-white/70 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <h1 className="text-xl font-semibold tracking-tight transition hover:opacity-80">
              Squad Contratação
              <span className="bg-linear-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                {""} Atacado
              </span>
            </h1>
          </div>
        </header>

        <main className="mx-auto max-w-3xl px-6 py-12 animate-fade-in">
          {children}
        </main>

        <footer className="mt-20 border-t border-gray-200/70 bg-white/80 backdrop-blur">
          <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-gray-500 flex justify-between">
            <span>© 2026 — Squad Contratação Atacado</span>
            <span className="text-gray-400">Guilda sobre roteamento</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
