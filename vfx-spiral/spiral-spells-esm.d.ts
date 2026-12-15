export interface SpiralSpellBeat {
  x: number;
  y: number;
  dmgMul: number;
  shake: number;
  stop: number;
  grand?: boolean;
  chill?: number;
  shock?: number;
  pull?: number;
}

export interface SpiralSpellsEngine {
  clear(): void;
  update(dt: number): void;
  spawnFrost(
    gradeIndex: number,
    heroPt: { x: number; y: number },
    targetPt: { x: number; y: number },
    seed: number,
    onBeat?: (beat: SpiralSpellBeat) => void,
  ): void;
  spawnLightning(
    gradeIndex: number,
    heroPt: { x: number; y: number },
    targetPt: { x: number; y: number },
    seed: number,
    onBeat?: (beat: SpiralSpellBeat) => void,
  ): void;
  spawnBlackhole(
    gradeIndex: number,
    heroPt: { x: number; y: number },
    targetPt: { x: number; y: number },
    seed: number,
    onBeat?: (beat: SpiralSpellBeat) => void,
  ): void;
  drawBack(ctx: CanvasRenderingContext2D): void;
  drawFront(ctx: CanvasRenderingContext2D): void;
  activeCount(): number;
}

export declare const SPIRAL_SPELL_META: Record<string, {
  name: string;
  grades: Array<{ index: number; code: string; rank: string; title: string; desc: string }>;
}>;

export declare function createSpiralSpellsEngine(baseUnit?: number): SpiralSpellsEngine;
