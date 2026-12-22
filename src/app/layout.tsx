import type { Metadata } from "next";
import './globals.css'
// Importação das fontes globais
import { global_font_title, global_font_text } from '@/functions/fonts'

// Importação dos componentes principais de layou e estrutura do site
import Header from "@/components/Header/header";
import Footer from "@/components/Footer/footer";

export const metadata: Metadata = {
  title: "Marcelo Barros Photography",
  description: "Site pessoal para minhas fotos e projetos de fotografia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" >
      <body className={`${global_font_text.variable} ${global_font_title.variable}`}>
        <div className="App">
          <Header />
          <main className="AppBody">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
