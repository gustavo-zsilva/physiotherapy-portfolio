import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import Funnel from "../components/Funnel";
import { FaqList, GuardCheck, WatchList } from "../components/PostInteractives";
import { getPost, posts, readingMinutes } from "../data/blog";

const dateFormat = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric" });

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!post) return undefined;
    const onScroll = () => {
      const article = document.getElementById("artigo");
      if (!article) return;
      const start = article.offsetTop - 80;
      const height = article.offsetHeight - window.innerHeight * 0.4;
      const value = Math.min(1, Math.max(0, (window.scrollY - start) / height));
      setProgress(value);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [post]);

  const jsonLd = useMemo(() => {
    if (!post || typeof window === "undefined") return null;
    const origin = window.location.origin;
    const url = `${origin}/blog/${post.slug}`;
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.published,
          dateModified: post.updated,
          inLanguage: "pt-BR",
          mainEntityOfPage: url,
          author: {
            "@type": "Person",
            name: "Gustavo Zonta",
            affiliation: "CEFID/UDESC",
          },
          keywords: post.topic,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: origin },
            { "@type": "ListItem", position: 2, name: "Caderno", item: `${origin}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: url },
          ],
        },
        {
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        },
      ],
    };
  }, [post]);

  if (!post) {
    return (
      <article className="px-5 pt-32 pb-24">
        <Seo title="Texto não encontrado | Gustavo Zonta" description="Este endereço não corresponde a um artigo do caderno." path={`/blog/${slug}`} noindex />
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl leading-snug font-medium tracking-[-0.02em] text-chalk">Texto não encontrado</h1>
          <Link to="/blog" className="mt-6 inline-flex font-mono text-[11px] tracking-[0.18em] text-gold uppercase">
            Voltar ao caderno
          </Link>
        </div>
      </article>
    );
  }

  const related = post.related.map((item) => posts.find((entry) => entry.slug === item)).filter(Boolean);
  const minutes = readingMinutes(post);

  return (
    <article className="px-5 pt-28 pb-24 md:px-8">
      <Seo title={post.seoTitle} description={post.description} path={`/blog/${post.slug}`} type="article" jsonLd={jsonLd} />
      <div className="fixed inset-x-0 top-16 z-30 h-px bg-chalk/10 md:top-[4.5rem]" aria-hidden="true">
        <div className="h-full w-full origin-left bg-infrared" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-[10px] tracking-[0.18em] text-mist uppercase">Neste texto</p>
          <nav className="mt-3 hidden lg:block" aria-label="Seções do artigo">
            {post.sections.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="mt-2 block text-sm leading-snug text-mist hover:text-chalk">
                {section.heading}
              </a>
            ))}
          </nav>
          <details className="mt-3 border border-chalk/10 px-4 py-3 lg:hidden">
            <summary className="cursor-pointer font-mono text-[10px] tracking-[0.16em] text-gold uppercase">Abrir seções</summary>
            <nav className="mt-3 grid gap-2" aria-label="Seções do artigo">
              {post.sections.map((section) => (
                <a key={section.id} href={`#${section.id}`} className="text-sm text-mist">
                  {section.heading}
                </a>
              ))}
            </nav>
          </details>
        </aside>

        <div id="artigo" className="min-w-0">
          <nav aria-label="Trilha" className="font-mono text-[10px] tracking-[0.16em] text-mist uppercase">
            <Link to="/" className="hover:text-chalk">Início</Link>
            <span> · </span>
            <Link to="/blog" className="hover:text-chalk">Caderno</Link>
            <span> · </span>
            <span className="text-gold">{post.topic}</span>
          </nav>
          <h1 className="mt-4 font-display text-[clamp(1.9rem,4vw,3.25rem)] leading-[1.12] font-medium tracking-[-0.02em] text-chalk">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-chalk/90">{post.lede}</p>
          <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-mist uppercase">
            <time dateTime={post.published}>{dateFormat.format(new Date(`${post.published}T12:00:00`))}</time>
            <span> · {minutes} min · Gustavo Zonta</span>
          </p>

          <div className="mt-10 space-y-10">
            {post.sections.map((section, index) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="font-display text-2xl leading-snug font-medium tracking-[-0.02em] text-chalk md:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-mist">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                </div>
                {section.seeAlso && (
                  <p className="mt-4 text-sm text-mist">
                    No caderno:{" "}
                    <Link to={`/blog/${section.seeAlso.slug}`} className="text-gold underline decoration-gold/40 underline-offset-4">
                      {section.seeAlso.label}.
                    </Link>
                  </p>
                )}
                {index === 1 && (
                  <div className="mt-8">
                    <Funnel articleTitle={post.title} compact />
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 grid gap-4">
            <GuardCheck check={post.check} />
            <WatchList items={post.watch} articleTitle={post.title} />
          </div>

          <div className="mt-12">
            <FaqList faqs={post.faqs} />
          </div>

          <div className="mt-12">
            <Funnel articleTitle={post.title} />
          </div>

          <section className="mt-12" aria-labelledby="relacionados">
            <h2 id="relacionados" className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
              Continuar a leitura
            </h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {related.map((item) => (
                <Link key={item.slug} to={`/blog/${item.slug}`} className="border border-chalk/10 p-5 transition hover:border-chalk/30">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-mist uppercase">{item.topic}</p>
                  <p className="mt-3 font-display text-xl leading-snug font-medium tracking-[-0.015em] text-chalk">{item.title}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
