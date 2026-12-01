import { useState } from 'react';

const LAYERS: Record<string, { title: string; desc: string }> = {
  base: {
    title: 'Estimación Base de Paquetes de Trabajo',
    desc: 'Suma de costos estimados (análogo, paramétrico, bottom-up o 3 puntos) SIN inflar ni esconder riesgo dentro.',
  },
  cont: {
    title: 'Reserva de Contingencia (EMV = P × I)',
    desc: 'Fondo para riesgos conocidos e identificados; forma parte de la Línea Base de Costos y está bajo control del PM.',
  },
  mgmt: {
    title: 'Reserva de Gestión (Imprevistos desconocidos)',
    desc: 'Fondo fuera de la Línea Base (BAC) que solo libera el Sponsor o gobernanza si ocurre un desconocido-desconocido.',
  },
};

export function BudgetRiskLayersSvg() {
  const [layer, setLayer] = useState<string>('cont');
  const info = LAYERS[layer]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 205"
        role="img"
        aria-label="Capas del presupuesto total: Estimación base, Reserva de contingencia, Línea base de costos y Reserva de gestión"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <text x="180" y="20" textAnchor="middle" fill="#94A3B8" fontSize="9" fontWeight="700">
          ARQUITECTURA DE PRESUPUESTO Y RESERVAS (PMBOK® 8)
        </text>

        {/* Total Budget bracket */}
        <rect x="18" y="30" width="324" height="158" rx="10" fill="none" stroke="#475569" strokeDasharray="4 3" />
        <text x="180" y="45" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontWeight="700">
          PRESUPUESTO TOTAL DEL PROYECTO
        </text>

        {/* Management Reserve */}
        <g onClick={() => setLayer('mgmt')} className="cursor-pointer">
          <rect x="30" y="54" width="300" height="36" rx="7" fill={layer === 'mgmt' ? '#78350F' : '#1E293B'} stroke="#FBBF24" strokeWidth="1.5" />
          <text x="180" y="70" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="700">
            Reserva de Gestión (Fuera de Línea Base)
          </text>
          <text x="180" y="83" textAnchor="middle" fill="#CBD5E1" fontSize="8">
            Autorizada por Sponsor · Riesgos desconocidos
          </text>
        </g>

        {/* Cost Baseline container */}
        <rect x="30" y="96" width="300" height="84" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="180" y="109" textAnchor="middle" fill="#7DD3FC" fontSize="8.5" fontWeight="700">
          COST BASELINE (Línea Base de Costos = BAC)
        </text>

        <g onClick={() => setLayer('cont')} className="cursor-pointer">
          <rect x="40" y="114" width="280" height="28" rx="5" fill={layer === 'cont' ? '#065F46' : '#1E293B'} stroke="#34D399" />
          <text x="180" y="132" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontWeight="700">
            + Reserva de Contingencia (EMV = P × I · Control PM)
          </text>
        </g>

        <g onClick={() => setLayer('base')} className="cursor-pointer">
          <rect x="40" y="146" width="280" height="28" rx="5" fill={layer === 'base' ? '#1E3A8A' : '#1E293B'} stroke="#60A5FA" />
          <text x="180" y="164" textAnchor="middle" fill="#93C5FD" fontSize="9" fontWeight="700">
            Estimación Base (Actividades + Paquetes sin inflar)
          </text>
        </g>
      </svg>

      <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-xs">
        <span className="font-semibold text-emerald-300">{info.title}: </span>
        <span className="text-slate-300">{info.desc}</span>
      </div>
    </div>
  );
}
