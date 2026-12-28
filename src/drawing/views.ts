/** Where to stand, and what to point at, for each part of the drawing. */
export type ViewName = 'whole' | 'screens' | 'services' | 'records' | 'servers' | 'joints' | 'notes';

export interface View { yaw: number; pitch: number; zoom: number; gap: number; at: [number, number, number]; layer?: number; ghost?: number }
export interface Label { layer: number; at: [number, number, number]; dx: number; dy: number; name: string; why: string[] }

export const views: Record<ViewName, View> = {
  whole: { yaw: 0.62, pitch: 0.5, zoom: 1, gap: 3.6, at: [0, 0, 0] },
  screens: { yaw: 0.42, pitch: 0.82, zoom: 1.14, gap: 6.5, at: [0, 0, 0], layer: 3, ghost: 0.07 },
  services: { yaw: 0.7, pitch: 0.66, zoom: 1.12, gap: 7, at: [0, 0, 0], layer: 2, ghost: 0.05 },
  records: { yaw: 0.5, pitch: 0.58, zoom: 1.12, gap: 7, at: [0, 0.6, 0], layer: 1, ghost: 0.05 },
  servers: { yaw: 0.78, pitch: 0.52, zoom: 1.12, gap: 7, at: [0, 0.3, 0], layer: 0, ghost: 0.05 },
  joints: { yaw: 0.3, pitch: 0.2, zoom: 0.94, gap: 4, at: [0, 0, 0] },
  notes: { yaw: 0.8, pitch: 0.68, zoom: 1, gap: 2.2, at: [0, 0, 0] },
};

export const labels: Record<ViewName, Label[]> = {
  whole: [
    { layer: 3, at: [6, -0.1, -3], dx: 54, dy: -26, name: 'Screens', why: ['What people touch'] },
    { layer: 2, at: [6, -0.1, -3], dx: 54, dy: -26, name: 'Services', why: ['The rules'] },
    { layer: 1, at: [6, -0.1, -3], dx: 54, dy: -26, name: 'Records', why: ['What happened'] },
    { layer: 0, at: [6, -0.1, -3], dx: 54, dy: -26, name: 'Servers', why: ['Where it all runs'] },
  ],
  screens: [
    { layer: 3, at: [4.75, 0.42, 2.25], dx: -60, dy: 126, name: 'One button', why: ['Pressing it twice', 'sends once'] },
    { layer: 3, at: [-0.5, 0.28, -1.75], dx: 60, dy: -120, name: 'The balance comes first', why: ['It’s what people open', 'the app to see'] },
  ],
  services: [
    { layer: 2, at: [0, 1.1, -2.4], dx: 56, dy: -112, name: 'Transfers', why: ['A retry never pays twice'] },
    { layer: 2, at: [4.7, 0.9, -2.4], dx: 60, dy: -84, name: 'Ledger', why: ['Entries are added,', 'never edited'] },
    { layer: 2, at: [-0.8, 0.75, 2.9], dx: -70, dy: 112, name: 'Waiting line', why: ['Busy moments queue here', 'instead of failing'] },
  ],
  records: [
    { layer: 1, at: [5.4, 2.9, -1.4], dx: 40, dy: -56, name: 'Reports', why: ['Read from a copy,', 'so they slow nobody'] },
    { layer: 1, at: [0.2, 0.3, 2.9], dx: -64, dy: 98, name: 'Entries', why: ['Balances are worked out', 'from these'] },
  ],
  servers: [
    { layer: 0, at: [0, 1.4, -2.6], dx: 60, dy: -112, name: 'Three of everything', why: ['Any one can stop,', 'and nobody notices'] },
    { layer: 0, at: [3.9, 0.8, 2.8], dx: -64, dy: 112, name: 'Updated one at a time', why: ['So a release needs', 'no downtime'] },
  ],
  joints: [
    { layer: 3, at: [5.9, -2, -1], dx: 44, dy: 0, name: 'Screens ask services', why: ['Never the records', 'directly'] },
    { layer: 2, at: [5.9, -2, -1], dx: 44, dy: 0, name: 'One owner per record', why: ['So two parts', 'can’t disagree'] },
    { layer: 1, at: [5.9, -2, -1], dx: 44, dy: 0, name: 'Any server will do', why: ['Nothing lives', 'on only one'] },
  ],
  notes: [
    { layer: 3, at: [3.9, 0.42, -2.4], dx: 60, dy: -70, name: 'You can explain this', why: ['Because it’s your code'] },
    { layer: 0, at: [3.9, 0.6, 2.8], dx: -64, dy: 84, name: 'And change this', why: ['Because you’ve done it with us'] },
  ],
};
