import { useState } from 'react';

const STEPS: Record<string, { title: string; desc: string }> = {
  output: {
    title: 'Output (Entregable)',
    desc: 'Lo que el proyecto produce tangiblemente: por ejemplo, un módulo ERP o app de telemedicina configurada.',
  },
  outcome: {
    title: 'Outcome (Resultado)',
    desc: 'El cambio observable en las personas o procesos cuando realmente adoptan y usan el entregable.',
  },
  benefit: {
    title: 'Benefit (Beneficio)',
    desc: 'Ganancia positiva y medible (ej. 40 % menos reprocesos) habilitada por el outcome.',
  },
  disbenefit: {
    title: 'Disbenefit (Desbeneficio)',
    desc: 'Efecto colateral negativo percibido (sobrecarga inicial, dependencia de proveedor, deuda técnica).',
  },
  value: {
    title: 'Value (Valor Neto)',
    desc: 'Balance neto percibido (Beneficios − Costos − Disbeneficios) que cambia según qué interesado lo observa.',
  },
};

export function ValueChainSvg() {
  const [active, setActive] = useState<string>('outcome');
  const current = STEPS[active]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 175"
        role="img"
        aria-label="Cadena causal Output, Outcome, Benefit menos Disbenefit hacia Value"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <defs>
          <marker id="vc-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#64748B" />
          </marker>
        </defs>

        {/* Arrows */}
        <line x1="84" y1="52" x2="98" y2="52" stroke="#64748B" strokeWidth="2" markerEnd="url(#vc-arrow)" />
        <line x1="172" y1="52" x2="186" y2="52" stroke="#64748B" strokeWidth="2" markerEnd="url(#vc-arrow)" />
        <line x1="260" y1="52" x2="274" y2="52" stroke="#64748B" strokeWidth="2" markerEnd="url(#vc-arrow)" />
        <path d="M224 114 L224 94 L310 94 L310 82" stroke="#F87171" strokeWidth="1.5" strokeDasharray="3 3" fill="none" markerEnd="url(#vc-arrow)" />

        {/* Output */}
        <g onClick={() => setActive('output')} className="cursor-pointer">
          <rect x="12" y="24" width="72" height="56" rx="8" fill={active === 'output' ? '#1D4ED8' : '#1E293B'} stroke="#60A5FA" strokeWidth="1.5" />
          <text x="48" y="45" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontWeight="700">OUTPUT</text>
          <text x="48" y="60" textAnchor="middle" fill="#E2E8F0" fontSize="8">Entregable</text>
          <text x="48" y="71" textAnchor="middle" fill="#94A3B8" fontSize="7.5">tangible</text>
        </g>

        {/* Outcome */}
        <g onClick={() => setActive('outcome')} className="cursor-pointer">
          <rect x="100" y="24" width="72" height="56" rx="8" fill={active === 'outcome' ? '#0369A1' : '#1E293B'} stroke="#38BDF8" strokeWidth="1.5" />
          <text x="136" y="45" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="700">OUTCOME</text>
          <text x="136" y="60" textAnchor="middle" fill="#E2E8F0" fontSize="8">Cambio</text>
          <text x="136" y="71" textAnchor="middle" fill="#94A3B8" fontSize="7.5">observable</text>
        </g>

        {/* Benefit */}
        <g onClick={() => setActive('benefit')} className="cursor-pointer">
          <rect x="188" y="24" width="72" height="56" rx="8" fill={active === 'benefit' ? '#065F46' : '#1E293B'} stroke="#34D399" strokeWidth="1.5" />
          <text x="224" y="45" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontWeight="700">BENEFIT</text>
          <text x="224" y="60" textAnchor="middle" fill="#E2E8F0" fontSize="8">Ganancia</text>
          <text x="224" y="71" textAnchor="middle" fill="#94A3B8" fontSize="7.5">medible (+)</text>
        </g>

        {/* Value */}
        <g onClick={() => setActive('value')} className="cursor-pointer">
          <rect x="276" y="24" width="72" height="56" rx="8" fill={active === 'value' ? '#78350F' : '#1E293B'} stroke="#FBBF24" strokeWidth="1.5" />
          <text x="312" y="45" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="700">VALUE</text>
          <text x="312" y="60" textAnchor="middle" fill="#E2E8F0" fontSize="8">Beneficio</text>
          <text x="312" y="71" textAnchor="middle" fill="#94A3B8" fontSize="7.5">neto percibido</text>
        </g>

        {/* Disbenefit */}
        <g onClick={() => setActive('disbenefit')} className="cursor-pointer">
          <rect x="132" y="114" width="184" height="44" rx="8" fill={active === 'disbenefit' ? '#7F1D1D' : '#1E293B'} stroke="#F87171" strokeWidth="1.5" />
          <text x="224" y="133" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="700">DISBENEFICIO (−)</text>
          <text x="224" y="147" textAnchor="middle" fill="#CBD5E1" fontSize="8">Deuda técnica · Sobrecarga · Dependencia</text>
        </g>
      </svg>

      <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-xs">
        <span className="font-semibold text-amber-300">{current.title}: </span>
        <span className="text-slate-300">{current.desc}</span>
      </div>
    </div>
  );
}
