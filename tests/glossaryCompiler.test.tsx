import { render } from '@testing-library/react';
import { StrictMode } from 'react';
import { describe, expect, it } from 'vitest';
import { NeutralRichText, StudyRichText } from '@/components/GlossaryText';
import { classU1C01 } from '@/data/classes/u1-c01';
import { getGlossaryMap } from '@/engines/dataLoader';
import { compileClassGlossaryTiers } from '@/engines/glossaryCompiler';

describe('glossaryCompiler', () => {
  it('applies 3-tier progressive decay per class without ever omitting explanations', () => {
    const map = getGlossaryMap();
    const compiled = compileClassGlossaryTiers(classU1C01, map);

    const tiersForPmbok: number[] = [];
    for (const segments of compiled.values()) {
      for (const seg of segments) {
        if (seg.kind === 'term' && seg.termId === 'pmbok') {
          tiersForPmbok.push(seg.tier);
          expect(seg.glossText.length).toBeGreaterThan(0);
        }
      }
    }

    expect(tiersForPmbok.length).toBeGreaterThanOrEqual(4);
    expect(tiersForPmbok[0]).toBe(1);
    expect(tiersForPmbok[1]).toBe(2);
    expect(tiersForPmbok[2]).toBe(2);
    expect(tiersForPmbok[3]).toBe(3);
  });

  it('remains deterministic under React StrictMode double-renders', () => {
    const map = getGlossaryMap();
    const compiled = compileClassGlossaryTiers(classU1C01, map);
    const key = 'u1-c01-t00:exp:1';

    const { container } = render(
      <StrictMode>
        <StudyRichText blockKey={key} compiledGlossary={compiled} onSelectTerm={() => {}} />
      </StrictMode>,
    );

    const tierBadge = container.querySelector('[data-glossary-tier]');
    expect(tierBadge).toHaveAttribute('data-glossary-tier', '1');
  });

  it('renders ZERO inline parentheses and zero highlight pill classes in NeutralRichText', () => {
    const { container } = render(
      <NeutralRichText
        text="El [[term:golive]] del [[term:erp]] requiere control."
        onSelectTerm={() => {}}
      />,
    );
    expect(container.textContent).not.toContain('(');
    expect(container.textContent).not.toContain(')');
    const buttons = container.querySelectorAll('button');
    expect(buttons).toHaveLength(2);
    buttons.forEach((btn) => {
      expect(btn.className).not.toContain('bg-slate-800');
      expect(btn.className).not.toContain('border-slate-600');
      expect(btn.className).not.toContain('text-sky-300');
    });
  });
});
