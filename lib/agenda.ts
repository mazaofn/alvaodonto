import { useSyncExternalStore } from "react";

/** Motivos que a pessoa pode levar para o pedido de horário. */
export const MOTIVOS = [
  { id: "avaliacao", label: "Primeira avaliação", frase: "uma primeira avaliação" },
  { id: "ortodontia", label: "Ortodontia e alinhadores", frase: "uma avaliação de ortodontia" },
  { id: "implantes", label: "Implantes e reabilitação", frase: "uma avaliação para implante ou reabilitação" },
  { id: "estetica", label: "Estética do sorriso", frase: "uma avaliação de estética do sorriso" },
  { id: "crianca", label: "Consulta para criança", frase: "uma consulta para uma criança" },
  { id: "dor", label: "Dor ou urgência", frase: "um atendimento o quanto antes, porque estou com dor" },
] as const;

export type MotivoId = (typeof MOTIVOS)[number]["id"];

let atual: MotivoId = "avaliacao";
const ouvintes = new Set<() => void>();

/** Tratamentos e agendamento vivem longe um do outro na página; a escolha
 *  feita em um chega ao outro por aqui. */
export function escolherMotivo(id: MotivoId) {
  atual = id;
  ouvintes.forEach((avisar) => avisar());
}

export function useMotivo(): MotivoId {
  return useSyncExternalStore(
    (avisar) => {
      ouvintes.add(avisar);
      return () => ouvintes.delete(avisar);
    },
    () => atual,
    () => "avaliacao",
  );
}
