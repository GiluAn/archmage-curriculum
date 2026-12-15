export interface Cc0FireballGrade {
  grade: number;
  code: string;
  rank: string;
  spellName: string;
  color: string;
  mult: number;
  orbSize: number;
  satCount: number;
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

export interface Cc0VfxEngine {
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
    onBeat?: ((info: { kind: string; x: number; y: number; dmgMul: number; shake: number; stop: number; grand?: boolean }) => void) | null,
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
  drawBack(ctx: CanvasRenderingContext2D): void;
  drawProjectile(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    angle: number,
    grade: number,
    sizeMul?: number,
    seed?: number,
  ): void;
  drawFront(ctx: CanvasRenderingContext2D): void;
  count(): number;
}

export const CC0_GRADES: readonly Cc0FireballGrade[];
export function ensureCc0Assets(basePath?: string): Promise<Record<string, HTMLCanvasElement | null>>;
export function createRetouchedCc0Engine(unit?: number, basePath?: string): Cc0VfxEngine;
