import { useEffect, useState } from 'react';
import { ArrowUpRight, Quote, Star } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { GoogleReviewsState } from '../hooks/useGoogleReviews';
import { Reveal } from './Reveal';

interface HeroProps {
  onOpenQuote: (context?: string) => void;
  googleData: GoogleReviewsState;
}

export function Hero({ onOpenQuote, googleData }: HeroProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const onScroll = () => setScrollY(Math.min(window.scrollY, 400));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const parallaxOffset = scrollY * 0.08;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-white pt-28 pb-12 sm:pt-32 lg:pb-0"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Badge + Live Availability Pill */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <div className="relative inline-flex items-center gap-2 rounded-full border border-[#141414]/20 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-[#141414] shadow-xs">
            <span>Locação de Painéis de LED</span>
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#FFF04B] to-[#FFC700]" />
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            <span>Agenda aberta • Resposta em 5 min</span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="mx-auto mt-5 max-w-3xl text-center">
          <h1 className="text-3xl leading-[1.12] font-extrabold tracking-tight text-[#141414] sm:text-5xl lg:text-[56px]">
            Painéis de LED de{' '}
            <span className="inline-block rounded-xl bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-3 py-0.5 text-[#141414]">
              Alto Impacto
            </span>{' '}
            para o seu Evento
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#525252] sm:text-base">
            Locação de painéis Indoor e Outdoor em <strong>todo o estado do Rio de Janeiro</strong>{' '}
            com montagem pontual, brilho impecável e suporte técnico completo.
          </p>
        </div>

        {/* 3-Column Hero Body matching UI Reference */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Real Testimonial Snippet + Volume */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-3 lg:items-start lg:text-left lg:pb-14">
            <Quote className="h-7 w-7 fill-[#141414] text-[#141414]" />
            <p className="mt-3 text-sm leading-relaxed font-medium text-[#404040]">
              “Ótimo atendimento, bom preço, responsáveis, ótima qualidade. Voltarei a fechar mais
              vezes. Recomendo.”
            </p>
            <p className="mt-1.5 text-xs font-semibold text-[#525252]">
              — Juliana Mesquita • Google 5.0 ★
            </p>
            <div className="mt-6">
              <p className="text-3xl font-extrabold tracking-tight text-[#141414]">
                {SITE_CONFIG.metrics.eventsDelivered}
              </p>
              <p className="text-xs font-medium text-[#525252]">Eventos Realizados</p>
            </div>
          </div>

          {/* Center Column: Orange Semicircle + LED Panel Visual + Dual Pill CTAs */}
          <div className="order-1 relative flex flex-col items-center justify-end lg:order-2 lg:col-span-6">
            {/* Decorative Orange Semicircle with subtle scroll parallax */}
            <div className="relative flex w-full max-w-[460px] flex-col items-center pt-6">
              <div
                aria-hidden="true"
                style={{ transform: `translate(-50%, ${parallaxOffset * 0.45}px)` }}
                className="absolute bottom-0 left-1/2 h-[220px] w-[94%] rounded-t-full bg-gradient-to-b from-[#FFF04B] via-[#FFE01B] to-[#FFC700] transition-transform duration-75 ease-out sm:h-[260px]"
              />

              {/* Real Hero LED Event Photo */}
              <Reveal direction="scale" delayMs={100} className="relative z-10 w-[88%]">
                <div
                  style={{ transform: `translateY(${-parallaxOffset * 0.3}px)` }}
                  className="h-[260px] w-full overflow-hidden rounded-t-3xl border-2 border-white/70 bg-[#141414] shadow-2xl transition-transform duration-75 ease-out sm:h-[310px]"
                >
                  <img
                    src={SITE_CONFIG.heroImageUrl}
                    alt="Painel de LED Outdoor Prime LED Eventos sob luz solar"
                    className="h-full w-full object-cover object-[55%_48%]"
                  />
                </div>
              </Reveal>

              {/* Dual Floating Pill CTAs at the bottom of the semicircle */}
              <div className="relative z-20 -mt-7 mb-4 flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/25 p-1.5 backdrop-blur-md ring-1 ring-white/40 sm:mb-6">
                <button
                  type="button"
                  onClick={() => onOpenQuote('Hero Principal')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-5 py-2.5 text-sm font-bold text-[#141414] shadow-lg transition hover:brightness-95"
                >
                  Faça seu orçamento
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href="#portfolio"
                  className="inline-flex items-center rounded-full border border-white/70 bg-white/95 px-5 py-2.5 text-sm font-semibold text-[#141414] transition hover:bg-white"
                >
                  Ver portfólio
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: 5 Stars + #1 on Google */}
          <div className="order-3 flex flex-col items-center text-center lg:col-span-3 lg:items-end lg:text-right lg:pb-14">
            <div className="flex items-center gap-1" aria-label="5 estrelas no Google">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-5 w-5 fill-[#FFE01B] text-[#FFC700]"
                />
              ))}
            </div>
            <p className="mt-2 text-2xl font-extrabold tracking-tight text-[#141414] sm:text-3xl">
              #1 no Google
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[#525252]">
              Nota {googleData.rating} • {googleData.totalReviews}{' '}
              {googleData.isLive ? 'avaliações' : ''}
            </p>
            <a
              href={googleData.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center rounded-full bg-gradient-to-r from-[#FFF04B]/45 to-[#FFC700]/45 px-3 py-1 text-xs font-bold text-[#141414] transition hover:from-[#FFF04B] hover:to-[#FFC700]"
            >
              Ver no Google Maps ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
