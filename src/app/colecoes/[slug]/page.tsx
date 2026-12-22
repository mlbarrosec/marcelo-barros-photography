import { Suspense } from "react";
import Image from "next/image";
import Link from 'next/link';
import { notFound } from "next/navigation";
import { collections, getColection, getPhotosInCollection} from '@/data/fotos'

type Props = {
    params: Promise<{slug: string}>
}

// Quando fizer o build vai ser gerado uma página para cada colecao
export async function generateStaticParams() {
    return collections.map((collection) => ({
        slug: collection.slug
    }))
}

export default function ColecaoPage( {params}: Props) {
    return (
        <main>
            <Suspense fallback={<p className="--font-text">Carregando as coleções...</p>}>
                <CollectionContent params={params} />
            </Suspense>
        </main>
    )
}

async function CollectionContent ({params}: Props) {
    // Espera o slug e busca a colecao
    const { slug } = await params;
    const collection = getColection(slug)

    // Se não existir a colecão
    if (!collection) notFound()

    const collectionPhotos = getPhotosInCollection(slug);

    // Busca todas as fotos que pertence a determinada coleção
    return (
        <>
            <h1 className="title">{collection.name}</h1>
            <p>{collection.description}</p>
            
            <section>
                {collectionPhotos.map((photo) => (
                    <Link key={photo.id} href={`/foto/${photo.id}`}>
                        <Image 
                            src={photo.src}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </Link>
                ))}
            </section>
        
        </>
    )
}