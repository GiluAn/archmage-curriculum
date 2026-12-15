export interface PixelFxGrade {
  grade: number;
  code: string;
  rank: string;
  spellName: string;
  color: string;
  mult: number;
  orbRadius: number;
  speed: number;
  satCount: number;
  satRadius: number;
  sunCore: boolean;
  arc: number;
  windup: number;
  flight: number;
  stop: number;
  shake: number;
  hitRadius: number;
  cycleSec: number;
  palette: readonly string[];
  dmgCol: string;
  badge: string;
  desc: string;
}

export interface PixelFxFrame {
  w: number;
  h: number;
  ox: number;
  oy: number;
  color: Uint32Array;
  light: Uint32Array;
}

export interface PixelBlitter {
  w: number;
  h: number;
  frame: PixelFxFrame;
  clear(): void;
  blit(ctx: CanvasRenderingContext2D, dx: number, dy: number, dw: number, dh: number, lightAlpha?: number): void;
}

export interface PixelFxPool {
  entries: unknown[];
  add(mod: unknown, opts?: Record<string, unknown>, cfg?: Record<string, unknown>): unknown;
  update(dt: number): void;
  draw(frame: PixelFxFrame, layer?: 'back' | 'front'): void;
  clear(): void;
  count(): number;
}

export interface PixelFxProjectile {
  g: PixelFxGrade;
  update(dt: number, nx: number, ny: number, nang: number, clock: number): void;
  draw(frame: PixelFxFrame, layer?: 'back' | 'front'): void;
}

export interface PixelFxBeatInfo {
  kind: string;
  x: number;
  y: number;
  dmgMul: number;
  shake: number;
  stop: number;
  grand?: boolean;
}

export const PIXELFX_PALETTES: Record<string, readonly string[]>;
export const PIXELFX_CATALOG: readonly { id: string; label: string; mod: unknown; anchor: string }[];
export const PIXELFX_GRADES: readonly PixelFxGrade[];
export function createPixelBlitter(w: number, h: number): PixelBlitter;
export function createPixelFxPool(): PixelFxPool;
export function spawnCastFx(
  pool: PixelFxPool,
  grade: number,
  heroPx: { x: number; y: number },
  staffPx: { x: number; y: number },
  targetPx: { x: number; y: number },
  seed?: number,
): void;
export function createProjectileFx(
  grade: number,
  x: number,
  y: number,
  angle: number,
  sizeMul?: number,
  seed?: number,
): PixelFxProjectile;
export function spawnImpactFx(
  pool: PixelFxPool,
  grade: number,
  tx: number,
  ty: number,
  angle: number,
  seed?: number,
  onBeat?: ((info: PixelFxBeatInfo) => void) | null,
): void;
export function paintMythicTitle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  age: number,
  life: number,
  unit?: number,
): void;
