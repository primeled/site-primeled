import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles, SlidersHorizontal } from 'lucide-react';
import { Reveal } from './Reveal';

interface PanelEstimatorProps {
  onSelectEstimate: (summary: string) => void;
}

type EventType = 'Corporativo' | 'Show / Festival' | 'Casamento' | 'Feira / Stand';
type EnvironmentType = 'Indoor (Ambiente Fechado)' | 'Outdoor (Sol / Chuva)';
type AudienceSize = 'Até 150 pessoas' | '150 a 500 pessoas' | '+500 pessoas';

const EVENT_TYPES: EventType[] = [
  'Corporativo',
  'Show / Festival',
  'Casamento',
  'Feira / Stand',
];

const ENVIRONMENTS: EnvironmentType[] = [
  'Indoor (Ambiente Fechado)',
  'Outdoor (Sol / Chuva)',
];

const AUDIENCES: AudienceSize[] = [
  'Até 150 pessoas',
  '150 a 500 pessoas',
  '+500 pessoas',
];

function getRecommendation(
  eventType: EventType,
  env: EnvironmentType,
  audience: AudienceSize
) {
  const isOutdoor = env.startsWith('Outdoor');
  const pitch = isOutdoor
    ? 'P3.9mm Outdoor (IP65 • Alto Brilho)'
    : 'P2.6mm / P2.9mm Indoor (Ultra HD)';

  let dimensions = '3m x 2m (6m²)';
  if (audience === '150 a 500 pessoas') {
    dimensions = '4m x 2m (8m²)';
  } else if (audience === '+500 pessoas') {
    dimensions = '6m x 3m (18m²)';
  }

  if (eventType === 'Corporativo' && isOutdoor && audience === 'Até 150 pessoas') {
    dimensions = '3m x 2m (6m²)';
  } else if (eventType === 'Show / Festival') {
    if (audience === 'Até 150 pessoas') {
      dimensions = '3m x 2m (6m²)';
    } else if (isOutdoor) {
      dimensions = '4m x 2m (8m²)';
    }
  } else if (eventType === 'Casamento') {
    dimensions = audience === '+500 pessoas' ? '4m x 2m (8m²)' : '3m x 2m (6m²)';
  } else if (eventType === 'Feira / Stand') {
    if (audience === 'Até 150 pessoas') {
      dimensions = '3m x 2m (6m²)';
    } else if (isOutdoor) {
      dimensions = '4m x 2m (8m²)';
    }
  }

  const tacticalReason =
    dimensions === '3m x 2m (6m²)'
      ? `Medida ideal (${dimensions}) para leitura nítida sem ocupar espaço excessivo no local.`
      : `Formato panorâmico (${dimensions}) para máxima visibilidade de longe e impacto de palco.`;

  let eventHighlight =
    'Acabamento limpo para apresentações, vídeos institucionais e transmissão simultânea';
  if (eventType === 'Casamento') {
    eventHighlight =
      'Zero flicker em fotos e filmagens, ideal para pista de dança e retrospectiva';
  } else if (eventType === 'Show / Festival') {
    eventHighlight =
      'Alta taxa de atualização para palco, DJ, banda ao vivo e câmeras de transmissão';
  } else if (eventType === 'Feira / Stand') {
    eventHighlight =
      'Brilho e contraste elevados para atrair visitantes e destacar sua marca no pavilhão';
  }

  const envHighlight = isOutdoor
    ? 'Estrutura Box Truss reforçada + proteção IP65 contra sol forte e chuva'
    : 'Módulos de alta definição sem emendas aparentes + processadora 4K';

  return {
    pitch,
    dimensions,
    tacticalReason,
    eventHighlight,
    envHighlight,
  };
}

export function PanelEstimator({ onSelectEstimate }: PanelEstimatorProps) {
  const [eventType, setEventType] = useState<EventType>('Corporativo');
  const [env, setEnv] = useState<EnvironmentType>('Indoor (Ambiente Fechado)');
  const [audience, setAudience] = useState<AudienceSize>('150 a 500 pessoas');

  const rec = getRecommendation(eventType, env, audience);
  const estimateSummary = `Configuração recomendada: ${eventType} | ${env} | ${audience} -> ${rec.dimensions} (${rec.pitch})`;

  return (
    <section className="bg-[#F5F5F5] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="rounded-[32px] bg-white p-6 shadow-[0_14px_40px_rgba(20,20,20,0.06)] ring-1 ring-black/5 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left: 3-Step Interactive Selector */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFF04B]/40 to-[#FFC700]/40 px-3.5 py-1 text-xs font-bold text-[#141414]">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Descubra em 10 segundos</span>
                </div>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#141414] sm:text-3xl">
                  Qual o{' '}
                  <span className="inline-block rounded-lg bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-2 py-0.5 text-[#141414]">
                    painel ideal
                  </span>{' '}
                  para o seu evento?
                </h2>
                <p className="mt-1.5 text-sm text-[#525252]">
                  Selecione as características abaixo e receba a configuração técnica exata para
                  garantir impacto visual sem pagar por tamanho desnecessário.
                </p>

                <div className="mt-6 space-y-5">
                  {/* Step 1: Tipo de evento */}
                  <div>
                    <p className="text-xs font-bold tracking-wider uppercase text-[#141414]/70">
                      1. Tipo de evento
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {EVENT_TYPES.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setEventType(item)}
                          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                            eventType === item
                              ? 'bg-[#141414] text-white shadow-sm'
                              : 'bg-[#F5F5F5] text-[#404040] hover:bg-[#e8e8e8]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 2: Ambiente */}
                  <div>
                    <p className="text-xs font-bold tracking-wider uppercase text-[#141414]/70">
                      2. Ambiente
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {ENVIRONMENTS.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setEnv(item)}
                          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                            env === item
                              ? 'bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] text-[#141414] shadow-sm'
                              : 'bg-[#F5F5F5] text-[#404040] hover:bg-[#e8e8e8]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 3: Público */}
                  <div>
                    <p className="text-xs font-bold tracking-wider uppercase text-[#141414]/70">
                      3. Público estimado
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {AUDIENCES.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setAudience(item)}
                          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                            audience === item
                              ? 'bg-[#141414] text-white shadow-sm'
                              : 'bg-[#F5F5F5] text-[#404040] hover:bg-[#e8e8e8]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Live Technical Recommendation Card */}
              <div className="lg:col-span-5">
                <div className="rounded-[28px] bg-[#141414] p-6 text-white shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FFE01B]">
                      <Sparkles className="h-3.5 w-3.5" />
                      Recomendação Técnica
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                      Disponível p/ reserva
                    </span>
                  </div>

                  <p className="mt-4 text-2xl font-extrabold tracking-tight text-white">
                    {rec.dimensions}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#FFE01B]">{rec.pitch}</p>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    {rec.tacticalReason}
                  </p>

                  <div className="my-4 h-px bg-white/10" />

                  <ul className="space-y-2 text-xs text-white/85">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFE01B]" />
                      <span>{rec.eventHighlight}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFE01B]" />
                      <span>{rec.envHighlight}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFE01B]" />
                      <span>Montagem pontual, técnico de plantão e desmontagem inclusos</span>
                    </li>
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectEstimate(estimateSummary)}
                    className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFF04B] via-[#FFE01B] to-[#FFC700] px-6 py-3.5 text-sm font-bold text-[#141414] shadow-lg transition hover:brightness-95"
                  >
                    Faça seu orçamento
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <p className="mt-2.5 text-center text-[11px] text-white/50">
                    Já enviamos essa configuração pré-preenchida para agilizar seu valor.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
