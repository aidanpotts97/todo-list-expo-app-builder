export type LayoutMode = 'folded' | 'phone' | 'landscape' | 'unfolded';

// Same widths the agent screenshots: a folded phone, a normal phone,
// sideways, and a wide unfolded window.
export function layoutMode(width: number, height: number): LayoutMode {
  if (width >= 900) return 'unfolded';
  if (width > height && width < 900) return 'landscape';
  if (width <= 360) return 'folded';
  return 'phone';
}

/** Wide windows get a list plus an editor. Folded and portrait phones stay one column. */
export function usesSplitLayout(mode: LayoutMode): boolean {
  return mode === 'landscape' || mode === 'unfolded';
}

export function listPaneWidth(mode: LayoutMode): number {
  return mode === 'unfolded' ? 420 : 340;
}

export function screenPadding(mode: LayoutMode): number {
  if (mode === 'folded') return 12;
  if (mode === 'unfolded') return 28;
  return 20;
}

export function summarySize(mode: LayoutMode): number {
  if (mode === 'folded') return 22;
  if (mode === 'unfolded') return 34;
  return 28;
}
