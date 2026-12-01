import { useState } from 'react';

const QUADS: Record<string, { title: string; desc: string }> = {
  manage: {
    title: 'Alto Poder + Alto Interés → Gestionar de cerca',
    desc: 'Involucramiento continuo, decisiones conjuntas y alineamiento frecuente (Sponsor, Product Owner, usuarios clave).',
  },
  satisfy: {
    title: 'Alto Poder + Bajo Interés → Mantener satisfecho',
    desc: 'Informes ejecutivos puntuales sobre hitos y cumplimiento sin saturarlos con detalles operativos (Regulador, Gerencia).',
  },
  inform: {
    title: 'Bajo Poder + Alto Interés → Mantener informado',
    desc: 'Comunicación clara, demos y capacitación temprana para construir adopción (Operadores, mesa de ayuda, usuarios).',
  },
  monitor: {
    title: 'Bajo Poder + Bajo Interés → Monitorear',
    desc: 'Seguimiento ligero y canales generales; revisar periódicamente si su interés o poder cambia en el ciclo.',
  },
};

export function StakeholderMatrixSvg() {
  const [quad, setQuad] = useState<string>('manage');
  const info = QUADS[quad]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 205"
        role="img"
        aria-label="Matriz Poder versus Interés para priorizar gestión de interesados"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <text x="200" y="192" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontWeight="700">
          INTERÉS EN EL PROYECTO →
        </text>
        <text
          x="18"
          y="96"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="9.5"
          fontWeight="700"
          transform="rotate(-90 18 96)"
        >
          PODER / INFLUENCIA →
        </text>

        <g onClick={() => setQuad('satisfy')} className="cursor-pointer">
          <rect x="44" y="16" width="148" height="76" rx="8" fill={quad === 'satisfy' ? '#78350F' : '#1E293B'} stroke="#FBBF24" strokeWidth="1.5" />
          <text x="118" y="46" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">MANTENER SATISFECHO</text>
          <text x="118" y="64" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">Alto Poder · Bajo Interés</text>
        </g>

        <g onClick={() => setQuad('manage')} className="cursor-pointer">
          <rect x="200" y="16" width="148" height="76" rx="8" fill={quad === 'manage' ? '#065F46' : '#1E293B'} stroke="#34D399" strokeWidth="1.8" />
          <text x="274" y="46" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700">GESTIONAR DE CERCA</text>
          <text x="274" y="64" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">Alto Poder · Alto Interés</text>
        </g>

        <g onClick={() => setQuad('monitor')} className="cursor-pointer">
          <rect x="44" y="98" width="148" height="74" rx="8" fill={quad === 'monitor' ? '#334155' : '#1E293B'} stroke="#64748B" strokeWidth="1.5" />
          <text x="118" y="128" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontWeight="700">MONITOREAR</text>
          <text x="118" y="146" textAnchor="middle" fill="#94A3B8" fontSize="8.5">Bajo Poder · Bajo Interés</text>
        </g>

        <g onClick={() => setQuad('inform')} className="cursor-pointer">
          <rect x="200" y="98" width="148" height="74" rx="8" fill={quad === 'inform' ? '#0369A1' : '#1E293B'} stroke="#38BDF8" strokeWidth="1.5" />
          <text x="274" y="128" textAnchor="middle" fill="#7DD3FC" fontSize="10" fontWeight="700">MANTENER INFORMADO</text>
          <text x="274" y="146" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">Bajo Poder · Alto Interés</text>
        </g>
      </svg>

      <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-xs">
        <span className="font-semibold text-sky-300">{info.title}: </span>
        <span className="text-slate-300">{info.desc}</span>
      </div>
    </div>
  );
}
