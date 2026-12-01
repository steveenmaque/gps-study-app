import { useState } from 'react';

const STEPS: Record<string, { title: string; desc: string }> = {
  kickoff: {
    title: 'Kickoff y Cadencia Operativa',
    desc: 'Transforma el plan en compromisos claros de entrega, handoffs entre áreas y reglas de escalamiento.',
  },
  issues: {
    title: 'Issue Log y Triage (Severidad ≠ Prioridad)',
    desc: 'Registra bloqueos reales ya ocurridos y los prioriza según impacto al negocio y urgencia, no solo gravedad técnica.',
  },
  qa: {
    title: 'QA (Procesos) + Quality Gates',
    desc: 'QA audita y mejora la forma de trabajar durante la ejecución (health checks, CI) antes de depender solo de pruebas tardías.',
  },
  knowledge: {
    title: 'Conocimiento Tácito/Explícito y RCA sin culpa',
    desc: 'Captura aprendizajes en marcha para no perder saber crítico y analiza fallas buscando causas del sistema, no culpables.',
  },
};

export function ExecutionQaLoopSvg() {
  const [step, setStep] = useState<string>('qa');
  const info = STEPS[step]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 205"
        role="img"
        aria-label="Ciclo de ejecución: Kickoff, Triage de Issues, QA Gates y Gestión del Conocimiento"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <defs>
          <marker id="ex-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
          </marker>
        </defs>

        {/* Cycle arrows */}
        <line x1="168" y1="54" x2="192" y2="54" stroke="#38BDF8" strokeWidth="1.8" markerEnd="url(#ex-arrow)" />
        <line x1="274" y1="90" x2="274" y2="112" stroke="#38BDF8" strokeWidth="1.8" markerEnd="url(#ex-arrow)" />
        <line x1="192" y1="150" x2="168" y2="150" stroke="#38BDF8" strokeWidth="1.8" markerEnd="url(#ex-arrow)" />
        <line x1="88" y1="114" x2="88" y2="92" stroke="#38BDF8" strokeWidth="1.8" markerEnd="url(#ex-arrow)" />

        <g onClick={() => setStep('kickoff')} className="cursor-pointer">
          <rect x="16" y="20" width="150" height="68" rx="8" fill={step === 'kickoff' ? '#1E3A8A' : '#1E293B'} stroke="#60A5FA" strokeWidth="1.5" />
          <text x="91" y="44" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="700">1. KICKOFF & RITMO</text>
          <text x="91" y="61" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">Handoffs y compromiso</text>
          <text x="91" y="75" textAnchor="middle" fill="#94A3B8" fontSize="8">Entrega progresiva</text>
        </g>

        <g onClick={() => setStep('qa')} className="cursor-pointer">
          <rect x="194" y="20" width="150" height="68" rx="8" fill={step === 'qa' ? '#065F46' : '#1E293B'} stroke="#34D399" strokeWidth="1.5" />
          <text x="269" y="44" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700">2. QA & QUALITY GATES</text>
          <text x="269" y="61" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">Calidad en el proceso</text>
          <text x="269" y="75" textAnchor="middle" fill="#94A3B8" fontSize="8">Checks automáticos</text>
        </g>

        <g onClick={() => setStep('issues')} className="cursor-pointer">
          <rect x="194" y="114" width="150" height="68" rx="8" fill={step === 'issues' ? '#7F1D1D' : '#1E293B'} stroke="#F87171" strokeWidth="1.5" />
          <text x="269" y="138" textAnchor="middle" fill="#FCA5A5" fontSize="10" fontWeight="700">3. ISSUE TRIAGE</text>
          <text x="269" y="155" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">Severidad vs Prioridad</text>
          <text x="269" y="169" textAnchor="middle" fill="#94A3B8" fontSize="8">War room & 3C</text>
        </g>

        <g onClick={() => setStep('knowledge')} className="cursor-pointer">
          <rect x="16" y="114" width="150" height="68" rx="8" fill={step === 'knowledge' ? '#4C1D95' : '#1E293B'} stroke="#A78BFA" strokeWidth="1.5" />
          <text x="91" y="138" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontWeight="700">4. APRENDIZAJE & RCA</text>
          <text x="91" y="155" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">Tácito ↔ Explícito</text>
          <text x="91" y="169" textAnchor="middle" fill="#94A3B8" fontSize="8">Postmortem sin culpa</text>
        </g>
      </svg>

      <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-xs">
        <span className="font-semibold text-sky-300">{info.title}: </span>
        <span className="text-slate-300">{info.desc}</span>
      </div>
    </div>
  );
}
