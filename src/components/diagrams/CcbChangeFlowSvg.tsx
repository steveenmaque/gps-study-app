import { useState } from 'react';

const NODES: Record<string, { title: string; desc: string }> = {
  cr: {
    title: '1 · Solicitud de Cambio (Change Request)',
    desc: 'Documenta necesidad de negocio y motivo. No todo ajuste menor requiere comité si está dentro de tolerancias.',
  },
  impact: {
    title: '2 · Análisis de Impacto Multidominio',
    desc: 'Evalúa efecto conjunto en Alcance, Cronograma, Costo, Riesgo, Calidad, Interesados y Contratos (MCDA / Costo-Beneficio).',
  },
  ccb: {
    title: '3 · Decisión y Derechos (CCB / PM / Sponsor)',
    desc: 'Quien tiene decision rights aprueba, rechaza o escala. Un cambio aprobado obliga a replanificar planes coherentes.',
  },
  val: {
    title: '4 · Validación y Entrega Segura',
    desc: 'QC genera Verified Deliverable; Validate Scope + UAT generan Accepted Deliverable. Feature Flags y Canary reducen riesgo.',
  },
};

export function CcbChangeFlowSvg() {
  const [step, setStep] = useState<string>('impact');
  const info = NODES[step]!;

  return (
    <div className="space-y-2.5">
      <svg
        viewBox="0 0 360 205"
        role="img"
        aria-label="Flujo integrado de control de cambios, análisis de impacto, CCB y validación"
        className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-700/70"
      >
        <defs>
          <marker id="ccb-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
          </marker>
        </defs>

        <line x1="94" y1="62" x2="108" y2="62" stroke="#38BDF8" strokeWidth="1.6" markerEnd="url(#ccb-arrow)" />
        <line x1="202" y1="62" x2="216" y2="62" stroke="#38BDF8" strokeWidth="1.6" markerEnd="url(#ccb-arrow)" />
        <path d="M280 98 L280 122" stroke="#34D399" strokeWidth="1.6" markerEnd="url(#ccb-arrow)" />

        <g onClick={() => setStep('cr')} className="cursor-pointer">
          <rect x="14" y="26" width="80" height="72" rx="7" fill={step === 'cr' ? '#1E3A8A' : '#1E293B'} stroke="#60A5FA" strokeWidth="1.5" />
          <text x="54" y="50" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontWeight="700">1. CR</text>
          <text x="54" y="66" textAnchor="middle" fill="#E2E8F0" fontSize="8">Change Log</text>
          <text x="54" y="80" textAnchor="middle" fill="#94A3B8" fontSize="7.5">Motivo claro</text>
        </g>

        <g onClick={() => setStep('impact')} className="cursor-pointer">
          <rect x="110" y="26" width="92" height="72" rx="7" fill={step === 'impact' ? '#78350F' : '#1E293B'} stroke="#FBBF24" strokeWidth="1.5" />
          <text x="156" y="48" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="700">2. IMPACTO</text>
          <text x="156" y="64" textAnchor="middle" fill="#E2E8F0" fontSize="8">Multidominio</text>
          <text x="156" y="78" textAnchor="middle" fill="#94A3B8" fontSize="7.5">MCDA + Riesgo</text>
        </g>

        <g onClick={() => setStep('ccb')} className="cursor-pointer">
          <rect x="218" y="26" width="128" height="72" rx="7" fill={step === 'ccb' ? '#4C1D95' : '#1E293B'} stroke="#A78BFA" strokeWidth="1.5" />
          <text x="282" y="48" textAnchor="middle" fill="#C4B5FD" fontSize="9.5" fontWeight="700">3. CCB / DECISIÓN</text>
          <text x="282" y="64" textAnchor="middle" fill="#E2E8F0" fontSize="8">Aprobar o escalar</text>
          <text x="282" y="78" textAnchor="middle" fill="#94A3B8" fontSize="7.5">Replan / Rebaseline</text>
        </g>

        <g onClick={() => setStep('val')} className="cursor-pointer">
          <rect x="14" y="124" width="332" height="62" rx="8" fill={step === 'val' ? '#065F46' : '#131C31'} stroke="#34D399" strokeWidth="1.5" />
          <text x="180" y="146" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontWeight="700">
            4. QC (Verified) → Validate Scope &amp; UAT (Accepted Deliverable)
          </text>
          <text x="180" y="164" textAnchor="middle" fill="#CBD5E1" fontSize="8">
            Entrega moderna: Feature Flags · Canary Release · Blue-Green · Rollback seguro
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
