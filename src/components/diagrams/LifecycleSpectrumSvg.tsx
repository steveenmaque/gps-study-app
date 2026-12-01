import { useState } from 'react';

const MODES: Record<string, { title: string; desc: string }> = {
  predictive: {
    title: 'Enfoque Predictivo',
    desc: 'Requisitos estables y bajo cambio: se planifican alcance, tiempo y costo con detalle previo y compuertas de fase.',
  },
  hybrid: {
    title: 'Enfoque Híbrido',
    desc: 'Combina gobernanza o hitos predictivos (contratos, regulación, hardware) con iteraciones adaptativas en software.',
  },
  adaptive: {
    title: 'Enfoque Adaptativo',
    desc: 'Alta incertidumbre: iteraciones y entregas frecuentes para obtener feedback real del usuario y ajustar el backlog.',
  },
  focus: {
    title: '5 Focus Areas (PMBOK® 8)',
    desc: 'Initiating, Planning, Executing, Monitoring & Controlling y Closing interactúan de forma distinta según el enfoque elegido.',
  },
};

export function LifecycleSpectrumSvg() {
  const [selected, setSelected] = useState<string>('hybrid');
  const info = MODES[selected]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 205"
        role="img"
        aria-label="Espectro de enfoques predictivo, híbrido y adaptativo con cinco áreas de enfoque"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <text x="180" y="22" textAnchor="middle" fill="#94A3B8" fontSize="9" fontWeight="700">
          ESPECTRO DE ENFOQUES (Según incertidumbre y cadencia de entrega)
        </text>

        <g onClick={() => setSelected('predictive')} className="cursor-pointer">
          <rect x="14" y="34" width="104" height="68" rx="8" fill={selected === 'predictive' ? '#1E3A8A' : '#1E293B'} stroke="#60A5FA" strokeWidth="1.5" />
          <text x="66" y="54" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="700">PREDICTIVO</text>
          <text x="66" y="70" textAnchor="middle" fill="#E2E8F0" fontSize="8.5">Requisitos fijos</text>
          <text x="66" y="84" textAnchor="middle" fill="#94A3B8" fontSize="8">Entrega única / fases</text>
        </g>

        <g onClick={() => setSelected('hybrid')} className="cursor-pointer">
          <rect x="128" y="34" width="104" height="68" rx="8" fill={selected === 'hybrid' ? '#065F46' : '#1E293B'} stroke="#34D399" strokeWidth="1.5" />
          <text x="180" y="54" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700">HÍBRIDO</text>
          <text x="180" y="70" textAnchor="middle" fill="#E2E8F0" fontSize="8.5">Gobernanza + Sprints</text>
          <text x="180" y="84" textAnchor="middle" fill="#94A3B8" fontSize="8">Mix deliberado</text>
        </g>

        <g onClick={() => setSelected('adaptive')} className="cursor-pointer">
          <rect x="242" y="34" width="104" height="68" rx="8" fill={selected === 'adaptive' ? '#4C1D95' : '#1E293B'} stroke="#A78BFA" strokeWidth="1.5" />
          <text x="294" y="54" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontWeight="700">ADAPTATIVO</text>
          <text x="294" y="70" textAnchor="middle" fill="#E2E8F0" fontSize="8.5">Alta incertidumbre</text>
          <text x="294" y="84" textAnchor="middle" fill="#94A3B8" fontSize="8">Iteraciones cortas</text>
        </g>

        <g onClick={() => setSelected('focus')} className="cursor-pointer">
          <rect x="14" y="118" width="332" height="72" rx="8" fill={selected === 'focus' ? '#172554' : '#131C31'} stroke="#38BDF8" strokeWidth="1.2" />
          <text x="180" y="135" textAnchor="middle" fill="#7DD3FC" fontSize="9" fontWeight="700">
            5 FOCUS AREAS (Interactúan en todo el ciclo, no en cascada rígida)
          </text>
          {['Initiating', 'Planning', 'Executing', 'M & C', 'Closing'].map((fa, i) => (
            <g key={fa}>
              <rect x={22 + i * 64} y="146" width="58" height="32" rx="5" fill="#1E293B" stroke="#38BDF8" strokeOpacity="0.5" />
              <text x={51 + i * 64} y="166" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontWeight="600">
                {fa}
              </text>
            </g>
          ))}
        </g>
      </svg>

      <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-xs">
        <span className="font-semibold text-emerald-300">{info.title}: </span>
        <span className="text-slate-300">{info.desc}</span>
      </div>
    </div>
  );
}
