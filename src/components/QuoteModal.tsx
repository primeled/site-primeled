import { useState, type FormEvent } from 'react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';

interface QuoteModalProps {
  isOpen: boolean;
  contextLabel?: string;
  onClose: () => void;
}

export function QuoteModal({ isOpen, contextLabel, onClose }: QuoteModalProps) {
  const [name, setName] = useState('');
  const [eventType, setEventType] = useState('Corporativo');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      'Olá, equipe Prime LED Eventos! Gostaria de solicitar um orçamento.',
      contextLabel ? `Origem no site: ${contextLabel}` : null,
      name ? `Nome: ${name}` : null,
      `Tipo de evento: ${eventType}`,
      eventDate ? `Data prevista: ${eventDate}` : null,
      location ? `Cidade/Local: ${location}` : null,
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div className="relative w-full max-w-md rounded-[28px] bg-[#141414] p-6 text-white shadow-2xl ring-1 ring-white/15 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela de orçamento"
          className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="inline-block rounded-full bg-[#FFE01B]/20 px-3 py-1 text-[11px] font-bold tracking-wide uppercase text-[#FFE01B]">
          Atendimento Rápido
        </span>
        <h3 id="quote-modal-title" className="mt-3 text-2xl font-bold tracking-tight">
          Faça seu orçamento
        </h3>
        <p className="mt-1 text-xs text-white/65">
          Garanta a reserva da sua data — resposta média em <strong>5 minutos</strong> no
          WhatsApp.
        </p>

        {contextLabel && (
          <div className="mt-3 rounded-xl bg-white/5 px-3 py-2 text-[11px] font-medium text-[#FFE01B] ring-1 ring-[#FFE01B]/30">
            {contextLabel}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-white/80">Seu nome</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: João Silva"
              className="w-full rounded-xl bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:ring-2 focus:ring-[#FFE01B] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-white/80">
                Tipo de evento
              </label>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full rounded-xl bg-[#242424] px-3 py-2.5 text-sm text-white focus:ring-2 focus:ring-[#FFE01B] focus:outline-none"
              >
                <option value="Corporativo">Corporativo</option>
                <option value="Casamento">Casamento</option>
                <option value="Show / Festival">Show / Festival</option>
                <option value="Feira / Stand">Feira / Stand</option>
                <option value="Outro">Outro</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-white/80">
                Data do evento
              </label>
              <input
                type="text"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                placeholder="Ex: 15/08/2026"
                className="w-full rounded-xl bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:ring-2 focus:ring-[#FFE01B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-white/80">
              Cidade / Local do evento
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Ex: Barra da Tijuca, Rio de Janeiro - RJ"
              className="w-full rounded-xl bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:ring-2 focus:ring-[#FFE01B] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-6 py-3.5 text-sm font-bold text-[#141414] transition hover:brightness-95"
          >
            <MessageCircle className="h-4 w-4" />
            Enviar no WhatsApp agora
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-4 text-center">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-white/60 underline-offset-4 hover:text-white hover:underline"
          >
            Ou abrir WhatsApp diretamente sem preencher
          </a>
        </div>
      </div>
    </div>
  );
}
