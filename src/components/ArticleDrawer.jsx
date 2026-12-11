import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

export default function ArticleDrawer({ article, onClose }) {
  const reduce = useReducedMotion();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!article) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <>
          <motion.button
            type="button"
            aria-label="Fechar artigo"
            className="fixed inset-0 z-[90] bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-title"
            className="fixed top-0 right-0 z-[95] flex h-[100svh] w-full max-w-[640px] flex-col overflow-y-auto border-l border-chalk/10 bg-[#0c0c0f]"
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-chalk/10 bg-[#0c0c0f]/90 px-6 py-4 backdrop-blur-md">
              <p className="font-mono text-[10px] tracking-[0.22em] text-gold uppercase">
                Artigo {article.index} · {article.kicker}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center border border-chalk/15 text-chalk"
                aria-label="Fechar"
              >
                <X size={16} />
              </button>
            </div>
            <div className="px-6 py-8 md:px-10">
              <h2 id="article-title" className="font-display text-4xl leading-snug font-medium tracking-[-0.02em] text-chalk">
                {article.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-chalk/90">{article.lede}</p>
              <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-mist">
                {article.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-10 border border-gold/30 bg-gold/5 p-5">
                <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">Leitura de campo</p>
                <p className="mt-3 text-sm leading-relaxed text-chalk">{article.takeaway}</p>
              </div>
              <p className="mt-8 font-mono text-[10px] tracking-[0.14em] text-mist uppercase">
                Nota educativa · não substitui avaliação fisioterapêutica
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
