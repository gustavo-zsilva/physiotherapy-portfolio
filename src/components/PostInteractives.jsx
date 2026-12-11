import { useState } from "react";
import Funnel from "./Funnel";

export function GuardCheck({ check }) {
  const [selected, setSelected] = useState(null);
  const current = check.options.find((option) => option.id === selected);

  return (
    <section className="border border-chalk/10 bg-surface p-5 md:p-7" aria-labelledby="leitura-titulo">
      <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">Leitura interativa</p>
      <h2 id="leitura-titulo" className="mt-3 font-display text-2xl leading-snug font-medium tracking-[-0.02em] text-chalk">
        {check.question}
      </h2>
      <div className="mt-5 grid gap-2">
        {check.options.map((option) => {
          const active = option.id === selected;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(option.id)}
              className={`border px-4 py-3 text-left text-sm transition ${
                active ? "border-infrared bg-infrared/10 text-chalk" : "border-chalk/15 text-mist hover:border-chalk/30 hover:text-chalk"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      {current && (
        <p className="mt-5 border-l border-gold pl-4 text-sm leading-relaxed text-chalk">{current.reading}</p>
      )}
      <p className="mt-4 text-xs leading-relaxed text-mist">
        Isso é uma leitura possível do gesto, não um diagnóstico.
      </p>
    </section>
  );
}

export function WatchList({ items, articleTitle }) {
  const [done, setDone] = useState([]);

  function toggle(item) {
    setDone((current) => (current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]));
  }

  const complete = done.length === items.length;

  return (
    <section className="border border-chalk/10 p-5 md:p-7" aria-labelledby="observar-titulo">
      <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">No próximo treino</p>
      <h2 id="observar-titulo" className="mt-3 font-display text-2xl leading-snug font-medium tracking-[-0.02em] text-chalk">
        Marque o que você já consegue ver
      </h2>
      <ul className="mt-5 space-y-2">
        {items.map((item) => {
          const checked = done.includes(item);
          return (
            <li key={item}>
              <button
                type="button"
                aria-pressed={checked}
                onClick={() => toggle(item)}
                className="flex w-full items-start gap-3 border border-chalk/10 px-4 py-3 text-left transition hover:border-chalk/25"
              >
                <span className={`mt-0.5 inline-flex h-4 w-4 shrink-0 border ${checked ? "border-infrared bg-infrared" : "border-chalk/30"}`} aria-hidden="true" />
                <span className={`text-sm leading-relaxed ${checked ? "text-chalk" : "text-mist"}`}>{item}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {complete && (
        <div className="mt-5">
          <p className="text-sm leading-relaxed text-chalk">
            O roteiro está completo. O que muda o próximo treino é levar um vídeo curto junto com a pergunta.
          </p>
          <div className="mt-4">
            <Funnel articleTitle={articleTitle} compact />
          </div>
        </div>
      )}
    </section>
  );
}

export function FaqList({ faqs }) {
  const [open, setOpen] = useState(0);

  return (
    <section aria-labelledby="faq-titulo">
      <h2 id="faq-titulo" className="font-display text-3xl leading-snug font-medium tracking-[-0.02em] text-chalk">
        Perguntas frequentes
      </h2>
      <div className="mt-5 divide-y divide-chalk/10 border-y border-chalk/10">
        {faqs.map((faq, index) => {
          const expanded = open === index;
          return (
            <div key={faq.q}>
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left"
                >
                  <span className="font-display text-lg leading-snug font-medium tracking-[-0.015em] text-chalk">{faq.q}</span>
                  <span className="font-mono text-gold" aria-hidden="true">{expanded ? "–" : "+"}</span>
                </button>
              </h3>
              {expanded && <p className="pb-4 text-sm leading-relaxed text-mist">{faq.a}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
