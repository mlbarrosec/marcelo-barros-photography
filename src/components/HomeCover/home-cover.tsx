import Image from "next/image";
import styles from './home-cover.module.css'

export default function HomeCover() {
    return (
        <section className={styles.cover_container}>            
            <Image 
                src={'/fotos/home/home-cover-3.jpg'}
                width={1080}
                alt={'Imagem de capa'}
                height={500}
                sizes="(max-width: 768px) 100vw, 1048px"  
                quality={100}
                loading="eager"
            />
            <div className={styles.cover_text_container}>
                <h1 className={styles.cover_title}>Fotografia Por Amor.</h1>
                <p className={styles.cover_text}>Trago minha visão do mundo capturados em momentos</p>
            </div>
        </section>
    )
}