import type { PropsWithChildren } from 'react';

/**
 * Tách Trà port of the small, framework-level presentation primitives used in
 * HIMORIE's `src/components/ui.tsx` (Stamp and SectionTitle).
 * API/interaction pattern retained; palette and class tokens map to this game's
 * existing Obsidian/Burgundy design system rather than copying the HS-001 theme.
 */
export function Stamp({ children, tone = 'blood' }: PropsWithChildren<{ tone?: 'blood' | 'ivory' | 'muted' }>) {
  return <span className={`case-stamp case-stamp--${tone}`}>{children}</span>;
}

export function SectionTitle({ kicker, title, right }: { kicker?: string; title: string; right?: React.ReactNode }) {
  return (
    <div className="case-section-title">
      <div>
        {kicker && <div className="case-section-title__kicker">{kicker}</div>}
        <h3>{title}</h3>
      </div>
      {right && <div className="case-section-title__aside">{right}</div>}
    </div>
  );
}
