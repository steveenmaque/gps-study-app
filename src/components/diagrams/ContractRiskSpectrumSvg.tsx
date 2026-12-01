import { useState } from 'react';

const CONTRACTS: Record<string, { title: string; desc: string }> = {
  ffp: {
    title: 'FFP · Precio Fijo Cerrado',
    desc: 'Mayor riesgo de costo en el Proveedor. Ideal solo cuando el alcance y SOW están muy claros y estables.',
  },
  target: {
    title: 'Target-Cost · Costo Objetivo',
    desc: 'Riesgo e incentivo compartido mediante fórmula de ahorro/sobrecosto entre comprador y proveedor.',
  },
  tm: {
    title: 'T&M · Tiempo y Materiales',
    desc: 'Tarifa horaria/materiales con riesgo compartido. Útil para extensiones rápidas o alcance en descubrimiento con tope.',
  },
  cr: {
    title: 'Cost-Reimbursable · Costo Reembolsable',
    desc: 'Mayor riesgo de costo en el Comprador. Se usa en I+D o alta incertidumbre donde ningún proveedor cotizaría fijo sin prima gigante.',
  },
};

export function ContractRiskSpectrumSvg() {
  const [selected, setSelected] = useState<string>('ffp');
  const info = CONTRACTS[selected]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 205"
        role="img"
        aria-label="Espectro de distribución de riesgo contractual entre proveedor y comprador"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <text x="180" y="20" textAnchor="middle" fill="#94A3B8" fontSize="9" fontWeight="700">
          EL CONTRATO REDISTRIBUYE RIESGO (NO LO ELIMINA)
        </text>

        {/* Risk gradient bar */}
        <rect x="18" y="32" width="324" height="22" rx="6" fill="#1E293B" stroke="#475569" />
        <text x="26" y="46" fill="#34D399" fontSize="8.5" fontWeight="700">← Mayor riesgo Proveedor</text>
        <text x="334" y="46" textAnchor="end" fill="#F87171" fontSize="8.5" fontWeight="700">Mayor riesgo Comprador →</text>

        <g onClick={() => setSelected('ffp')} className="cursor-pointer">
          <rect x="16" y="66" width="76" height="64" rx="7" fill={selected === 'ffp' ? '#065F46' : '#1E293B'} stroke="#34D399" strokeWidth="1.5" />
          <text x="54" y="92" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700">FFP</text>
          <text x="54" y="110" textAnchor="middle" fill="#CBD5E1" fontSize="7.5">Alcance fijo</text>
        </g>

        <g onClick={() => setSelected('target')} className="cursor-pointer">
          <rect x="100" y="66" width="76" height="64" rx="7" fill={selected === 'target' ? '#0369A1' : '#1E293B'} stroke="#38BDF8" strokeWidth="1.5" />
          <text x="138" y="92" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="700">Target</text>
          <text x="138" y="110" textAnchor="middle" fill="#CBD5E1" fontSize="7.5">Compartido</text>
        </g>

        <g onClick={() => setSelected('tm')} className="cursor-pointer">
          <rect x="184" y="66" width="76" height="64" rx="7" fill={selected === 'tm' ? '#78350F' : '#1E293B'} stroke="#FBBF24" strokeWidth="1.5" />
          <text x="222" y="92" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">T&amp;M</text>
          <text x="222" y="110" textAnchor="middle" fill="#CBD5E1" fontSize="7.5">Tarifa hora</text>
        </g>

        <g onClick={() => setSelected('cr')} className="cursor-pointer">
          <rect x="268" y="66" width="76" height="64" rx="7" fill={selected === 'cr' ? '#7F1D1D' : '#1E293B'} stroke="#F87171" strokeWidth="1.5" />
          <text x="306" y="88" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="700">Cost</text>
          <text x="306" y="100" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="700">Reimb.</text>
          <text x="306" y="116" textAnchor="middle" fill="#CBD5E1" fontSize="7.5">Incierto</text>
        </g>

        <rect x="16" y="144" width="328" height="46" rx="8" fill="#131C31" stroke="#334155" />
        <text x="180" y="163" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontWeight="700">
          Licitación: RFI (Explorar) → RFP (Solución) / RFQ (Precio) / ITT (Público)
        </text>
        <text x="180" y="179" textAnchor="middle" fill="#94A3B8" fontSize="8">
          Best Value pondera TCO + Calidad + Resiliencia (DORA / NIS2)
        </text>
      </svg>

      <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-xs">
        <span className="font-semibold text-amber-300">{info.title}: </span>
        <span className="text-slate-300">{info.desc}</span>
      </div>
    </div>
  );
}
