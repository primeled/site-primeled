import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES } from '../config/siteConfig';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onOpenQuote: (context?: string) => void;
}

export function ServicesSection({ onOpenQuote }: ServicesSectionProps) {
  return (
    <section id="servicos" className="px-2 sm:px-4">
      <div className="mx-auto max-w-6xl rounded-[32px] bg-[#141414] px-5 py-12 text-white shadow-xl sm:rounded-[44px] sm:px-10 sm:py-16">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Nossos{' '}
                <span className="bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] bg-clip-text text-transparent">
                  Serviços
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/70">
              Soluções completas em painéis de LED de alta resolução e estruturas para transformar
              palcos, stands e celebrações em experiências memoráveis.
            </p>
          </div>
        </Reveal>

        {/* 3 Service Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service, index) => {
            const isFeatured = Boolean(service.featured);
            return (
              <Reveal key={service.id} delayMs={index * 110} className="flex">
                <div
                  onClick={() => onOpenQuote(`Serviço: ${service.title}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenQuote(`Serviço: ${service.title}`);
                    }
                  }}
                  className={`group relative flex w-full cursor-pointer flex-col justify-between rounded-[28px] p-5 transition duration-300 hover:-translate-y-1 ${
                    isFeatured
                      ? 'bg-gradient-to-br from-[#FFF04B] via-[#FFE01B] to-[#FFC700] text-[#141414] shadow-[0_20px_40px_rgba(255,224,27,0.24)]'
                      : 'bg-[#1E1E1E] text-white ring-1 ring-white/10 hover:ring-[#FFE01B]/70'
                  }`}
                >
                {/* Card Top Title & Subtitle */}
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{service.title}</h3>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      isFeatured ? 'text-[#141414]/80' : 'text-white/60'
                    }`}
                  >
                    {service.subtitle}
                  </p>
                  <div
                    className={`my-4 h-px w-full ${
                      isFeatured ? 'bg-[#141414]/20' : 'bg-white/10'
                    }`}
                  />
                  <p
                    className={`text-xs leading-relaxed ${
                      isFeatured ? 'text-[#141414]/90' : 'text-white/75'
                    }`}
                  >
                    {service.description}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {service.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2 text-xs font-medium">
                        <Check
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isFeatured ? 'text-[#141414]' : 'text-[#FFE01B]'
                          }`}
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stacked Layered Preview Frame (1:1 with reference UI) */}
                <div className="relative mt-6 pt-4">
                  {/* Back stacked layers */}
                  <div
                    aria-hidden="true"
                    className={`mx-auto h-3 w-[82%] rounded-t-2xl ${
                      isFeatured ? 'bg-[#141414]/15' : 'bg-white/10'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`mx-auto h-3 w-[91%] rounded-t-2xl ${
                      isFeatured ? 'bg-[#141414]/25' : 'bg-white/15'
                    }`}
                  />
                  {/* Main preview container */}
                  <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-[#111111] ring-1 ring-white/15">
                    {service.imageUrl && (
                      <img
                        src={service.imageUrl}
                        alt={service.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                    />

                    {/* Circular Diagonal Arrow Button */}
                    <span
                      className={`absolute right-3 bottom-3 flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition group-hover:scale-105 ${
                        isFeatured
                          ? 'bg-[#141414] text-[#FFE01B]'
                          : 'bg-gradient-to-r from-[#FFF04B] to-[#FFC700] text-[#141414]'
                      }`}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom CTA inside dark block */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenQuote('Seção Nossos Serviços')}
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
