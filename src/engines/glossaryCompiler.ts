import type { ClassContent, GlossaryEntry } from '@/types/curriculum';

export type GlossaryTier = 1 | 2 | 3;

export interface TextTokenSegment {
  kind: 'text';
  value: string;
}

export interface TermTokenSegment {
  kind: 'term';
  termId: string;
  term: string;
  tier: GlossaryTier;
  glossText: string;
  neutralTranslation: string;
}

export type CompiledSegment = TextTokenSegment | TermTokenSegment;

export type CompiledClassGlossary = Map<string, CompiledSegment[]>;

const TERM_TOKEN_RE = /\[\[term:([a-z0-9_]+)\]\]/g;

export function extractTermIds(text: string): string[] {
  const ids: string[] = [];
  let match: RegExpExecArray | null;
  const re = new RegExp(TERM_TOKEN_RE.source, 'g');
  while ((match = re.exec(text)) !== null) {
    if (match[1]) ids.push(match[1]);
  }
  return ids;
}

export function compileSegmentsWithCounts(
  text: string,
  glossaryMap: Map<string, GlossaryEntry>,
  counts: Map<string, number>,
): CompiledSegment[] {
  const segments: CompiledSegment[] = [];
  let lastIdx = 0;
  const re = new RegExp(TERM_TOKEN_RE.source, 'g');
  let match: RegExpExecArray | null;

  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIdx) {
      segments.push({ kind: 'text', value: text.slice(lastIdx, match.index) });
    }
    const termId = match[1] ?? '';
    const entry = glossaryMap.get(termId);
    if (!entry) {
      segments.push({ kind: 'text', value: match[0] });
    } else {
      const nextCount = (counts.get(termId) ?? 0) + 1;
      counts.set(termId, nextCount);
      let tier: GlossaryTier = 3;
      let glossText = entry.tier3Whisper;
      if (nextCount === 1) {
        tier = 1;
        glossText = entry.tier1Full;
      } else if (nextCount <= 3) {
        tier = 2;
        glossText = entry.tier2Short;
      }
      segments.push({
        kind: 'term',
        termId: entry.termId,
        term: entry.term,
        tier,
        glossText,
        neutralTranslation: entry.neutralTranslation,
      });
    }
    lastIdx = re.lastIndex;
  }

  if (lastIdx < text.length) {
    segments.push({ kind: 'text', value: text.slice(lastIdx) });
  }
  return segments;
}

/**
 * Compiles all [[term:...]] tokens across a ClassContent object in strict chronological
 * reading order, resetting counters per class. Safe under React StrictMode and preserves
 * exact tiering when viewing any single section inside RemediationSheet.
 */
export function compileClassGlossaryTiers(
  classContent: ClassContent,
  glossaryMap: Map<string, GlossaryEntry>,
): CompiledClassGlossary {
  const counts = new Map<string, number>();
  const compiled: CompiledClassGlossary = new Map();

  const register = (key: string, text: string | null | undefined) => {
    if (!text) return;
    compiled.set(key, compileSegmentsWithCounts(text, glossaryMap, counts));
  };

  register('bridgeIn', classContent.bridgeIn);

  for (const section of classContent.sections) {
    register(`${section.id}:summaryLead`, section.summaryLead);
    section.explanation.forEach((p, idx) => {
      register(`${section.id}:exp:${idx}`, p);
    });
    section.keyBullets?.forEach((b, idx) => {
      register(`${section.id}:bullet:${idx}:label`, b.label);
      register(`${section.id}:bullet:${idx}:detail`, b.detail);
    });
    register(`${section.id}:example:title`, section.example.title);
    register(`${section.id}:example:body`, section.example.body);
    if (section.professorMindset) {
      register(`${section.id}:mindset:std`, section.professorMindset.standardView);
      register(`${section.id}:mindset:prac`, section.professorMindset.practicalView);
    }
  }

  register('closingCase:context', classContent.closingCase.context);
  register('closingCase:whatWentWrong', classContent.closingCase.whatWentWrong);
  classContent.closingCase.sixLenses.forEach((lens, idx) => {
    register(`closingCase:lens:${idx}:q`, lens.question);
    register(`closingCase:lens:${idx}:d`, lens.diagnosis);
  });
  register('bridgeOut', classContent.bridgeOut);

  return compiled;
}

/**
 * Neutral compiler for Quiz & Visual Novel mode:
 * Never tracks or injects inline explanations; produces pure tap-chips with neutralTranslation only.
 */
export function compileNeutralSegments(
  text: string,
  glossaryMap: Map<string, GlossaryEntry>,
): CompiledSegment[] {
  const dummyCounts = new Map<string, number>();
  return compileSegmentsWithCounts(text, glossaryMap, dummyCounts).map((seg) =>
    seg.kind === 'term' ? { ...seg, glossText: '' } : seg,
  );
}
