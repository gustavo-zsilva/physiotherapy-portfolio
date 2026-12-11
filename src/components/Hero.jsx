import { motion, useReducedMotion } from "framer-motion";
import BoxerBlueprint from "./BoxerBlueprint";

const fade = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="topo" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[12%] right-0 h-[280px] w-[min(420px,70vw)] rounded-full bg-[radial-gradient(circle,rgba(200,169,106,0.09),transparent_68%)]" />
        <div className="absolute top-[46%] right-[8%] left-[6%] flex flex-col gap-16 opacity-[0.07]">
          <div className="h-px bg-chalk" />
          <div className="h-px bg-chalk" />
          <div className="h-px bg-chalk" />
        </div>
      </div>

      <div className="relative mx-auto grid w-full min-w-0 max-w-[1400px] items-center gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-6">
        <motion.div
          className="min-w-0 lg:col-span-7"
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.p variants={fade} className="flex flex-wrap gap-x-2 gap-y-1 font-mono text-[10px] tracking-[0.14em] text-gold uppercase sm:text-xs sm:tracking-[0.2em]">
            <span>Florianópolis, SC</span>
            <span className="text-mist">•</span>
            <span>CEFID/UDESC</span>
            <span className="text-mist">•</span>
            <span>Escola Luvas de Ouro</span>
          </motion.p>

          <motion.h1
            variants={fade}
            className="mt-5 max-w-full font-display text-[clamp(2.35rem,5.4vw,4.75rem)] leading-[1.08] font-medium tracking-[-0.02em] text-chalk"
          >
            A ciência
            <br />
            por trás
            <br />
            de cada
            <br />
            <span className="text-infrared">golpe.</span>
          </motion.h1>

          <motion.p variants={fade} className="mt-8 max-w-xl text-base leading-relaxed text-mist md:text-lg">
            Fisioterapia esportiva, prevenção de lesões e otimização da cadeia cinética para atletas e praticantes de boxe.
          </motion.p>

          <motion.div variants={fade} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="font-mono text-[11px] tracking-[0.16em] text-chalk/80 uppercase">
              Acadêmico de Fisioterapia · Biomecânica do combate
            </p>
            <a
              href="#mapa"
              className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase underline decoration-gold/40 underline-offset-4"
            >
              Abrir mapa biomecânico
            </a>
          </motion.div>
        </motion.div>

        <div className="mx-auto w-full min-w-0 max-w-[440px] lg:col-span-5 lg:mx-0 lg:max-w-none">
          <BoxerBlueprint />
        </div>
      </div>
    </section>
  );
}
