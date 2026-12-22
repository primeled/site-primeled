import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Calendar, CheckCircle2, Mail, Phone, ShieldCheck, Star } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import type { GoogleReviewsState } from '../hooks/useGoogleReviews';
import { Reveal } from './Reveal';

interface FinalCtaSectionProps {
  googleData: GoogleReviewsState;
}

export function FinalCtaSection({ googleData }: FinalCtaSectionProps) {
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [eventDate, setEventDate] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parts = [
      'Olá, equipe Prime LED Eventos! Gostaria de fazer um orçamento.',
      eventDate ? `Data do evento: ${eventDate}` : null,
      whatsapp ? `Meu WhatsApp: ${whatsapp}` : null,
      email ? `Meu e-mail: ${email}` : null,
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(parts.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="orcamento" className="bg-white py-16 sm:py-20">
      <Reveal className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-3xl leading-tight font-bold tracking-tight text-[#141414] sm:text-4xl">
          Tem um evento chegando?{' '}
          <span className="mt-2 inline-block rounded-xl bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-3 py-0.5 text-[#141414]">
            Vamos montar seu painel ideal
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#525252]">
          Preencha os dados abaixo para abrir seu atendimento direto no WhatsApp com a nossa
          equipe técnica.
        </p>

        {/* Pill-shaped Quick Capture Bar matching UI Reference */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-3xl flex-col gap-2.5 rounded-3xl border border-[#141414]/15 bg-white p-2.5 shadow-[0_10px_30px_rgba(20,20,20,0.06)] md:flex-row md:items-center md:rounded-full"
        >
          <label className="flex flex-1 items-center gap-2.5 rounded-full bg-[#F5F5F5] px-4 py-3 text-left md:bg-transparent">
            <Phone className="h-4 w-4 shrink-0 text-[#FFE01B] fill-[#FFE01B]/20" />
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="Seu WhatsApp (DDD)"
              className="w-full bg-transparent text-sm text-[#141414] placeholder:text-[#737373] focus:outline-none"
            />
          </label>

          <div className="hidden h-6 w-px bg-[#141414]/10 md:block" />

          <label className="flex flex-1 items-center gap-2.5 rounded-full bg-[#F5F5F5] px-4 py-3 text-left md:bg-transparent">
            <Mail className="h-4 w-4 shrink-0 text-[#FFE01B] fill-[#FFE01B]/20" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu e-mail"
              className="w-full bg-transparent text-sm text-[#141414] placeholder:text-[#737373] focus:outline-none"
            />
          </label>

          <div className="hidden h-6 w-px bg-[#141414]/10 md:block" />

          <label className="flex flex-1 items-center gap-2.5 rounded-full bg-[#F5F5F5] px-4 py-3 text-left md:bg-transparent">
            <Calendar className="h-4 w-4 shrink-0 text-[#FFE01B] fill-[#FFE01B]/20" />
            <input
              type="text"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              placeholder="Data do evento"
              className="w-full bg-transparent text-sm text-[#141414] placeholder:text-[#737373] focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-6 py-3.5 text-sm font-bold text-[#141414] transition hover:brightness-95"
          >
            Faça seu orçamento
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>

        {/* Trust Badges below Form */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#404040] sm:gap-8">
          <span className="inline-flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-[#FFE01B] text-[#FFC700]" />
            #1 em avaliações no Google ({googleData.rating})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 fill-[#FFE01B] text-[#141414]" />
            Montagem pontual garantida
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 fill-[#FFE01B] text-[#141414]" />
            Suporte técnico durante o evento
          </span>
        </div>
      </Reveal>
    </section>
  );
}
