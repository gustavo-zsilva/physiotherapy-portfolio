import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { contact } from "../data/content";

function InstagramIcon({ size = 18, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

const links = [
  { href: contact.whatsapp, label: "WhatsApp", value: contact.phoneLabel, icon: MessageCircle },
  { href: contact.instagram, label: "Instagram", value: contact.instagramLabel, icon: InstagramIcon },
  { href: contact.email, label: "E-mail", value: contact.emailLabel, icon: Mail },
];

export default function Footer() {
  return (
    <footer id="contato" className="border-t border-chalk/10 px-5 pt-20 pb-8 md:px-8 md:pt-28">
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">05 — Contato</p>
        <h2 className="mt-5 max-w-4xl font-display text-[clamp(1.7rem,4.2vw,3.5rem)] leading-[1.12] font-medium tracking-[-0.02em] text-chalk">
          Pronto para elevar sua performance e longevidade no boxe?
        </h2>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-mist md:text-base">
          Conversas sobre biomecânica do combate, leitura de movimento e projetos em Florianópolis. Portfólio acadêmico — sem atendimento clínico autônomo.
        </p>

        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {links.map((link) => {
            const Icon = link.icon;
            const external = link.href.startsWith("http");
            return (
              <a
                key={link.label}
                href={link.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="group flex items-center justify-between gap-4 border border-chalk/10 bg-surface px-5 py-5 transition hover:border-infrared/70 hover:bg-white/[0.03]"
              >
                <span className="flex items-center gap-4">
                  <Icon size={18} className="text-gold" aria-hidden="true" />
                  <span>
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-mist uppercase">{link.label}</span>
                    <span className="mt-1 block text-sm text-chalk">{link.value}</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="text-chalk transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-chalk/10 pt-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-sm font-medium tracking-[-0.01em] text-chalk">
              Gustavo Zonta <span className="text-mist">//</span> <span className="text-gold">Boxing Physio Lab</span>
            </p>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-mist">
              Acadêmico de Fisioterapia no CEFID/UDESC. Pesquisador em formação em biomecânica do combate. Praticante na Escola de Boxe Luvas de Ouro, Florianópolis, SC.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <Link to="/blog" className="font-mono text-[10px] tracking-[0.16em] text-gold uppercase">
              Caderno de biomecânica
            </Link>
            <p className="font-mono text-[10px] tracking-[0.16em] text-mist uppercase">© {new Date().getFullYear()}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
