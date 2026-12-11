import { Link } from "react-router-dom";
import { posts, readingMinutes } from "../data/blog";

const preview = posts.slice(0, 3);

export default function Journal() {
  return (
    <section id="estudos" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">04 — Caderno</p>
            <h2 className="mt-4 font-display text-[clamp(1.7rem,4.4vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.02em] text-chalk sm:text-4xl md:text-5xl">
              Caderno de
              <br />
              biomecânica
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-mist">
            Dez artigos sobre fisioterapia no boxe. Leitura de gesto, com caminho para conversar sobre o que o vídeo mostrar. Não é prescrição clínica.
          </p>
        </div>

        <div className="mt-12 grid gap-3 lg:grid-cols-3">
          {preview.map((article, index) => (
            <Link
              key={article.slug}
              to={`/blog/${article.slug}`}
              className="group flex h-full flex-col border border-chalk/8 bg-surface p-6 transition duration-300 hover:border-chalk/20 hover:bg-white/[0.03] md:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">Artigo 0{index + 1}</span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-mist uppercase">{article.topic}</span>
              </div>
              <h3 className="mt-8 font-display text-[1.65rem] leading-snug font-medium tracking-[-0.015em] text-chalk">
                {article.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-mist">{article.lede}</p>
              <span className="mt-8 font-mono text-[11px] tracking-[0.18em] text-infrared uppercase">
                Ler artigo · {readingMinutes(article)} min
                <span className="inline-block transition-transform group-hover:translate-x-1"> →</span>
              </span>
            </Link>
          ))}
        </div>

        <Link
          to="/blog"
          className="mt-6 inline-flex border border-chalk/15 px-4 py-3 font-mono text-[11px] tracking-[0.18em] text-chalk uppercase transition hover:border-gold hover:text-gold"
        >
          Ver os 10 artigos
        </Link>
      </div>
    </section>
  );
}