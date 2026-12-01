import { useState } from 'react';

const LAYERS: Record<string, { title: string; desc: string }> = {
  wbs: {
    title: 'WBS / EDT (Capa de Gobernanza)',
    desc: 'Descomposición jerárquica por entregables (100% del alcance) para presupuestar, asignar responsabilidades y controlar.',
  },
  vbs: {
    title: 'VBS / EDV (Foco en Valor)',
    desc: 'Muestra qué entregables protegen mayor valor de negocio para priorizar antes de escribir código.',
  },
  backlog: {
    title: 'Product Backlog (Capa Adaptativa)',
    desc: 'Lista viva ordenada por valor y riesgo con Historias de Usuario (INVEST) y Criterios de Aceptación (Given-When-Then).',
  },
  gate: {
    title: 'Verificación vs. Validación',
    desc: 'Verificar es comprobar especificaciones técnicas internas; Validar es lograr la aceptación formal del cliente.',
  },
};

export function ScopeWbsBacklogSvg() {
  const [layer, setLayer] = useState<string>('wbs');
  const info = LAYERS[layer]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 205"
        role="img"
        aria-label="Arquitectura híbrida de alcance: WBS para gobernanza, VBS, Product Backlog y validación"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <g onClick={() => setLayer('wbs')} className="cursor-pointer">
          <rect x="20" y="14" width="155" height="72" rx="8" fill={layer === 'wbs' ? '#1E3A8A' : '#1E293B'} stroke="#60A5FA" strokeWidth="1.5" />
          <text x="97" y="34" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="700">EDT / WBS</text>
          <rect x="34" y="44" width="58" height="28" rx="4" fill="#0F172A" stroke="#475569" />
          <text x="63" y="61" textAnchor="middle" fill="#CBD5E1" fontSize="8">1.1 Módulo</text>
          <rect x="102" y="44" width="58" height="28" rx="4" fill="#0F172A" stroke="#475569" />
          <text x="131" y="61" textAnchor="middle" fill="#CBD5E1" fontSize="8">1.2 APIs</text>
        </g>

        <g onClick={() => setLayer('vbs')} className="cursor-pointer">
          <rect x="185" y="14" width="155" height="72" rx="8" fill={layer === 'vbs' ? '#065F46' : '#1E293B'} stroke="#34D399" strokeWidth="1.5" />
          <text x="262" y="34" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700">VBS / EDV</text>
          <text x="262" y="54" textAnchor="middle" fill="#E2E8F0" fontSize="8.5">Desglose por Valor</text>
          <text x="262" y="70" textAnchor="middle" fill="#94A3B8" fontSize="8">Prioriza impacto real</text>
        </g>

        <g onClick={() => setLayer('backlog')} className="cursor-pointer">
          <rect x="20" y="98" width="320" height="46" rx="8" fill={layer === 'backlog' ? '#4C1D95' : '#1E293B'} stroke="#A78BFA" strokeWidth="1.5" />
          <text x="180" y="117" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontWeight="700">
            PRODUCT BACKLOG (Ordenado por Valor + Riesgo)
          </text>
          <text x="180" y="133" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">
            Épicas → Historias INVEST → Criterios Given–When–Then + NFRs
          </text>
        </g>

        <g onClick={() => setLayer('gate')} className="cursor-pointer">
          <rect x="20" y="156" width="320" height="36" rx="8" fill={layer === 'gate' ? '#78350F' : '#1E293B'} stroke="#FBBF24" strokeWidth="1.5" />
          <text x="180" y="178" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="700">
            DoD + Verificación Técnica → Validación y Aceptación del Cliente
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
