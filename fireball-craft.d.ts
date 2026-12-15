export interface FireballCraftGrade {
  code: string;
  orbSize: number;
  arc: number;
  rotateBall: boolean;
  tailOff: number;
  shaderMode: number;
  satCount: number;
  skyMeteorSize: number;
  windup: number;
  flight: number;
  stop: number;
  shake: number;
}
export const FIREBALL_FRAGMENT_SHADER: string;
export const FIREBALL_GRADES: readonly FireballCraftGrade[];
export function star4(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, rotation?: number): void;
export function paintFlightWake(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, size: number, grade: number, age: number, seed: number, reduced?: boolean): void;
export function paintSkyMeteorTrail(ctx: CanvasRenderingContext2D, sx: number, sy: number, x: number, y: number, angle: number, size: number, grand: boolean, clock: number, seed: number, reduced?: boolean): void;
export function paintFlightGlints(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, grade: number, clock: number, seed: number): void;
export function paintCastGate(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, grade: number, age: number, life: number, clock: number, unit?: number, reduced?: boolean): void;
export function paintImpact(ctx: CanvasRenderingContext2D, x: number, y: number, grade: number, age: number, life: number, angle: number, seed: number, unit?: number, grand?: boolean, reduced?: boolean, isSky?: boolean): void;
export function paintMythicSeal(ctx: CanvasRenderingContext2D, x: number, y: number, age: number, life: number, clock: number, unit?: number): void;
export function paintHeroAura(ctx: CanvasRenderingContext2D, x: number, y: number, grade: number, age: number, life: number, clock: number, unit?: number): void;
export function paintMythicTitle(ctx: CanvasRenderingContext2D, x: number, y: number, age: number, life: number, unit?: number): void;
