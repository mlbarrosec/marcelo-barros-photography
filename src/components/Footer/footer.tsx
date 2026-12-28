import styles from './footer.module.css'

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footer_container}>
                <p>© [2026] [Marcelo Lopes de Barros]. Todos os direitos reservados.</p>
            </div>
        </footer>
    )
}