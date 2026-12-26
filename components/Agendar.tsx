"use client";

import { useState } from "react";
import { MOTIVOS, escolherMotivo, useMotivo } from "@/lib/agenda";
import styles from "./Agendar.module.css";

const PERIODOS = [
  { id: "manha", label: "Manhã", frase: "de manhã" },
  { id: "tarde", label: "Tarde", frase: "à tarde" },
  { id: "sabado", label: "Sábado", frase: "no sábado" },
] as const;

type PeriodoId = (typeof PERIODOS)[number]["id"];

/**
 * Pedido de horário que se escreve sozinho. A clínica é fictícia: a
 * mensagem é montada e copiada no navegador, nada é enviado.
 */
export function Agendar() {
  const motivo = useMotivo();
  const [periodo, setPeriodo] = useState<PeriodoId>("manha");
  const [nome, setNome] = useState("");
  const [aviso, setAviso] = useState("");

  const oMotivo = MOTIVOS.find((m) => m.id === motivo) ?? MOTIVOS[0];
  const oPeriodo = PERIODOS.find((p) => p.id === periodo) ?? PERIODOS[0];
  const quem = nome.trim() ? ` Meu nome é ${nome.trim()}.` : "";
  const mensagem = `Olá!${quem} Gostaria de marcar ${oMotivo.frase}. O melhor horário para mim é ${oPeriodo.frase}.`;

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensagem);
      setAviso("Mensagem copiada.");
    } catch {
      setAviso("Não foi possível copiar. Selecione o texto e copie manualmente.");
    }
  }

  return (
    <div className={styles.painel}>
      <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
        <fieldset className={styles.grupo}>
          <legend>Qual é o motivo?</legend>
          <div className={styles.opcoes}>
            {MOTIVOS.map((m) => (
              <label key={m.id} className={styles.opcao}>
                <input
                  type="radio"
                  name="motivo"
                  value={m.id}
                  checked={motivo === m.id}
                  onChange={() => {
                    escolherMotivo(m.id);
                    setAviso("");
                  }}
                />
                <span>{m.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.grupo}>
          <legend>Quando fica melhor?</legend>
          <div className={styles.opcoes}>
            {PERIODOS.map((p) => (
              <label key={p.id} className={styles.opcao}>
                <input
                  type="radio"
                  name="periodo"
                  value={p.id}
                  checked={periodo === p.id}
                  onChange={() => {
                    setPeriodo(p.id);
                    setAviso("");
                  }}
                />
                <span>{p.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={styles.campo}>
          Seu nome (opcional)
          <input
            type="text"
            name="nome"
            value={nome}
            maxLength={60}
            autoComplete="given-name"
            onChange={(e) => {
              setNome(e.target.value);
              setAviso("");
            }}
          />
        </label>
      </form>

      <div className={styles.saida}>
        <h3 className={styles.saidaTitulo}>Sua mensagem para a recepção</h3>
        <p className={styles.mensagem}>{mensagem}</p>
        <button type="button" className={styles.copiar} onClick={copiar}>
          Copiar mensagem
        </button>
        <p className={styles.aviso} role="status">
          {aviso}
        </p>
        <p className={styles.nota}>
          A Alva é uma clínica fictícia. Nada do que você escreve aqui é enviado
          ou guardado.
        </p>
      </div>
    </div>
  );
}
