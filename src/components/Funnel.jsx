import { contact } from "../data/content";

export function whatsappHref(text) {
  return `${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

const steps = [
  { index: "01", title: "Leu o mecanismo", text: "O texto separa o elo que cede do elo que só aparece na dor." },
  { index: "02", title: "Observe um round", text: "Filme curto, um golpe, um critério. Sem isso a conversa vira opinião." },
  { index: "03", title: "Traga a dúvida", text: "O vídeo e a pergunta chegam juntos. A leitura fica sobre o seu gesto." },
];

export default function Funnel({ articleTitle, compact = false }) {
  const message = articleTitle
    ? `Oi, Gustavo. Li “${articleTitle}” no caderno e quero conversar sobre a leitura desse gesto no boxe.`
    : "Oi, Gustavo. Li o caderno de biomecânica do boxe e quero conversar sobre leitura de movimento.";

  return (
    <aside className={`border border-infrared/40 bg-[radial-gradient(circle_at_top_left,rgba(225,29,72,0.16),transparent_46%)] ${compact ? "p-5" : "p-6 md:p-8"}`}>
      <p className="font-mono text-[10px] tracking-[0.22em] text-gold uppercase">Próximo passo</p>
      <h2 className="mt-3 font-display text-2xl leading-snug font-medium tracking-[-0.02em] text-chalk md:text-3xl">
        Do texto para o round
      </h2>
      {!compact && (
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.index}>
              <p className="font-mono text-[11px] text-infrared">{step.index}</p>
              <p className="mt-1 font-display text-lg font-medium tracking-[-0.015em] text-chalk">{step.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">{step.text}</p>
            </li>
          ))}
        </ol>
      )}
      {compact && (
        <p className="mt-3 text-sm leading-relaxed text-mist">
          Se este trecho descreveu o seu round, o passo seguinte é um vídeo curto e uma conversa sobre o gesto — não um palpite no escuro.
        </p>
      )}
      <a
        href={whatsappHref(message)}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex border border-infrared bg-infrared px-4 py-3 font-mono text-[11px] tracking-[0.18em] text-chalk uppercase transition hover:bg-transparent"
      >
        Conversar no WhatsApp
      </a>
      <p className="mt-3 max-w-xl text-xs leading-relaxed text-mist">
        Conversa sobre biomecânica e leitura de movimento. Não é agendamento de consulta nem atendimento clínico.
      </p>
    </aside>
  );
}
