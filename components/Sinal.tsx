/** Mais que vira traço quando o `<details>` abre (ver CSS de quem usa). */
export function Sinal({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="20"
      height="20"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 10h16" />
      <path d="M10 2v16" data-haste="" />
    </svg>
  );
}
