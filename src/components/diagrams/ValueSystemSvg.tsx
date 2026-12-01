import { useState } from 'react';

const ZONES: Record<string, { title: string; desc: string }> = {
  externo: {
    title: 'Entorno Externo',
    desc: 'Economía y mercado, leyes y regulaciones, tecnología emergente, entorno competitivo y factores sociales/ambientales.',
  },
  interno: {
    title: 'Entorno Interno',
    desc: 'Cultura y estructura, gobernanza y liderazgo, infraestructura y TI, políticas/procesos y repositorios de conocimiento.',
  },
  circuito: {
    title: 'Circuito Cerrado de Valor',
    desc: 'Estrategia → Iniciativas → Entregables → Outcomes → Beneficios → Valor, regresando con Feedback para ajustar rumbo.',
  },
};

export function ValueSystemSvg() {
  const [zone, setZone] = useState<string>('circuito');
  const info = ZONES[zone]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 200"
        role="img"
        aria-label="Sistema para la entrega de valor rodeado de entorno interno y externo con feedback"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <defs>
          <marker id="vs-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
          </marker>
          <marker id="vs-fb" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#34D399" />
          </marker>
        </defs>

        {/* External Environment outer box */}
        <g onClick={() => setZone('externo')} className="cursor-pointer">
          <rect x="8" y="8" width="344" height="184" rx="12" fill={zone === 'externo' ? '#172554' : '#0F172A'} stroke="#475569" strokeDasharray="5 4" strokeWidth="1.5" />
          <text x="180" y="25" textAnchor="middle" fill="#94A3B8" fontSize="9" fontWeight="700">
            ENTORNO EXTERNO (Leyes · Mercado · Regulación · Sociedad)
          </text>
        </g>

        {/* Internal Environment middle box */}
        <g onClick={() => setZone('interno')} className="cursor-pointer">
          <rect x="22" y="34" width="316" height="146" rx="10" fill={zone === 'interno' ? '#1E293B' : '#131C31'} stroke="#64748B" strokeWidth="1.5" />
          <text x="180" y="51" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontWeight="700">
            ENTORNO INTERNO (Cultura · Gobernanza · Políticas · TI)
          </text>
        </g>

        {/* Value Loop */}
        <g onClick={() => setZone('circuito')} className="cursor-pointer">
          <rect x="34" y="66" width="66" height="36" rx="6" fill="#1E293B" stroke="#38BDF8" />
          <text x="67" y="88" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontWeight="700">Estrategia</text>

          <rect x="114" y="66" width="66" height="36" rx="6" fill="#1E293B" stroke="#38BDF8" />
          <text x="147" y="88" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontWeight="700">Iniciativas</text>

          <rect x="194" y="66" width="66" height="36" rx="6" fill="#1E293B" stroke="#38BDF8" />
          <text x="227" y="88" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontWeight="700">Entregables</text>

          <rect x="274" y="66" width="52" height="36" rx="6" fill="#065F46" stroke="#34D399" />
          <text x="300" y="84" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontWeight="700">Valor</text>
          <text x="300" y="95" textAnchor="middle" fill="#A7F3D0" fontSize="7">Outcome</text>

          <line x1="100" y1="84" x2="112" y2="84" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#vs-arrow)" />
          <line x1="180" y1="84" x2="192" y2="84" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#vs-arrow)" />
          <line x1="260" y1="84" x2="272" y2="84" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#vs-arrow)" />

          {/* Feedback return */}
          <path d="M300 104 L300 144 L67 144 L67 106" stroke="#34D399" strokeWidth="2" fill="none" markerEnd="url(#vs-fb)" />
          <rect x="112" y="132" width="144" height="22" rx="11" fill="#064E3B" stroke="#34D399" />
          <text x="184" y="146" textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontWeight="700">
            FEEDBACK + INFORMACIÓN + AJUSTES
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
