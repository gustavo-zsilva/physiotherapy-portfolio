import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { nav } from "../data/content";

function NavItem({ href, className, onClick, children }) {
  if (href.includes("#")) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors ${
        scrolled || open ? "border-chalk/10 bg-obsidian/80 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 md:h-[4.5rem] md:px-8">
        <Link to="/" onClick={() => setOpen(false)} className="min-w-0 font-display text-[13px] font-medium tracking-[-0.01em] text-chalk md:text-sm">
          Gustavo Zonta
          <span className="hidden sm:inline">
            <span className="text-mist"> // </span>
            <span className="text-gold">Boxing Physio Lab</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Seções">
          {nav.map((item) => (
            <NavItem
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] tracking-[0.18em] text-mist uppercase transition-colors hover:text-chalk"
            >
              {item.label}
            </NavItem>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contato"
            className="hidden border border-infrared/70 px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-chalk uppercase shadow-[0_0_24px_rgba(225,29,72,0.18)] transition hover:bg-infrared hover:text-chalk sm:inline-flex"
          >
            Iniciar Contato
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-chalk/15 text-chalk lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-chalk/10 bg-obsidian px-5 py-6 lg:hidden" aria-label="Seções">
          <div className="flex flex-col gap-5">
            {nav.map((item) => (
              <NavItem
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl font-medium tracking-[-0.02em] text-chalk"
              >
                {item.label}
              </NavItem>
            ))}
            <a
              href="#contato"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-fit border border-infrared px-4 py-3 font-mono text-[11px] tracking-[0.18em] text-chalk uppercase"
            >
              Iniciar Contato
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
