import Image from "next/image";
import Link from "next/link";
import { Agendar } from "@/components/Agendar";
import { Sinal } from "@/components/Sinal";
import { Tratamentos } from "@/components/Tratamentos";
import { Reveal } from "@/components/motion/motion";
import styles from "./page.module.css";

const PERCURSO = [
  {
    n: "01",
    nome: "Avaliação",
    texto: "Uma conversa sem pressa. Entendemos histórico, incômodos e o que você espera do tratamento.",
  },
  {
    n: "02",
    nome: "Diagnóstico",
    texto: "Exames e imagens explicados em linguagem simples. Você entende o porquê de cada etapa.",
  },
  {
    n: "03",
    nome: "Tratamento",
    texto: "Sessões planejadas, com tempo reservado para você — sem encaixes apressados entre um paciente e outro.",
  },
  {
    n: "04",
    nome: "Acompanhamento",
    texto: "Revisões periódicas e um canal direto para dúvidas. Cuidado que continua depois da última sessão.",
  },
];

const DUVIDAS = [
  {
    q: "Como funciona a primeira avaliação?",
    a: "É uma consulta sem pressa: conversamos sobre histórico e expectativas, fazemos o exame clínico e, quando necessário, indicamos exames complementares. Você sai com um plano explicado etapa por etapa — e decide com calma.",
  },
  {
    q: "Vocês atendem convênios?",
    a: "O atendimento é particular, com hora marcada e tempo reservado por paciente. Fornecemos toda a documentação para reembolso, quando o seu plano permite.",
  },
  {
    q: "Tenho medo de dentista. Como vocês lidam com isso?",
    a: "Com tempo e previsibilidade: explicamos cada passo antes de começar, respeitamos pausas e nunca iniciamos um procedimento sem o seu consentimento. Muitos pacientes chegam com receio e permanecem pelo acompanhamento.",
  },
  {
    q: "Vocês atendem crianças?",
    a: "Sim. As primeiras consultas são pensadas para criar vínculo: sem pressa, sem dor e com linguagem adequada para cada idade.",
  },
  {
    q: "Como agendo?",
    a: "Escolha o motivo e o período no fim desta página e copie a mensagem pronta. Respondemos em horário comercial e sugerimos os melhores horários — inclusive para quem precisa de início ou fim de dia.",
  },
  {
    q: "Este site é de uma clínica real?",
    a: "Não. Esta página é um projeto demonstrativo fictício, criado para mostrar como uma clínica contemporânea poderia se apresentar. Contatos e informações são ilustrativos.",
  },
];

export default function AlvaPage() {
  return (
    <>
      {/* 01 — HERO EDITORIAL ASSIMÉTRICO */}
      <section className={styles.hero} id="topo" aria-labelledby="hero-title">
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <h1 id="hero-title" className={styles.heroTitle}>
              Um cuidado que começa <em>antes do sorriso.</em>
            </h1>
            <p className={styles.lead}>
              Clínica odontológica particular, com planejamento preciso e tempo de
              verdade para cada paciente, do primeiro olhar ao acompanhamento.
            </p>
            <div className={styles.heroActions}>
              <Link href="#agendar" className={styles.btnDark}>
                Agendar avaliação
              </Link>
              <Link href="#clinica" className={styles.btnLine}>
                Conhecer a clínica
              </Link>
            </div>
          </div>

          <div className={styles.heroSide}>
            <Reveal variant="clip" className={styles.heroReveal}>
              <figure className={styles.heroFigure}>
                <Image
                  src="/img/hero.jpg"
                  alt="Sala de espera da clínica com luz natural, tons claros e materiais naturais"
                  width={1000}
                  height={1400}
                  preload
                  sizes="(min-width: 56rem) 44vw, 100vw"
                />
                <figcaption className={styles.heroCaption}>
                  Luz natural, silêncio e tempo — a consulta começa no ambiente.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — FILOSOFIA */}
      <section className={styles.section} id="clinica" aria-labelledby="clinica-title">
        <div className="container">
          <div className={styles.split}>
            <Reveal>
              <h2 id="clinica-title" className={styles.h2Major}>
                Odontologia feita para pessoas, não para procedimentos.
              </h2>
            </Reveal>
            <p className={styles.standfirst}>
              A Alva nasceu de uma insatisfação simples: consultas apressadas,
              orçamentos incompreensíveis e tratamentos que ninguém explica.
              Aqui, cada plano passa por escuta, diagnóstico visível e um ritmo
              que respeita a sua rotina.
            </p>
          </div>

          <div className={styles.trio}>
            <div className={styles.trioItem}>
              <h3 className={styles.h3}>Escuta antes do exame</h3>
              <p>
                A primeira pergunta nunca é sobre o dente. É sobre você:
                rotina, receios, expectativas. O plano técnico vem depois.
              </p>
            </div>
            <div className={styles.trioItem}>
              <h3 className={styles.h3}>Diagnóstico que se entende</h3>
              <p>
                Imagens e opções mostradas lado a lado, em linguagem simples.
                Você decide sabendo o porquê de cada etapa.
              </p>
            </div>
            <div className={styles.trioItem}>
              <h3 className={styles.h3}>Cuidado que continua</h3>
              <p>
                Revisões programadas e acompanhamento próximo. Tratamento bom
                é o que se mantém bem ao longo dos anos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — TRATAMENTOS: ÍNDICE EDITORIAL */}
      <section
        className={`${styles.sectionTight} ${styles.tomAreia}`}
        id="tratamentos"
        aria-labelledby="tratamentos-title"
      >
        <div className="container">
          <div className={styles.split}>
            <Reveal>
              <h2 id="tratamentos-title" className={styles.h2Major}>
                Uma seleção, explicada com calma.
              </h2>
            </Reveal>
            <p className={styles.standfirst}>
              Cinco frentes que concentram a maior parte dos atendimentos.
              Cada uma começa com avaliação — nunca com um procedimento pronto.
            </p>
          </div>

          <Tratamentos />
          <p className={styles.listNote}>
            Precisa de outro cuidado — próteses, urgências, revisões?{" "}
            <Link href="#agendar">Fale com a recepção</Link> e descreva o seu
            caso.
          </p>
        </div>
      </section>

      {/* INTERLÚDIO — IMAGEM DOMINANTE + SOBREPOSIÇÃO */}
      <section className={styles.interlude} aria-label="Diagnóstico visível">
        <Reveal variant="clip">
          <figure className={styles.interludeFigure}>
            <Image
              src="/img/interludio.jpg"
              alt="Profissional analisando reconstruções 3D e cortes de exame odontológico contra a luz"
              sizes="100vw"
              width={2000}
              height={1125}
            />
          </figure>
        </Reveal>
        <div className={`container ${styles.interludeOverlap}`}>
          <Reveal>
            <p className={styles.interludeQuote}>
              Precisão no tratamento. Cuidado em cada detalhe.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 04 — PERCURSO: LINHA DE CUIDADO */}
      <section
        className={styles.careSection}
        id="percurso"
        aria-labelledby="percurso-title"
      >
        <div className="container">
          <div className={styles.split}>
            <Reveal>
              <h2 id="percurso-title" className={styles.h2Major}>
                Uma linha contínua, do início ao retorno.
              </h2>
            </Reveal>
            <p className={styles.standfirst}>
              Nada aqui é avulso. Cada etapa se conecta à seguinte — e você
              acompanha o fio inteiro.
            </p>
          </div>

          <ol className={styles.journey}>
            {PERCURSO.map((s) => (
              <li key={s.n} className={styles.step}>
                <span className={styles.stepDot} aria-hidden="true" />
                <h3 className={styles.stepName}>{s.nome}</h3>
                <p className={styles.stepText}>{s.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 05 — PRECISÃO: SIGNATURE MOMENT */}
      <section className={styles.dark} aria-labelledby="precisao-title">
        <div className={`container ${styles.darkGrid}`}>
          <div>
            <Reveal>
              <h2 id="precisao-title" className={styles.h2Signature}>
                Precisão que <em>se sente</em> no detalhe.
              </h2>
            </Reveal>
            <p className={styles.darkBody}>
              Planejamento digital, escaneamento intraoral e registros
              fotográficos do caso — não como promessa de marketing, mas como
              rotina de trabalho. Menos moldagem desconfortável, menos
              improvisação, mais previsibilidade.
            </p>
            <ul className={styles.darkList}>
              <li>Plano escrito antes do início, com etapas e prazos</li>
              <li>Imagens do seu caso explicadas junto com você</li>
              <li>Sessões com tempo reservado — sem encaixe apressado</li>
            </ul>
            <Link href="#agendar" className={styles.darkCta}>
              Agendar uma avaliação
            </Link>
          </div>
          <Reveal variant="clip" className={styles.darkReveal}>
            <figure className={styles.darkFigure}>
              <Image
                src="/img/detalhe.jpg"
                alt="Profissional mostrando exame de imagem para a paciente durante a consulta"
                sizes="(min-width: 56rem) 60vw, 100vw"
                width={1000}
                height={750}
              />
              <figcaption className={styles.darkCaption}>
                O seu caso, explicado junto com você — imagem por imagem.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 06 — AMBIENTE */}
      <section
        className={`${styles.section}`}
        aria-labelledby="ambiente-title"
      >
        <div className="container">
          <div className={styles.split}>
            <Reveal>
              <h2 id="ambiente-title" className={styles.h2Major}>
                Um espaço que acalma antes de tratar.
              </h2>
            </Reveal>
            <p className={styles.standfirst}>
              Arquitetura limpa, materiais naturais e luz suave. Nada de sala
              de espera fria: a experiência foi desenhada para reduzir a
              ansiedade — inclusive a de quem chega com medo.
            </p>
          </div>

          <div className={styles.duo}>
            <Reveal variant="clip" className={styles.duoRevealMain}>
              <figure className={styles.duoFigure}>
                <Image
                  src="/img/recepcao.jpg"
                  alt="Sala de espera com madeira, sofá e luz natural vinda do jardim"
                  sizes="(min-width: 56rem) 60vw, 100vw"
                  width={1400}
                  height={1000}
                />
                <figcaption className={styles.caption}>
                  Espera — chegar alguns minutos antes faz parte do cuidado.
                </figcaption>
              </figure>
            </Reveal>
            <Reveal variant="clip" className={styles.duoSecond}>
              <figure className={styles.duoFigure}>
                <Image
                  src="/img/espera.jpg"
                  alt="Cantinho de espera com poltronas claras e luminária de leitura"
                  sizes="(min-width: 56rem) 60vw, 100vw"
                  width={1200}
                  height={900}
                />
                <figcaption className={styles.caption}>
                  Convivência — um canto silencioso para ler, respirar, esperar.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07 — EQUIPE (FRENTES DE CUIDADO, SEM PERSONAS FALSAS) */}
      <section
        className={`${styles.sectionTight} ${styles.tomAreia}`}
        id="equipe"
        aria-labelledby="equipe-title"
      >
        <div className="container">
          <div className={styles.split}>
            <Reveal>
              <h2 id="equipe-title" className={styles.h2}>
                Quem cuida de você.
              </h2>
            </Reveal>
            <p className={styles.standfirst}>
              Uma equipe pequena e estável, organizada por frentes de cuidado.
              Você conhece quem acompanha o seu caso pelo nome — e revê as
              mesmas pessoas a cada retorno.
            </p>
          </div>

          <div className={styles.fronts}>
            <div className={styles.front}>
              <h3 className={styles.h3}>Avaliação e clínica geral</h3>
              <p>
                Primeira escuta, prevenção e coordenação do plano. É aqui que
                o seu percurso começa — e para onde ele sempre retorna.
              </p>
            </div>
            <div className={styles.front}>
              <h3 className={styles.h3}>Ortodontia e estética</h3>
              <p>
                Alinhadores, aparelho e estética do sorriso conduzidos com
                registros comparativos ao longo do tratamento.
              </p>
            </div>
            <div className={styles.front}>
              <h3 className={styles.h3}>Implantes e reabilitação</h3>
              <p>
                Casos que exigem reconstrução funcional, planejados em etapas
                e revisados em conjunto com a clínica geral.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 08 — DÚVIDAS */}
      <section
        className={styles.sectionTight}
        id="duvidas"
        aria-labelledby="duvidas-title"
      >
        <div className={`container ${styles.faqGrid}`}>
          <div>
            <Reveal>
              <h2 id="duvidas-title" className={styles.h2}>
                Perguntas que ouvimos sempre.
              </h2>
            </Reveal>
            <p className={styles.standfirst}>
              Respostas diretas, sem juridiquês e sem promessa milagrosa.
            </p>
          </div>
          <div className={styles.faqList}>
            {DUVIDAS.map((f) => (
              <details key={f.q} className={styles.faq} name="alva-faq">
                <summary className={styles.faqQ}>
                  <span>{f.q}</span>
                  <Sinal className={styles.faqGlyph} />
                </summary>
                <p className={styles.faqA}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 09 — AGENDAMENTO */}
      <section className={styles.cta} id="agendar" aria-labelledby="agendar-title">
        <div className="container">
          <div className={styles.ctaPanel}>
            <div className={styles.ctaTopo}>
              <Reveal>
                <h2 id="agendar-title" className={styles.ctaTitle}>
                  Comece por uma conversa.
                </h2>
              </Reveal>
              <p className={styles.ctaBody}>
                A avaliação é o primeiro passo de qualquer tratamento. Escolha
                duas opções e a mensagem para a recepção sai pronta.
              </p>
            </div>
            <Agendar />
          </div>
        </div>
      </section>
    </>
  );
}
