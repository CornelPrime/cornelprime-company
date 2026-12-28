import { labels, views, type Label, type ViewName } from './views';

/**
 * An app taken apart and drawn in lines: screens, services, records and
 * servers, one above the other. Plain canvas, projected by hand.
 * x runs right, z runs towards the reader, y runs up.
 */
type V3 = [number, number, number];
type P2 = [number, number];
interface Shape { at: number; draw: (d: Pen) => void }
interface Pulse { path: { layer: number; p: V3 }[]; t: number; speed: number; colour: string; big: boolean; done?: () => void }
export interface Frame { x: number; y: number; w: number; h: number; labels: boolean }

const LINE = '#d5e8dd', LIME = '#c4f26b', RED = '#ff7d5c';
const TOP = [24, 74, 57], SIDE = [13, 49, 38], DARK = [8, 34, 26];
const rgb = (c: number[], a = 1): string => `rgba(${c.join(',')},${a})`;
const W = 12, D = 8, LAYERS = 4;
const mix = (a: number, b: number, k: number): number => a + (b - a) * k;

const round = (x: number, z: number, w: number, d: number, r: number, y: number): V3[] => {
  const out: V3[] = [];
  for (const [cx, cz, from] of [[x + w / 2 - r, z + d / 2 - r, 0], [x - w / 2 + r, z + d / 2 - r, 1], [x - w / 2 + r, z - d / 2 + r, 2], [x + w / 2 - r, z - d / 2 + r, 3]] as const)
    for (let i = 0; i <= 5; i++) { const a = ((from + i / 5) * Math.PI) / 2; out.push([cx + Math.cos(a) * r, y, cz + Math.sin(a) * r]); }
  return out;
};

function hull(points: P2[]): P2[] {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: P2[]): P2[] => {
    const h: P2[] = [];
    for (const q of list) {
      while (h.length > 1) {
        const a = h[h.length - 2]!, b = h[h.length - 1]!;
        if ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) > 0) break;
        h.pop();
      }
      h.push(q);
    }
    h.pop();
    return h;
  };
  return [...half(p), ...half(p.reverse())];
}

/** Draws on one layer, at that layer's height and strength. */
class Pen {
  drawn = 1;
  constructor(readonly c: CanvasRenderingContext2D, readonly to: (p: V3) => P2, readonly px: number, readonly font: string) {}

  path(points: P2[], close: boolean, stroke: string | null, width: number, fill?: string): void {
    const { c } = this;
    c.beginPath();
    let length = 0;
    points.forEach(([x, y], i) => {
      if (i) { c.lineTo(x, y); length += Math.hypot(x - points[i - 1]![0], y - points[i - 1]![1]); } else c.moveTo(x, y);
    });
    if (close) { c.closePath(); length += Math.hypot(points[0]![0] - points[points.length - 1]![0], points[0]![1] - points[points.length - 1]![1]); }
    if (fill) { const a = c.globalAlpha; c.globalAlpha = a * this.drawn ** 3; c.fillStyle = fill; c.fill(); c.globalAlpha = a; }
    if (!stroke) return;
    // Lines are drawn from one end to the other, never faded in.
    if (this.drawn < 1) c.setLineDash([length * this.drawn, length + 1]);
    c.strokeStyle = stroke; c.lineWidth = width; c.stroke();
    if (this.drawn < 1) c.setLineDash([]);
  }
  line(points: V3[], stroke = 'rgba(213,232,221,.55)', width = 1): void { this.path(points.map(this.to), false, stroke, width); }
  face(points: V3[], fill: string | undefined, stroke: string | null = LINE, width = 1): void { this.path(points.map(this.to), true, stroke, width, fill); }

  /** A solid with a flat top: its outline, then its top. */
  solid(low: V3[], h: number, o: { top?: string; side?: string; stroke?: string; width?: number } = {}): void {
    const high = low.map(([x, y, z]): V3 => [x, y + h, z]);
    this.path(hull([...low, ...high].map(this.to)), true, o.stroke ?? LINE, o.width ?? 1.1, o.side ?? rgb(SIDE));
    this.face(high, o.top ?? rgb(TOP), o.stroke ?? LINE, o.width ?? 1.1);
  }
  box(x: number, z: number, w: number, d: number, h: number, o: { y?: number; top?: string; side?: string; stroke?: string; width?: number } = {}): void {
    const y = o.y ?? 0, a = x - w / 2, b = x + w / 2, f = z + d / 2, k = z - d / 2, s = o.stroke ?? LINE, t = o.width ?? 1.1;
    this.face([[a, y, f], [b, y, f], [b, y + h, f], [a, y + h, f]], o.side ?? rgb(SIDE), s, t);
    this.face([[b, y, f], [b, y, k], [b, y + h, k], [b, y + h, f]], rgb(DARK), s, t);
    this.face([[a, y + h, k], [b, y + h, k], [b, y + h, f], [a, y + h, f]], o.top ?? rgb(TOP), s, t);
  }
  drum(x: number, z: number, r: number, h: number, rings: number): void {
    const ring = (y: number, half = false): V3[] => Array.from({ length: half ? 25 : 48 }, (_, i): V3 => {
      const a = half ? -0.62 + (i / 24) * Math.PI : (i / 48) * Math.PI * 2;
      return [x + Math.cos(a) * r, y, z + Math.sin(a) * r];
    });
    this.path(hull([...ring(0), ...ring(h)].map(this.to)), true, LINE, 1.1, rgb(SIDE));
    for (let i = 1; i < rings; i++) this.line(ring((h * i) / rings, true));
    this.face(ring(h), rgb(TOP));
  }
  /** Words lying flat on a surface. */
  words(text: string, x: number, y: number, z: number, size: number, colour = LINE, align: CanvasTextAlign = 'left', weight = 600): void {
    if (this.drawn < 0.7) return;
    const { c } = this, o = this.to([x, y, z]), i = this.to([x + 1, y, z]), j = this.to([x, y, z + 1]);
    c.save();
    c.transform((i[0] - o[0]) / 100, (i[1] - o[1]) / 100, (j[0] - o[0]) / 100, (j[1] - o[1]) / 100, o[0], o[1]);
    c.font = `${weight} ${size * 100}px ${this.font}`; c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = colour;
    c.fillText(text, 0, 0);
    c.restore();
  }
}

const RACKS = [-3.9, 0, 3.9];

export class Drawing {
  private c: CanvasRenderingContext2D;
  private now = { yaw: 0.62, pitch: 0.5, zoom: 1, gap: 3.5, x: 0, y: 0, z: 0, alpha: [1, 1, 1, 1] };
  private view: ViewName = 'whole';
  private label = 0;
  private started = 0;
  private last = 0;
  private raf = 0;
  private on = false;
  private tilt: P2 = [0, 0];
  private aim: P2 = [0, 0];
  private pulses: Pulse[] = [];
  private lit: Record<string, number> = {};
  private off = false;
  private sent = false;
  private next = 0;
  private layers: Shape[][];
  frame: Frame = { x: 0.5, y: 0.5, w: 1, h: 1, labels: true };

  constructor(private canvas: HTMLCanvasElement, private calm: boolean) {
    this.c = canvas.getContext('2d')!;
    this.layers = this.build();
    this.now = { ...this.now, ...this.goal() };
    if (calm) { this.started = -1e6; this.label = 1; }
  }

  show(view: ViewName): void {
    if (view === this.view) return;
    this.view = view; this.label = 0;
    if (this.calm) { this.now = this.goal(); this.label = 1; this.paint(performance.now()); }
  }
  visible(on: boolean): void {
    this.on = on;
    cancelAnimationFrame(this.raf);
    if (this.calm) { this.paint(performance.now()); return; }
    if (on) { this.last = performance.now(); this.started ||= this.last; this.raf = requestAnimationFrame(this.tick); }
  }
  stop(): void { this.on = false; cancelAnimationFrame(this.raf); }
  point(x: number, y: number): void { this.aim = [x, y]; }
  redraw(): void { if (this.calm || !this.on) this.paint(performance.now()); }

  /** One payment, from the phone to the records and back. Tells the page how it went. */
  pay(say: (text: string) => void): void {
    if (this.pulses.some((p) => p.big)) return;
    this.sent = false;
    const start: [number, V3] = [3, [3.9, 0.5, 2]], transfers: [number, V3] = [2, [0, 1.1, -1.7]], ledger: [number, V3] = [2, [3.9, 0.9, -1.7]], records: [number, V3] = [1, [0.2, 0.4, 0]];
    const go = (path: [number, V3][], colour: string, done: () => void): void => {
      if (this.calm) { done(); return; }
      this.pulses.push({ path: path.map(([layer, p]) => ({ layer, p })), t: 0, speed: 7.5, colour, big: true, done });
    };
    const finish = (rack: number, words: string): void => go([[0, [RACKS[rack]!, 1.5, 0]], records, ledger, transfers, start], LIME, () => { this.sent = true; say(words); this.redraw(); });
    say('Sending ₦25,000…');
    if (this.off) {
      go([start, transfers, [0, [RACKS[1]!, 1.5, 0]]], LIME, () => {
        say('That server is off. Trying another…');
        go([[0, [RACKS[1]!, 1.5, 0]], transfers, [0, [RACKS[2]!, 1.5, 0]]], RED, () => finish(2, 'Sent once. The app tried twice, and the money moved once.'));
      });
    } else go([start, transfers, [0, [RACKS[1]!, 1.5, 0]]], LIME, () => finish(1, 'Sent. The money moved once, and there is a record of it.'));
  }
  power(off: boolean): void { this.off = off; this.redraw(); }

  private goal(): typeof this.now {
    const v = views[this.view];
    return { yaw: v.yaw, pitch: v.pitch, zoom: v.zoom, gap: v.gap, x: v.at[0], y: v.layer === undefined ? 0 : (v.layer - 1.5) * v.gap + v.at[1], z: v.at[2], alpha: Array.from({ length: LAYERS }, (_, i) => (v.layer === undefined || v.layer === i ? 1 : v.ghost ?? 0.1)) };
  }

  private tick = (time: number): void => {
    if (!this.on) return;
    const dt = Math.min(0.05, (time - this.last) / 1000), k = 1 - Math.exp(-dt * 3.6), g = this.goal(), n = this.now;
    this.last = time;
    for (const key of ['yaw', 'pitch', 'zoom', 'gap', 'x', 'y', 'z'] as const) n[key] = mix(n[key], g[key], k);
    n.alpha = n.alpha.map((a, i) => mix(a, g.alpha[i]!, k * 1.3));
    this.tilt = [mix(this.tilt[0], this.aim[0], k * 0.7), mix(this.tilt[1], this.aim[1], k * 0.7)];
    if (Math.abs(n.zoom - g.zoom) < 0.12 && Math.abs(n.y - g.y) < 0.5 && time - this.started > 1500) this.label = Math.min(1, this.label + dt * 1.9);
    for (const key of Object.keys(this.lit)) this.lit[key] = Math.max(0, this.lit[key]! - dt * 1.1);
    // Everyday traffic between the layers.
    if (time > this.next && time - this.started > 1800) {
      this.next = time + 420;
      const x = [-4.6, -1.6, 1.6, 4.9][Math.floor(Math.random() * 4)]!, z = Math.random() < 0.5 ? -3.4 : 3.4, from = Math.floor(Math.random() * 3), up = Math.random() < 0.5;
      const path = [{ layer: from, p: [x, 0.1, z] as V3 }, { layer: from + 1, p: [x, 0, z] as V3 }];
      this.pulses.push({ path: up ? path : path.reverse(), t: 0, speed: 3.2, colour: LINE, big: false });
    }
    this.paint(time, dt);
    this.raf = requestAnimationFrame(this.tick);
  };

  private paint(time: number, dt = 0): void {
    const { c, canvas, now: n, frame: f } = this, ratio = Math.min(2, devicePixelRatio || 1), w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) { canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); }
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    c.clearRect(0, 0, w, h);
    c.lineJoin = 'round'; c.lineCap = 'round';
    const scale = Math.min((f.w * w) / 15.5, (f.h * h) / 17.5) * n.zoom, yaw = n.yaw + this.tilt[0] * 0.07, pitch = n.pitch + this.tilt[1] * 0.04;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const project = ([x, y, z]: V3): P2 => {
      const X = x - n.x, Y = y - n.y, Z = z - n.z, a = X * cy - Z * sy, b = X * sy + Z * cy, depth = 1 + (b * cp + Y * sp) * 0.007;
      return [f.x * w + a * scale * depth, f.y * h + (b * sp - Y * cp) * scale * depth];
    };
    const base = (i: number): number => (i - 1.5) * n.gap;
    const font = getComputedStyle(canvas).fontFamily, age = (time - this.started) / 1000;

    for (let i = 0; i < LAYERS; i++) {
      const pen = new Pen(c, ([x, y, z]) => project([x, y + base(i), z]), scale, font);
      const grown = Math.max(0, Math.min(1, (age - i * 0.28) / 1.3));
      pen.drawn = 1 - (1 - grown) ** 3;
      if (pen.drawn <= 0) continue;
      c.globalAlpha = n.alpha[i]!;
      pen.solid(round(0, 0, W, D, 0.9, -0.22), 0.22, { top: 'rgba(15,58,45,.86)', side: rgb(DARK, 0.95), stroke: 'rgba(213,232,221,.8)' });
      for (const s of this.layers[i]!) s.draw(pen);
      // The lines that join this layer to the one above.
      if (i < LAYERS - 1) {
        c.globalAlpha = Math.min(n.alpha[i]!, n.alpha[i + 1]!) * 0.5 * pen.drawn;
        c.setLineDash([3, 6]); c.lineWidth = 1; c.strokeStyle = LINE;
        for (const [x, z] of [[-4.6, 3.4], [-1.6, 3.4], [1.6, 3.4], [4.9, 3.4], [4.9, -3.4]] as const) {
          const a = project([x, base(i), z]), b = project([x, base(i + 1) - 0.22, z]);
          c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke();
        }
        c.setLineDash([]);
      }
      c.globalAlpha = 1;
      // Traffic passes behind the layers above it.
      for (const p of this.pulses) if (!p.big) this.dot(p, project, base, i, n.alpha);
    }
    for (const p of this.pulses) if (p.big) this.dot(p, project, base, -1, n.alpha);
    this.advance(dt);
    if (f.labels && this.label > 0) for (const l of labels[this.view]) this.note(l, project([l.at[0], l.at[1] + base(l.layer), l.at[2]]), w, font);
  }

  private where(p: Pulse, base: (i: number) => number, t: number): { at: V3; layer: number } {
    let left = Math.max(0, t);
    for (let i = 1; i < p.path.length; i++) {
      const a = p.path[i - 1]!, b = p.path[i]!, A: V3 = [a.p[0], a.p[1] + base(a.layer), a.p[2]], B: V3 = [b.p[0], b.p[1] + base(b.layer), b.p[2]];
      const length = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
      if (left <= length || i === p.path.length - 1) { const k = Math.min(1, left / length); return { at: [mix(A[0], B[0], k), mix(A[1], B[1], k), mix(A[2], B[2], k)], layer: k < 0.5 ? a.layer : b.layer }; }
      left -= length;
    }
    return { at: [0, 0, 0], layer: 0 };
  }
  private dot(p: Pulse, project: (v: V3) => P2, base: (i: number) => number, layer: number, alpha: number[]): void {
    const here = this.where(p, base, p.t);
    if (!p.big && Math.min(p.path[0]!.layer, p.path[1]!.layer) !== layer) return;
    const { c } = this, strength = p.big ? 1 : Math.min(alpha[layer]!, alpha[layer + 1]!) * 0.9, tail = p.big ? 16 : 6;
    c.strokeStyle = p.colour; c.fillStyle = p.colour;
    let from = project(here.at);
    c.lineWidth = p.big ? 4 : 1.6;
    for (let i = 1; i <= tail; i++) {
      const to = project(this.where(p, base, p.t - i * (p.big ? 0.16 : 0.1)).at);
      c.globalAlpha = strength * (1 - i / tail) * 0.8;
      c.beginPath(); c.moveTo(...from); c.lineTo(...to); c.stroke();
      from = to;
    }
    c.globalAlpha = strength;
    c.beginPath(); c.arc(...project(here.at), p.big ? 7 : 2.2, 0, 7); c.fill();
    if (p.big) { c.globalAlpha = 0.25; c.beginPath(); c.arc(...project(here.at), 15, 0, 7); c.fill(); }
    c.globalAlpha = 1;
  }
  private advance(dt: number): void {
    const done: Pulse[] = [];
    for (const p of this.pulses) {
      p.t += p.speed * dt * (p.big ? 1.5 : 1);
      let length = 0;
      for (let i = 1; i < p.path.length; i++) {
        const a = p.path[i - 1]!, b = p.path[i]!;
        length += Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1] + (b.layer - a.layer) * this.now.gap, b.p[2] - a.p[2]);
        if (p.big && p.t > length - 0.5) this.lit[`${b.layer}:${b.p[0]}`] = 1;
      }
      if (p.t >= length) done.push(p);
    }
    this.pulses = this.pulses.filter((p) => !done.includes(p));
    for (const p of done) p.done?.();
  }

  private note(l: Label, at: P2, w: number, font: string): void {
    const { c } = this, k = this.label, fit = Math.min(1.25, w / 1440), dx = l.dx * fit, dy = l.dy * fit, left = dx < 0, size = Math.max(14, Math.min(17, w / 88));
    const elbow: P2 = [at[0] + dx * 0.45, at[1] + dy], end: P2 = [at[0] + dx, at[1] + dy];
    c.strokeStyle = LIME; c.lineWidth = 1.3;
    const first = Math.min(1, k * 2), second = Math.max(0, k * 2 - 1);
    c.beginPath(); c.moveTo(...at); c.lineTo(mix(at[0], elbow[0], first), mix(at[1], elbow[1], first));
    if (second) c.lineTo(mix(elbow[0], end[0], second), end[1]);
    c.stroke();
    c.fillStyle = LIME; c.beginPath(); c.arc(...at, 3.2, 0, 7); c.fill();
    c.globalAlpha = second; c.textAlign = left ? 'right' : 'left'; c.textBaseline = 'alphabetic';
    const x = end[0] + (left ? -10 : 10);
    c.font = `600 ${size + 1}px ${font}`; c.fillStyle = '#fff'; c.fillText(l.name, x, end[1] + 5);
    c.font = `400 ${size}px ${font}`; c.fillStyle = '#c2d8cd';
    // On a narrow page there is room for the name only.
    if (left || l.why.every((t) => x + c.measureText(t).width < w - 8)) l.why.forEach((t, i) => c.fillText(t, x, end[1] + 5 + (i + 1) * size * 1.35));
    c.globalAlpha = 1;
  }

  private build(): Shape[][] {
    const s = (at: number, draw: (d: Pen) => void): Shape => ({ at, draw });
    const lit = (key: string): number => this.lit[key] ?? 0;
    const glow = (key: string): { stroke: string; width: number } => (lit(key) > 0.05 ? { stroke: LIME, width: 1.2 + lit(key) * 2 } : { stroke: LINE, width: 1.1 });
    const servers = RACKS.map((x, n) => s(x, (d) => {
      const dead = this.off && n === 1, o = dead ? { stroke: RED, width: 1.6, top: 'rgba(58,32,26,1)', side: 'rgba(42,25,20,1)' } : glow(`0:${x}`);
      d.box(x, 0, 2.9, 5.6, 1.4, o);
      for (let i = 0; i < 4; i++) {
        const y = 0.2 + i * 0.3;
        d.line([[x - 1.2, y, 2.81], [x + 0.7, y, 2.81]], dead ? 'rgba(255,125,92,.5)' : undefined);
        d.path([d.to([x + 1.1, y, 2.81])].flatMap(([a, b]): P2[] => [[a - 1.6, b], [a + 1.6, b]]), false, dead ? RED : LIME, 3);
      }
      for (const z of [-1.5, 1.5]) {
        const ring = (r: number): V3[] => Array.from({ length: 28 }, (_, i): V3 => [x + Math.cos((i / 28) * 6.2832) * r, 1.4, z + Math.sin((i / 28) * 6.2832) * r]);
        d.face(ring(0.95), undefined, dead ? RED : 'rgba(213,232,221,.7)'); d.face(ring(0.3), undefined, dead ? RED : 'rgba(213,232,221,.5)');
        const turn = dead || this.calm ? 0.4 : this.last / 420;
        for (let i = 0; i < 3; i++) { const a = turn + (i * 6.2832) / 3; d.line([[x + Math.cos(a) * 0.3, 1.4, z + Math.sin(a) * 0.3], [x + Math.cos(a + 0.5) * 0.92, 1.4, z + Math.sin(a + 0.5) * 0.92]], dead ? RED : undefined); }
      }
    }));
    const records = [
      s(0, (d) => { d.drum(-3.8, -1.7, 1.45, 1.5, 3); d.words('People', -3.8, 1.5, -1.7, 0.5, LINE, 'center'); }),
      s(1, (d) => { d.drum(-3.8, 1.8, 1.45, 1.1, 2); d.words('Accounts', -3.8, 1.1, 1.8, 0.5, LINE, 'center'); }),
      s(2, (d) => {
        d.box(0.2, 0, 3.4, 6.2, 0.3, glow('1:0.2'));
        d.words('Entries', -1.2, 0.3, -2.55, 0.5);
        for (let i = 0; i < 8; i++) {
          const z = -1.85 + i * 0.6, last = i === 7;
          d.line([[-1.5, 0.3, z - 0.1], [1.9, 0.3, z - 0.1]], 'rgba(213,232,221,.3)');
          d.line([[-1.2, 0.3, z + 0.2], [-0.1 + (i % 3) * 0.2, 0.3, z + 0.2]], last && this.sent ? LIME : undefined, 2);
          d.line([[1, 0.3, z + 0.2], [1.6, 0.3, z + 0.2]], last && this.sent ? LIME : undefined, 2);
        }
      }),
      ...[1, 1.7, 1.3, 2.3, 2.9].map((h, i) => s(3 + i, (d: Pen) => d.box(3 + i * 0.6, -1.4 + (i % 2) * 0, 0.42, 1.6, h, i === 4 ? { top: LIME, side: 'rgba(133,170,66,1)' } : {}))),
      s(9, (d) => { d.line([[2.6, 0.01, 0], [5.6, 0.01, 0]]); d.words('Reports', 2.7, 0.01, 0.6, 0.55); for (let i = 0; i < 3; i++) d.line([[2.7, 0.01, 1.5 + i * 0.55], [5.2 - i * 0.6, 0.01, 1.5 + i * 0.55]], 'rgba(213,232,221,.45)', 2); }),
    ];
    const block = (name: string, x: number, z: number, w: number, h: number): Shape => s(z * 10 + x, (d) => { d.box(x, z, w, 1.9, h, glow(`2:${x}`)); d.words(name, x, h, z, 0.48, LINE, 'center'); });
    const services = [
      s(-99, (d) => {
        for (const p of [[[-2.6, -1.7], [-1.6, -1.7]], [[1.6, -1.7], [2.6, -1.7]], [[0, -0.7], [0, 1.1]], [[-1.7, 2], [-2.6, 2]], [[1.7, 2], [2.6, 2]], [[-3.9, -0.7], [-3.9, 1.1]], [[3.9, -0.7], [3.9, 1.1]]] as const)
          for (const e of [-0.09, 0.09]) { const flat = p[0][1] === p[1][1]; d.line(p.map(([x, z]): V3 => [x + (flat ? 0 : e), 0.01, z + (flat ? e : 0)])); }
      }),
      block('Sign-in', -3.9, -1.7, 2.6, 0.8), block('Transfers', 0, -1.7, 3.2, 1.1), block('Ledger', 3.9, -1.7, 2.6, 0.9),
      block('Messages', -3.9, 2.05, 2.6, 0.6),
      s(20, (d) => { for (let i = 0; i < 6; i++) d.box(-1.4 + i * 0.56, 2.05, 0.44, 1.9, 0.75, i > 3 ? {} : { top: 'rgba(150,190,80,1)', side: 'rgba(88,120,50,1)' }); }),
      block('Partners', 3.9, 2.05, 2.6, 0.6),
    ];
    const screens = [
      s(0, (d) => {
        d.solid(round(-1.9, 0, 7.2, 6.4, 0.35, 0), 0.28);
        const y = 0.28, soft = 'rgba(213,232,221,.45)';
        d.line([[-5.5, y, -2.4], [1.7, y, -2.4]]);
        for (let i = 0; i < 3; i++) d.path([d.to([-5.1 + i * 0.35, y, -2.8])].flatMap(([a, b]): P2[] => [[a - 1, b], [a + 1, b]]), false, LINE, 3);
        d.line([[-3.7, y, -2.4], [-3.7, y, 3.2]], soft);
        for (let i = 0; i < 5; i++) d.line([[-5.1, y, -1.7 + i * 0.62], [-4.2 - (i % 2) * 0.25, y, -1.7 + i * 0.62]], i ? soft : LIME, 2.4);
        d.words('Your balance', -3.2, y, -1.75, 0.4, '#c2d8cd', 'left', 400); d.words(this.sent ? '₦\u2009391,500' : '₦\u2009416,500', -3.2, y, -1, 0.82);
        d.face(round(-1, 0.55, 4.5, 1.3, 0.2, y), 'rgba(34,96,74,.9)', soft);
        d.line([[-3, y, 0.9], [-2.3, y, 0.6], [-1.6, y, 0.75], [-0.9, y, 0.3], [-0.2, y, 0.45], [0.5, y, 0.05], [1.05, y, 0.2]], LIME, 2);
        for (let i = 0; i < 3; i++) { const z = 1.75 + i * 0.5; d.line([[-3.2, y, z], [-1.4 - (i % 2) * 0.4, y, z]], soft, 2.2); d.line([[0.3, y, z], [1.2, y, z]], soft, 2.2); }
      }),
      s(1, (d) => {
        d.solid(round(3.9, 0.1, 3, 6.1, 0.5, 0), 0.42, glow('3:3.9'));
        const y = 0.42, soft = 'rgba(213,232,221,.45)';
        d.face(round(3.9, 0.1, 2.66, 5.76, 0.38, y), 'rgba(9,38,29,1)', soft);
        d.words('Send money', 2.85, y, -2, 0.4, '#c2d8cd', 'left', 400); d.words('₦\u200925,000', 2.85, y, -1.25, 0.56);
        d.face(round(3.9, 0.2, 2.2, 0.95, 0.18, y), 'rgba(24,74,57,1)', soft); d.line([[3.1, y, 0.2], [4.3, y, 0.2]], soft, 2.2);
        d.face(round(3.9, 2, 2.2, 0.85, 0.2, y), LIME, LIME); d.words(this.sent ? 'Sent' : 'Send', 3.9, y, 2.02, 0.44, '#0a211a', 'center', 700);
      }),
    ];
    return [servers, records, services, screens];
  }
}
