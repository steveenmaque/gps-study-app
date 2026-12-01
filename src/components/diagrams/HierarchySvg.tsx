import { useState } from 'react';

const NODES: Record<string, { title: string; desc: string }> = {
  estrategia: {
    title: 'Estrategia y Objetivos',
    desc: 'Define la dirección organizacional (visión y metas) que justifica en qué invertir.',
  },
  portafolio: {
    title: 'Portafolio',
    desc: 'Prioriza, balancea recursos, acelera o cancela programas, proyectos y operaciones para maximizar valor.',
  },
  programa: {
    title: 'Programa',
    desc: 'Coordina proyectos relacionados (A + B) para capturar beneficios que no existirían por separado.',
  },
  proyecto: {
    title: 'Proyectos (en programa o stand-alone)',
    desc: 'Iniciativas temporales en contexto único que entregan cambios y habilitan beneficios.',
  },
  producto: {
    title: 'Producto',
    desc: 'Vive durante años: nace en un proyecto MVP, pasa a operación, recibe mejoras y eventualmente se retira.',
  },
  operacion: {
    title: 'Operaciones',
    desc: 'Trabajo continuo y repetitivo que sostiene el negocio diario y mantiene vivo el producto.',
  },
};

export function HierarchySvg() {
  const [selected, setSelected] = useState<string>('portafolio');
  const info = NODES[selected]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 225"
        role="img"
        aria-label="Jerarquía organizacional: Estrategia, Portafolio, Programa, Proyectos, Producto y Operaciones"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        {/* Connectors */}
        <path d="M180 42 L180 58" stroke="#475569" strokeWidth="2" />
        <path d="M180 94 L180 112 M95 112 L270 112 M95 112 L95 124 M270 112 L270 124" stroke="#475569" strokeWidth="2" fill="none" />
        <path d="M95 158 L95 174 M55 174 L135 174 M55 174 L55 182 M135 174 L135 182" stroke="#475569" strokeWidth="1.5" fill="none" />
        <path d="M270 158 L270 182" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Estrategia */}
        <g onClick={() => setSelected('estrategia')} className="cursor-pointer">
          <rect x="85" y="10" width="190" height="32" rx="8" fill={selected === 'estrategia' ? '#0369A1' : '#1E293B'} stroke="#38BDF8" strokeWidth="1.5" />
          <text x="180" y="30" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700">ESTRATEGIA ORGANIZACIONAL</text>
        </g>

        {/* Portafolio */}
        <g onClick={() => setSelected('portafolio')} className="cursor-pointer">
          <rect x="65" y="58" width="230" height="36" rx="8" fill={selected === 'portafolio' ? '#0369A1' : '#1E293B'} stroke="#38BDF8" strokeWidth="1.5" />
          <text x="180" y="75" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700">PORTAFOLIO</text>
          <text x="180" y="88" textAnchor="middle" fill="#94A3B8" fontSize="9">Prioriza · Balancea · Asigna · Cancela</text>
        </g>

        {/* Programa */}
        <g onClick={() => setSelected('programa')} className="cursor-pointer">
          <rect x="20" y="124" width="150" height="34" rx="7" fill={selected === 'programa' ? '#065F46' : '#1E293B'} stroke="#34D399" strokeWidth="1.5" />
          <text x="95" y="140" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700">PROGRAMA</text>
          <text x="95" y="152" textAnchor="middle" fill="#94A3B8" fontSize="8.5">Beneficio sinérgico</text>
        </g>

        {/* Producto */}
        <g onClick={() => setSelected('producto')} className="cursor-pointer">
          <rect x="195" y="124" width="145" height="34" rx="7" fill={selected === 'producto' ? '#78350F' : '#1E293B'} stroke="#FBBF24" strokeWidth="1.5" />
          <text x="267" y="140" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700">PRODUCTO (Años)</text>
          <text x="267" y="152" textAnchor="middle" fill="#94A3B8" fontSize="8.5">MVP → Mejoras → Retiro</text>
        </g>

        {/* Proyectos */}
        <g onClick={() => setSelected('proyecto')} className="cursor-pointer">
          <rect x="14" y="182" width="80" height="32" rx="6" fill={selected === 'proyecto' ? '#0369A1' : '#1E293B'} stroke="#60A5FA" strokeWidth="1.5" />
          <text x="54" y="202" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontWeight="700">Proyecto A</text>

          <rect x="100" y="182" width="80" height="32" rx="6" fill={selected === 'proyecto' ? '#0369A1' : '#1E293B'} stroke="#60A5FA" strokeWidth="1.5" />
          <text x="140" y="202" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontWeight="700">Proyecto B</text>
        </g>

        {/* Operacion */}
        <g onClick={() => setSelected('operacion')} className="cursor-pointer">
          <rect x="195" y="182" width="145" height="32" rx="6" fill={selected === 'operacion' ? '#4C1D95' : '#1E293B'} stroke="#A78BFA" strokeWidth="1.5" />
          <text x="267" y="202" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="700">OPERACIONES (Continuo)</text>
        </g>
      </svg>

      <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-xs">
        <span className="font-semibold text-sky-300">{info.title}: </span>
        <span className="text-slate-300">{info.desc}</span>
      </div>
    </div>
  );
}
