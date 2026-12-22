import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG } from '../config/siteConfig';
import { Reveal } from './Reveal';

interface FaqAndFooterProps {
  onOpenQuote: (context?: string) => void;
}

export function FaqAndFooter({ onOpenQuote }: FaqAndFooterProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Dúvidas Frequentes */}
      <section id="duvidas" className="bg-[#F5F5F5] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl">
                Dúvidas{' '}
                <span className="inline-block rounded-xl bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-2.5 py-0.5 text-[#141414]">
                  Frequentes
                </span>
              </h2>
              <p className="mt-2 text-sm text-[#525252]">
                Respostas rápidas sobre locação, montagem e suporte técnico.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuote('Seção Dúvidas')}
              className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-5 py-2.5 text-sm font-bold text-[#141414] transition hover:brightness-95"
            >
              Faça seu orçamento
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.question} delayMs={idx * 70}>
                  <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-black/5 transition">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-bold text-[#141414] sm:text-base">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#141414] rounded-full bg-gradient-to-r from-[#FFF04B] to-[#FFC700] p-0.5 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-black/5 px-5 py-4 text-sm leading-relaxed text-[#525252]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer Escuro */}
      <footer className="bg-[#141414] px-4 py-10 text-white sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 border-b border-white/10 pb-8 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3.5">
            <img
              src={SITE_CONFIG.logoUrl}
              alt={SITE_CONFIG.brandName}
              className="h-12 w-12 rounded-xl object-cover ring-1 ring-white/15"
            />
            <div>
              <p className="text-lg font-bold tracking-tight">{SITE_CONFIG.brandName}</p>
              <p className="mt-0.5 text-xs text-white/60">
                Locação exclusiva de Painéis de LED Indoor, Outdoor e Estruturas •{' '}
                {SITE_CONFIG.serviceArea}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote('Footer')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-6 py-3 text-sm font-bold text-[#141414] transition hover:brightness-95"
          >
            Faça seu orçamento
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mx-auto mt-6 flex max-w-6xl flex-col items-center justify-between gap-2 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. Todos os direitos reservados.</p>
          <p>
            Placeholders editáveis em{' '}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-white/80">
              src/config/siteConfig.ts
            </code>
          </p>
        </div>
      </footer>
    </>
  );
}
