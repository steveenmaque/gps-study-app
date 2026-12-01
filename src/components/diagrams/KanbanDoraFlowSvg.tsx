import { useState } from 'react';

const COLS: Record<string, { title: string; desc: string }> = {
  ready: {
    title: 'Ready (Backlog priorizado por WSJF)',
    desc: 'Ítems pequeños listos para entrar cuando el sistema Pull tenga capacidad libre.',
  },
  dev: {
    title: 'Desarrollo (Límite WIP = 3)',
    desc: 'Limitar WIP evita multitarea destructiva y reduce Cycle Time según la Ley de Little.',
  },
  qa: {
    title: 'QA / Pruebas (Cuello de botella · WIP = 2)',
    desc: 'El cuello de botella dicta el Throughput real de todo el sistema; optimizar antes sin aliviar QA solo acumula cola.',
  },
  dora: {
    title: '4 Métricas DORA + DoD',
    desc: 'Miden velocidad (Frecuencia de despliegue, Lead Time) y estabilidad (Tasa de fallas, Tiempo de recuperación).',
  },
};

export function KanbanDoraFlowSvg() {
  const [col, setCol] = useState<string>('qa');
  const info = COLS[col]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 205"
        role="img"
        aria-label="Tablero Kanban con límites WIP, cuello de botella y métricas DORA"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <g onClick={() => setCol('ready')} className="cursor-pointer">
          <rect x="12" y="14" width="78" height="114" rx="7" fill={col === 'ready' ? '#1E3A8A' : '#1E293B'} stroke="#60A5FA" strokeWidth="1.4" />
          <text x="51" y="32" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontWeight="700">READY</text>
          <rect x="20" y="44" width="62" height="18" rx="4" fill="#0F172A" stroke="#475569" />
          <text x="51" y="56" textAnchor="middle" fill="#CBD5E1" fontSize="7.5">US-14</text>
          <rect x="20" y="68" width="62" height="18" rx="4" fill="#0F172A" stroke="#475569" />
          <text x="51" y="80" textAnchor="middle" fill="#CBD5E1" fontSize="7.5">US-15</text>
        </g>

        <g onClick={() => setCol('dev')} className="cursor-pointer">
          <rect x="98" y="14" width="78" height="114" rx="7" fill={col === 'dev' ? '#0369A1' : '#1E293B'} stroke="#38BDF8" strokeWidth="1.4" />
          <text x="137" y="32" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="700">DEV [3]</text>
          <rect x="106" y="44" width="62" height="18" rx="4" fill="#0F172A" stroke="#38BDF8" strokeOpacity="0.6" />
          <text x="137" y="56" textAnchor="middle" fill="#E2E8F0" fontSize="7.5">US-11</text>
          <rect x="106" y="68" width="62" height="18" rx="4" fill="#0F172A" stroke="#38BDF8" strokeOpacity="0.6" />
          <text x="137" y="80" textAnchor="middle" fill="#E2E8F0" fontSize="7.5">US-12</text>
        </g>

        <g onClick={() => setCol('qa')} className="cursor-pointer">
          <rect x="184" y="14" width="84" height="114" rx="7" fill={col === 'qa' ? '#78350F' : '#1E293B'} stroke="#FBBF24" strokeWidth="1.8" />
          <text x="226" y="32" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="700">QA [2] !</text>
          <rect x="192" y="44" width="68" height="18" rx="4" fill="#451A03" stroke="#FBBF24" />
          <text x="226" y="56" textAnchor="middle" fill="#FDE68A" fontSize="7.5">US-09</text>
          <rect x="192" y="68" width="68" height="18" rx="4" fill="#451A03" stroke="#FBBF24" />
          <text x="226" y="80" textAnchor="middle" fill="#FDE68A" fontSize="7.5">US-10</text>
          <text x="226" y="108" textAnchor="middle" fill="#FBBF24" fontSize="7.5" fontWeight="700">Cuello botella</text>
        </g>

        <g onClick={() => setCol('dora')} className="cursor-pointer">
          <rect x="276" y="14" width="72" height="114" rx="7" fill={col === 'dora' ? '#065F46' : '#1E293B'} stroke="#34D399" strokeWidth="1.4" />
          <text x="312" y="32" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontWeight="700">DONE</text>
          <rect x="284" y="44" width="56" height="18" rx="4" fill="#064E3B" stroke="#34D399" />
          <text x="312" y="56" textAnchor="middle" fill="#A7F3D0" fontSize="7.5">DoD ✓</text>
        </g>

        <g onClick={() => setCol('dora')} className="cursor-pointer">
          <rect x="12" y="140" width="336" height="50" rx="8" fill="#131C31" stroke="#34D399" strokeOpacity="0.6" />
          <text x="180" y="159" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontWeight="700">
            Ley de Little: WIP ≈ Throughput × Cycle Time
          </text>
          <text x="180" y="176" textAnchor="middle" fill="#CBD5E1" fontSize="8">
            DORA: Deploy Freq · Change Lead Time · Change Failure Rate · MTTR
          </text>
        </g>
      </svg>

      <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-xs">
        <span className="font-semibold text-amber-300">{info.title}: </span>
        <span className="text-slate-300">{info.desc}</span>
      </div>
    </div>
  );
}
