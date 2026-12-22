import { useEffect, useState } from 'react';
import { ArrowUpRight, Clock, ShieldCheck, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface ExitIntentModalProps {
  onAcceptQuote: (context?: string) => void;
}

export function ExitIntentModal({ onAcceptQuote }: ExitIntentModalProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const STORAGE_KEY = 'prime_led_exit_shown';
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 12) {
        sessionStorage.setItem(STORAGE_KEY, '1');
        setVisible(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-modal-title"
    >
      <div className="relative w-full max-w-md rounded-[30px] bg-white p-6 text-[#141414] shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Fechar aviso"
          className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] text-[#141414] transition hover:bg-[#e5e5e5]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FFF04B]/45 to-[#FFC700]/45 px-3 py-1 text-xs font-bold text-[#141414]">
          <Clock className="h-3.5 w-3.5" />
          <span>Antes de sair — cheque sua data</span>
        </div>

        <h3 id="exit-modal-title" className="mt-3 text-2xl font-extrabold tracking-tight">
          Não feche sem saber se sua data está disponível!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#525252]">
          Nossa equipe responde em até <strong>5 minutos no WhatsApp</strong> com o valor exato e
          a recomendação do painel ideal — sem compromisso.
        </p>

        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#F5F5F5] p-3 text-xs font-semibold text-[#141414]">
          <ShieldCheck className="h-4 w-4 shrink-0 fill-[#FFE01B] text-[#141414]" />
          <span>
            {SITE_CONFIG.metrics.satisfactionLabel} ({SITE_CONFIG.googleRating} ★) • Montagem
            pontual garantida
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setVisible(false);
            onAcceptQuote('Popup Intenção de Saída');
          }}
          className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-6 py-3.5 text-sm font-bold text-[#141414] shadow-lg transition hover:brightness-95"
        >
          Faça seu orçamento
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
