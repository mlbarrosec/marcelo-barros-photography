// Página responsável por exibir a foto em destaque.

import { Suspense } from "react";

type Props = {
    params: Promise<{id: string}>;
}

export default async function FotoIdPage({ params } : Props ) { 
    
    return (

        <main>
            <Suspense fallback={<p className="--font-text">Carregando foto...</p>}>
                <FotoIdContent params={params} />
            </Suspense>
            
        </main>
    )
}

async function FotoIdContent({ params }: Props) {
  const { id } = await params;
  return <h1>Foto id: {id}</h1>;
}