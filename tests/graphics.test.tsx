import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ALL_DIAGRAM_IDS, DIAGRAM_META, DiagramCard } from '@/components/diagrams/DiagramRegistry';

describe('SVG Diagrams & Graphics Integrity', () => {
  it('renders all 16 dark-mode SVG diagrams with valid viewBox and accessible roles', () => {
    expect(ALL_DIAGRAM_IDS).toHaveLength(16);

    for (const id of ALL_DIAGRAM_IDS) {
      const { container } = render(<DiagramCard diagramId={id} />);
      const svg = container.querySelector('svg[role="img"]');
      expect(svg, `Missing role="img" SVG for ${id}`).not.toBeNull();
      expect(svg?.getAttribute('viewBox')).toMatch(/^0 0 360 \d+$/);
      expect(svg?.getAttribute('aria-label')?.length ?? 0).toBeGreaterThan(10);
      expect(DIAGRAM_META[id].title.length).toBeGreaterThan(5);
    }
  });

  it('supports opening and closing fullscreen modal zoom on diagrams', () => {
    const { getByText, getByLabelText, queryByRole } = render(
      <DiagramCard diagramId="cpm-network" />,
    );
    fireEvent.click(getByText('Ampliar'));
    expect(queryByRole('dialog')).not.toBeNull();
    fireEvent.click(getByLabelText('Cerrar diagrama'));
    expect(queryByRole('dialog')).toBeNull();
  });
});
