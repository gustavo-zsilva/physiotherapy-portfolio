import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import Concept from "../components/Concept";
import BiomechMap from "../components/BiomechMap";
import Trajectory from "../components/Trajectory";
import Journal from "../components/Journal";

const homeLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Gustavo Zonta — Boxing Physio Lab",
      inLanguage: "pt-BR",
      description:
        "Biomecânica aplicada ao boxe, prevenção de lesões e cadeia cinética. Caderno de fisioterapia no boxe por Gustavo Zonta, acadêmico no CEFID/UDESC.",
    },
    {
      "@type": "Person",
      name: "Gustavo Zonta",
      jobTitle: "Acadêmico de Fisioterapia",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "CEFID/UDESC",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Florianópolis",
        addressRegion: "SC",
        addressCountry: "BR",
      },
    },
  ],
};

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;
    const timer = window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <Seo
        title="Gustavo Zonta — Fisioterapia e biomecânica no boxe"
        description="Acadêmico de Fisioterapia no CEFID/UDESC. Biomecânica aplicada ao boxe, prevenção de lesões e cadeia cinética para quem treina em Florianópolis."
        path="/"
        jsonLd={homeLd}
      />
      <Hero />
      <Concept />
      <BiomechMap />
      <Trajectory />
      <Journal />
    </>
  );
}
