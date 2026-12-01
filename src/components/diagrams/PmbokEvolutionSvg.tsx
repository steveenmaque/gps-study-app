import { useState } from 'react';

const EDITIONS: Record<string, { title: string; desc: string }> = {
  v6: {
    title: 'PMBOK® 6 (2017) · Proceso-céntrico',
    desc: '5 Grupos de Procesos, 10 Áreas de Conocimiento y 49 procesos detallados. Fortaleza: estructura clara; riesgo: rigidez.',
  },
  v7: {
    title: 'PMBOK® 7 (2021) · Principio-céntrico',
    desc: '12 Principios, 8 Dominios de Desempeño y fuerte Tailoring. Orientado a resultados, pero con poca guía operativa.',
  },
  v8: {
    title: 'PMBOK® 8 (2025) · Integrado y Adaptable (6·5·7·40)',
    desc: '6 Principios accionables + 5 Focus Areas + 7 Dominios (Gobernanza 9, Alcance 6, Cronograma 3, Finanzas 4, Interesados 7, Recursos 5, Riesgo 6 = 40 procesos no prescriptivos).',
  },
};

export function PmbokEvolutionSvg() {
  const [edition, setEdition] = useState<string>('v8');
  const info = EDITIONS[edition]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 205"
        role="img"
        aria-label="Evolución comparativa PMBOK 6 a 7 a 8 y sus 7 dominios"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <g onClick={() => setEdition('v6')} className="cursor-pointer">
          <rect x="12" y="14" width="102" height="92" rx="8" fill={edition === 'v6' ? '#1E3A8A' : '#1E293B'} stroke="#60A5FA" strokeWidth="1.5" />
          <text x="63" y="34" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="700">PMBOK® 6</text>
          <text x="63" y="48" textAnchor="middle" fill="#94A3B8" fontSize="8">2017 · Procesos</text>
          <text x="63" y="68" textAnchor="middle" fill="#E2E8F0" fontSize="9">5 Grupos</text>
          <text x="63" y="81" textAnchor="middle" fill="#E2E8F0" fontSize="9">10 Áreas</text>
          <text x="63" y="95" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">49 Procesos</text>
        </g>

        <g onClick={() => setEdition('v7')} className="cursor-pointer">
          <rect x="129" y="14" width="102" height="92" rx="8" fill={edition === 'v7' ? '#4C1D95' : '#1E293B'} stroke="#A78BFA" strokeWidth="1.5" />
          <text x="180" y="34" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontWeight="700">PMBOK® 7</text>
          <text x="180" y="48" textAnchor="middle" fill="#94A3B8" fontSize="8">2021 · Principios</text>
          <text x="180" y="68" textAnchor="middle" fill="#E2E8F0" fontSize="9">12 Principios</text>
          <text x="180" y="81" textAnchor="middle" fill="#E2E8F0" fontSize="9">8 Dominios</text>
          <text x="180" y="95" textAnchor="middle" fill="#A78BFA" fontSize="9.5" fontWeight="700">Tailoring puro</text>
        </g>

        <g onClick={() => setEdition('v8')} className="cursor-pointer">
          <rect x="246" y="14" width="102" height="92" rx="8" fill={edition === 'v8' ? '#065F46' : '#1E293B'} stroke="#34D399" strokeWidth="1.8" />
          <text x="297" y="34" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700">PMBOK® 8</text>
          <text x="297" y="48" textAnchor="middle" fill="#94A3B8" fontSize="8">2025 · Integrado</text>
          <text x="297" y="67" textAnchor="middle" fill="#E2E8F0" fontSize="9">6 Principios</text>
          <text x="297" y="80" textAnchor="middle" fill="#E2E8F0" fontSize="9">5 Focus Areas</text>
          <text x="297" y="95" textAnchor="middle" fill="#34D399" fontSize="9.5" fontWeight="700">7 Dom · 40 Proc</text>
        </g>

        {/* 7 domains bar */}
        <rect x="12" y="122" width="336" height="70" rx="8" fill="#131C31" stroke="#334155" />
        <text x="180" y="138" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontWeight="700">
          Distribución exacta de los 40 procesos en 7 Dominios (PMBOK® 8)
        </text>
        {[
          { label: 'Gob', count: 9, x: 18 },
          { label: 'Alc', count: 6, x: 66 },
          { label: 'Cro', count: 3, x: 114 },
          { label: 'Fin', count: 4, x: 162 },
          { label: 'Int', count: 7, x: 210 },
          { label: 'Rec', count: 5, x: 258 },
          { label: 'Rie', count: 6, x: 306 },
        ].map((d) => (
          <g key={d.label}>
            <rect x={d.x} y="146" width="40" height="36" rx="5" fill="#1E293B" stroke="#38BDF8" strokeOpacity="0.45" />
            <text x={d.x + 20} y="162" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700">{d.count}</text>
            <text x={d.x + 20} y="175" textAnchor="middle" fill="#94A3B8" fontSize="8.5">{d.label}</text>
          </g>
        ))}
      </svg>

      <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-xs">
        <span className="font-semibold text-emerald-300">{info.title}: </span>
        <span className="text-slate-300">{info.desc}</span>
      </div>
    </div>
  );
}
