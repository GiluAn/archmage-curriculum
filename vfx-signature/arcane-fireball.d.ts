export interface SignatureGradeSpec {
  index: number;
  code: string;
  rank: string;
  color: string;
  title: string;
  subtitle: string;
  arc: number;
  shake: number;
  scale: number;
}

export interface SignatureFireballEngine {
  clear(): void;
  update(dt: number): void;
  spawnCast(
    gradeIndex: number,
    groundPt: { x: number; y: number },
    castPt: { x: number; y: number },
    targetPt: { x: number; y: number },
    seed: number,
  ): void;
  emitFlightTrail(
    x: number,
    y: number,
    angle: number,
    gradeIndex: number,
    scale: number,
    seed: number,
    dt: number,
  ): void;
  drawProjectile(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    angle: number,
    gradeIndex: number,
    scale: number,
    seed: number,
    distFromStart?: number,
  ): void;
  spawnImpact(
    gradeIndex: number,
    x: number,
    y: number,
    angle: number,
    seed: number,
    onBeat?: (beat: { shake: number }) => void,
  ): void;
  drawBack(ctx: CanvasRenderingContext2D): void;
  drawFront(ctx: CanvasRenderingContext2D): void;
}

export declare const SIGNATURE_GRADES: SignatureGradeSpec[];
export declare function createSignatureFireballEngine(baseUnit?: number): SignatureFireballEngine;
