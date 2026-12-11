import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import FigureSkeleton from "./FigureSkeleton";
import { joints } from "../data/figure";
import { zones } from "../data/content";

export default function BiomechMap() {
  const [activeId, setActiveId] = useState(zones[0].id);
  const reduce = useReducedMotion();
  const active = zones.find((zone) => zone.id === activeId) ?? zones[0];
  const chain = active.chain.map((name) => joints[name]);
  const chainPath = chain.map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`).join(" ");

  return (
    <section id="mapa" className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)] [background-image:linear-gradient(rgba(244,244,240,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(244,244,240,0.045)_1px,transparent_1px)] [background-size:56px_56px]" />

      <div className="relative mx-auto max-w-[1400px]">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">02 — Instrumento</p>
          <h2 className="mt-4 font-display text-[clamp(1.7rem,4.4vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.02em] text-chalk sm:text-4xl md:text-5xl">
            Mapa biomecânico
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist">
            Cinco zonas em que o boxe cobra a conta. Passe o cursor ou toque um ponto: a telemetria mostra a demanda mecânica, o risco principal e o foco preventivo.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 lg:hidden">
          {zones.map((zone) => {
            const selected = zone.id === active.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => setActiveId(zone.id)}
                aria-pressed={selected}
                className={`border px-3 py-2 text-left font-mono text-[10px] tracking-[0.14em] uppercase ${
                  selected ? "border-infrared bg-infrared/15 text-chalk" : "border-chalk/15 text-mist"
                }`}
              >
                {zone.index} {zone.title}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.85fr)]">
          <div className="border border-chalk/8 bg-surface/80 p-3 md:p-6">
            <div className="mb-3 flex items-center justify-between px-1">
              <p className="font-mono text-[10px] tracking-[0.2em] text-mist uppercase">Figura // guarda ortodoxa</p>
              <p className="font-mono text-[10px] tracking-[0.16em] text-gold uppercase">
                {active.index} / 05
              </p>
            </div>
            <FigureSkeleton>
              <motion.path
                d={chainPath}
                fill="none"
                stroke="#E11D48"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="6 8"
                animate={reduce ? undefined : { strokeDashoffset: [0, -28] }}
                transition={reduce ? undefined : { duration: 1.2, repeat: Infinity, ease: "linear" }}
              />
              {zones.map((zone) => {
                const [cx, cy] = joints[zone.joint];
                const selected = zone.id === active.id;
                return (
                  <g
                    key={zone.id}
                    role="button"
                    tabIndex={0}
                    aria-label={zone.title}
                    aria-pressed={selected}
                    className="cursor-pointer outline-none"
                    onMouseEnter={() => setActiveId(zone.id)}
                    onClick={() => setActiveId(zone.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActiveId(zone.id);
                      }
                    }}
                  >
                    <circle cx={cx} cy={cy} r="34" fill="transparent" />
                    {selected && (
                      <motion.circle
                        cx={cx}
                        cy={cy}
                        r="16"
                        fill="none"
                        stroke="#E11D48"
                        animate={reduce ? undefined : { r: [14, 28], opacity: [0.7, 0] }}
                        transition={reduce ? undefined : { duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={selected ? 7 : 4.5}
                      fill={selected ? "#E11D48" : "#F4F4F0"}
                      opacity={selected ? 1 : 0.45}
                    />
                    <text
                      x={cx + 14}
                      y={cy - 12}
                      fill={selected ? "#E11D48" : "#A1A1AA"}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="11"
                      letterSpacing="1"
                    >
                      {zone.index}
                    </text>
                  </g>
                );
              })}
            </FigureSkeleton>
          </div>

          <aside className="border border-chalk/8 bg-surface lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-chalk/8 px-5 py-4">
              <p className="font-mono text-[10px] tracking-[0.22em] text-gold uppercase">Telemetria clínica</p>
              <p className="font-mono text-[10px] tracking-[0.16em] text-mist uppercase">{active.tag}</p>
            </div>

            <div className="hidden border-b border-chalk/8 lg:grid">
              {zones.map((zone) => {
                const selected = zone.id === active.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveId(zone.id)}
                    onMouseEnter={() => setActiveId(zone.id)}
                    aria-pressed={selected}
                    className={`flex items-center gap-4 px-5 py-3 text-left transition ${
                      selected ? "bg-infrared/10 text-chalk" : "text-mist hover:bg-white/[0.03] hover:text-chalk"
                    }`}
                  >
                    <span className={`font-mono text-[11px] ${selected ? "text-infrared" : "text-gold"}`}>{zone.index}</span>
                    <span className="font-display text-sm font-medium tracking-[-0.01em]">{zone.title}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="px-5 py-6"
              >
                <h3 className="font-display text-3xl leading-snug font-medium tracking-[-0.02em] text-chalk">
                  {active.title}
                </h3>
                <dl className="mt-6 space-y-5">
                  <Telemetry label="Demanda mecânica no boxe" text={active.demand} />
                  <Telemetry label="Risco principal" text={active.risk} />
                  <Telemetry label="Foco preventivo" text={active.focus} />
                </dl>
                <div className="mt-8 flex gap-1.5" aria-hidden="true">
                  {zones.map((zone) => (
                    <span
                      key={zone.id}
                      className={`h-1 flex-1 ${zone.id === active.id ? "bg-infrared" : "bg-chalk/15"}`}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Telemetry({ label, text }) {
  return (
    <div>
      <dt className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">{label}</dt>
      <dd className="mt-2 text-sm leading-relaxed text-mist">{text}</dd>
    </div>
  );
}
