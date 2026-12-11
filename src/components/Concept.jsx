import { motion, useReducedMotion } from "framer-motion";
import Magnetic from "./Magnetic";
import { pillars } from "../data/content";

export default function Concept() {
  const reduce = useReducedMotion();

  return (
    <section id="metodologia" className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">01 — O conceito</p>
            <h2 className="mt-4 font-display text-[clamp(1.7rem,4.4vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.02em] text-chalk sm:text-4xl md:text-5xl">
              Do ringue
              <br />
              à ciência
            </h2>
          </div>
          <div className="grid gap-8 lg:col-span-7 lg:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-infrared uppercase">Vivência no ringue</p>
              <p className="mt-3 text-[15px] leading-relaxed text-mist">
                O treino contínuo na Escola de Boxe Luvas de Ouro, em Florianópolis, informa o olhar: guarda, distância, o que o pé de trás ainda consegue pivotar quando o round aperta. A leitura nasce de quem está dentro da modalidade.
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-gold uppercase">Rigor acadêmico</p>
              <p className="mt-3 text-[15px] leading-relaxed text-mist">
                A formação no CEFID/UDESC organiza esse olhar com cinesiologia, fisiologia e reabilitação esportiva. O diferencial é fazer as duas linguagens conversarem — sem transformar vivência em achismo, nem artigo em slogan.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-14 max-w-3xl font-display text-2xl leading-snug font-medium tracking-[-0.015em] text-chalk md:text-3xl">
          O golpe não começa no punho. Começa no chão, passa pelo quadril e só então chega à luva.
        </p>

        <div className="mt-10 grid gap-3 lg:grid-cols-3">
          {pillars.map((pillar, index) => (
            <Magnetic key={pillar.index} className="h-full">
              <motion.article
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="group h-full border border-chalk/8 bg-surface p-6 transition duration-300 hover:border-chalk/20 hover:bg-white/[0.03] hover:backdrop-blur-sm md:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-4xl font-medium tracking-[-0.03em] text-infrared">{pillar.index}</span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-gold uppercase">{pillar.tag}</span>
                </div>
                <h3 className="mt-8 font-display text-2xl leading-snug font-medium tracking-[-0.015em] text-chalk">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-mist">{pillar.text}</p>
              </motion.article>
            </Magnetic>
          ))}
        </div>
      </div>
    </section>
  );
}
