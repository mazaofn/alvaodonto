import Link from "next/link";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <p className={styles.wordmark}>Alva</p>
          <p className={styles.tagline}>Seu sorriso, cuidado por inteiro.</p>
          <p className={styles.meta}>
            Odontologia contemporânea&nbsp;· atendimento particular com hora marcada
          </p>
        </div>

        <nav className={styles.col} aria-label="Mapa do site">
          <p className={styles.colTitle}>Navegar</p>
          <Link href="#clinica">A clínica</Link>
          <Link href="#tratamentos">Tratamentos</Link>
          <Link href="#percurso">Percurso</Link>
          <Link href="#equipe">Equipe</Link>
          <Link href="#duvidas">Dúvidas</Link>
        </nav>

        <div className={styles.col}>
          <p className={styles.colTitle}>Atendimento</p>
          <p>Seg–Sex · 8h às 19h</p>
          <p>Sáb · 8h às 12h</p>
          <p>contato@alva.exemplo</p>
          <p className={styles.ilustrativo}>Dados ilustrativos</p>
        </div>

        <div className={styles.col}>
          <p className={styles.colTitle}>Visitar</p>
          <p>São Paulo&nbsp;· atendimento com hora marcada</p>
          <Link href="#agendar" className={styles.ctaLine}>
            Agendar avaliação
          </Link>
        </div>
      </div>

      <div className={`container ${styles.base}`}>
        <p>© 2026 Alva Odontologia — conceito demonstrativo.</p>
        <p>
          Projeto demonstrativo fictício desenvolvido pela Zentrix Interactive.
        </p>
      </div>
    </footer>
  );
}
