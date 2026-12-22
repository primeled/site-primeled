import { ArrowUpRight, Award, Star } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { GoogleReviewsState } from '../hooks/useGoogleReviews';
import { Reveal } from './Reveal';

interface WhyPrimeSectionProps {
  onOpenQuote: (context?: string) => void;
  googleData: GoogleReviewsState;
}

export function WhyPrimeSection({ onOpenQuote, googleData }: WhyPrimeSectionProps) {
  return (
    <section className="bg-[#F5F5F5] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Photo Placeholder over Orange Circle */}
          <Reveal direction="right" className="flex justify-center lg:col-span-5">
            <div className="relative flex h-[300px] w-[300px] items-center justify-center sm:h-[340px] sm:w-[340px]">
              {/* Yellow gradient backdrop circle */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-gradient-to-br from-[#FFF04B] via-[#FFE01B] to-[#FFC700]"
              />
              {/* Subtle dashed decorative ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-2 border-dashed border-[#141414]/25"
              />
              {/* Real Team / Event Photo */}
              <div className="relative z-10 h-[240px] w-[240px] overflow-hidden rounded-full border-4 border-white bg-[#141414] shadow-xl sm:h-[270px] sm:w-[270px]">
                <img
                  src={SITE_CONFIG.whyPrimeImageUrl}
                  alt="Equipe Prime LED Eventos operando painel de LED ao vivo"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </Reveal>

          {/* Right Column: Authority + Metrics + Google #1 Badge */}
          <Reveal direction="left" delayMs={100} className="text-center lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#141414] shadow-xs ring-1 ring-[#141414]/10">
              <Award className="h-4 w-4 text-[#FFE01B] fill-[#FFE01B]/30" />
              <span>{SITE_CONFIG.metrics.satisfactionLabel}</span>
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl">
              Por que a{' '}
              <span className="inline-block rounded-xl bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-2.5 py-0.5 text-[#141414]">
                Prime LED?
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#525252] sm:text-base mx-auto lg:mx-0">
              Em eventos ao vivo, não existe espaço para improviso. Entregamos painéis com alta
              taxa de atualização (sem flicker em câmeras), calibração de cor uniforme, montagem
              rigorosamente pontual e técnico dedicado durante toda a programação.
            </p>

            {/* Metrics Row */}
            <div className="mt-8 grid grid-cols-2 gap-6 sm:max-w-md mx-auto lg:mx-0">
              <div className="rounded-2xl bg-white p-4 shadow-xs ring-1 ring-black/5">
                <p className="text-2xl font-extrabold text-[#141414] sm:text-3xl">
                  {SITE_CONFIG.metrics.eventsDelivered}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#525252]">
                  Eventos realizados com sucesso
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow-xs ring-1 ring-black/5">
                <div className="flex items-center justify-center gap-1 lg:justify-start">
                  <span className="text-2xl font-extrabold text-[#141414] sm:text-3xl">
                    {googleData.rating}
                  </span>
                  <Star className="h-5 w-5 fill-[#FFE01B] text-[#FFC700]" />
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#525252]">
                  #1 no Google ({googleData.totalReviews})
                </p>
              </div>
            </div>

            {/* Objection-Crushing Guarantees */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 text-left sm:grid-cols-3">
              <div className="rounded-xl bg-white/80 px-3.5 py-2.5 text-xs font-semibold text-[#141414] ring-1 ring-black/5">
                <span className="mr-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r from-[#FFF04B] to-[#FFC700] text-[10px] font-bold text-[#141414]">✓</span> Sem flicker em câmeras
              </div>
              <div className="rounded-xl bg-white/80 px-3.5 py-2.5 text-xs font-semibold text-[#141414] ring-1 ring-black/5">
                <span className="mr-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r from-[#FFF04B] to-[#FFC700] text-[10px] font-bold text-[#141414]">✓</span> Módulos de backup no local
              </div>
              <div className="rounded-xl bg-white/80 px-3.5 py-2.5 text-xs font-semibold text-[#141414] ring-1 ring-black/5">
                <span className="mr-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r from-[#FFF04B] to-[#FFC700] text-[10px] font-bold text-[#141414]">✓</span> Montagem antes do prazo
              </div>
            </div>

            {/* Outline CTA Button */}
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenQuote('Seção Por que a Prime LED')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#141414] bg-transparent px-7 py-3 text-sm font-bold text-[#141414] transition hover:bg-[#141414] hover:text-white"
              >
                Faça seu orçamento
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
