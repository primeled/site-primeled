import { MARQUEE_ITEMS } from '../config/siteConfig';

export function MarqueeBanner() {
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] py-3.5 select-none">
      {/* Inner white slanted/clean strip matching the UI reference */}
      <div className="-rotate-1 bg-white py-2.5 shadow-sm">
        <div className="animate-marquee flex items-center gap-6 whitespace-nowrap">
          {repeatedItems.map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-6">
              <span className="text-base font-bold tracking-tight text-[#141414] sm:text-lg">
                {item}
              </span>
              <span className="text-base font-bold text-[#FFC700]" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
