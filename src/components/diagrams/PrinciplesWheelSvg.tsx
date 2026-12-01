import { useState } from 'react';

const ITEMS: Record<string, { title: string; desc: string }> = {
  p1: {
    title: '1 · Visión Holística',
    desc: 'Ver el proyecto como sistema completo de interdependencias, evitando optimizaciones locales que dañan el todo.',
  },
  p2: {
    title: '2 · Enfoque en Valor',
    desc: 'El valor neto percibido guía cada decisión de alcance, prioridad y entrega más allá de cumplir tareas.',
  },
  p3: {
    title: '3 · Calidad Incorporada',
    desc: 'Diseñar prevención y criterios de calidad dentro de procesos y código en vez de inspeccionar defectos al final.',
  },
  p4: {
    title: '4 · Liderazgo Responsable',
    desc: 'Ejercer integridad, accountability y seguridad psicológica para que el equipo reporte riesgos sin temor.',
  },
  p5: {
    title: '5 · Sostenibilidad',
    desc: 'Equilibrar personas, viabilidad económica y huella ambiental (People, Prosperity, Planet) en todas las áreas.',
  },
  p6: {
    title: '6 · Cultura Empoderada',
    desc: 'Fomentar autonomía con guardrails claros, acuerdos explícitos de equipo y colaboración diversa.',
  },
};

export function PrinciplesWheelSvg() {
  const [selected, setSelected] = useState<string>('p1');
  const info = ITEMS[selected]!;

  const cards = [
    { id: 'p1', label: '1. Holística', sub: 'Sistemas', x: 14, y: 18, color: '#38BDF8', fill: '#0369A1' },
    { id: 'p2', label: '2. Valor', sub: 'Outcomes', x: 128, y: 18, color: '#34D399', fill: '#065F46' },
    { id: 'p3', label: '3. Calidad', sub: 'Prevención', x: 242, y: 18, color: '#A78BFA', fill: '#4C1D95' },
    { id: 'p4', label: '4. Liderazgo', sub: 'Accountable', x: 14, y: 126, color: '#FBBF24', fill: '#78350F' },
    { id: 'p5', label: '5. Sostenible', sub: '3 dimensiones', x: 128, y: 126, color: '#2DD4BF', fill: '#115E59' },
    { id: 'p6', label: '6. Empoderada', sub: 'Guardrails', x: 242, y: 126, color: '#F472B6', fill: '#831843' },
  ];

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 205"
        role="img"
        aria-label="Los 6 principios accionables de PMBOK 8 alrededor del núcleo de entorno y ética"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <rect x="34" y="82" width="292" height="32" rx="16" fill="#131C31" stroke="#475569" strokeDasharray="4 3" />
        <text x="180" y="102" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontWeight="700">
          MINDSET + ÉTICA PMI + ENTORNO (EEFs / OPAs)
        </text>

        {cards.map((c) => {
          const active = selected === c.id;
          return (
            <g key={c.id} onClick={() => setSelected(c.id)} className="cursor-pointer">
              <rect
                x={c.x}
                y={c.y}
                width="104"
                height="52"
                rx="8"
                fill={active ? c.fill : '#1E293B'}
                stroke={c.color}
                strokeWidth={active ? '2' : '1.4'}
              />
              <text x={c.x + 52} y={c.y + 23} textAnchor="middle" fill="#F1F5F9" fontSize="10" fontWeight="700">
                {c.label}
              </text>
              <text x={c.x + 52} y={c.y + 39} textAnchor="middle" fill="#CBD5E1" fontSize="8.5">
                {c.sub}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-xs">
        <span className="font-semibold text-sky-300">{info.title}: </span>
        <span className="text-slate-300">{info.desc}</span>
      </div>
    </div>
  );
}
