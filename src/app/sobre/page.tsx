// Essa página irá trazer informações sobre mim
import { Metadata } from "next";

const metadata: Metadata = {
    title: "Sobre",
    description: "Página sobre o fotógrafo Marcelo Barros.",
};

export default function SobrePage() {
    return <div>
        <h1 className="title">Sobre</h1>
    </div>
}