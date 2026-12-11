import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Seo from "./components/Seo";

const BlogIndex = lazy(() => import("./pages/BlogIndex"));
const BlogPost = lazy(() => import("./pages/BlogPost"));

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function NotFound() {
  return (
    <article className="px-5 pt-32 pb-24">
      <Seo title="Página não encontrada | Gustavo Zonta" description="Este endereço não faz parte do Boxing Physio Lab." path="/404" noindex />
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl leading-snug font-medium tracking-[-0.02em] text-chalk">Página não encontrada</h1>
        <a href="/" className="mt-6 inline-flex font-mono text-[11px] tracking-[0.18em] text-gold uppercase">
          Voltar ao início
        </a>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-obsidian text-chalk">
      <div className="noise" aria-hidden="true" />
      <ScrollManager />
      <Navbar />
      <main>
        <Suspense fallback={<p className="px-5 pt-32 font-mono text-[11px] tracking-[0.18em] text-mist uppercase">Carregando o caderno</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}