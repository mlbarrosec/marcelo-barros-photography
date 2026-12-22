import { collections, getColection, getPhotosInCollection} from '@/data/fotos'
import { Suspense } from 'react'
import { notFound } from "next/navigation";
import Link from 'next/link';
import Image from 'next/image';

import styles from './photo-grid.module.css'

type Variant = 'mosaico' | 'colunas';

type PhotoGridProps = {
    collection: string;
    variant?: Variant
};

// Cria um grid de fotos para uma determinadacoleção
export default function PhotoGrid( {collection, variant = 'mosaico'} : PhotoGridProps) {
    return (
        <Suspense fallback={'Ops.. Aguarde enquanto carregamos as fotos'}>
            <ShowGridPhotosCollection collectionToFind={collection} variant={variant} />
        </Suspense>
    )
}

type ShowGridPhotosCollectionProps = {
    collectionToFind: string
    variant: Variant
}

async function ShowGridPhotosCollection({ collectionToFind, variant} : ShowGridPhotosCollectionProps) {

    const collection = getColection(collectionToFind)
    // Se não existir a colecão
    if (!collection) notFound()
    
    const limit = variant === 'mosaico'? 6 : 4

    const collectionPhotos = getPhotosInCollection(collectionToFind).slice(0, limit);
    
    return (
        <>
            <ul className={styles[`grid-${variant}`]}>
                
                {collectionPhotos.map((photo, index) => (
                    <li key={photo.id +index}>
                        <Link href={`foto/${photo.id}`} scroll={false}>
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                width={photo.width}
                                height={photo.height}
                                sizes="(max-width: 768px) 100vw, 33vw"                            
                            />                        
                        </Link>
                    </li>
                ))}
                
            </ul>
        </>
    )
}