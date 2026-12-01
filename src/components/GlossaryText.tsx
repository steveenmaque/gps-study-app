import { useMemo } from 'react';
import {
  compileNeutralSegments,
  type CompiledClassGlossary,
  type CompiledSegment,
} from '@/engines/glossaryCompiler';
import { getGlossaryMap } from '@/engines/dataLoader';
import type { GlossaryEntry } from '@/types/curriculum';

interface StudyRichTextProps {
  blockKey: string;
  compiledGlossary: CompiledClassGlossary;
  fallbackText?: string;
  onSelectTerm: (entry: GlossaryEntry) => void;
}

export function StudyRichText({
  blockKey,
  compiledGlossary,
  fallbackText = '',
  onSelectTerm,
}: StudyRichTextProps) {
  const glossaryMap = useMemo(() => getGlossaryMap(), []);
  const segments = compiledGlossary.get(blockKey);

  if (!segments) {
    return <>{fallbackText}</>;
  }

  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') {
          return <span key={idx}>{seg.value}</span>;
        }
        const entry = glossaryMap.get(seg.termId);
        return (
          <span key={`${seg.termId}-${idx}`} className="inline">
            <button
              type="button"
              onClick={() => entry && onSelectTerm(entry)}
              className="inline font-semibold text-sky-300 underline decoration-sky-500/50 decoration-dotted underline-offset-4 hover:text-sky-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded px-0.5"
            >
              {seg.term}
            </button>{' '}
            <span
              className="text-[0.86em] text-slate-400 font-normal"
              data-glossary-tier={seg.tier}
            >
              ({seg.glossText})
            </span>
          </span>
        );
      })}
    </>
  );
}

interface NeutralRichTextProps {
  text: string;
  onSelectTerm: (entry: GlossaryEntry) => void;
}

/**
 * Renders text for Quizzes and Visual Novels:
 * - Zero inline parentheses
 * - Tapping an English term/acronym opens only its literal neutralTranslation
 */
export function NeutralRichText({ text, onSelectTerm }: NeutralRichTextProps) {
  const glossaryMap = useMemo(() => getGlossaryMap(), []);
  const segments: CompiledSegment[] = useMemo(
    () => compileNeutralSegments(text, glossaryMap),
    [text, glossaryMap],
  );

  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') {
          return <span key={idx}>{seg.value}</span>;
        }
        const entry = glossaryMap.get(seg.termId);
        return (
          <button
            key={`${seg.termId}-${idx}`}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (entry) onSelectTerm(entry);
            }}
            title="Tocar para ver traducción literal"
            className="inline font-normal text-inherit bg-transparent border-0 p-0 m-0 cursor-pointer hover:underline decoration-slate-400/50 underline-offset-4"
          >
            {seg.term}
          </button>
        );
      })}
    </>
  );
}
