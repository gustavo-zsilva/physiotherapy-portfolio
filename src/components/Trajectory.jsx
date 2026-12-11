import { trajectory } from "../data/content";

function Motif({ id }) {
  if (id === "cefid") {
    return (
      <svg viewBox="0 0 220 220" className="h-36 w-36 text-gold md:h-48 md:w-48" aria-hidden="true">
        <circle cx="110" cy="110" r="96" fill="none" stroke="currentColor" strokeOpacity="0.35" />
        <circle cx="110" cy="110" r="64" fill="none" stroke="#F4F4F0" strokeOpacity="0.25" />
        <circle cx="110" cy="110" r="28" fill="none" stroke="#E11D48" />
        <path d="M110 14 v24 M110 182 v24 M14 110 h24 M182 110 h24" stroke="currentColor" strokeOpacity="0.7" />
        <circle cx="110" cy="110" r="3" fill="#E11D48" />
      </svg>
    );
  }
  if (id === "ring") {
    return (
      <svg viewBox="0 0 120 80" className="h-16 w-24 text-chalk" aria-hidden="true">
        <path d="M18 18 h84 M18 40 h84 M18 62 h84" stroke="currentColor" strokeOpacity="0.35" />
        <path d="M18 12 v56 M102 12 v56" stroke="#C8A96A" />
        <circle cx="46" cy="40" r="8" fill="none" stroke="#E11D48" />
      </svg>
    );
  }
  if (id === "field") {
    return (
      <svg viewBox="0 0 120 80" className="h-16 w-24" aria-hidden="true">
        <rect x="16" y="14" width="88" height="52" fill="none" stroke="#F4F4F0" strokeOpacity="0.4" />
        <path d="M16 32 h88" stroke="#C8A96A" strokeOpacity="0.8" />
        <circle cx="36" cy="50" r="3" fill="#E11D48" />
        <circle cx="52" cy="50" r="3" fill="#F4F4F0" fillOpacity="0.45" />
        <circle cx="68" cy="50" r="3" fill="#F4F4F0" fillOpacity="0.45" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 64" className="h-16 w-full max-w-[220px]" aria-hidden="true">
      <rect x="1" y="1" width="218" height="62" fill="none" stroke="#F4F4F0" strokeOpacity="0.25" />
      <path d="M16 46 C 40 46, 48 18, 74 18 S 108 50, 132 28 176 20, 204 22" fill="none" stroke="#E11D48" />
      <circle cx="74" cy="18" r="3" fill="#C8A96A" />
      <circle cx="132" cy="28" r="3" fill="#F4F4F0" />
    </svg>
  );
}

export default function Trajectory() {
  return (
    <section id="trajetoria" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">03 — Percurso</p>
        <h2 className="mt-4 max-w-4xl font-display text-[clamp(1.7rem,4.4vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.02em] text-chalk sm:text-4xl md:text-5xl">
          Trajetória, pesquisa e campo
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist">
          Acadêmico de Fisioterapia no CEFID/UDESC, pesquisa em biomecânica do combate e prática contínua de boxe. O percurso cruza estudo, extensão e a rotina de quem treina.
        </p>

        <div className="mt-12 grid min-w-0 gap-3 lg:grid-cols-12">
          {trajectory.map((card) => (
            <article
              key={card.id}
              className={`flex min-w-0 flex-col justify-between border border-chalk/8 bg-surface p-6 transition duration-300 hover:border-chalk/20 hover:bg-white/[0.03] md:p-8 ${card.span} ${
                card.id === "cefid" ? "min-h-[320px] bg-[radial-gradient(circle_at_top_right,rgba(225,29,72,0.14),transparent_42%)]" : ""
              } ${card.id === "tech" ? "md:flex-row md:items-end md:gap-10" : ""}`}
            >
              <div className={card.id === "tech" ? "max-w-3xl" : ""}>
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">{card.kicker}</p>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-mist">{card.index}</p>
                </div>
                <h3 className="mt-6 font-display text-3xl leading-snug font-medium tracking-[-0.02em] text-chalk md:text-4xl">
                  {card.title}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist md:text-[15px]">{card.text}</p>
                <p className="mt-6 font-mono text-[10px] tracking-[0.18em] text-chalk/70 uppercase">{card.note}</p>
              </div>
              <div className={`mt-8 ${card.id === "cefid" ? "self-end" : ""} ${card.id === "tech" ? "md:mt-0" : ""}`}>
                <Motif id={card.id} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
