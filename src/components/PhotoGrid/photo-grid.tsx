import { Suspense } from 'react'
import { notFound } from "next/navigation";
import Link from 'next/link';
import Image from 'next/image';

import styles from './photo-grid.module.css'

import getCloudinaryPhotos from "@/actions/get-cloudinary-photos"

type PhotoGridProps = {
    tag: string
}

// Cria um grid de fotos para uma determinadacoleção
export default async function PhotoGrid({tag} : PhotoGridProps) {
    const result = await getCloudinaryPhotos(tag)
    
    if(!result.ok) {
        return (
            <p role='alert'>
                {result.message}
            </p>
        )
    } else {
        const photosHome = result.data;

        return (
            <>
                <ul className={styles['grid-colunas']}>
                    {photosHome.map((photo, index) => (
                        <li className={styles.photo} key={photo.id +index}>
                            <Link href={`foto/${photo.id}`} scroll={false}>
                                <Image
                                    src={photo.src}
                                    alt={photo.alt}
                                    width={photo.width}
                                    height={photo.height}
                                    sizes="(max-width: 768px) 100vw, 33vw"                            
                                />     
                                <span className={styles.visualizacao}>Ver foto</span>                   
                            </Link>
                        </li>
                    ))}
                    
                </ul>
            </>
        )

    }
}


async function ShowGridPhotosCollection(tag: string) {
    const result = await getCloudinaryPhotos('home')
    
    if(!result.ok) {
        return (
            <p role='alert'>
                {result.message}
            </p>
        )
    } else {
        const photosHome = result.data;

        return (
            <>
                <ul className={styles[`grid-${variant}`]}>
                    
                    {photosHome.map((photo, index) => (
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
}