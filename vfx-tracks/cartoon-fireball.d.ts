export interface CartoonFireballGrade {
  grade: number;
  code: string;
  rank: string;
  spellName: string;
  color: string;
  mult: number;
  orbR: number;
  speed: number;
  satCount: number;
  satR: number;
  sunCore: boolean;
  arc: number;
  windup: number;
  flight: number;
  stop: number;
  shake: number;
  hitRadius: number;
  cycleSec: number;
  dmgCol: string;
  badge: string;
  desc: string;
}

export interface CartoonBeatInfo {
  kind: string;
  x: number;
  y: number;
  dmgMul: number;
  shake: number;
  stop: number;
  grand?: boolean;
}

export interface CartoonVfxEngine {
  clear(): void;
  update(dt: number): void;
  spawnCast(
    grade: number,
    heroPos: { x: number; y: number },
    staffPos: { x: number; y: number },
    targetPos: { x: number; y: number },
    seed?: number,
  ): void;
  spawnImpact(
    grade: number,
    tx: number,
    ty: number,
    angle: number,
    seed?: number,
    onBeat?: ((info: CartoonBeatInfo) => void) | null,
  ): void;
  emitFlightTrail(
    x: number,
    y: number,
    angle: number,
    grade: number,
    sizeMul: number,
    seed: number,
    dt: number,
  ): void;
  drawBack(ctx: CanvasRenderingContext2D, isDark?: boolean): void;
  drawProjectile(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    angle: number,
    grade: number,
    sizeMul?: number,
    seed?: number,
    isDark?: boolean,
  ): void;
  drawFront(ctx: CanvasRenderingContext2D, isDark?: boolean): void;
  count(): number;
}

export const CARTOON_GRADES: readonly CartoonFireballGrade[];
export function createCartoonVfxEngine(unit?: number): CartoonVfxEngine;
