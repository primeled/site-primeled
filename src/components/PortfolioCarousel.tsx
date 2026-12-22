import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_ITEMS, type PortfolioCategory } from '../config/siteConfig';
import { Reveal } from './Reveal';

interface PortfolioCarouselProps {
  onOpenQuote: (context?: string) => void;
}

const CATEGORIES: PortfolioCategory[] = ['Todos', 'Corporativo', 'Casamento', 'Show', 'Feira'];

export function PortfolioCarousel({ onOpenQuote }: PortfolioCarouselProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('Todos');
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredItems =
    selectedCategory === 'Todos'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const currentItem = filteredItems[activeIndex] ?? filteredItems[0];

  const scrollByCard = (direction: 'prev' | 'next') => {
    const nextIdx =
      direction === 'next'
        ? (activeIndex + 1) % filteredItems.length
        : (activeIndex - 1 + filteredItems.length) % filteredItems.length;
    setActiveIndex(nextIdx);

    if (trackRef.current) {
      const cardWidth = 360;
      trackRef.current.scrollBy({
        left: direction === 'next' ? cardWidth : -cardWidth,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="portfolio" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl">
              Portfólio de{' '}
              <span className="inline-block rounded-xl bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-2.5 py-0.5 text-[#141414]">
                Eventos
              </span>
            </h2>
            <p className="mt-2 text-sm text-[#525252]">
              Projetos entregues em eventos corporativos, shows, feiras e casamentos.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenQuote('Portfólio - Ver mais')}
            className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-5 py-2.5 text-sm font-bold text-[#141414] transition hover:brightness-95"
          >
            Ver mais
            <ArrowUpRight className="h-4 w-4" />
          </button>
          </div>
        </Reveal>

        {/* Category Filter Tags */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(0);
                }}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#141414] text-white'
                    : 'bg-[#F5F5F5] text-[#525252] hover:bg-[#e5e5e5]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Horizontal Carousel Container with Left/Right Circular Arrows */}
        <div className="relative mt-8">
          <button
            type="button"
            onClick={() => scrollByCard('prev')}
            aria-label="Projeto anterior"
            className="absolute top-1/2 -left-2 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#141414] text-white shadow-lg transition hover:scale-105 sm:flex"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
          >
            {filteredItems.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <article
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-[85%] shrink-0 snap-start cursor-pointer rounded-[28px] border p-4 transition sm:w-[46%] lg:w-[44%] ${
                    isSelected
                      ? 'border-[#FFE01B] bg-[#F5F5F5] ring-2 ring-[#FFE01B]/40'
                      : 'border-black/10 bg-[#F5F5F5]/60 hover:border-black/25'
                  }`}
                >
                  {/* Real Event Photo */}
                  <div className="relative h-56 w-full overflow-hidden rounded-2xl bg-[#141414] sm:h-64">
                    {item.imageUrl && (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition duration-500 hover:scale-105"
                      />
                    )}
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#141414]/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                      {item.dimensions}
                    </span>
                  </div>

                  {/* Category Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#525252] ring-1 ring-black/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollByCard('next')}
            aria-label="Próximo projeto"
            className="absolute top-1/2 -right-2 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#FFF04B] to-[#FFC700] text-[#141414] shadow-lg transition hover:scale-105 sm:flex"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Active Project Details + CTA */}
        {currentItem && (
          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-3xl bg-[#F5F5F5] p-6 text-center sm:flex-row sm:text-left">
            <div>
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <h3 className="text-lg font-bold text-[#141414]">{currentItem.title}</h3>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-[#FFF04B] to-[#FFC700] text-[#141414]">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="mt-1 max-w-2xl text-sm text-[#525252]">
                {currentItem.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuote(`Portfólio: ${currentItem.title}`)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-6 py-3 text-sm font-bold text-[#141414] transition hover:brightness-95"
            >
              Faça seu orçamento
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
