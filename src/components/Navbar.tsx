import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface NavbarProps {
  onOpenQuote: (context?: string) => void;
}

const LEFT_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Avaliações', href: '#avaliacoes' },
];

const RIGHT_LINKS = [
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#inicio');

  useEffect(() => {
    const sectionIds = ['inicio', 'servicos', 'portfolio', 'avaliacoes', 'duvidas'];
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(`#${sectionIds[i]}`);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 z-50 px-3 transition-all duration-300 sm:px-6 ${
        scrolled ? 'top-2.5' : 'top-4'
      }`}
    >
      <nav
        aria-label="Navegação principal"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full bg-[#141414]/95 px-3 text-white backdrop-blur-md ring-1 ring-white/10 transition-all duration-300 ${
          scrolled
            ? 'py-1.5 shadow-[0_16px_40px_rgba(20,20,20,0.34)]'
            : 'py-2 shadow-[0_12px_32px_rgba(20,20,20,0.22)]'
        }`}
      >
        {/* Desktop Left Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {LEFT_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeSection === item.href
                  ? 'bg-white/10 text-[#FFE01B]'
                  : 'text-white/85 hover:bg-white/10 hover:text-[#FFE01B]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Central Logo Oficial */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 px-2 py-1 text-left"
        >
          <img
            src={SITE_CONFIG.logoUrl}
            alt="Prime LED Eventos"
            className="h-9 w-9 rounded-full object-cover ring-2 ring-[#FFE01B]"
          />
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-white">
              Prime LED
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#FFE01B]">
              Eventos
            </span>
          </div>
        </a>

        {/* Desktop Right Links + CTA */}
        <div className="hidden items-center gap-1 lg:flex">
          {RIGHT_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeSection === item.href
                  ? 'bg-white/10 text-[#FFE01B]'
                  : 'text-white/85 hover:bg-white/10 hover:text-[#FFE01B]'
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => onOpenQuote('Navbar Fixa')}
            className="ml-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-5 py-2.5 text-sm font-bold text-[#141414] transition hover:brightness-95"
          >
            Faça seu orçamento
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => onOpenQuote('Navbar Mobile')}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-3.5 py-2 text-xs font-bold text-[#141414] transition hover:brightness-95"
          >
            Faça seu orçamento
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-3xl bg-[#141414] p-4 text-white shadow-2xl ring-1 ring-white/10 lg:hidden">
          <div className="flex flex-col gap-1">
            {[...LEFT_LINKS, ...RIGHT_LINKS].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-[#FFE01B]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
