import Link from "next/link";
import type { Metadata } from "next";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description:
    "A página que você procurou não existe ou foi movida. Volte para a página inicial da ALVA.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section
      className={styles.wrap}
      aria-labelledby="not-found-title"
    >
      <div className={`container ${styles.inner}`}>
        <p className={styles.index}>Alva — 404</p>
        <h1 id="not-found-title" tabIndex={-1} autoFocus className={styles.title}>
          Esta página <em>não foi encontrada.</em>
        </h1>
        <p className={styles.body}>
          O endereço pode ter sido digitado errado ou a página não existe
          mais. Volte ao início para continuar navegando com calma.
        </p>
        <div className={styles.actions}>
          <Link href="/" className={styles.btnDark}>
            Voltar para a home
          </Link>
          <Link href="/#agendar" className={styles.btnLine}>
            Agendar avaliação
          </Link>
        </div>
      </div>
    </section>
  );
}
