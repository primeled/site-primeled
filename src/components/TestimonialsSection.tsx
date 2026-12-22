import { useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Star } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { GoogleReviewsState } from '../hooks/useGoogleReviews';
import { Reveal } from './Reveal';

interface TestimonialsSectionProps {
  onOpenQuote: (context?: string) => void;
  googleData: GoogleReviewsState;
}

export function TestimonialsSection({ onOpenQuote, googleData }: TestimonialsSectionProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollReviews = (dir: 'prev' | 'next') => {
    if (!carouselRef.current) return;
    const step = 360;
    carouselRef.current.scrollBy({
      left: dir === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="avaliacoes" className="px-2 sm:px-4">
      <div className="mx-auto max-w-6xl rounded-[32px] bg-[#141414] px-5 py-12 text-white shadow-xl sm:rounded-[44px] sm:px-10 sm:py-16">
        {/* Centered Header */}
        <Reveal>
          <div className="mx-auto max-w-xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#FFE01B]">
            <Star className="h-3.5 w-3.5 fill-[#FFE01B] text-[#FFE01B]" />
            <span>
              {SITE_CONFIG.metrics.satisfactionLabel} • Nota {googleData.rating}
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Avaliações que comprovam nosso{' '}
            <span className="bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] bg-clip-text text-transparent">
              Resultado
            </span>
          </h2>
          <p className="mt-3 text-sm text-white/70">
            Depoimentos reais de organizadores, empresas e produtores que já alugaram painéis de
            LED com a Prime LED Eventos.
          </p>
          </div>
        </Reveal>

        {/* Horizontal Review Cards Carousel */}
        <div
          ref={carouselRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
        >
          {googleData.reviews.map((review) => (
            <article
              key={review.id}
              className="relative flex w-[88%] shrink-0 snap-start flex-col justify-between rounded-3xl bg-[#222222] p-6 ring-1 ring-white/10 sm:w-[48%] lg:w-[45%]"
            >
              <div>
                {/* Top Rating + Print Placeholder Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#FFE01B] text-[#FFE01B]"
                      />
                    ))}
                    <span className="ml-1 text-sm font-bold text-white">5.0</span>
                  </div>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#FFE01B]">
                    {review.printPlaceholderLabel}
                  </span>
                </div>

                {/* Quote Text */}
                <p className="mt-4 text-sm leading-relaxed text-white/85">
                  “{review.quote}”
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex items-center gap-3">
                  {review.avatarUrl && (
                    <img
                      src={review.avatarUrl}
                      alt={review.author}
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-full object-cover ring-1 ring-white/20"
                    />
                  )}
                  <div>
                    <p className="text-sm font-bold text-white">{review.author}</p>
                    <p className="text-xs text-white/55">{review.roleOrEvent}</p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#FFE01B]">
                      {review.sourceLabel}
                    </p>
                  </div>
                </div>
                <Quote className="h-8 w-8 text-white/15" />
              </div>
            </article>
          ))}
        </div>

        {/* Navigation Arrows + CTA */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollReviews('prev')}
              aria-label="Avaliação anterior"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollReviews('next')}
              aria-label="Próxima avaliação"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#FFF04B] to-[#FFC700] text-[#141414] transition hover:brightness-95"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote('Seção Avaliações')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-7 py-3.5 text-sm font-bold text-[#141414] shadow-lg transition hover:brightness-95"
          >
            Faça seu orçamento
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
