import { useState } from 'react';

const LAYERS: Record<string, { title: string; desc: string }> = {
  fixed: {
    title: 'Guardrails Fijos (Gobernanza Predictiva)',
    desc: 'Presupuesto techo, privacidad/seguridad, hitos regulatorios, arquitectura base y contratos con terceros.',
  },
  flex: {
    title: 'Entrega Adaptativa (Aprendizaje Flexible)',
    desc: 'Backlog priorizado, iteraciones cortas, entrega progresiva, CI/CD e IA supervisada por humanos.',
  },
  tailor: {
    title: 'Tailoring Continuo (4 Pasos)',
    desc: 'Retrospectivas + señales de métricas alimentan el Tailoring Decision Log para ajustar el sistema de entrega.',
  },
};

export function HybridGovernanceSvg() {
  const [layer, setLayer] = useState<string>('fixed');
  const info = LAYERS[layer]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 205"
        role="img"
        aria-label="Arquitectura de gobernanza híbrida: límites fijos predictivos y entrega adaptativa flexible"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <g onClick={() => setLayer('fixed')} className="cursor-pointer">
          <rect x="16" y="16" width="328" height="54" rx="8" fill={layer === 'fixed' ? '#1E3A8A' : '#1E293B'} stroke="#60A5FA" strokeWidth="1.5" />
          <text x="180" y="38" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="700">
            CAPA FIJA · GOBERNANZA PREDICTIVA (No negociable)
          </text>
          <text x="180" y="55" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">
            Presupuesto · Seguridad · Privacidad · Hitos · Procurement
          </text>
        </g>

        <g onClick={() => setLayer('flex')} className="cursor-pointer">
          <rect x="16" y="80" width="328" height="58" rx="8" fill={layer === 'flex' ? '#065F46' : '#1E293B'} stroke="#34D399" strokeWidth="1.5" />
          <text x="180" y="102" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700">
            CAPA FLEXIBLE · ENTREGA ADAPTATIVA (Aprendizaje rápido)
          </text>
          <text x="180" y="120" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">
            Backlog vivo · Iteraciones · DevSecOps · Feature Flags · IA Copiloto
          </text>
        </g>

        <g onClick={() => setLayer('tailor')} className="cursor-pointer">
          <rect x="16" y="148" width="328" height="44" rx="8" fill={layer === 'tailor' ? '#4C1D95' : '#1E293B'} stroke="#A78BFA" strokeWidth="1.5" />
          <text x="180" y="174" textAnchor="middle" fill="#C4B5FD" fontSize="9.5" fontWeight="700">
            TAILORING CONTINUO (Retrospectiva + Métricas → Decision Log)
          </text>
        </g>
      </svg>

      <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-xs">
        <span className="font-semibold text-sky-300">{info.title}: </span>
        <span className="text-slate-300">{info.desc}</span>
      </div>
    </div>
  );
}
