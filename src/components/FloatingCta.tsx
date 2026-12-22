import { ArrowUpRight, MessageCircle } from 'lucide-react';

interface FloatingCtaProps {
  onOpenQuote: (context?: string) => void;
}

export function FloatingCta({ onOpenQuote }: FloatingCtaProps) {
  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={() => onOpenQuote('Botão Flutuante')}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-5 py-3.5 text-xs font-bold text-[#141414] shadow-[0_14px_30px_rgba(255,224,27,0.45)] ring-2 ring-[#141414] transition hover:scale-105 hover:brightness-95 sm:px-6 sm:text-sm"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span>Faça seu orçamento</span>
        <ArrowUpRight className="h-4 w-4 shrink-0" />
      </button>
    </div>
  );
}
