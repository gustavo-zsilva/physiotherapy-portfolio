import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import Funnel from "../components/Funnel";
import { posts, readingMinutes, topics } from "../data/blog";

const dateFormat = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", year: "numeric" });

export default function BlogIndex() {
  const [topic, setTopic] = useState("Todos");
  const visible = topic === "Todos" ? posts : posts.filter((post) => post.topic === topic);
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const rest = visible.filter((post) => topic !== "Todos" || post.slug !== featured.slug);

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "Caderno de biomecânica do boxe",
      inLanguage: "pt-BR",
      description:
        "Artigos sobre fisioterapia no boxe: jab, cruzado, punho, footwork, quadril, pescoço e retorno ao ringue.",
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        datePublished: post.published,
        dateModified: post.updated,
        url: `${typeof window !== "undefined" ? window.location.origin : ""}/blog/${post.slug}`,
      })),
    }),
    [],
  );

  return (
    <article className="px-5 pt-28 pb-24 md:px-8">
      <Seo
        title="Caderno de fisioterapia no boxe | Gustavo Zonta"
        description="Dez artigos sobre fisioterapia no boxe: ombro no jab, cadeia do cruzado, punho, footwork, quadril, pescoço e retorno ao ringue. Leitura técnica, sem promessa clínica."
        path="/blog"
        type="website"
        jsonLd={jsonLd}
      />
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-[11px] tracking-[0.22em] text-gold uppercase">Caderno · Florianópolis</p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.05rem,4.6vw,3.75rem)] leading-[1.1] font-medium tracking-[-0.02em] text-chalk">
          Fisioterapia no boxe, explicada no gesto
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist">
          Dez leituras sobre o que o boxe cobra do ombro, do punho, do pé, do quadril e do retorno ao ringue. Texto de estudo para quem treina. Não é prescrição nem consulta.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar artigos">
          {["Todos", ...topics].map((item) => {
            const active = item === topic;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setTopic(item)}
                className={`border px-3 py-2 font-mono text-[10px] tracking-[0.16em] uppercase ${
                  active ? "border-infrared bg-infrared/15 text-chalk" : "border-chalk/15 text-mist hover:text-chalk"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {topic === "Todos" && (
          <Link
            to={`/blog/${featured.slug}`}
            className="mt-10 grid border border-chalk/10 bg-surface transition hover:border-chalk/25 lg:grid-cols-[1.3fr_0.7fr]"
          >
            <div className="p-6 md:p-10">
              <p className="font-mono text-[10px] tracking-[0.2em] text-infrared uppercase">Em destaque · {featured.topic}</p>
              <h2 className="mt-4 font-display text-3xl leading-snug font-medium tracking-[-0.02em] text-chalk md:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist md:text-base">{featured.lede}</p>
            </div>
            <div className="flex items-end justify-between border-t border-chalk/10 p-6 md:p-10 lg:border-t-0 lg:border-l">
              <p className="font-mono text-[10px] tracking-[0.16em] text-mist uppercase">
                {dateFormat.format(new Date(`${featured.published}T12:00:00`))}
                <span className="mt-2 block text-gold">{readingMinutes(featured)} min</span>
              </p>
              <span className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase">Ler artigo →</span>
            </div>
          </Link>
        )}

        <div className="mt-3 divide-y divide-chalk/10 border border-chalk/10">
          {rest.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="group grid gap-3 px-5 py-6 transition hover:bg-white/[0.03] md:grid-cols-[140px_1fr_auto] md:items-center md:px-7">
              <p className="font-mono text-[10px] tracking-[0.18em] text-gold uppercase">{post.topic}</p>
              <div>
                <h2 className="font-display text-2xl leading-snug font-medium tracking-[-0.015em] text-chalk">{post.title}</h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist">{post.lede}</p>
              </div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-mist uppercase group-hover:text-chalk">
                {readingMinutes(post)} min
              </p>
            </Link>
          ))}
          {rest.length === 0 && topic !== "Todos" && visible.length === 0 && (
            <p className="px-5 py-8 text-sm text-mist">Nenhum texto neste tema.</p>
          )}
        </div>

        <div className="mt-10">
          <Funnel />
        </div>
      </div>
    </article>
  );
}
