'use client';

import Link from "next/link";
import styles from './header.module.css'
import { useState } from "react";

export default function Header () {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false)

    return(
        <header className={styles.header}>
            <nav className={`${styles.nav} container`}>
                 {/* Botão hamburguer para a versão mobile do header */}
                <button
                    type="button"
                    className={styles.hamburger}
                    onClick={() => setMenuOpen(true)}
                    aria-label="Abrir Menu"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                {/* Logotipo */}
                <div className={styles.logo}>
                    <Link href={'/'}>
                        <h1>Marcelo Barros</h1>
                        <h2>Photography</h2>
                    </Link>
                </div>

                {/* Opções para o menu */}
                <div className={styles.menu}>
                    <Link className={styles.menuLink} href={'/colecoes'}>Coleções</Link>
                    <Link className={styles.menuLink} href={'/galeria'}>Galeria</Link>
                    <Link className={styles.menuLink} href={'/sobre'}>Sobre</Link>
                    <Link className={styles.menuLink} href={'/contato'}>Contato</Link>
                </div>

            </nav>

            {/* Container para o modal e o menu do site na verção mobile */}
            <div 
                className={`${styles.mobileOverlay} ${menuOpen ? styles.open : '' }`}
                onClick={closeMenu}
            >
                <div className={styles.mobileDrawer}
                    onClick={ (e) => e.stopPropagation() }
                >                
                    <div className={styles.mobileMenu}>
                        <Link className={styles.mobileLink} href={'/colecoes'} onClick={closeMenu}>Coleções</Link>
                        <Link className={styles.mobileLink} href={'/galeria'} onClick={closeMenu}>Galeria</Link>
                        <Link className={styles.mobileLink} href={'/sobre'} onClick={closeMenu}>Sobre</Link>
                        <Link className={styles.mobileLink} href={'/contato'} onClick={closeMenu}>Contato</Link>
                    </div>
                </div>
            

                {/* Botão para fechar modal*/}
                <button
                    type='button'
                    className={styles.closeButton}
                    onClick={closeMenu}
                    aria-label='Fechar menu'
                >
                    X
                </button>
            </div>
        </header>
    )
}