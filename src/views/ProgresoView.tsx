import { Check, Copy, Download, RotateCcw, Upload } from 'lucide-react';
import { useState, type ChangeEvent } from 'react';
import { getCurriculumManifest } from '@/engines/dataLoader';
import {
  exportCompactSyncCode,
  exportStateAsJson,
  loadPreImportBackup,
  mergePersistedStates,
  parseAndValidateImport,
} from '@/engines/storageSync';
import type { PersistedStateV1, SyncEnvelopeV1 } from '@/types/persistence';

interface ProgresoViewProps {
  state: PersistedStateV1;
  onReplaceState: (next: PersistedStateV1) => void;
}

export function ProgresoView({ state, onReplaceState }: ProgresoViewProps) {
  const manifest = getCurriculumManifest();
  const [importText, setImportText] = useState('');
  const [pendingEnvelope, setPendingEnvelope] = useState<SyncEnvelopeV1 | null>(null);
  const [importWarnings, setImportWarnings] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const backupAvailable = loadPreImportBackup() !== null;
  const totalVisited = Object.values(state.studyVisitedSections).reduce(
    (acc, arr) => acc + arr.length,
    0,
  );
  const passedAttempts = state.quizAttempts.filter((a) => a.passed).length;

  const handleDownloadJson = () => {
    const json = exportStateAsJson(state, manifest.corpusVersion);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gps-pmbok8-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'ok', text: 'Archivo JSON de progreso descargado.' });
  };

  const handleCopySyncCode = async () => {
    const code = exportCompactSyncCode(state, manifest.corpusVersion);
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setFeedback({ type: 'ok', text: 'Código rápido copiado al portapapeles.' });
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      setImportText(code);
      setFeedback({
        type: 'ok',
        text: 'Tu navegador bloqueó el portapapeles automático; el código quedó en el cuadro inferior para copiarlo.',
      });
    }
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      validateImportPayload(content);
    };
    reader.readAsText(file);
  };

  const validateImportPayload = (raw: string) => {
    try {
      const { envelope, warnings } = parseAndValidateImport(raw, manifest.corpusVersion);
      setPendingEnvelope(envelope);
      setImportWarnings(warnings);
      setFeedback(null);
    } catch (err: unknown) {
      setPendingEnvelope(null);
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Error validando archivo o código.',
      });
    }
  };

  const applyImport = (mode: 'merge' | 'replace') => {
    if (!pendingEnvelope) return;
    const next =
      mode === 'merge'
        ? mergePersistedStates(state, pendingEnvelope.payload)
        : pendingEnvelope.payload;
    onReplaceState(next);
    setPendingEnvelope(null);
    setImportText('');
    setFeedback({
      type: 'ok',
      text:
        mode === 'merge'
          ? 'Progreso fusionado sin perder tus avances locales.'
          : 'Progreso reemplazado por el archivo importado (respaldo previo guardado).',
    });
  };

  const handleRestoreBackup = () => {
    const backup = loadPreImportBackup();
    if (!backup) return;
    onReplaceState(backup);
    setFeedback({ type: 'ok', text: 'Respaldo anterior a la última importación restaurado.' });
  };

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-3">
        <h1 className="text-lg font-bold text-slate-100">Tu Progreso y Sincronización</h1>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p className="text-lg font-extrabold text-sky-300">{totalVisited}</p>
            <p className="text-[11px] text-slate-400">Temas leídos</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p className="text-lg font-extrabold text-emerald-300">{passedAttempts}</p>
            <p className="text-[11px] text-slate-400">Quizzes ≥80%</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p className="text-lg font-extrabold text-amber-300">{state.vnRuns.length}</p>
            <p className="text-[11px] text-slate-400">Simulaciones</p>
          </div>
        </div>
      </section>

      {/* Export / Sync */}
      <section className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-3">
        <h2 className="text-sm font-bold text-slate-100">Exportar progreso (PC ↔ Celular)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleDownloadJson}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 text-xs font-bold text-slate-950 hover:bg-sky-400"
          >
            <Download className="w-4 h-4" />
            Exportar JSON (.json)
          </button>
          <button
            type="button"
            onClick={handleCopySyncCode}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-4 text-xs font-bold text-slate-100 hover:bg-slate-700"
          >
            {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            {copiedCode ? '¡Código copiado!' : 'Copiar código rápido'}
          </button>
        </div>
      </section>

      {/* Import */}
      <section className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-3">
        <h2 className="text-sm font-bold text-slate-100">Importar JSON o Código Rápido</h2>

        <label className="flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-600 bg-slate-950/60 px-4 text-xs font-semibold text-sky-300 hover:border-sky-400">
          <Upload className="w-4 h-4" />
          Seleccionar archivo .json desde tu dispositivo
          <input type="file" accept=".json,application/json" onChange={handleFileUpload} className="hidden" />
        </label>

        <textarea
          rows={3}
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
          placeholder="O pega aquí un código rápido (GPS1:...) o el contenido JSON..."
          className="w-full rounded-xl border border-slate-700 bg-slate-950/70 p-3 text-xs font-mono text-slate-200 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
        />

        <button
          type="button"
          onClick={() => validateImportPayload(importText)}
          disabled={!importText.trim()}
          className="w-full min-h-[44px] rounded-xl bg-slate-800 px-4 text-xs font-bold text-slate-100 disabled:opacity-50 hover:bg-slate-700"
        >
          Verificar archivo o código
        </button>

        {pendingEnvelope && (
          <div className="rounded-xl border border-emerald-700/70 bg-emerald-950/25 p-3.5 space-y-2.5 text-xs">
            <p className="font-bold text-emerald-300">
              Archivo válido · Exportado el {new Date(pendingEnvelope.exportedAt).toLocaleString()}
            </p>
            {importWarnings.map((w, i) => (
              <p key={i} className="text-amber-300">{w}</p>
            ))}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => applyImport('merge')}
                className="min-h-[44px] rounded-lg bg-emerald-500 px-3 font-bold text-slate-950 hover:bg-emerald-400"
              >
                Fusión inteligente (Recomendado)
              </button>
              <button
                type="button"
                onClick={() => applyImport('replace')}
                className="min-h-[44px] rounded-lg border border-amber-600 bg-amber-950/50 px-3 font-bold text-amber-200 hover:bg-amber-900/60"
              >
                Reemplazo completo
              </button>
            </div>
          </div>
        )}

        {feedback && (
          <p
            className={`rounded-xl border p-3 text-xs ${
              feedback.type === 'ok'
                ? 'border-emerald-700/60 bg-emerald-950/30 text-emerald-200'
                : 'border-rose-700/60 bg-rose-950/30 text-rose-200'
            }`}
          >
            {feedback.text}
          </p>
        )}

        {backupAvailable && (
          <button
            type="button"
            onClick={handleRestoreBackup}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-4 text-xs font-semibold text-slate-300 hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restaurar respaldo previo a última importación
          </button>
        )}
      </section>

      {/* Attempt History */}
      {state.quizAttempts.length > 0 && (
        <section className="rounded-2xl border border-slate-700 bg-slate-900 p-4 space-y-2.5">
          <h2 className="text-sm font-bold text-slate-100">Historial reciente de intentos</h2>
          <div className="space-y-2">
            {[...state.quizAttempts]
              .reverse()
              .slice(0, 8)
              .map((att) => (
                <div
                  key={att.attemptId}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs"
                >
                  <div>
                    <p className="font-semibold text-slate-200">
                      {att.classId.toUpperCase()} · {att.mode}
                    </p>
                    <p className="text-slate-400">
                      {new Date(att.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`font-mono font-bold ${
                      att.passed ? 'text-emerald-300' : 'text-amber-300'
                    }`}
                  >
                    {att.scorePercent}% ({att.correctCount}/{att.totalCount})
                  </span>
                </div>
              ))}
          </div>
        </section>
      )}
    </div>
  );
}
