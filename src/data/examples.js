// These values are invented for the interactive examples only.
export const briefs = [
  { event: 'Photo walk', detail: 'Bring a camera. Meet at the library.', action: 'Join the walk' },
  { event: 'Book exchange', detail: 'Bring a book you’d recommend.', action: 'Reserve a seat' },
];

export function composePage(brief) {
  const sections = brief.split('\n').map(line => line.trim());
  return { title: sections[0], body: sections[1], action: sections[2], valid: sections.length === 3 && sections.every(Boolean) };
}

export function sensorSeries(peak) {
  return [14, 18, 14, 24, 18, 23, 25, peak, Math.round(peak * .7), 29, 21, 19, 24, 16];
}

export function planBatch(orders, stock) {
  return { make: Math.max(0, orders - stock), surplus: Math.max(0, stock - orders) };
}
