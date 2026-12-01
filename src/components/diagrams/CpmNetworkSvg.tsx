import { useState } from 'react';

const NODES: Record<string, { title: string; desc: string }> = {
  A: { title: 'Actividad A (Dur: 3d · Ruta Crítica)', desc: 'ES=0, EF=3 | LS=0, LF=3 | Holgura Total = 0. Cualquier atraso atrasa el proyecto.' },
  B: { title: 'Actividad B (Dur: 5d · Ruta Crítica)', desc: 'ES=3, EF=8 | LS=3, LF=8 | Holgura Total = 0. Gobierna la fecha junto con A y D.' },
  C: { title: 'Actividad C (Dur: 2d · Con Holgura)', desc: 'ES=3, EF=5 | LS=6, LF=8 | Holgura Total = 3 días. Puede moverse 3 días sin atrasar D.' },
  D: { title: 'Actividad D (Dur: 4d · Ruta Crítica)', desc: 'ES=8, EF=12 | LS=8, LF=12 | Holgura Total = 0. Duración total del proyecto = 12 días.' },
};

export function CpmNetworkSvg() {
  const [act, setAct] = useState<string>('B');
  const info = NODES[act]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 205"
        role="img"
        aria-label="Diagrama de red CPM mostrando ruta crítica A-B-D con holguras y tiempos ES EF LS LF"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <defs>
          <marker id="cpm-crit" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#F87171" />
          </marker>
          <marker id="cpm-norm" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#64748B" />
          </marker>
        </defs>

        <text x="180" y="20" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="700">
          RUTA CRÍTICA: A → B → D (12 días · Holgura = 0)
        </text>

        {/* Edges */}
        <line x1="94" y1="88" x2="132" y2="58" stroke="#F87171" strokeWidth="2" markerEnd="url(#cpm-crit)" />
        <line x1="94" y1="108" x2="132" y2="142" stroke="#64748B" strokeWidth="1.5" markerEnd="url(#cpm-norm)" />
        <line x1="228" y1="58" x2="262" y2="88" stroke="#F87171" strokeWidth="2" markerEnd="url(#cpm-crit)" />
        <line x1="228" y1="142" x2="262" y2="108" stroke="#64748B" strokeWidth="1.5" markerEnd="url(#cpm-norm)" />

        {/* Node A */}
        <g onClick={() => setAct('A')} className="cursor-pointer">
          <rect x="14" y="68" width="80" height="58" rx="7" fill={act === 'A' ? '#7F1D1D' : '#1E293B'} stroke="#F87171" strokeWidth="1.8" />
          <text x="54" y="86" textAnchor="middle" fill="#FCA5A5" fontSize="10" fontWeight="700">A (3d)</text>
          <text x="54" y="102" textAnchor="middle" fill="#E2E8F0" fontSize="8">ES:0 EF:3</text>
          <text x="54" y="116" textAnchor="middle" fill="#94A3B8" fontSize="8">Holgura: 0</text>
        </g>

        {/* Node B */}
        <g onClick={() => setAct('B')} className="cursor-pointer">
          <rect x="136" y="30" width="92" height="58" rx="7" fill={act === 'B' ? '#7F1D1D' : '#1E293B'} stroke="#F87171" strokeWidth="1.8" />
          <text x="182" y="48" textAnchor="middle" fill="#FCA5A5" fontSize="10" fontWeight="700">B (5d)</text>
          <text x="182" y="64" textAnchor="middle" fill="#E2E8F0" fontSize="8">ES:3 EF:8</text>
          <text x="182" y="78" textAnchor="middle" fill="#94A3B8" fontSize="8">Holgura: 0</text>
        </g>

        {/* Node C */}
        <g onClick={() => setAct('C')} className="cursor-pointer">
          <rect x="136" y="114" width="92" height="58" rx="7" fill={act === 'C' ? '#0369A1' : '#1E293B'} stroke="#38BDF8" strokeWidth="1.5" />
          <text x="182" y="132" textAnchor="middle" fill="#7DD3FC" fontSize="10" fontWeight="700">C (2d)</text>
          <text x="182" y="148" textAnchor="middle" fill="#E2E8F0" fontSize="8">ES:3 EF:5</text>
          <text x="182" y="162" textAnchor="middle" fill="#34D399" fontSize="8">Holgura: 3d</text>
        </g>

        {/* Node D */}
        <g onClick={() => setAct('D')} className="cursor-pointer">
          <rect x="266" y="68" width="80" height="58" rx="7" fill={act === 'D' ? '#7F1D1D' : '#1E293B'} stroke="#F87171" strokeWidth="1.8" />
          <text x="306" y="86" textAnchor="middle" fill="#FCA5A5" fontSize="10" fontWeight="700">D (4d)</text>
          <text x="306" y="102" textAnchor="middle" fill="#E2E8F0" fontSize="8">ES:8 EF:12</text>
          <text x="306" y="116" textAnchor="middle" fill="#94A3B8" fontSize="8">Holgura: 0</text>
        </g>

        <text x="180" y="192" textAnchor="middle" fill="#94A3B8" fontSize="8">
          Toca cada actividad para inspeccionar Forward/Backward Pass
        </text>
      </svg>

      <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-xs">
        <span className="font-semibold text-rose-300">{info.title}: </span>
        <span className="text-slate-300">{info.desc}</span>
      </div>
    </div>
  );
}
