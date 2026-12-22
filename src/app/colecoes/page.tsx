// Pagina que exibe de forma categorizada as coleções
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Coleções",
    description: "Página para coleções fotográficas.",
};

export default function ColecoesPage() {
    return <div>
        <h1 className="title">Coleções</h1>
    </div>
}