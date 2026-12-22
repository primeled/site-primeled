import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS } from '../config/siteConfig';
import { Reveal } from './Reveal';

interface ProcessTimelineProps {
  onOpenQuote: (context?: string) => void;
}

export function ProcessTimeline({ onOpenQuote }: ProcessTimelineProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const total = rect.height + viewH * 0.3;
      const current = viewH * 0.75 - rect.top;
      const pct = Math.min(100, Math.max(0, (current / total) * 100));
      setLineProgress(pct);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl">
              Como{' '}
              <span className="inline-block rounded-xl bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-2.5 py-0.5 text-[#141414]">
                Funciona
              </span>
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#525252]">
              Do primeiro contato até a desmontagem final: processo simples, transparente e sem
              imprevistos.
            </p>
          </div>
        </Reveal>

        {/* Timeline matching "My Work Experience" 1:1 with scroll-linked yellow progress */}
        <div className="relative mt-12 space-y-10 md:space-y-12">
          {/* Vertical dashed base line on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-4 hidden w-px border-l-2 border-dashed border-[#141414]/20 md:left-1/2 md:block md:-translate-x-1/2"
          />
          {/* Scroll-linked yellow gradient fill line */}
          <div
            aria-hidden="true"
            style={{ height: `${lineProgress}%` }}
            className="absolute top-3 left-4 hidden w-[3px] rounded-full bg-gradient-to-b from-[#FFF04B] via-[#FFE01B] to-[#FFC700] transition-[height] duration-150 ease-out md:left-1/2 md:block md:-translate-x-1/2"
          />

          {PROCESS_STEPS.map((item, idx) => {
            const isOrange = item.accent === 'orange';
            return (
              <Reveal key={item.step} delayMs={idx * 90}>
                <div className="relative grid grid-cols-1 items-start gap-3 md:grid-cols-12 md:items-center md:gap-8">
                  {/* Left Side: Step & Title */}
                  <div className="pl-10 md:col-span-5 md:pl-0 md:text-right">
                    <span className="inline-block rounded-full bg-gradient-to-r from-[#FFF04B]/40 to-[#FFC700]/40 px-2.5 py-0.5 text-xs font-bold tracking-wider uppercase text-[#141414]">
                      Etapa {item.step} • {item.timing}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-[#141414] sm:text-xl">
                      {item.title}
                    </h3>
                  </div>

                  {/* Center Node */}
                  <div className="absolute top-1 left-0 flex items-center justify-center md:static md:col-span-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-dashed border-[#141414]/40 bg-white p-1">
                      <span
                        className={`h-4 w-4 rounded-full ${
                          isOrange
                            ? 'bg-gradient-to-br from-[#FFF04B] to-[#FFC700]'
                            : 'bg-[#141414]'
                        }`}
                      />
                    </span>
                  </div>

                  {/* Right Side: Description */}
                  <div className="pl-10 md:col-span-5 md:pl-0">
                    <p className="text-sm leading-relaxed text-[#525252]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenQuote('Seção Como Funciona')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-7 py-3.5 text-sm font-bold text-[#141414] shadow-md transition hover:brightness-95"
          >
            Faça seu orçamento
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
