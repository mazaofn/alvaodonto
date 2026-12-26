"use client";

import { escolherMotivo, type MotivoId } from "@/lib/agenda";
import { Sinal } from "./Sinal";
import styles from "./Tratamentos.module.css";

const TRATAMENTOS: {
  motivo: MotivoId;
  nome: string;
  desc: string;
  quando: string;
  consulta: string;
}[] = [
  {
    motivo: "avaliacao",
    nome: "Avaliação e clínica geral",
    desc: "O ponto de partida: escuta, exame completo e um plano que faz sentido para o seu momento.",
    quando:
      "Faz tempo que você não vai ao dentista, sente algum incômodo ou quer uma segunda opinião.",
    consulta:
      "Conversa sobre histórico e receios, exame clínico e, se for preciso, pedido de imagens.",
  },
  {
    motivo: "ortodontia",
    nome: "Ortodontia e alinhadores",
    desc: "Correção do sorriso e da mordida com acompanhamento próximo, do primeiro molde ao ajuste final.",
    quando:
      "Dentes desalinhados, mordida que não encaixa ou um tratamento antigo que voltou atrás.",
    consulta:
      "Fotos e escaneamento para comparar opções lado a lado, inclusive a de não tratar agora.",
  },
  {
    motivo: "implantes",
    nome: "Implantes e reabilitação",
    desc: "Reposição de um ou mais dentes com planejamento cuidadoso e etapas explicadas com calma.",
    quando:
      "Falta de um ou mais dentes, prótese que incomoda ou dificuldade para mastigar.",
    consulta:
      "Análise de imagens com você na sala e um plano por etapas, com o que acontece em cada uma.",
  },
  {
    motivo: "estetica",
    nome: "Estética do sorriso",
    desc: "Clareamento, lentes e harmonização do sorriso, com naturalidade antes de qualquer exagero.",
    quando: "Algo no sorriso incomoda você, mesmo que ninguém mais repare.",
    consulta:
      "Registro fotográfico e conversa sobre o que vale mudar e o que é melhor deixar como está.",
  },
  {
    motivo: "crianca",
    nome: "Odontopediatria",
    desc: "Primeiras consultas sem pressa, para crianças que crescem sem medo de dentista.",
    quando: "Primeira visita, acompanhamento de rotina ou queixa de dor.",
    consulta:
      "Tempo para a criança conhecer a sala e a equipe. Nada começa antes de ela se sentir à vontade.",
  },
];

export function Tratamentos() {
  return (
    <div className={styles.lista}>
      {TRATAMENTOS.map((t, i) => (
        // O primeiro começa aberto: mostra o que há dentro de cada linha.
        <details key={t.motivo} className={styles.item} name="tratamentos" open={i === 0}>
          <summary className={styles.linha}>
            <h3 className={styles.nome}>{t.nome}</h3>
            <span className={styles.desc}>{t.desc}</span>
            <Sinal className={styles.sinal} />
          </summary>
          <div className={styles.corpo}>
            <div>
              <h4>Quando procurar</h4>
              <p>{t.quando}</p>
            </div>
            <div>
              <h4>Como é a consulta</h4>
              <p>{t.consulta}</p>
            </div>
            <a
              href="#agendar"
              className={styles.pedir}
              onClick={() => escolherMotivo(t.motivo)}
            >
              Pedir horário para isso
            </a>
          </div>
        </details>
      ))}
    </div>
  );
}
