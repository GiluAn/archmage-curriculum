/**
 * Multi-Method Interactive VFX Lab Engine (10 Real-World Game VFX Pipelines!)
 *
 * Supports switching the ENTIRE production pipeline live in real time:
 *   1) 'glsl'         - 100% Pure Real-Time WebGL GLSL Shader + Multi-Emitter Dynamics (LoL / Genshin / Shader Graph)
 *   2) 'flipbook'     - 2D Hand-Drawn / Cel Sprite-Sheet Flipbook + Sub-Frame Blending (MapleStory / Hades / Effekseer)
 *   3) 'particles'    - 100% Procedural Multi-Layer 2D Physics Particle Simulation (PixelFX / Vampire Survivors / Godot)
 *   4) 'hybrid'       - Commercial Mobile RPG Hybrid: GLSL Core + CC0 Soft Alpha Masks + Dynamic Ribbons/Sparks
 *   5) 'metaball'     - 2D Liquid / Plasma Metaball Iso-Surface (Cel-Lab / Slime / Fluid Shader)
 *   6) 'uv_ribbon'    - UV-Scrolling Energy Ribbons & Spline Trails (LoL Dash / Wind-Wave / Arcane Trail)
 *   7) 'spine_mesh'   - 2D Skeletal Mesh Deformation / FFD (Spine 2D / DragonBones / Genshin Ribbon Mesh)
 *   8) 'pixel_dither' - Low-Res Pixel Art + 4x4 Bayer Ordered Dithering (Aseprite / JuiceFX / Retro)
 *   9) 'sdf_neon'     - Analytical SDF Concentric Energy Waves & Smooth Bloom (SF / Arcane Ring)
 *  10) 'effekseer_3d' - 3D Perspective-Projected Vortex Rings & Helical Ribbons (Effekseer WebGL / 3D RPG)
 */

import { getLabGL } from './lab-gl-esm.js';
import { createDynamicLayers } from '../vfx-styles/dynamic-vfx-layers-esm.js';
import {
  drawMetaballVFX, drawUVRibbonVFX, drawSpineMeshVFX,
  drawPixelDitherVFX, drawSdfNeonVFX, drawEffekseer3DVFX,
} from './lab-methods-esm.js';
import {
  TAU, clamp, lerp, easeOutCubic, easeOutQuint, easeInOutQuad, mulberry32,
} from '../vfx-spiral/vfx-nextgen-core-esm.js';

export const METHOD_CATALOG = {
  glsl: {
    id: 'glsl',
    name: '1. 실시간 GLSL 셰이더',
    short: 'GLSL GPU',
    tag: '롤 / 원신 방식',
    sub: 'PNG 0장 | GPU 월드 유체 + 침식',
    tools: 'WebGL GLSL, Unity Shader Graph, Godot Shader, Cel-Lab (무료)',
    cost: '무료 (브라우저/엔진 내장)',
    mobilePerf: '매우 높음 (VRAM 최소, 텍스처 0장)',
    summary: '그림 파일(PNG) 0장. GPU가 매 프레임 월드 좌표 노이즈, 도메인 워핑, 알파 침식을 실시간 계산해 살아 움직이는 유체 마법을 그립니다.',
    promptArch: 'WebGL GLSL 프래그먼트 셰이더 기반 100% 실시간 프로시저럴 유체 렌더링 (월드 좌표 FBM 노이즈 + 도메인 워핑 + 수명 기반 알파 침식 + 4단계 색상 램프)',
    dos: [
      '월드 공간 좌표(px) 노이즈로 공기 중 연소와 부력 상승 표현',
      '수명 기반 알파 침식(Alpha Erosion)으로 가장자리부터 타들어가며 소멸',
      '코어 셰이더 + 동적 리본/스파크 다중 레이어 결합',
    ],
    donts: [
      '로컬 좌표 고정 물방울 평행이동 금지 (그림 스티커 이동 느낌 유발)',
      '직선 보로노이 다각형 격자, 뾰족한 성게 가시, 십자/별 도형 금지',
      '초원 위 어두운 불투명 바닥 원판 스티커 금지',
    ],
  },
  flipbook: {
    id: 'flipbook',
    name: '2. 2D 플립북 시퀀스',
    short: 'FLIPBOOK',
    tag: '메이플 / 하데스',
    sub: '6~9프레임 시트 | 서브프레임 보간',
    tools: 'Effekseer (무료/WebGL 지원), Aseprite, Clip Studio, Adobe Animate',
    cost: '무료(Effekseer) ~ 유료(Animate)',
    mobilePerf: '보통 (4x4 / 3x3 시트 권장, 대형 시트 VRAM 주의)',
    summary: '키프레임마다 실루엣을 설계한 6~9프레임 투명 스프라이트 시트를 순차 재생하고, 서브프레임 보간(Blending)과 발광으로 손그림 타격감을 살립니다.',
    promptArch: '3x3 / 6x1 투명 스프라이트 시트 플립북 파이프라인 (예비-폭발-소멸 키프레임 설계 + 서브프레임 알파 블렌딩 + Screen/Lighter 가산 합성)',
    dos: [
      'Anticipation(예비) -> Impact(폭발) -> Dissipation(소멸) 3단계 키프레임 구성',
      '서브프레임 블렌딩(Frame Blending)으로 프레임 간 끊김 완화',
      '가산(Screen/Lighter) 블렌딩으로 배경 초원과 자연스럽게 융합',
    ],
    donts: [
      '1~2장짜리 정적 그림을 흔들거나 그대로 평행이동만 하기 금지',
      '배경과 겉도는 불투명 검은 외곽선/탁한 회색 덩어리 금지',
      '16x16 이상 초대형 시트 남발 금지 (모바일 메모리 폭증)',
    ],
  },
  particles: {
    id: 'particles',
    name: '3. 프로시저럴 파티클',
    short: 'PARTICLES',
    tag: 'PixelFX / 키우기',
    sub: '독립 물리 입자 + 공전 리본 100%',
    tools: 'PixelFX (무료 MIT), Godot GPUParticles2D, PixiJS Particles, Effekseer',
    cost: '무료 (오픈소스)',
    mobilePerf: '높음 (입자 수 80~180개 제어 시 매우 쾌적)',
    summary: '큰 덩어리 그림 없이 수십~수백 개의 독립 물리 입자(흡입 광점, 공전 리본, 방사 구름, 방랑 불씨, 가지 아크)가 각자 살아 움직이며 마법을 형성합니다.',
    promptArch: '다중 이미터 물리 파티클 시뮬레이션 (개별 방랑 Wander, 중력/부력/항력 물리, 궤적 리본 + 구름 퍼프 + 발광 스파크 3계층 이상 조합)',
    dos: [
      '모든 입자에 개별 방랑(Wander)과 중력/부력/항력 물리 적용',
      '궤적 리본 + 구름 퍼프 + 발광 스파크 3계층 이상 조합',
      '초반 백열 -> 중간 원소색 -> 말기 잔광으로 수명 색상 곡선 적용',
    ],
    donts: [
      '단순 동그란 점만 무작위로 흩뿌리기 금지 (덩어리감과 궤적 필수)',
      '500개 이상 과잉 입자로 화면이 하얗게 떡지는 Overdraw 금지',
      '모든 입자가 한 블록처럼 똑같이 이동하기 금지',
    ],
  },
  hybrid: {
    id: 'hybrid',
    name: '4. 상용 하이브리드 (추천)',
    short: 'HYBRID',
    tag: '실무 RPG 표준',
    sub: 'GLSL + CC0 소프트 마스크 + 입자',
    tools: 'GLSL 셰이더 + CC0 소프트 마스크(Kenney/OpenRPGFX) + 동적 파티클 (+ Effekseer)',
    cost: '무료 (CC0 + WebGL 내장)',
    mobilePerf: '높음 (가벼운 마스크 4~6장 재활용 + GPU 셰이더)',
    summary: '업계 실무 골든 룰. GPU 셰이더가 빛과 흐름을 만들고, 회전/확산하는 CC0 소프트 마스크(불꽃/연기/소용돌이)가 풍부한 질감을, 동적 리본과 스파크가 생동감을 완성합니다.',
    promptArch: '상용 모바일 RPG 하이브리드 파이프라인 (GLSL 유체 코어 + 실시간 틴팅되는 경량 CC0 소프트 알파 마스크 4~6장 + 물리 리본/스파크)',
    dos: [
      'GLSL 코어 + CC0 알파 소프트 마스크 + 물리 리본/스파크 역할 분담',
      '단일 흑백/알파 마스크 텍스처를 실시간 색상 틴트와 회전으로 무한 재활용',
      '바닥은 어두운 원판 대신 부드러운 가산 잔광 + 소용돌이 마스크로 블렌딩',
    ],
    donts: [
      '완성된 불투명 일러스트 PNG 통째로 붙이기 금지',
      '뾰족한 십자/별/삼각/마름모 가시 도형 파츠 혼입 금지',
      '셰이더, 텍스처, 파티클 간 색온도와 투명도 불일치 금지',
    ],
  },
  metaball: {
    id: 'metaball',
    name: '5. 메타볼 / 액체 블롭',
    short: 'METABALL',
    tag: '2D 유체 / 슬라임',
    sub: '유기적 융합 블롭 + 셀 4색 등고선',
    tools: 'WebGL Metaball Filter, PixiJS Filter, Cel-Lab, Godot 2D Viewport Threshold (무료)',
    cost: '무료 (셰이더/캔버스 버퍼)',
    mobilePerf: '높음 (저해상도 1/4 필드 버퍼 + 임계치 4색 매핑)',
    summary: '개별 원형 입자들의 알파 밀도를 합산한 뒤 임계치(Threshold)로 잘라내어, 입자들이 용암/수액/플라즈마처럼 끈적하게 합쳐지고 갈라지는 유기적 애니메이션을 만듭니다.',
    promptArch: '2D 메타볼 등고선(Iso-Surface) 유체 파이프라인 (저해상도 가산 밀도 필드 -> 알파 임계치 4단 셀 색상 매핑 + 외곽 글로우)',
    dos: [
      '개별 물리 입자 8~20개가 가까워질 때 자연스럽게 융합되고 멀어질 때 방울로 분리되게 설계',
      '임계치 경계를 4단계 색상 램프(외곽 림 -> 주색 -> 중간 -> 코어)로 뚜렷하게 계단화',
      '비산 방울과 상승 부력을 결합해 살아있는 액체/마그마 질감 유지',
    ],
    donts: [
      '입자 밀도가 지나치게 높아 거대한 단색 덩어리 하나로 뭉개지기 금지',
      '임계치 바깥 경계가 지저분한 계단 픽셀(엘리어싱)로 깨지지 않도록 외곽 블룸 보정 필수',
      '각진 다각형/직선 파츠와 어색하게 혼용 금지',
    ],
  },
  uv_ribbon: {
    id: 'uv_ribbon',
    name: '6. UV 스크롤 리본/트레일',
    short: 'UV RIBBON',
    tag: '롤 대시 / 기류 띠',
    sub: '유려한 곡선 띠 + UV 펄스 흐름',
    tools: 'Unity TrailRenderer / Shader Graph UV Pan, Godot Line2D Shader, PixiJS SimpleRope (무료)',
    cost: '무료 (엔진 내장)',
    mobilePerf: '매우 높음 (경량 스플라인 스트립 + UV 오프셋)',
    summary: '곡선 경로를 따라 흐르는 다중 에너지 리본 위에 파동형 UV 광택을 고속 스크롤시켜, 바람/화염/전격/검기/대시 궤적을 속도감 있게 표현합니다.',
    promptArch: 'UV 스크롤 다중 스플라인 리본 파이프라인 (테이퍼드 폭 곡선 + 진행 방향 UV 파동 펄스 스크롤 + 가산 3중 발광 셰이드)',
    dos: [
      '리본 양 끝을 자연스럽게 가늘어지는 사인 테이퍼(Taper)로 처리해 시작/끝이 뚝 끊기지 않게 함',
      '진행 방향을 따라 흐르는 고휘도 UV 펄스 파동으로 속도감 강조',
      '3~5겹의 위상(Phase)이 다른 곡선 리본을 엇갈리게 배치해 입체감 확보',
    ],
    donts: [
      '단색 외곽선만 있는 평면 일러스트 리본(도형 같은 매끈한 단색 띠) 금지',
      '리본 폭과 투명도가 처음부터 끝까지 일정한 뻣뻣한 선분 금지',
      '정점(Segment) 수가 부족해 곡선이 각지게 꺾이는 현상 금지',
    ],
  },
  spine_mesh: {
    id: 'spine_mesh',
    name: '7. 2D 메쉬 변형 (Spine)',
    short: 'SPINE FFD',
    tag: '스파인 / 드래곤본즈',
    sub: '1장 소프트 마스크를 본/메쉬로 탄성 변형',
    tools: 'Spine 2D, DragonBones (무료), Live2D, PixiJS Mesh / WebGL Vertex Grid',
    cost: '무료(DragonBones/WebGL) ~ 유료(Spine)',
    mobilePerf: '최상 (텍스처 1~2장만으로 무한 변형, 최소 VRAM)',
    summary: '무거운 플립북 대신 1~2장의 모듈형 소프트 마스크 텍스처에 메쉬를 씌우고, 스쿼시/스트레치(Squash & Stretch)와 사인파 웨이브 변형으로 탄력 있는 2D 마법을 만듭니다.',
    promptArch: '2D 메쉬 자유 변형(FFD) 파이프라인 (경량 모듈형 알파 마스크 1~2장 + 다중 슬라이스 사인 웨이브 변형 + Squash & Stretch 탄성 이징)',
    dos: [
      '비행 시 진행 방향으로 늘어나고(Stretch), 착탄 시 찌그러졌다 튕기는(Squash/Bounce) 애니메이션 원리 적용',
      '메쉬 슬라이스에 위상차 사인 파동을 주어 깃발/불꽃처럼 찰랑이는 움직임 구현',
      '2~3겹 색상 틴트 메쉬를 겹쳐 중심 백열 -> 외곽 림 깊이감 표현',
    ],
    donts: [
      '텍스처 변형 없이 단순히 크기(Scale)만 키웠다 줄이는 정적 연출 금지',
      '단단하고 불투명한 일러스트 그림을 억지로 늘려 픽셀이 찢어지는 현상 금지',
      '메쉬 변형 축이 비행/폭발 방향과 어긋나게 배치 금지',
    ],
  },
  pixel_dither: {
    id: 'pixel_dither',
    name: '8. 도트 픽셀 / 디더링',
    short: 'PIXEL ART',
    tag: 'Aseprite / JuiceFX',
    sub: '1/4 저해상도 + Bayer 디더링 + 12FPS',
    tools: 'Aseprite, JuiceFX, Pixel FX Designer, WebGL Nearest-Neighbor Buffer (무료~소액)',
    cost: '무료(자체 버퍼) ~ 소액(Aseprite/JuiceFX)',
    mobilePerf: '최상 (180x101 저해상도 픽셀 버퍼 연산)',
    summary: '이펙트를 1/4 저해상도 픽셀 버퍼에 그린 뒤 4x4 Bayer 디더링과 4색 팔레트 양자화, 12FPS 스텝 애니메이션, Nearest-Neighbor 확대 출력으로 레트로 감성을 완성합니다.',
    promptArch: '저해상도 도트 픽셀아트 파이프라인 (1/4 오프스크린 버퍼 + 4x4 Bayer 순서 디더링 + 4색 팔레트 양자화 + 12FPS 스텝 + Nearest-Neighbor 출력)',
    dos: [
      '반드시 imageSmoothingEnabled = false (Nearest-Neighbor)로 선명한 도트 격자 유지',
      '4색 제한 팔레트와 4x4 Bayer 디더링 패턴으로 부드러운 색 전환 표현',
      '8~12FPS 키프레임 스텝으로 경쾌하고 쫀득한 레트로 타격감 유지',
    ],
    donts: [
      '도트 이펙트에 흐릿한 리니어 보간(Bilinear Blur)이나 반투명 그라데이션 남발 금지',
      '도트 크기(픽셀 밀도)가 스킬마다 제각각 섞이는 믹셀(Mixel) 현상 금지',
      '60FPS로 미끄러지기만 해서 도트 특유의 스냅감이 사라지는 현상 금지',
    ],
  },
  sdf_neon: {
    id: 'sdf_neon',
    name: '9. SDF 거리장 / 네온 파동',
    short: 'SDF NEON',
    tag: 'SF / 아케인 파동',
    sub: '해상도 무관 매끄러운 링 파동 + 글로우',
    tools: 'GLSL Signed Distance Field, Unity Shader Graph SDF, Godot 2D SDF (무료)',
    cost: '무료 (수학적 거리장 셰이더)',
    mobilePerf: '매우 높음 (해상도 독립적 벡터 수학 연산, 텍스처 0장)',
    summary: '수학적 거리장(Signed Distance Field)으로 어떤 해상도에서도 깨지지 않는 유려한 동심원 에너지 파동, 부드러운 코어 오브, 다층 가산 네온 글로우를 정밀하게 렌더링합니다.',
    promptArch: '해석적 SDF 거리장 네온 파동 파이프라인 (텍스처 0장, 부드러운 원호/타원 거리장 링 파동 + 3중 가산 네온 글로우 + 코어 오브)',
    dos: [
      '외곽 확산 글로우 + 중간 고채도 링 + 중심 백열 헤어라인 3중 구조로 네온 깊이감 구현',
      '시간차로 퍼져나가는 3~5겹 동심원 파동에 easeOutCubic 감속 곡선 적용',
      '모든 형태를 유려한 원형/타원형 곡선과 부드러운 오브로 유지',
    ],
    donts: [
      '뾰족한 십자/별 도형, 삼각/마름모 가시, 성게 방사형 바늘선 절대 금지',
      '단일 두께의 밋밋한 원선 1개만 그리기 금지 (반드시 외곽 블룸과 펄스 동반)',
      '어두운 불투명 테두리나 탁한 회색 원판 사용 금지',
    ],
  },
  effekseer_3d: {
    id: 'effekseer_3d',
    name: '10. 3D 투영 파티클 (Effekseer)',
    short: 'EFFEKSEER 3D',
    tag: 'Effekseer WebGL',
    sub: '3D 원근 투영 + 나선 궤도 + 깊이 정렬',
    tools: 'Effekseer (무료 MIT / WebGL 런타임 공식 지원), Three.js / Babylon.js VFX',
    cost: '무료 (오픈소스 MIT)',
    mobilePerf: '높음 (Effekseer WASM/WebGL 경량 런타임 또는 3D 투영 버퍼)',
    summary: 'Effekseer WebGL 방식처럼 3D 공간(X/Y/Z)에서 회전하는 입체 소용돌이 링, 나선 궤도 리본, 구면 발광 불씨를 32도 기울어진 카메라 원근 투영과 깊이 정렬(Z-Sort)로 렌더링합니다.',
    promptArch: '3D 원근 투영 파티클 파이프라인 (Effekseer WebGL 구조 준용: X/Y/Z 3D 나선 리본 + 틸트 원근 투영 + 깊이별 크기/투명도 보정 + Z-Sorting)',
    dos: [
      '3D 나선(Helix)과 궤도 입자에 원근 축소(Foreshortening)와 앞/뒤 깊이 투명도 차이를 적용',
      '지면 기울기(약 30~35도)에 맞춰 회전 링과 상승 토네이도의 입체감 극대화',
      'Effekseer 에디터(.efkefc)로 제작 후 WebGL 런타임 연동 확장 가능하게 구조 설계',
    ],
    donts: [
      'Z 깊이 정렬 없이 앞뒤가 뒤섞여 평면적으로 보이는 현상 금지',
      '2D 배경/캐릭터 시점 각도와 맞지 않는 과도한 3D 왜곡 금지',
      '각진 로우폴리 3D 원뿔/가시 메쉬가 그대로 드러나는 도형 느낌 금지',
    ],
  },
};

export const DEFAULT_CONFIG = {
  method: 'hybrid',   // 'glsl' | 'flipbook' | 'particles' | 'hybrid'
  spell: 'fireball',
  // Production Rule Toggles
  ruleWorldFluid: true,    // Enforce world-space combustion wake (forbid local sticker slide)
  ruleFlipBlend: true,     // Sub-frame blending for flipbooks
  ruleSoftMasks: true,     // Use CC0 soft alpha textures in hybrid mode
  ruleNoDarkGround: true,  // Forbid opaque dark ground disc
  // 1) Shader Style
  renderMode: 2,      // 0=Cel, 1=Silk, 2=Riot Erosion
  fps: 0,
  noiseScale: 1.0,
  warp: 1.05,
  flow: 1.05,
  erosion: 0.65,
  rim: 0.92,
  glow: 1.02,
  scale: 1.0,
  // 2) World-space fluid physics
  buoyancy: 90,
  trailLife: 0.34,
  arcHeight: 0,
  // 3) Kinetic Sub-Layers
  layerCore: true,
  layerCharge: true,
  chargeCount: 24,
  layerRibbons: true,
  ribbonCount: 3,
  ribbonWidth: 4.8,
  layerBillows: true,
  billowCount: 9,
  layerSparks: true,
  sparkCount: 56,
  sparkWander: 34,
  layerArcs: true,
  layerGround: true,
  groundStrength: 0.85,
  // 4) 4-Stop Color Ramp
  cCore: '#fffbe6',
  cMid1: '#ffbe28',
  cMid2: '#ff380e',
  cRim:  '#c20e56',
  // 5) Timing & Feel
  chargeDur: 0.14,
  flightDur: 0.32,
  impactDur: 1.05,
  shakeMul: 1.0,
  hitFlash: true,
};

export const STYLE_PRESETS = {
  maple: {
    renderMode: 0, fps: 12, noiseScale: 0.95, warp: 1.05, flow: 1.0,
    erosion: 0.55, rim: 1.05, glow: 1.0, scale: 1.05,
    buoyancy: 86, trailLife: 0.30, arcHeight: 20,
    chargeCount: 22, ribbonCount: 3, ribbonWidth: 6.0, billowCount: 8, sparkCount: 44, sparkWander: 28,
    groundStrength: 0.72, chargeDur: 0.16, flightDur: 0.36, impactDur: 1.04,
  },
  genshin: {
    renderMode: 1, fps: 0, noiseScale: 0.88, warp: 1.15, flow: 0.95,
    erosion: 0.45, rim: 1.10, glow: 1.08, scale: 1.02,
    buoyancy: 74, trailLife: 0.38, arcHeight: 22,
    chargeCount: 28, ribbonCount: 4, ribbonWidth: 4.4, billowCount: 10, sparkCount: 56, sparkWander: 42,
    groundStrength: 0.78, chargeDur: 0.16, flightDur: 0.42, impactDur: 1.14,
  },
  lol: {
    renderMode: 2, fps: 0, noiseScale: 1.12, warp: 1.0, flow: 1.15,
    erosion: 0.72, rim: 0.95, glow: 1.02, scale: 1.0,
    buoyancy: 96, trailLife: 0.28, arcHeight: 0,
    chargeCount: 24, ribbonCount: 3, ribbonWidth: 4.6, billowCount: 9, sparkCount: 58, sparkWander: 34,
    groundStrength: 0.85, chargeDur: 0.14, flightDur: 0.30, impactDur: 1.02,
  },
};

export const COLOR_THEMES = {
  fire_lol:     { name: '화염 (브랜드 롤)',  cCore: '#fffbe6', cMid1: '#ffbe28', cMid2: '#ff380e', cRim: '#c20e56' },
  fire_genshin: { name: '화염 (로즈 원신)',  cCore: '#fff9f0', cMid1: '#ffd080', cMid2: '#ff7038', cRim: '#f03058' },
  fire_maple:   { name: '화염 (셀 메이플)',  cCore: '#fffef2', cMid1: '#ffea38', cMid2: '#ff6e14', cRim: '#a81224' },
  frost_lol:    { name: '빙결 (프렐요드)',   cCore: '#f4feff', cMid1: '#56e6ff', cMid2: '#168cff', cRim: '#0e36b4' },
  frost_mint:   { name: '빙결 (민트 아쿠아)', cCore: '#f6fffe', cMid1: '#7effef', cMid2: '#22c8c8', cRim: '#166ea8' },
  bolt_lol:     { name: '전격 (고압 코발트)', cCore: '#f6ffff', cMid1: '#38e0ff', cMid2: '#1888ff', cRim: '#1438c0' },
  bolt_electro: { name: '전격 (자색 뇌원소)', cCore: '#fff4ff', cMid1: '#e084ff', cMid2: '#9a34ff', cRim: '#4a129c' },
  beam_lux:     { name: '광선 (럭스 프리즘)', cCore: '#fffff6', cMid1: '#ffe052', cMid2: '#ff52a2', cRim: '#7c1ec4' },
  beam_maple:   { name: '광선 (파스텔 팝)',   cCore: '#ffffff', cMid1: '#62ecff', cMid2: '#ff7ae2', cRim: '#7e26c4' },
  cosmic_asol:  { name: '우주 (아우솔 성운)', cCore: '#fffbe8', cMid1: '#ffd448', cMid2: '#24d4ff', cRim: '#1638b8' },
  cosmic_mona:  { name: '우주 (몽환 성좌)',   cCore: '#fff8e6', cMid1: '#ffe284', cMid2: '#b078ff', cRim: '#3a1ea0' },
  void_dark:    { name: '공허 (암흑 마력)',   cCore: '#ffe6ff', cMid1: '#d24dff', cMid2: '#6a12cc', cRim: '#240858' },
};

// Real project assets for Method 2 (Flipbook) & Method 4 (Hybrid CC0 Soft Masks)
const ASSET_URLS = {
  // Flipbook sheets (real sprite sheets in public/vfx-anim/)
  fbFireProj:   './vfx-anim/gi-fireball-anim.png',
  fbFireBoom:   './vfx-anim/gi-fireboom-anim.png',
  fbFirePillar: './vfx-anim/lol-firepillar-anim.png',
  fbFrost:      './vfx-anim/blizzard-gust-anim.png',
  fbZap:        './vfx-anim/electric-burst-anim.png',
  fbCosmic:     './vfx-anim/gi-starimpact-anim.png',
  // CC0 Soft Alpha Masks (Kenney Particle Pack in public/cc0-vfx/)
  mFire:        './cc0-vfx/fire_01.webp',
  mFlame:       './cc0-vfx/flame_01.webp',
  mSmoke:       './cc0-vfx/smoke_04.webp',
  mTwirl:       './cc0-vfx/twirl_02.webp',
  mCircle:      './cc0-vfx/circle_03.webp',
};

let _assets = null;
let _assetsPromise = null;
export function loadLabAssets() {
  if (_assetsPromise) return _assetsPromise;
  _assets = {};
  _assetsPromise = Promise.all(
    Object.entries(ASSET_URLS).map(([k, src]) => new Promise((res) => {
      const im = new Image();
      im.onload = () => { _assets[k] = im; res(im); };
      im.onerror = () => { _assets[k] = null; res(null); };
      im.src = src;
    })),
  ).then(() => _assets);
  return _assetsPromise;
}

// Offscreen tint cache for coloring white CC0 alpha masks cleanly in real time!
const _tintCv = typeof document !== 'undefined' ? document.createElement('canvas') : null;
const _tintCtx = _tintCv ? _tintCv.getContext('2d') : null;
if (_tintCv) { _tintCv.width = 128; _tintCv.height = 128; }

function drawTintedMask(ctx, img, x, y, size, rot, colorHex, alpha, blend = 'lighter', squashY = 1) {
  if (!img || !_tintCtx || alpha <= 0.01 || size <= 1) return;
  _tintCtx.globalCompositeOperation = 'source-over';
  _tintCtx.clearRect(0, 0, 128, 128);
  _tintCtx.drawImage(img, 0, 0, 128, 128);
  _tintCtx.globalCompositeOperation = 'source-in';
  _tintCtx.fillStyle = colorHex;
  _tintCtx.fillRect(0, 0, 128, 128);
  ctx.save();
  ctx.translate(x, y);
  if (squashY !== 1) ctx.scale(1, squashY);
  if (rot) ctx.rotate(rot);
  ctx.globalCompositeOperation = blend;
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.drawImage(_tintCv, -size * 0.5, -size * 0.5, size, size);
  ctx.restore();
}

function drawFlipbook(ctx, sheet, cols, rows, progress, x, y, w, h, rot, alpha, ax, ay, blend, subBlend) {
  if (!sheet || alpha <= 0.01) return;
  const total = cols * rows;
  const exact = clamp(progress, 0, 0.999) * total;
  const f0 = Math.floor(exact);
  const f1 = Math.min(total - 1, f0 + 1);
  const frac = exact - f0;
  const sw = sheet.width / cols, sh = sheet.height / rows;

  const paint = (idx, a) => {
    if (a <= 0.005) return;
    const col = idx % cols, row = Math.floor(idx / cols);
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    ctx.globalCompositeOperation = blend;
    ctx.globalAlpha = clamp(a, 0, 1);
    ctx.drawImage(sheet, col * sw, row * sh, sw, sh, -w * ax, -h * ay, w, h);
    ctx.restore();
  };

  if (subBlend && f1 !== f0) {
    paint(f0, alpha * (1 - frac * 0.65));
    paint(f1, alpha * (frac * 0.85));
  } else {
    paint(f0, alpha);
  }
}

export function createLabEngine() {
  const events = [];
  const maskPuffs = []; // Live world-space CC0 soft-mask puffs for Hybrid method!
  let dyn = createDynamicLayers('lol');
  let dynMode = 2;
  let seedCounter = 1001;

  function syncDynStyle(renderMode) {
    if (renderMode !== dynMode) {
      dynMode = renderMode;
      const name = renderMode < 0.5 ? 'maple' : renderMode < 1.5 ? 'genshin' : 'lol';
      dyn = createDynamicLayers(name);
    }
  }

  function spawnMaskPuff(opts) {
    if (maskPuffs.length > 90) maskPuffs.shift();
    maskPuffs.push({
      imgKey: opts.imgKey || 'mFire',
      x: opts.x, y: opts.y,
      vx: opts.vx || 0, vy: opts.vy || 0,
      drag: opts.drag ?? 2.4, rise: opts.rise ?? -35,
      age: 0, life: opts.life || 0.55,
      s0: opts.s0 || 24, s1: opts.s1 || 78,
      rot: Math.random() * TAU, vrot: (Math.random() - 0.5) * 4.5,
      col1: opts.col1 || '#ffbe28', col2: opts.col2 || '#ff380e',
      alpha: opts.alpha ?? 0.72,
      squashY: opts.squashY ?? 1,
    });
  }

  function cast(cfgSnapshot, heroPt, targetPt, rawMonsters = [], onBeat = null) {
    const cfg = { ...cfgSnapshot };
    syncDynStyle(cfg.renderMode);
    const rand = mulberry32((seedCounter += 7919));
    const staffX = heroPt.x + 26;
    const staffY = heroPt.y - 16;
    const spellId = cfg.spell;
    const isParticlesOnly = cfg.method === 'particles';
    const isHybrid = cfg.method === 'hybrid';
    const mult = isParticlesOnly ? 1.65 : 1.0; // Boost particle density in pure-particle pipeline!
    const totalDur = Math.max(0.65, cfg.chargeDur + (spellId === 'fireball' || spellId === 'star_judge' ? cfg.flightDur : 0) + cfg.impactDur);

    const ev = {
      id: spellId,
      cfg,
      age: 0,
      dur: totalDur,
      hx: staffX, hy: staffY,
      tx: targetPt.x, ty: targetPt.y,
      groundY: targetPt.y + 18,
      onBeat, rand, mult, isHybrid, isParticlesOnly,
      fb: null,
      frostHitDone: false, frostAcc: 0,
      chainNodes: [], chainHops: [], restrikeDone: false, arcAcc: 0,
      beamHitDone: false, beamEndX: Math.max(724, targetPt.x + 150), beamEndY: targetPt.y - 10, beamAcc: 0, beamPulseAcc: 0,
      cosmicImpactDone: false, cosmicShedIdx: 0, cosmicAcc: 0,
    };

    const c = { core: cfg.cCore, mid: cfg.cMid1, mid2: cfg.cMid2, rim: cfg.cRim };

    // Shared Inward Charge Suction
    if (cfg.layerCharge && cfg.chargeCount > 0 && cfg.chargeDur > 0.02) {
      dyn.emitInwardCharge(staffX, staffY, Math.round(cfg.chargeCount * mult), 58 * cfg.scale, c.core, c.mid, c.rim, cfg.chargeDur + 0.06);
    }

    if (spellId === 'fireball') {
      ev.fb = {
        sx: staffX, sy: staffY, tx: targetPt.x, ty: targetPt.y - 6,
        chargeDur: cfg.chargeDur, flyDur: Math.max(0.12, cfg.flightDur), boomDur: Math.max(0.45, cfg.impactDur),
        launched: false, hitDone: false, boomAge: 0,
        emitAcc: 0, billowAcc: 0, parcelAcc: 0, maskAcc: 0, parcels: [],
      };
      if (cfg.layerRibbons && cfg.ribbonCount > 0) {
        const rc = Math.min(5, Math.round(cfg.ribbonCount * (isParticlesOnly ? 1.5 : 1)));
        for (let k = 0; k < rc; k++) {
          const ph = (k / rc) * TAU;
          dyn.spawnRibbon({
            life: ev.fb.chargeDur + ev.fb.flyDur,
            width: cfg.ribbonWidth * cfg.scale,
            colCore: c.core, colMid: k % 2 === 0 ? c.mid : c.mid2, colRim: c.rim,
            posFn: (age) => {
              if (age < ev.fb.chargeDur) {
                const cf = age / Math.max(0.01, ev.fb.chargeDur);
                const rad = lerp(34, 6, cf) * cfg.scale, a = ph + age * 19.0;
                return { x: staffX + Math.cos(a) * rad, y: staffY + Math.sin(a) * rad * 0.7 };
              }
              const fu = clamp((age - ev.fb.chargeDur) / ev.fb.flyDur, 0, 1);
              const bx = lerp(ev.fb.sx, ev.fb.tx, fu);
              const by = lerp(ev.fb.sy, ev.fb.ty, fu) + Math.sin(fu * Math.PI) * -cfg.arcHeight;
              const a = ph + age * 21.0, rad = (isParticlesOnly ? 22 : 17) * cfg.scale * Math.sin(fu * Math.PI);
              return { x: bx + Math.cos(a) * rad * 0.45, y: by + Math.sin(a) * rad };
            },
          });
        }
      }
    } else if (spellId === 'frost_ring') {
      if (cfg.layerRibbons && cfg.ribbonCount > 0) {
        const rc = Math.round(cfg.ribbonCount * (isParticlesOnly ? 1.8 : 1));
        for (let k = 0; k < rc; k++) {
          const ph = (k / rc) * TAU;
          const hBase = (-14 - k * 20) * cfg.scale, radBase = (52 + k * 14) * cfg.scale;
          dyn.spawnRibbon({
            life: ev.dur * 0.80,
            width: cfg.ribbonWidth * cfg.scale,
            colCore: c.core, colMid: c.mid, colRim: c.rim,
            posFn: (age, tn) => {
              if (cfg.renderMode < 0.5) {
                const prog = ((age * 2.1 * cfg.flow + k * 0.22) % 1.0);
                return { x: ev.tx + lerp(-155, 165, prog) * cfg.scale, y: ev.ty + lerp(-90, 44, prog) * cfg.scale + (k - rc * 0.5) * 20 };
              }
              const a = ph + age * (5.6 + k * 0.7) * cfg.flow;
              const r = radBase * (0.86 + 0.22 * Math.sin(age * 4 + k));
              return { x: ev.tx + Math.cos(a) * r, y: ev.groundY + hBase - tn * (cfg.renderMode > 1.5 ? 115 : 52) * cfg.scale + Math.sin(a) * r * 0.42 };
            },
          });
        }
      }
    } else if (spellId === 'chain_bolt') {
      if (cfg.layerArcs) {
        for (let k = 0; k < 3; k++) {
          const a = rand() * TAU;
          dyn.spawnArc({
            x0: staffX, y0: staffY, x1: staffX + Math.cos(a) * 34 * cfg.scale, y1: staffY + Math.sin(a) * 34 * cfg.scale,
            life: 0.18, width: 2.2 * cfg.scale, jagged: 12 * cfg.warp,
            colCore: c.core, colMid: c.mid, colRim: c.rim,
          });
        }
      }
      const sorted = [...rawMonsters].sort((a, b) => (a.x - b.x) * 1.1 + (b.y - a.y) * 0.25);
      ev.chainNodes = [
        { x: staffX, y: staffY, isHero: true, hitDone: true, hitAge: 0, seed: rand() * 10 },
        ...sorted.map((m) => ({ x: m.x, y: m.y - 14, isHero: false, hitDone: false, hitAge: 0, seed: rand() * 10 })),
      ];
      for (let k = 0; k < ev.chainNodes.length - 1; k++) {
        ev.chainHops.push({
          from: k, to: k + 1, delay: k * 0.044, dur: Math.max(0.45, cfg.impactDur * 0.72),
          w: (cfg.renderMode < 0.5 ? 6.0 : cfg.renderMode < 1.5 ? 4.4 : 3.4) * cfg.scale, seed: 1.5 + k * 2.9,
        });
      }
      if (ev.chainNodes.length >= 6) {
        ev.chainHops.push({ from: 1, to: 3, delay: 0.16, dur: 0.44, w: 2.8 * cfg.scale, seed: 16.4 });
        ev.chainHops.push({ from: 2, to: 5, delay: 0.22, dur: 0.40, w: 2.6 * cfg.scale, seed: 22.8 });
      }
    } else if (spellId === 'arcane_ray') {
      if (cfg.layerRibbons && cfg.ribbonCount > 0 && cfg.chargeDur > 0.03) {
        for (let k = 0; k < Math.min(2, cfg.ribbonCount); k++) {
          const ph = k * Math.PI;
          dyn.spawnRibbon({
            life: cfg.chargeDur + 0.08, width: cfg.ribbonWidth * cfg.scale,
            colCore: c.core, colMid: c.mid, colRim: c.rim,
            posFn: (age, tn) => {
              const rad = lerp(52, 4, Math.min(1, tn * 1.15)) * cfg.scale, a = ph + age * 22.0;
              return { x: staffX + Math.cos(a) * rad, y: staffY + Math.sin(a) * rad };
            },
          });
        }
      }
    } else if (spellId === 'star_judge') {
      if (cfg.layerRibbons && cfg.ribbonCount > 0) {
        for (let k = 0; k < Math.min(3, cfg.ribbonCount); k++) {
          const ph = (k / 3) * TAU;
          dyn.spawnRibbon({
            life: ev.dur * 0.78, width: cfg.ribbonWidth * cfg.scale,
            colCore: c.core, colMid: k % 2 === 0 ? c.mid : c.mid2, colRim: c.rim,
            posFn: (age) => {
              const a = ph + age * (4.8 + k * 0.8) * cfg.flow;
              return { x: ev.tx + Math.cos(a) * (88 + k * 24) * cfg.scale, y: 46 + Math.sin(a) * (22 + k * 6) * cfg.scale };
            },
          });
        }
        for (let k = 0; k < Math.min(2, cfg.ribbonCount); k++) {
          const ph = k * Math.PI;
          dyn.spawnRibbon({
            life: cfg.chargeDur + cfg.flightDur + 0.08, width: cfg.ribbonWidth * cfg.scale,
            colCore: c.core, colMid: c.mid, colRim: c.rim,
            posFn: (age) => {
              if (age < cfg.chargeDur) return null;
              const st = clamp((age - cfg.chargeDur) / Math.max(0.12, cfg.flightDur), 0, 1);
              const cy = lerp(52, ev.groundY - 12, Math.pow(st, 1.5)), a = ph + age * 22.0;
              const rad = (26 + 14 * (1 - st)) * cfg.scale;
              return { x: ev.tx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad * 0.42 };
            },
          });
        }
      }
    }

    events.push(ev);
    return ev;
  }

  function clear() {
    events.length = 0;
    maskPuffs.length = 0;
    dyn.clear();
  }

  function update(dt) {
    dyn.update(dt);
    for (let i = maskPuffs.length - 1; i >= 0; i--) {
      const m = maskPuffs[i];
      m.age += dt;
      if (m.age >= m.life) { maskPuffs.splice(i, 1); continue; }
      const d = Math.exp(-m.drag * dt);
      m.vx *= d; m.vy = m.vy * d + m.rise * dt;
      m.x += m.vx * dt; m.y += m.vy * dt; m.rot += m.vrot * dt;
    }

    for (let i = events.length - 1; i >= 0; i--) {
      const ev = events[i];
      const cfg = ev.cfg;
      const rand = ev.rand;
      const mult = ev.mult;
      const useMasks = cfg.method === 'hybrid' && cfg.ruleSoftMasks;
      const c = { core: cfg.cCore, mid: cfg.cMid1, mid2: cfg.cMid2, rim: cfg.cRim };
      ev.age += dt;

      // 1) FIREBALL
      if (ev.id === 'fireball' && ev.fb) {
        const fb = ev.fb, flyAge = ev.age - fb.chargeDur;
        for (let k = fb.parcels.length - 1; k >= 0; k--) {
          const pc = fb.parcels[k];
          pc.age += dt;
          if (pc.age >= pc.life) { fb.parcels.splice(k, 1); continue; }
          pc.vx *= Math.exp(-3.4 * dt);
          pc.vy = pc.vy * Math.exp(-2.2 * dt) - (cfg.ruleWorldFluid ? cfg.buoyancy : 0) * dt;
          pc.x += pc.vx * dt; pc.y += pc.vy * dt;
        }
        if (flyAge >= 0 && !fb.hitDone) {
          const fu = clamp(flyAge / fb.flyDur, 0, 1);
          const x = lerp(fb.sx, fb.tx, fu);
          const y = lerp(fb.sy, fb.ty, fu) + Math.sin(fu * Math.PI) * -cfg.arcHeight;
          fb.coreX = x; fb.coreY = y;

          fb.parcelAcc += dt * 44;
          while (fb.parcelAcc >= 1) {
            fb.parcelAcc -= 1;
            fb.parcels.unshift({
              x: x + (rand() - 0.5) * 6, y: y + (rand() - 0.5) * 6,
              vx: -lerp(18, 52, rand()), vy: (rand() - 0.65) * 34,
              age: 0, life: cfg.ruleWorldFluid ? cfg.trailLife : 0.08, rad: 22 * (0.85 + 0.30 * rand()),
            });
            if (fb.parcels.length > 15) fb.parcels.pop();
          }

          if (useMasks) {
            fb.maskAcc += dt * 36;
            while (fb.maskAcc >= 1) {
              fb.maskAcc -= 1;
              spawnMaskPuff({
                imgKey: rand() > 0.45 ? 'mFire' : 'mFlame',
                x: x - 6 + (rand() - 0.5) * 12, y: y + (rand() - 0.5) * 10,
                vx: -lerp(20, 65, rand()), vy: -lerp(14, 48, rand()),
                rise: -cfg.buoyancy * 0.65, life: cfg.trailLife * 1.1,
                s0: 26 * cfg.scale, s1: 58 * cfg.scale, col1: c.mid, col2: c.mid2, alpha: 0.72,
              });
            }
          }

          if (cfg.layerBillows && cfg.billowCount > 0) {
            fb.billowAcc += dt * (cfg.billowCount * (ev.isParticlesOnly ? 7.5 : 3.2));
            while (fb.billowAcc >= 1) {
              fb.billowAcc -= 1;
              dyn.emitBillow({
                x: x - 8 + (rand() - 0.5) * 14, y: y + (rand() - 0.5) * 12,
                vx: -lerp(24, 70, rand()), vy: -lerp(16, 48, rand()),
                drag: 2.2, rise: -cfg.buoyancy * 0.45, life: lerp(0.26, 0.52, rand()),
                r0: (ev.isParticlesOnly ? 14 : 8) * cfg.scale, r1: (ev.isParticlesOnly ? 30 : 20) * cfg.scale,
                colCore: c.core, colMid: c.mid2, colRim: c.rim, alpha: ev.isParticlesOnly ? 0.90 : 0.72,
              });
            }
          }
          if (cfg.layerSparks && cfg.sparkCount > 0) {
            fb.emitAcc += dt * (cfg.sparkCount * mult * 0.95);
            while (fb.emitAcc >= 1) {
              fb.emitAcc -= 1;
              dyn.emitStreak({
                x: x + (rand() - 0.5) * 14, y: y + (rand() - 0.5) * 14,
                vx: -lerp(36, 115, rand()), vy: (rand() - 0.5) * 60 - 18,
                grav: 60, drag: 2.2, wander: cfg.sparkWander,
                life: lerp(0.24, 0.48, rand()), size: 2.8 * cfg.scale,
                colCore: c.core, colMid: c.mid, colRim: c.rim,
              });
            }
          }

          if (flyAge >= fb.flyDur) {
            fb.hitDone = true;
            ev.onBeat?.({ x: fb.tx, y: fb.ty, shake: 5.8 * cfg.shakeMul, flash: cfg.hitFlash });
            if (useMasks) {
              for (let k = 0; k < 10; k++) {
                const a = (k / 10) * TAU + rand() * 0.3, spd = lerp(60, 160, rand()) * cfg.scale;
                spawnMaskPuff({
                  imgKey: k % 3 === 0 ? 'mSmoke' : 'mFire',
                  x: fb.tx + Math.cos(a) * 12, y: ev.groundY - 12,
                  vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.45 - lerp(35, 110, rand()),
                  rise: -cfg.buoyancy * 0.7, life: lerp(0.55, 0.95, rand()),
                  s0: 36 * cfg.scale, s1: 112 * cfg.scale, col1: c.mid, col2: c.rim, alpha: 0.76,
                });
              }
              if (cfg.layerGround) {
                spawnMaskPuff({
                  imgKey: 'mTwirl', x: fb.tx, y: ev.groundY, vx: 0, vy: 0, rise: 0,
                  life: 0.75, s0: 55 * cfg.scale, s1: 230 * cfg.scale, col1: c.mid, col2: c.mid2,
                  alpha: 0.65 * cfg.groundStrength, squashY: 0.48,
                });
              }
            }
            if (cfg.layerBillows) {
              const bc = Math.round(cfg.billowCount * mult);
              for (let k = 0; k < bc; k++) {
                const a = (k / Math.max(1, bc)) * TAU + rand() * 0.3, spd = lerp(75, 165, rand()) * cfg.scale;
                dyn.emitBillow({
                  x: fb.tx + Math.cos(a) * 14, y: ev.groundY - 6 + Math.sin(a) * 8,
                  vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.42 - lerp(22, 72, rand()),
                  drag: 2.5, rise: -cfg.buoyancy * 0.5, life: lerp(0.52, 0.94, rand()),
                  r0: (ev.isParticlesOnly ? 18 : 12) * cfg.scale, r1: (ev.isParticlesOnly ? 48 : 38) * cfg.scale,
                  colCore: c.core, colMid: c.mid2, colRim: c.rim, alpha: 0.80,
                  layer: k % 2 === 0 ? 'back' : 'front',
                });
              }
            }
            if (cfg.layerSparks) {
              const sc = Math.round(cfg.sparkCount * mult);
              for (let k = 0; k < sc; k++) {
                const a = rand() * TAU, spd = lerp(95, 310, Math.pow(rand(), 1.2)) * cfg.scale;
                const buoyant = k > sc * 0.68;
                dyn.emitStreak({
                  x: fb.tx + (buoyant ? (rand() - 0.5) * 70 : 0), y: buoyant ? ev.groundY - rand() * 32 : fb.ty - 6,
                  vx: buoyant ? (rand() - 0.5) * 44 : Math.cos(a) * spd,
                  vy: buoyant ? -lerp(36, 98, rand()) : Math.sin(a) * spd * 0.55 - lerp(55, 185, rand()),
                  grav: buoyant ? -44 : 260, drag: buoyant ? 1.0 : 1.9, wander: cfg.sparkWander, twinkle: buoyant ? 1 : 0,
                  life: buoyant ? lerp(0.65, 1.15, rand()) : lerp(0.32, 0.76, rand()), size: 2.8 * cfg.scale,
                  colCore: c.core, colMid: k % 2 === 0 ? c.mid : c.mid2, colRim: c.rim,
                });
              }
            }
            if (cfg.layerRibbons && cfg.ribbonCount > 0) {
              const rc = Math.round(cfg.ribbonCount * (ev.isParticlesOnly ? 1.6 : 1));
              for (let k = 0; k < rc; k++) {
                const ph = (k / rc) * TAU;
                dyn.spawnRibbon({
                  life: Math.min(0.82, fb.boomDur * 0.72), width: cfg.ribbonWidth * cfg.scale,
                  colCore: c.core, colMid: c.mid, colRim: c.rim,
                  posFn: (age, tn) => {
                    const a = ph + age * 10.0 * cfg.flow, rad = lerp(24, 86, tn) * cfg.scale;
                    return { x: fb.tx + Math.cos(a) * rad, y: ev.groundY - tn * 158 * cfg.scale + Math.sin(a) * rad * 0.36 };
                  },
                });
              }
            }
          }
        } else if (fb.hitDone) {
          fb.boomAge += dt;
        }
      }

      // 2) FROST STORM
      else if (ev.id === 'frost_ring') {
        if (!ev.frostHitDone && ev.age >= 0.10) {
          ev.frostHitDone = true;
          ev.onBeat?.({ x: ev.tx, y: ev.ty, shake: 4.0 * cfg.shakeMul, flash: cfg.hitFlash });
          if (useMasks) {
            spawnMaskPuff({
              imgKey: 'mTwirl', x: ev.tx, y: ev.groundY, vx: 0, vy: 0, rise: 0,
              life: ev.dur * 0.85, s0: 90 * cfg.scale, s1: 250 * cfg.scale, col1: c.mid, col2: c.mid2,
              alpha: 0.62 * cfg.groundStrength, squashY: 0.48,
            });
            for (let k = 0; k < 8; k++) {
              const a = (k / 8) * TAU;
              spawnMaskPuff({
                imgKey: 'mSmoke', x: ev.tx + Math.cos(a) * 45, y: ev.groundY - 18,
                vx: Math.cos(a) * 75, vy: -lerp(20, 68, rand()), rise: -28,
                life: lerp(0.7, 1.1, rand()), s0: 34 * cfg.scale, s1: 98 * cfg.scale,
                col1: c.core, col2: c.mid, alpha: 0.52,
              });
            }
          }
          if (cfg.layerBillows) {
            const bc = Math.round(cfg.billowCount * mult);
            for (let k = 0; k < bc; k++) {
              const a = (k / Math.max(1, bc)) * TAU, spd = lerp(55, 130, rand()) * cfg.scale;
              dyn.emitBillow({
                x: ev.tx + Math.cos(a) * 28, y: ev.groundY - 8 + Math.sin(a) * 14,
                vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.42 - lerp(12, 42, rand()),
                drag: 2.0, rise: -cfg.buoyancy * 0.28, life: lerp(0.60, 1.05, rand()),
                r0: 14 * cfg.scale, r1: 42 * cfg.scale, colCore: c.core, colMid: c.mid, colRim: c.rim, alpha: 0.72,
                layer: k % 2 === 0 ? 'back' : 'front',
              });
            }
          }
        }
        if (cfg.layerSparks && cfg.sparkCount > 0) {
          ev.frostAcc += dt * (cfg.sparkCount * mult * 1.1);
          while (ev.frostAcc >= 1) {
            ev.frostAcc -= 1;
            const a = rand() * TAU, rad = lerp(18, 118, rand()) * cfg.scale;
            dyn.emitStreak({
              x: ev.tx + Math.cos(a) * rad, y: ev.groundY - lerp(0, 96, rand()) * cfg.scale,
              vx: cfg.renderMode < 0.5 ? lerp(160, 280, rand()) : -Math.sin(a) * lerp(75, 175, rand()),
              vy: cfg.renderMode < 0.5 ? lerp(35, 95, rand()) : -lerp(28, 90, rand()),
              grav: -18, drag: 1.2, wander: cfg.sparkWander, twinkle: 1,
              life: lerp(0.38, 0.78, rand()), size: 2.6 * cfg.scale, colCore: c.core, colMid: c.mid, colRim: c.rim,
            });
          }
        }
      }

      // 3) CHAIN LIGHTNING
      else if (ev.id === 'chain_bolt') {
        for (let k = 0; k < ev.chainHops.length; k++) {
          const hop = ev.chainHops[k], ht = ev.age - hop.delay;
          if (ht >= 0.036) {
            const dst = ev.chainNodes[hop.to];
            if (dst && !dst.hitDone) {
              dst.hitDone = true;
              ev.onBeat?.({ x: dst.x, y: dst.y, shake: 2.8 * cfg.shakeMul, flash: cfg.hitFlash });
              if (ev.isParticlesOnly) {
                const src = ev.chainNodes[hop.from];
                dyn.spawnArc({
                  x0: src.x, y0: src.y, x1: dst.x, y1: dst.y,
                  life: 0.42, width: 3.4 * cfg.scale, jagged: 20 * cfg.warp,
                  colCore: c.core, colMid: c.mid, colRim: c.rim,
                });
              }
              if (cfg.layerSparks) {
                const nSp = Math.max(4, Math.round(cfg.sparkCount * mult * 0.22));
                for (let e = 0; e < nSp; e++) {
                  const a = rand() * TAU, spd = lerp(90, 235, rand()) * cfg.scale;
                  dyn.emitStreak({
                    x: dst.x, y: dst.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 30,
                    grav: 230, drag: 2.2, wander: cfg.sparkWander * 0.7, twinkle: 1,
                    life: lerp(0.22, 0.46, rand()), size: 2.5 * cfg.scale, colCore: c.core, colMid: c.mid, colRim: c.rim,
                  });
                }
              }
              if (cfg.layerArcs) {
                for (let f = 0; f < 2; f++) {
                  const a = rand() * TAU, len = lerp(34, 68, rand()) * cfg.scale;
                  dyn.spawnArc({
                    x0: dst.x, y0: dst.y, x1: dst.x + Math.cos(a) * len, y1: dst.y + Math.sin(a) * len - 14,
                    life: 0.24, width: 2.2 * cfg.scale, jagged: 15 * cfg.warp, colCore: c.core, colMid: c.mid, colRim: c.rim,
                  });
                }
              }
            }
          }
        }
        if (cfg.layerArcs || ev.isParticlesOnly) {
          ev.arcAcc += dt * (ev.isParticlesOnly ? 26 : 18);
          while (ev.arcAcc >= 1) {
            ev.arcAcc -= 1;
            if (ev.age < ev.dur * 0.65 && ev.chainNodes.length >= 2) {
              const n0 = ev.chainNodes[0], n1 = ev.chainNodes[1];
              if (ev.isParticlesOnly) {
                dyn.spawnArc({ x0: n0.x, y0: n0.y, x1: n1.x, y1: n1.y, life: 0.16, width: 3.0 * cfg.scale, jagged: 18 * cfg.warp, colCore: c.core, colMid: c.mid, colRim: c.rim });
              }
              const f = lerp(0.25, 0.80, rand());
              const mx = lerp(n0.x, n1.x, f), my = lerp(n0.y, n1.y, f);
              const ang = (rand() > 0.5 ? 1 : -1) * lerp(0.5, 1.4, rand()), len = lerp(32, 72, rand()) * cfg.scale;
              dyn.spawnArc({ x0: mx, y0: my, x1: mx + Math.cos(ang) * len, y1: my + Math.sin(ang) * len, life: 0.14, width: 2.0 * cfg.scale, jagged: 14 * cfg.warp, colCore: c.core, colMid: c.mid, colRim: c.rim });
            }
            if (ev.age > 0.16 && ev.age < ev.dur * 0.90 && ev.chainNodes.length > 2) {
              const nd = ev.chainNodes[1 + Math.floor(rand() * (ev.chainNodes.length - 1))];
              if (nd?.hitDone) {
                const a1 = rand() * TAU, a2 = a1 + lerp(1.0, 2.4, rand()), r = lerp(16, 30, rand()) * cfg.scale;
                dyn.spawnArc({ x0: nd.x + Math.cos(a1) * r, y0: nd.y + Math.sin(a1) * r, x1: nd.x + Math.cos(a2) * r, y1: nd.y + Math.sin(a2) * r, life: 0.16, width: 1.8 * cfg.scale, jagged: 11 * cfg.warp, colCore: c.core, colMid: c.mid, colRim: c.rim });
              }
            }
          }
        }
        if (!ev.restrikeDone && ev.age >= 0.36) {
          ev.restrikeDone = true;
          ev.onBeat?.({ x: ev.tx, y: ev.ty, shake: 3.2 * cfg.shakeMul, flash: cfg.hitFlash });
          for (let k = 1; k < ev.chainNodes.length; k++) ev.chainNodes[k].hitAge = 0.02;
        }
        for (let k = 1; k < ev.chainNodes.length; k++) if (ev.chainNodes[k].hitDone) ev.chainNodes[k].hitAge += dt;
      }

      // 4) ARCANE BEAM
      else if (ev.id === 'arcane_ray') {
        const fireAt = cfg.chargeDur;
        if (!ev.beamHitDone && ev.age >= fireAt + 0.03) {
          ev.beamHitDone = true;
          ev.onBeat?.({ x: ev.tx, y: ev.ty, shake: 6.0 * cfg.shakeMul, flash: cfg.hitFlash });
          if (useMasks) {
            spawnMaskPuff({ imgKey: 'mTwirl', x: ev.hx, y: ev.hy, vx: 0, vy: 0, rise: 0, life: 0.55, s0: 30 * cfg.scale, s1: 115 * cfg.scale, col1: c.core, col2: c.mid, alpha: 0.72 });
            spawnMaskPuff({ imgKey: 'mFire', x: ev.tx, y: ev.ty, vx: 40, vy: -10, rise: -20, life: 0.65, s0: 45 * cfg.scale, s1: 135 * cfg.scale, col1: c.mid, col2: c.mid2, alpha: 0.68 });
          }
          if (cfg.layerBillows) {
            for (let k = 0; k < Math.min(8, Math.round(cfg.billowCount * mult)); k++) {
              const a = (rand() - 0.5) * 2.2, spd = lerp(80, 185, rand()) * cfg.scale;
              dyn.emitBillow({ x: ev.tx + (rand() - 0.5) * 30, y: ev.ty + (rand() - 0.5) * 24, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 18, drag: 2.6, rise: -26, life: lerp(0.40, 0.70, rand()), r0: 10 * cfg.scale, r1: 32 * cfg.scale, colCore: c.core, colMid: c.mid, colRim: c.rim, alpha: 0.74 });
            }
          }
        }
        const bAge = ev.age - fireAt;
        if (bAge >= 0 && bAge < cfg.impactDur * 0.85) {
          if (cfg.layerRibbons && cfg.ribbonCount > 0) {
            ev.beamPulseAcc += dt * (cfg.ribbonCount * (ev.isParticlesOnly ? 5.5 : 2.4));
            while (ev.beamPulseAcc >= 1) {
              ev.beamPulseAcc -= 1;
              const ph = rand() * TAU, amp = lerp(12, 34, rand()) * cfg.scale;
              dyn.spawnRibbon({
                life: 0.34, width: (ev.isParticlesOnly ? cfg.ribbonWidth * 1.4 : cfg.ribbonWidth) * cfg.scale,
                colCore: c.core, colMid: rand() > 0.5 ? c.mid : c.mid2, colRim: c.rim,
                posFn: (age, tn) => ({ x: lerp(ev.hx, ev.beamEndX, tn), y: lerp(ev.hy, ev.beamEndY, tn) + Math.sin(tn * 14.0 + ph) * amp }),
              });
            }
          }
          if (cfg.layerSparks && cfg.sparkCount > 0) {
            ev.beamAcc += dt * (cfg.sparkCount * mult * 1.4);
            while (ev.beamAcc >= 1) {
              ev.beamAcc -= 1;
              const spray = rand() < 0.55;
              const a = (rand() - 0.5) * 2.4, spd = lerp(120, 310, rand()) * cfg.scale, f = rand();
              dyn.emitStreak({
                x: spray ? ev.tx + (rand() - 0.5) * 40 : lerp(ev.hx, ev.beamEndX, f),
                y: spray ? ev.ty + (rand() - 0.5) * 26 : lerp(ev.hy, ev.beamEndY, f) + (rand() - 0.5) * 32,
                vx: spray ? Math.cos(a) * spd : lerp(140, 290, rand()),
                vy: spray ? Math.sin(a) * spd : (rand() - 0.5) * 85,
                grav: spray ? 110 : 0, drag: 2.0, wander: cfg.sparkWander, twinkle: spray ? 0 : 1,
                life: lerp(0.20, 0.46, rand()), size: 2.6 * cfg.scale, colCore: c.core, colMid: rand() > 0.5 ? c.mid : c.mid2, colRim: c.rim,
              });
            }
          }
        }
      }

      // 5) GALAXY GRAND JUDGMENT
      else if (ev.id === 'star_judge') {
        const dropStart = cfg.chargeDur, dropDur = Math.max(0.18, cfg.flightDur), impactAt = dropStart + dropDur;
        if (cfg.layerSparks && ev.age >= dropStart && ev.age < impactAt) {
          const st = (ev.age - dropStart) / dropDur, b = Math.floor(st * 6);
          if (b > ev.cosmicShedIdx) {
            ev.cosmicShedIdx = b;
            const sy = lerp(52, ev.groundY - 12, Math.pow(st, 1.5));
            for (let k = 0; k < 10; k++) {
              const a = rand() * TAU, spd = lerp(45, 140, rand()) * cfg.scale;
              dyn.emitStreak({ x: ev.tx + (rand() - 0.5) * 18, y: sy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 36, grav: 90, drag: 1.8, wander: cfg.sparkWander, twinkle: 1, life: lerp(0.32, 0.64, rand()), size: 2.6 * cfg.scale, colCore: c.core, colMid: k % 2 === 0 ? c.mid : c.mid2, colRim: c.rim });
            }
          }
        }
        if (!ev.cosmicImpactDone && ev.age >= impactAt) {
          ev.cosmicImpactDone = true;
          ev.onBeat?.({ x: ev.tx, y: ev.ty, shake: 7.2 * cfg.shakeMul, flash: cfg.hitFlash });
          if (useMasks) {
            spawnMaskPuff({ imgKey: 'mTwirl', x: ev.tx, y: ev.groundY, vx: 0, vy: 0, rise: 0, life: 0.95, s0: 60 * cfg.scale, s1: 310 * cfg.scale, col1: c.mid, col2: c.mid2, alpha: 0.72 * cfg.groundStrength, squashY: 0.48 });
            spawnMaskPuff({ imgKey: 'mCircle', x: ev.tx, y: ev.groundY, vx: 0, vy: 0, rise: 0, life: 0.65, s0: 40 * cfg.scale, s1: 270 * cfg.scale, col1: c.core, col2: c.mid, alpha: 0.64 * cfg.groundStrength, squashY: 0.48 });
          }
          if (cfg.layerBillows) {
            const bc = Math.round(cfg.billowCount * mult);
            for (let k = 0; k < bc; k++) {
              const a = (k / Math.max(1, bc)) * TAU + rand() * 0.25, spd = lerp(90, 210, rand()) * cfg.scale;
              dyn.emitBillow({ x: ev.tx + Math.cos(a) * 18, y: ev.groundY - 6 + Math.sin(a) * 10, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.44 - lerp(18, 52, rand()), drag: 2.4, rise: -cfg.buoyancy * 0.35, life: lerp(0.60, 1.05, rand()), r0: 14 * cfg.scale, r1: 44 * cfg.scale, colCore: c.core, colMid: k % 2 === 0 ? c.mid : c.mid2, colRim: c.rim, alpha: 0.74, layer: k % 2 === 0 ? 'back' : 'front' });
            }
          }
          if (cfg.layerSparks) {
            const sc = Math.round(cfg.sparkCount * mult);
            for (let k = 0; k < sc; k++) {
              const a = rand() * TAU, spd = lerp(100, 340, Math.pow(rand(), 1.15)) * cfg.scale;
              const buoyant = k > sc * 0.65;
              dyn.emitStreak({ x: ev.tx + (buoyant ? (rand() - 0.5) * 110 : 0), y: buoyant ? ev.groundY : ev.ty, vx: buoyant ? (rand() - 0.5) * 44 : Math.cos(a) * spd, vy: buoyant ? -lerp(36, 110, rand()) : Math.sin(a) * spd * 0.50 - lerp(45, 190, rand()), grav: buoyant ? -44 : 230, drag: buoyant ? 0.9 : 1.6, wander: cfg.sparkWander, twinkle: 1, life: buoyant ? lerp(0.75, 1.30, rand()) : lerp(0.45, 0.96, rand()), size: 2.8 * cfg.scale, colCore: c.core, colMid: k % 2 === 0 ? c.mid : c.mid2, colRim: c.rim });
            }
          }
          if (cfg.layerRibbons && cfg.ribbonCount > 0) {
            const rc = Math.round(cfg.ribbonCount * (ev.isParticlesOnly ? 1.6 : 1));
            for (let k = 0; k < rc; k++) {
              const ph = (k / rc) * TAU;
              dyn.spawnRibbon({ life: 0.90, width: cfg.ribbonWidth * cfg.scale, colCore: c.core, colMid: k % 2 === 0 ? c.mid : c.mid2, colRim: c.rim, posFn: (age, tn) => { const a = ph + age * (7.5 + k * 0.6) * cfg.flow, rad = lerp(24, 126, tn) * cfg.scale; return { x: ev.tx + Math.cos(a) * rad, y: ev.groundY - tn * 170 * cfg.scale + Math.sin(a) * rad * 0.38 }; } });
            }
          }
        }
      }

      if (ev.age >= ev.dur) events.splice(i, 1);
    }
  }

  function drawBack(ctx) {
    dyn.drawBack(ctx);
  }

  function drawFront(ctx) {
    const gl = getLabGL(ctx.canvas.width, ctx.canvas.height);
    const assets = _assets || {};

    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      const cfg = ev.cfg;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fadeAll = uAll < 0.08 ? easeOutCubic(uAll / 0.08) : uAll < 0.78 ? 1 : 1 - easeInOutQuad((uAll - 0.78) / 0.22);

      // Optional dark ground disc ONLY if user intentionally UNCHECKS "어두운 바닥 원판 금지" (for comparison!)
      if (!cfg.ruleNoDarkGround && cfg.layerGround) {
        ctx.save();
        ctx.fillStyle = 'rgba(8, 12, 24, 0.56)';
        ctx.beginPath();
        ctx.ellipse(ev.tx, ev.groundY, 118 * cfg.scale, 52 * cfg.scale, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
      }

      // === METHOD 2: 2D FLIPBOOK SPRITE-SHEET PIPELINE ===
      if (cfg.method === 'flipbook' && cfg.layerCore) {
        const sub = Boolean(cfg.ruleFlipBlend);
        if (ev.id === 'fireball' && ev.fb) {
          const fb = ev.fb, flyAge = ev.age - fb.chargeDur;
          if (flyAge >= 0 && !fb.hitDone) {
            const fu = clamp(flyAge / fb.flyDur, 0, 1);
            const x = lerp(fb.sx, fb.tx, fu), y = lerp(fb.sy, fb.ty, fu) + Math.sin(fu * Math.PI) * -cfg.arcHeight;
            drawFlipbook(ctx, assets.fbFireProj, 6, 1, (flyAge * 4.5) % 1, x, y, 168 * cfg.scale, 94 * cfg.scale, 0, 0.94, 0.76, 0.50, 'screen', sub);
          } else if (fb.hitDone && fb.boomAge < fb.boomDur) {
            const bu = clamp(fb.boomAge / fb.boomDur, 0, 1);
            const sheet = cfg.renderMode > 1.5 ? assets.fbFirePillar : assets.fbFireBoom;
            drawFlipbook(ctx, sheet, 3, 3, bu, fb.tx, ev.groundY + 14, 276 * cfg.scale, 276 * cfg.scale, 0, 0.96, 0.50, 0.88, 'screen', sub);
          }
        } else if (ev.id === 'frost_ring') {
          drawFlipbook(ctx, assets.fbFrost, 6, 1, (ev.age * 2.2) % 1, ev.tx, ev.ty - 8, 286 * cfg.scale, 165 * cfg.scale, -0.14, fadeAll * 0.94, 0.5, 0.5, 'screen', sub);
        } else if (ev.id === 'chain_bolt') {
          for (let k = 1; k < ev.chainNodes.length; k++) {
            const n = ev.chainNodes[k];
            if (!n.hitDone || n.hitAge > 0.44) continue;
            drawFlipbook(ctx, assets.fbZap, 6, 1, n.hitAge / 0.44, n.x, n.y, 82 * cfg.scale, 82 * cfg.scale, n.seed, 0.92, 0.5, 0.5, 'lighter', sub);
          }
        } else if (ev.id === 'arcane_ray') {
          const bAge = ev.age - cfg.chargeDur;
          if (bAge >= 0) {
            const bu = clamp(bAge / Math.max(0.2, cfg.impactDur), 0, 1);
            drawFlipbook(ctx, assets.fbFireProj, 6, 1, (bAge * 5) % 1, (ev.hx + ev.beamEndX) * 0.5, ev.hy, (ev.beamEndX - ev.hx) * 1.06, 92 * cfg.scale, 0, (1 - bu * 0.6) * 0.90, 0.5, 0.5, 'lighter', sub);
          }
        } else if (ev.id === 'star_judge') {
          const dropStart = cfg.chargeDur, dropDur = Math.max(0.18, cfg.flightDur), impactAt = dropStart + dropDur;
          if (ev.age >= impactAt) {
            const iu = clamp((ev.age - impactAt) / Math.max(0.25, cfg.impactDur), 0, 1);
            drawFlipbook(ctx, assets.fbCosmic, 3, 3, iu, ev.tx, ev.groundY - 12, 290 * cfg.scale, 290 * cfg.scale, 0, 0.96, 0.5, 0.58, 'screen', sub);
          }
        }
      }

      // === METHOD 1 (PURE GLSL) & METHOD 4 (HYBRID): GPU SHADER CORE ===
      else if ((cfg.method === 'glsl' || cfg.method === 'hybrid') && cfg.layerCore && gl) {
        if (ev.id === 'fireball' && ev.fb) {
          const fb = ev.fb, flyAge = ev.age - fb.chargeDur;
          if (flyAge >= 0 && (fb.parcels.length > 0 || !fb.hitDone)) {
            const trail = [];
            if (!fb.hitDone && fb.coreX !== undefined) trail.push({ x: fb.coreX, y: fb.coreY, ageNorm: 0.0, rad: 22 });
            if (cfg.ruleWorldFluid) {
              for (let k = 0; k < fb.parcels.length && trail.length < 16; k++) {
                const pc = fb.parcels[k];
                trail.push({ x: pc.x, y: pc.y, ageNorm: clamp(pc.age / pc.life, 0.04, 1.0), rad: pc.rad });
              }
            }
            if (trail.length > 0) ctx.drawImage(gl.renderFireProj(trail, ev.age, 1.0, cfg), 0, 0, gl.width, gl.height);
          }
          if (fb.hitDone && fb.boomAge < fb.boomDur) {
            ctx.drawImage(gl.renderFireImpact(fb.tx, ev.groundY, ev.age, clamp(fb.boomAge / fb.boomDur, 0, 1), 1.0, cfg), 0, 0, gl.width, gl.height);
          }
        } else if (ev.id === 'frost_ring') {
          ctx.drawImage(gl.renderFrost(ev.tx, ev.groundY, 124, ev.age, uAll, 1.0, cfg), 0, 0, gl.width, gl.height);
        } else if (ev.id === 'chain_bolt') {
          const segs = [];
          for (let k = 0; k < ev.chainHops.length; k++) {
            const hop = ev.chainHops[k], ht = ev.age - hop.delay;
            if (ht < 0 || ht > hop.dur) continue;
            const a = ev.chainNodes[hop.from], b = ev.chainNodes[hop.to];
            const ext = easeOutQuint(clamp(ht / 0.036, 0, 1));
            const surge = ev.restrikeDone && ev.age < 0.56 ? 1.25 : 1.0;
            segs.push({ x0: a.x, y0: a.y, x1: lerp(a.x, b.x, ext), y1: lerp(a.y, b.y, ext), w: hop.w * surge, seed: hop.seed });
          }
          const hits = [];
          for (let k = 0; k < ev.chainNodes.length; k++) {
            const n = ev.chainNodes[k];
            if (!n.hitDone) continue;
            const life = k === 0 ? ((ev.age * 2.2) % 1.0) : (n.hitAge / 0.44);
            if (life > 0 && life < 1) hits.push({ x: n.x, y: n.y, life, seed: n.seed });
          }
          if (segs.length > 0 || hits.length > 0) ctx.drawImage(gl.renderLightning(segs, hits, ev.age, fadeAll, cfg), 0, 0, gl.width, gl.height);
        } else if (ev.id === 'arcane_ray') {
          const fireAt = cfg.chargeDur;
          if (ev.age < fireAt && fireAt > 0.04) {
            ctx.drawImage(gl.renderBeam({ x: ev.hx, y: ev.hy }, { x: ev.beamEndX, y: ev.beamEndY }, ev.age, 30, 0.96, clamp(ev.age / fireAt, 0, 1), 0.0, cfg), 0, 0, gl.width, gl.height);
          } else if (ev.age >= fireAt) {
            const bAge = Math.max(0, ev.age - fireAt), bu = clamp(bAge / Math.max(0.2, cfg.impactDur), 0, 1);
            const ext = easeOutQuint(clamp(bAge / 0.070, 0, 1));
            const bf = bu < 0.08 ? easeOutCubic(bu / 0.08) : bu < 0.65 ? 1 : 1 - easeInOutQuad((bu - 0.65) / 0.35);
            ctx.drawImage(gl.renderBeam({ x: ev.hx, y: ev.hy }, { x: ev.beamEndX, y: ev.beamEndY }, ev.age, 42 * (0.88 + 0.18 * Math.sin(bu * Math.PI)), bf, ext, 1.0, cfg), 0, 0, gl.width, gl.height);
          }
        } else if (ev.id === 'star_judge') {
          const dropStart = cfg.chargeDur, dropDur = Math.max(0.18, cfg.flightDur), impactAt = dropStart + dropDur;
          const starProg = ev.age < dropStart ? 0 : ev.age < impactAt ? clamp((ev.age - dropStart) / dropDur, 0, 1) : 1.0;
          const impactLife = ev.age < impactAt ? 0 : clamp((ev.age - impactAt) / Math.max(0.25, cfg.impactDur), 0, 1);
          ctx.drawImage(gl.renderCosmic({ x: ev.tx, y: ev.groundY }, { x: ev.tx, y: 46 }, ev.age, uAll, impactLife, starProg, 1.0, cfg), 0, 0, gl.width, gl.height);
        }
      }
      // === METHODS 5 - 10: EXPANDED REAL-WORLD PRODUCTION PIPELINES ===
      else if (cfg.method === 'metaball' && cfg.layerCore) {
        drawMetaballVFX(ctx, ev, cfg);
      } else if (cfg.method === 'uv_ribbon' && cfg.layerCore) {
        drawUVRibbonVFX(ctx, ev, cfg);
      } else if (cfg.method === 'spine_mesh' && cfg.layerCore) {
        drawSpineMeshVFX(ctx, ev, cfg, assets);
      } else if (cfg.method === 'pixel_dither' && cfg.layerCore) {
        drawPixelDitherVFX(ctx, ev, cfg);
      } else if (cfg.method === 'sdf_neon' && cfg.layerCore) {
        drawSdfNeonVFX(ctx, ev, cfg);
      } else if (cfg.method === 'effekseer_3d' && cfg.layerCore) {
        drawEffekseer3DVFX(ctx, ev, cfg);
      }
    }

    // METHOD 4 (HYBRID): Draw live tinted CC0 Soft Alpha Mask puffs!
    for (let i = 0; i < maskPuffs.length; i++) {
      const m = maskPuffs[i];
      const t = clamp(m.age / m.life, 0, 1);
      const sz = lerp(m.s0, m.s1, 1 - Math.pow(1 - t, 2));
      const fade = t < 0.15 ? t / 0.15 : 1 - Math.pow((t - 0.15) / 0.85, 1.4);
      drawTintedMask(ctx, assets[m.imgKey], m.x, m.y, sz, m.rot, t < 0.45 ? m.col1 : m.col2, fade * m.alpha, 'lighter', m.squashY);
    }

    // ALL METHODS: Draw dynamic multi-layer moving sub-elements (Ribbons, Billows, Arcs, Streaks)
    dyn.drawFront(ctx);
  }

  return { cast, update, drawBack, drawFront, clear };
}
