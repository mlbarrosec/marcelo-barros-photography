import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Galeria",
    description: "Galeria de fotos do site pessoal de Marcelo Barros.",
};

export default function GaleriaPage() {
    return <div>
        <h1 className="title">Galeria</h1>
    </div>
}