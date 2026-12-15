import type { PixelBlitter, PixelFxPool, PixelFxProjectile, PixelFxBeatInfo, PixelFxGrade } from './fireball-pixelfx.js';

export type PixelSpellId = 'fireball' | 'frost' | 'lightning' | 'blackhole';

export interface SpellGradeSpec {
  grade: number;
  code: string;
  rank: string;
  spellName: string;
  color: string;
  mult: number;
  stop: number;
  shake: number;
  hitRadius: number;
  cycleSec: number;
  dmgCol: string;
  badge: string;
  desc: string;
}

export interface SpellMetaSpec {
  id: PixelSpellId;
  name: string;
  accent: string;
  exBanner: string;
  bannerColor: string;
  bannerBorder: string;
  grades: readonly (SpellGradeSpec | PixelFxGrade)[];
}

export interface ExtendedBeatInfo extends PixelFxBeatInfo {
  chill?: number;
  shock?: number;
  pull?: number;
}

export const SPELL_META: Record<PixelSpellId, SpellMetaSpec>;
export const SPELL_LIST: readonly PixelSpellId[];

export function createPixelBlitter(w: number, h: number): PixelBlitter;
export function createPixelFxPool(): PixelFxPool;
export function spawnFireCast(
  pool: PixelFxPool,
  grade: number,
  heroPx: { x: number; y: number },
  staffPx: { x: number; y: number },
  targetPx: { x: number; y: number },
  seed?: number,
): void;
export function createFireProj(
  grade: number,
  x: number,
  y: number,
  angle: number,
  sizeMul?: number,
  seed?: number,
): PixelFxProjectile;
export function spawnFireImpact(
  pool: PixelFxPool,
  grade: number,
  tx: number,
  ty: number,
  angle: number,
  seed?: number,
  onBeat?: ((info: PixelFxBeatInfo) => void) | null,
): void;
export function spawnFrostSpellFx(
  pool: PixelFxPool,
  grade: number,
  heroPx: { x: number; y: number },
  targetPx: { x: number; y: number },
  seed?: number,
  onBeat?: ((info: ExtendedBeatInfo) => void) | null,
): void;
export function spawnLightningSpellFx(
  pool: PixelFxPool,
  grade: number,
  heroPx: { x: number; y: number },
  targetPx: { x: number; y: number },
  seed?: number,
  onBeat?: ((info: ExtendedBeatInfo) => void) | null,
): void;
export function spawnBlackholeSpellFx(
  pool: PixelFxPool,
  grade: number,
  heroPx: { x: number; y: number },
  targetPx: { x: number; y: number },
  seed?: number,
  onBeat?: ((info: ExtendedBeatInfo) => void) | null,
): void;
export function spawnSpellBanner(
  ctx: CanvasRenderingContext2D,
  spellId: PixelSpellId,
  x: number,
  y: number,
  age: number,
  life: number,
  unit?: number,
): void;
