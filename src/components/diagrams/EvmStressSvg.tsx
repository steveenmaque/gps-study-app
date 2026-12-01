export interface EvmStressSvgProps {
  pv: number;
  ev: number;
  ac: number;
  bac: number;
}

export function EvmStressSvg({ pv, ev, ac, bac }: EvmStressSvgProps) {
  const safeMax = Math.max(bac, pv, ev, ac, 100);
  const scaleY = (val: number) => 145 - Math.round((val / safeMax) * 115);

  const pvY = scaleY(pv);
  const evY = scaleY(ev);
  const acY = scaleY(ac);
  const bacY = scaleY(bac);

  return (
    <svg
      viewBox="0 0 360 180"
      role="img"
      aria-label="Gráfico comparativo de Valor Ganado PV, EV, AC y BAC"
      className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
    >
      {/* Grid */}
      <line x1="42" y1="25" x2="42" y2="148" stroke="#475569" strokeWidth="1.5" />
      <line x1="42" y1="148" x2="340" y2="148" stroke="#475569" strokeWidth="1.5" />
      <line x1="42" y1={bacY} x2="340" y2={bacY} stroke="#64748B" strokeDasharray="4 4" strokeWidth="1" />
      <text x="336" y={Math.max(16, bacY - 4)} textAnchor="end" fill="#94A3B8" fontSize="8.5">
        BAC = {bac}
      </text>

      {/* Planned curve */}
      <path
        d={`M42 145 Q 130 130, 195 ${pvY} T 330 ${bacY}`}
        fill="none"
        stroke="#38BDF8"
        strokeWidth="2.5"
      />
      {/* Actual Cost line to cut date */}
      <path d={`M42 145 Q 120 120, 195 ${acY}`} fill="none" stroke="#F87171" strokeWidth="2.5" />
      {/* Earned Value line to cut date */}
      <path d={`M42 145 Q 125 135, 195 ${evY}`} fill="none" stroke="#34D399" strokeWidth="2.5" />

      {/* Cut date line */}
      <line x1="195" y1="20" x2="195" y2="148" stroke="#FBBF24" strokeDasharray="3 3" strokeWidth="1.2" />
      <text x="195" y="164" textAnchor="middle" fill="#FBBF24" fontSize="8.5">Fecha de corte</text>

      {/* Points */}
      <circle cx="195" cy={pvY} r="4.5" fill="#38BDF8" />
      <circle cx="195" cy={acY} r="4.5" fill="#F87171" />
      <circle cx="195" cy={evY} r="4.5" fill="#34D399" />

      {/* Legend */}
      <text x="52" y="22" fill="#38BDF8" fontSize="9" fontWeight="700">● PV ({pv})</text>
      <text x="122" y="22" fill="#34D399" fontSize="9" fontWeight="700">● EV ({ev})</text>
      <text x="192" y="22" fill="#F87171" fontSize="9" fontWeight="700">● AC ({ac})</text>
    </svg>
  );
}
