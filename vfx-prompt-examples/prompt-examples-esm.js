/**
 * 12 Live Examples Built Faithfully from 12 Real Web-Researched VFX Prompts
 *
 * Batch 1 (P01 ~ P06): Broad community & studio game VFX prompt archetypes
 * Batch 2 (P07 ~ P12): Deep-dive technical shader / SDF / polar / Voronoi / curl-noise /
 *                      MOBA skillshot / anime hitstop prompts expanding on P02
 *
 * Strictly enforces AGENTS.md: ZERO pointy stars/crosses, ZERO radial sea-urchin needles,
 * ZERO angular triangle/square/diamond spikes, ZERO opaque dark ground discs.
 */

const TAU = Math.PI * 2;
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const RESEARCHED_VFX_PROMPTS = [
  // ================= BATCH 1 (P01 ~ P06) =================
  {
    id: 0,
    batch: 1,
    key: 'riot_guide',
    title: 'P01. 라이엇 게임즈 LoL VFX 스타일 가이드 기반 프롬프트',
    source: 'Riot Games Official LoL VFX Style Guide / RealTimeVFX',
    tag: '시인성 최우선 / 원색-흑백 극단 배제',
    summary: 'Primary(선명한 실루엣)와 Secondary(부드러운 보조 잔광)를 엄격히 분리하고, 순수 검정/흰색 극단을 피하며, 동계열 색상과 빠르고 깔끔한 착탄 정리를 적용한 LoL 실전 스타일.',
    promptText: `Riot Games 공식 League of Legends VFX Style Guide 원칙에 따라 2D 탑다운 마법 화염구 이펙트를 제작해 주세요.

[핵심 원칙]
1. Gameplay Readability First: 밝은 초원 배경과 캐릭터 위에서도 히트박스와 궤적이 1프레임 만에 읽히도록 Primary(핵심 실루엣, 높은 명도 대비)와 Secondary(낮은 명도의 부드러운 보조 연기/불씨)를 명확히 분리하세요.
2. Value Hierarchy: 0% 순수 검정이나 100% 뭉개진 흰색 남발을 피하고, 환경보다 높고 UI보다 낮은 명도 범위를 유지하세요.
3. Analogous Color Harmony: 따뜻한 황금 -> 주홍 -> 깊은 루비 동계열 조화만 사용하세요.
4. 3-Beat Timing: Anticipation(짧은 시전 예고) -> Travel(명확한 탄두와 꼬리) -> Impact(가장 선명한 타격 피크 후 잔여 노이즈를 남기지 않고 빠르게 정리).
5. 금지 사항: 뾰족한 십자/별/가시 도형 및 어두운 불투명 바닥 원판 금지, 부드러운 원호와 유기적 화염 혀로만 표현.`,
  },
  {
    id: 1,
    batch: 1,
    key: 'three_beat_sdf',
    title: 'P02. 시니어 테크니컬 VFX 3-Beat + SDF 충격파 프롬프트',
    source: 'particlefx.studio / AnnoMotion / Ludo.ai VFX Template',
    tag: '흡입 차징 + SDF 파동 + 디졸브 소멸',
    summary: 'Anticipation(내부 흡입 벡터 필드) -> Impact(노이즈 왜곡 플래시 + 극좌표 SDF 충격파 링) -> Dissipation(burn_amount 알파 디졸브) 3박자 타이밍에 집중한 테크니컬 셰이더 프롬프트.',
    promptText: `Act as a Senior Technical VFX Artist. HTML5 Canvas + WebGL 프래그먼트 셰이더로 3단계 시간 가독성이 뚜렷한 2D 마법 이펙트를 작성해 주세요.

1. Anticipation Phase (0.20s):
   - 국소 시전 지점으로 곡선 흡입되는 에너지 입자 벡터 필드를 구현해 시전 예고감을 주세요.
2. Impact Phase:
   - 착탄 순간 고휘도 노이즈 플래시와 함께, Signed Distance Field(SDF) 및 극좌표 왜곡으로 퍼져나가는 유려한 동심원 충격파 링을 생성하세요.
3. Dissipation Phase:
   - 수명(lifetime)에 따라 burn_amount 임계값으로 가장자리부터 부드럽게 녹아 사라지는(Alpha Dissolve) 비선형 페이드 곡선을 적용하세요.
4. 금지 사항: 뾰족한 별/십자/성게 가시선 금지, 어두운 바닥 원판 금지, 모바일 60FPS 최적화.`,
  },
  {
    id: 2,
    batch: 1,
    key: 'webgl_double_warp',
    title: 'P03. WebGL 2중 도메인 워핑 노이즈 마법 화염 프롬프트',
    source: 'HTML5 Canvas + WebGL GLSL Stylized Fire Magic Tutorial',
    tag: 'q+r 2중 워핑 / 실크 유체 화염',
    summary: '유명 WebGL 튜토리얼의 2단계 시간 스크롤 노이즈(q, r 이중 도메인 워핑) + 물방울 화염 마스크 + 3단계 부드러운 색상 램프와 알파 페더링을 그대로 구현한 매끈한 실크 마법 화염.',
    promptText: `HTML5 Canvas와 WebGL GLSL 프래그먼트 셰이더만으로 외부 이미지 없이 스타일라이즈드 2D 마법 화염 이펙트를 구현해 주세요.

[셰이더 구조]
1. 2D Value Noise 기반 2중 도메인 워핑:
   - q = noise(st + vec2(0, -u_time * 1.5))
   - r = noise(st + q + vec2(1.7, 9.2) + 0.15 * u_time)
   - 최종 밀도 f = noise(st + r)로 불꽃이 살아 숨 쉬듯 위로 일렁이게 왜곡하세요.
2. Shape Mask: 중심에서 부드럽게 좁아지는 화염 프로파일에 2중 워핑 노이즈를 감산해 유기적 화염 끝단을 만드세요.
3. Color Ramp: 3단계 부드러운 실크 그라데이션(코어 -> 중간 원소색 -> 외곽 림)과 smoothstep 알파 투명도로 깔끔한 외곽을 처리하세요.
4. 절차적 상승 불씨 입자를 추가하고, 뾰족한 가시 도형과 어두운 바닥 원판은 금지합니다.`,
  },
  {
    id: 3,
    batch: 1,
    key: 'jeo_game_vfx',
    title: 'P04. Claude Code `game-vfx` 스킬 (라이프사이클/예산형) 프롬프트',
    source: 'GitHub akillness/jeo-skills (game-vfx SKILL.md)',
    tag: '경량 파티클 예산 / 다중 레이어 풀링',
    summary: 'GitHub에서 A등급 보안/품질로 공유되는 Claude Code `game-vfx` 스킬의 원칙 그대로: 모바일 입자 예산 제어, 명확한 생명주기(Emission/Burst/Fade), 궤적+블룸+불씨 3계층 구성.',
    promptText: `Claude Code game-vfx 스킬(akillness/jeo-skills) 가이드라인에 따라 웹/모바일 60FPS 예산 내에서 가독성 높은 실시간 마법 이펙트를 제작해 주세요.

[VFX 워크플로우 규칙]
1. Lifecycle Management: Emission(비행 방출) -> Burst(착탄 폭발) -> Exponential Fade-Out(잔광 소멸) 생명주기를 명확히 분리해 메모리 누수나 급격한 팝핑(Popping)을 방지하세요.
2. Performance Budget: 동시 입자 수를 90~140개 이내로 엄격히 제한해 Overdraw로 화면이 하얗게 떡지는 현상을 막으세요.
3. Layered Readability: 부드러운 가산 블룸 코어 + 테이퍼드 유려한 궤적 리본 + 항력/부력이 적용된 불씨 스파크 3계층을 조합하세요.
4. 금지 사항: 뾰족한 십자/별/삼각 가시선 금지, 어두운 바닥 원판 금지.`,
  },
  {
    id: 4,
    batch: 1,
    key: 'pixelfx_skill',
    title: 'P05. `patch-gg/pixelfx` Claude Code 픽셀 VFX 스킬 프롬프트',
    source: 'GitHub patch-gg/pixelfx (244 Code Pixel FX + Claude Skill)',
    tag: '선명한 도트 / 5색 팔레트 / 12FPS',
    summary: 'Threads와 GitHub에서 화제가 된 `patch-gg/pixelfx` 스킬 방식: 안티앨리어싱 없는 선명한 저해상도 픽셀 캔버스, 4~5색 제한 팔레트 램프, 12FPS 경쾌한 도트 폭발 & 불티 연출.',
    promptText: `patch-gg/pixelfx Claude Code 스킬 스타일(코드 기반 픽셀아트 게임 이펙트)로 화염구 마법 이펙트를 제작해 주세요.

[픽셀 VFX 제작 규칙]
1. Crisp Pixel Grid: 저해상도 오프스크린 버퍼에 그린 뒤 Nearest-Neighbor(imageSmoothingEnabled = false)로 확대해 흐릿한 블러 없이 칼같은 도트 격자를 유지하세요.
2. Palette Ramp: 5단계 제한 화염 팔레트(백열 -> 레몬 -> 주황 -> 진홍 -> 짙은 자홍)만 사용하고 중간 반투명 블러를 배제하세요.
3. Snappy Timing: 12FPS 키프레임 스텝으로 경쾌하고 쫀득한 아케이드 타격감을 구현하세요.
4. Pixel Bursts: 착탄 시 둥근 도트 구름과 1px/2px 사각 불티 입자가 사방으로 튀어 오르며 단계적으로 축소 소멸되게 하세요.`,
  },
  {
    id: 5,
    batch: 1,
    key: 'claude_cursor_additive',
    title: 'P06. Claude Code / Cursor 가산 글로우 매직 버스트 프롬프트',
    source: 'GitHub / getclaudeskills.com WebGL Shader & Magic Particle Prompt',
    tag: '가산 블룸 발광 / 풍부한 에너지 축적',
    summary: 'Claude Code/Cursor 커뮤니티에서 가장 널리 쓰이는 단일 HTML5 WebGL+파티클 하이브리드 프롬프트: 백열-주황-진홍-스모키 페이드 + 가산 블렌딩 에너지 축적 + 2차 매직 버스트 파동.',
    promptText: `HTML5 Canvas와 WebGL(또는 최적화된 2D/GLSL 하이브리드)로 고성능 60FPS 스타일라이즈드 파이어볼 매직 이펙트를 구현해 주세요.

[구현 요구사항]
1. Core Effect: 중심부는 뜨거운 백열-황금 코어에서 선명한 주황, 깊은 적홍, 외곽의 부드러운 알파 페이드로 자연스럽게 전환되며 주변에 은은한 발광(Ambient Glow)을 드리우세요.
2. Organic Motion: u_time 기반 노이즈 왜곡으로 화염 가장자리가 유기적으로 흔들리며, 부드러운 델타타임(dt) 비행과 궤적 발광을 구현하세요.
3. Additive Glow Accumulation: 가산 블렌딩(Additive / Lighter)으로 에너지가 모일수록 화려하게 빛나게 하고, 착탄 시 2차 "Magic Burst" 에너지 충격파와 발광 오브를 터뜨리세요.
4. 금지 사항: 뾰족한 십자/별/성게 가시 도형 및 어두운 바닥 원판 금지.`,
  },

  // ================= BATCH 2 (P07 ~ P12: P02 계열 테크니컬 셰이더 확장) =================
  {
    id: 6,
    batch: 2,
    key: 'voronoi_sdf_burn',
    title: 'P07. 보로노이 세포 균열 + SDF 충격파 + 마그마 번엣지 디졸브 프롬프트',
    source: 'GLSL ES 3.0 spell_impact.frag / RealTimeVFX Cellular Dissolve Prompt',
    tag: '2D 보로노이 균열 / 번엣지 림 / SDF 링',
    summary: 'P02의 SDF 충격파를 한 단계 발전시킨 실전 GLSL 프롬프트: 화염구와 폭발 내부에 살아 움직이는 2D Voronoi 세포 에너지맥을 새기고, 소멸 경계에 뜨거운 마그마 Burn Edge 밴드를 두릅니다.',
    promptText: `Act as a Senior Shader VFX Artist. GLSL Fragment Shader(spell_impact.frag 구조)로 2D 스타일라이즈드 마법 폭발 이펙트를 구현해 주세요.

[핵심 셰이더 파이프라인]
1. Continuous Swept Flame Trail: 투사체 궤적을 구슬처럼 끊지 말고 선분 거리장(Segment SDF) + 노이즈 왜곡으로 이어진 유체 화염 꼬리로 연결하세요.
2. Procedural 2D Voronoi Core: 2D Voronoi 세포 거리장(voronoi(st * scale))으로 내부가 단순 블러가 아닌 끓어오르는 마그마/마력 세포맥으로 보이게 만드세요.
3. Wobbly Polar SDF Shockwave: 극좌표 각도 노이즈로 일렁이는 선명한 동심원 SDF 충격파 링을 지면에 투영하세요.
4. Burn-Edge Dissolve: 수명 진행(u_progress)에 따라 Voronoi 임계값으로 외곽부터 녹아 사라지며, 경계 띠(burnEdge)가 고휘도 용암 주황으로 발광하게 처리하세요.
5. 금지 사항: 뾰족한 십자/별/가시 도형 및 어두운 불투명 바닥 원판 금지.`,
  },
  {
    id: 7,
    batch: 2,
    key: 'moba_skillshot_sdf',
    title: 'P08. MOBA 스킬샷 이중 나선 리본 + 회전 극좌표 룬 SDF 프롬프트',
    source: 'GitHub achrefelouafi/LinearAbiltyCastingExtendedThreeJS (LoL Skillshot)',
    tag: '스킬샷 궤적 예고 / 이중 나선 / 회전 SDF 링',
    summary: 'LoL 스타일 프로시저럴 스킬샷 오픈소스에서 도출한 프롬프트: 시전 시 바닥에 은은한 발광 타겟 링 예고, 비행 중 두 가닥 나선 에너지 리본, 착탄 시 회전하는 극좌표 파동 룬 링 연출.',
    promptText: `League of Legends 스킬샷 VFX 샌드박스(LinearAbiltyCastingExtendedThreeJS) 방식으로 외부 무거운 텍스처 없이 순수 절차적 GLSL + 리본 마법 스킬샷을 제작해 주세요.

[구성 요소]
1. Skillshot Cast Indicator: 차징 구간(0.20s) 동안 착탄 지점 바닥에 어두운 원판 없이 투명한 가산 발광 타겟 원호와 수렴 링을 예고 표시하세요.
2. Dual Helical Tendril Ribbons: 날아가는 에너지 코어 주위를 두 가닥의 유려한 곡선 나선 리본이 감싸며 테이퍼드 꼬리를 남기세요.
3. Rotating Polar SDF Sigil: 착탄 순간 극좌표 sin(angle * n - u_time) 조화 파동으로 서로 반대 방향으로 회전하는 이중 동심원 에너지 링을 지면에 펼치세요.
4. Clean Core Burst: 코어 폭발은 고대비 황금-주홍-자홍 램프로 선명하게 터진 뒤 빠르게 수습되게 하세요.
5. 금지 사항: 뾰족한 가시/별/십자 도형 및 어두운 바닥 원판 금지.`,
  },
  {
    id: 8,
    batch: 2,
    key: 'anime_hitstop_polar',
    title: 'P09. 애니메 임팩트 프레임 + 히트스톱 + 극좌표 UV 왜곡 프롬프트',
    source: 'GodotShaders / IndieForGames / PeteDimitrovArt Anime Impact Prompt',
    tag: '히트스톱 2프레임 / 12FPS 스냅 / 셀 에너지 링',
    summary: '애니메/사쿠가 셰이더 프롬프트의 핵심: 착탄 0.045초 히트스톱 정지 + 국소 고대비 듀오톤 임팩트 플래시 + 극좌표 UV 스크롤 왜곡으로 터지는 굵은 셀 셰이딩 이중 에너지 링과 곡선 슬래시 원호.',
    promptText: `Write a stylized Anime Impact Frame & Polar UV Energy Ring VFX shader + 2D kinetic controller (GodotShaders / IndieForGames 스타일).

[연출 설계]
1. Hitstop & Quantized Snap (12FPS): 착탄 정확한 프레임에 2~3프레임(0.045s) 미세 히트스톱을 걸어 타격의 무게감을 극대화하고, 폭발 움직임을 12FPS 스텝으로 양자화해 손그림 애니처럼 쫀득하게 만드세요.
2. Localized High-Contrast Impact Flash: 착탄 직후 3프레임 동안 타격 지점 국소 영역에 강렬한 상아백 + 딥 인디고 고대비 듀오톤 임팩트 링 플래시를 터뜨리세요.
3. Polar UV Radial Distortion: 착탄점을 중심으로 카르테시안 좌표를 극좌표(radius, angle)로 변환하고, 스크롤 노이즈로 외곽을 일렁이게 만든 굵은 하드-엣지 셀 셰이딩 이중 에너지 링을 방사하세요.
4. Curved Kinetic Arcs: 직선 성게 가시선 대신 타격점을 감싸며 휘어지는 부드러운 곡선 에너지 원호(Arc)로 속도감을 표현하세요.
5. 금지 사항: 뾰족한 별/십자/직선 가시선, 화면 전체 흑백 반전, 어두운 불투명 바닥 원판 금지.`,
  },
  {
    id: 9,
    batch: 2,
    key: 'npr_curl_posterize',
    title: 'P10. 컬 노이즈 유체 + 3단 포스터라이즈 셀 화염 침식 프롬프트',
    source: 'Unity Shader Graph / Unreal NPR Cel-Shaded Curl Noise Fire Prompt',
    tag: '2D 컬 노이즈 소용돌이 / 3단 셀 밴드 / 컷아웃 침식',
    summary: '하데스/길티기어/젤다풍 NPR 셰이더 그래프 프롬프트: 발산 없는 2D Curl Noise 소용돌이로 화염 혀를 굽이치게 하고, Posterize(3단 고정 색상 띠)와 칼같은 Cutout 알파 침식으로 그래픽한 만화 화염 구현.',
    promptText: `Unity Shader Graph / Unreal NPR Cel-Shaded Fire 원리에 따라 WebGL 프래그먼트 셰이더로 3단 셀 셰이딩(Posterize) 화염 마법을 제작해 주세요.

[수학적 셰이더 파이프라인]
1. 2D Curl Noise Fluid Flow: FBM 노이즈의 편미분(dN/dy, -dN/dx)으로 발산 없는 2D 컬 노이즈(Curl Noise) 속도장을 만들어, 화염 혀와 연기 뭉치가 실제 열기류처럼 소용돌이치며 말려 올라가게 UV를 왜곡하세요.
2. Constant 3-Step Posterize Ramp: 부드러운 흐린 그라데이션 대신 3단계 고정 색상 띠(크림 백열 -> 선명한 앰버 오렌지 -> 강렬한 크림슨 레드 + 얇은 딥 플럼 셀 외곽선)로 끊어 표현하세요.
3. Crisp Step Alpha Erosion: 수명에 따라 침식 임계값을 높여 좁은 smoothstep 컷아웃으로 화염 조각이 둥글게 파먹히며 깔끔하게 사라지게 만드세요.
4. 금지 사항: 뾰족한 십자/별/삼각 가시 도형 및 어두운 바닥 원판 금지.`,
  },
  {
    id: 10,
    batch: 2,
    key: 'prompt_vfx_plasma',
    title: 'P11. `inthepond/prompt-vfx` 프로시저럴 플라즈마 필드 + 공명 파동 프롬프트',
    source: 'GitHub inthepond/prompt-vfx (Natural Language Prompt-as-Code Gallery)',
    tag: '삼각함수 플라즈마 간섭 / 시안-솔라 공명 파동',
    summary: '자연어 프롬프트만으로 160+ VFX를 생성하는 오픈소스 `inthepond/prompt-vfx` 스타일: 외부 텍스처 0개, 순수 삼각함수 파동 간섭(Plasma Interference) + 동심원 공명 에너지 링 + 시안-솔라 듀얼 발광.',
    promptText: `Act as a WebGL Graphics Engineer (inthepond/prompt-vfx Prompt-as-Code 스타일). 외부 이미지 텍스처 없이 순수 수학적 삼각함수 플라즈마 간섭과 SDF 거리장만으로 2D 마법 구체 및 공명 폭발을 제작해 주세요.

[셰이더 & 모션 스펙]
1. Pure Trigonometric Plasma Field: sin(r * k - u_time) + cos(angle * m + sin(r * n - u_time)) 다중 파동 간섭을 화염구 본체와 폭발 돔에 합성해 살아 숨 쉬는 에너지 플라즈마 결을 만드세요.
2. Resonant Harmonic Rings: 착탄 시 3개의 위상이 다른 동심원 공명 링이 탄성 있게 지면 위로 퍼지며 서로 교차 발광하게 설계하세요.
3. Dual-Hue Arcane Solar Palette: 뜨거운 순백 코어 -> 전기 시안(#68f4ff) 공명 띠 -> 솔라 오렌지(#ff7b29) -> 딥 바이올렛(#6b21a8) 외곽으로 화려하고 선명한 색 대비를 주세요.
4. Orbital Energy Droplets: 궤적과 폭발 주위를 곡선으로 공전하며 흩어지는 둥근 플라즈마 오브를 배치하고, 뾰족한 도형과 어두운 바닥 원판은 금지합니다.`,
  },
  {
    id: 11,
    batch: 2,
    key: 'rtvfx_polar_scroll',
    title: 'P12. 80.lv / RealTimeVFX 5레이어 극좌표 스크롤 충격파 + 양자화 폭발 프롬프트',
    source: '80.lv Technical Art / RealTimeVFX Polar Scroll + Quantized Impact Breakdown',
    tag: '지면 원근 극좌표 스크롤 / 15FPS 보로노이 / 5계층',
    summary: 'P02의 완결판! 80.lv과 RealTimeVFX 실무 아티스트의 5계층 공식 그대로: 1프레임 코어 플래시 + 15FPS 양자화 보로노이 코어 + 지면 원근 타원 극좌표(Polar UV) 역스케일 스크롤 충격파 + 상승 불씨.',
    promptText: `80.lv 및 RealTimeVFX 테크니컬 아트 브레이크다운의 5계층 프로덕션 파이프라인 그대로 스타일라이즈드 파이어볼 & 지면 충격파를 구현해 주세요.

[5계층 프로덕션 파이프라인]
1. Anticipation Vortex (0.20s): 시전 지점으로 말려 들어가는 곡선 에너지 흡입 + 지면 예고 파동.
2. Single-Frame Impact Flash: 착탄 정확히 1~2프레임 동안 고휘도 방사형 원형 플래시로 타격 임팩트 각인.
3. Quantized 15FPS Voronoi Core: 15FPS로 양자화된 시간 스텝 위에서 Voronoi 노이즈 + 스텝 침식으로 덩어리감 있는 스타일라이즈드 폭발 코어 구현.
4. Ground-Projected Polar Scroll Shockwave: 지면 원근 타원 좌표를 극좌표(radius, angle)로 변환해 방사형 노이즈를 바깥으로 스크롤하며, 반경이 커질수록 UV 타일링을 역보정해 끝까지 칼같이 선명한 화염 충격파 링 유지.
5. Buoyant World Embers: 월드 공간 부력을 받아 위로 일렁이며 떠오르는 둥근 불씨와 열기 퍼프. (뾰족한 가시/별/어두운 바닥 원판 금지)`,
  },
];

// =========================================================================
// Shared WebGL Fragment Shader (Supports Batch 1: 0,1,2,5 & Batch 2: 6..11)
// =========================================================================
const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_time;
uniform int u_mode; // 0,1,2,5 (Batch 1) & 6,7,8,9,10,11 (Batch 2)
uniform int u_pass; // 0 = front/full, 1 = ground back layer (for Batch 2 depth!)
uniform vec4 u_head; // xy, rad, active
uniform vec4 u_trail[12]; // xy, ageNorm, rad
uniform int u_tCount;
uniform vec2 u_boomPt;
uniform float u_boomProg;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
vec2 hash22(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.52;
  mat2 m = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = m * p * 2.04 + vec2(11.7, 7.3);
    a *= 0.50;
  }
  return v;
}
// Procedural 2D Voronoi returning (closestDist, edgeDist)
vec2 voronoi2(vec2 x, float t) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  float md1 = 8.0, md2 = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      o = 0.5 + 0.42 * sin(t * 2.4 + 6.2831 * o);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md1) { md2 = md1; md1 = d; }
      else if (d < md2) { md2 = d; }
    }
  }
  return vec2(sqrt(md1), sqrt(md2) - sqrt(md1));
}
// 2D divergence-free Curl Noise from FBM finite differences
vec2 curl2(vec2 p) {
  float e = 0.08;
  float n1 = fbm(p + vec2(0.0, e));
  float n2 = fbm(p - vec2(0.0, e));
  float n3 = fbm(p + vec2(e, 0.0));
  float n4 = fbm(p - vec2(e, 0.0));
  return vec2((n1 - n2) / (2.0 * e), -(n3 - n4) / (2.0 * e));
}
// Distance from point p to segment ab
float sdSegment(vec2 p, vec2 a, vec2 b, out float h) {
  vec2 pa = p - a, ba = b - a;
  h = clamp(dot(pa, ba) / max(0.0001, dot(ba, ba)), 0.0, 1.0);
  return length(pa - ba * h);
}

void main() {
  vec2 px = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);
  float t = u_time;

  // ================= GROUND BACK LAYER PASS (u_pass == 1, Batch 2 only) =================
  if (u_pass == 1) {
    if (u_boomProg < 0.0 || u_boomProg >= 1.0) discard;
    float expn = 1.0 - pow(1.0 - clamp(u_boomProg * 1.45, 0.0, 1.0), 3.0);
    float fade = 1.0 - smoothstep(0.42, 1.0, u_boomProg);
    float rad = mix(28.0, 134.0, expn);
    vec2 dG = (px - u_boomPt) / vec2(rad * 1.24, rad * 0.44);
    float rG = length(dG);
    if (rG > 1.65) discard;
    float ang = atan(dG.y, dG.x);
    vec3 col = vec3(0.0);
    float alpha = 0.0;

    // P07: Voronoi Ground Fracture Shockwave Ring
    if (u_mode == 6) {
      float wob = (vnoise(vec2(ang * 4.0, t * 4.5)) - 0.5) * 0.14;
      float targetR = 0.38 + expn * 0.64 + wob;
      float ring = exp(-pow((rG - targetR) * 9.5, 2.0)) * fade;
      vec2 vor = voronoi2(dG * 4.2 + vec2(0.0, -t * 0.8), t);
      float crack = smoothstep(0.16, 0.02, vor.y) * smoothstep(targetR + 0.05, targetR - 0.32, rG) * fade * 0.72;
      float combined = clamp(ring * 1.25 + crack * 0.85, 0.0, 1.0);
      if (combined < 0.015) discard;
      col = mix(vec3(1.00, 0.34, 0.08), vec3(1.00, 0.94, 0.66), smoothstep(0.25, 0.88, ring + crack * 0.5));
      alpha = combined * 0.92;
    }
    // P08: Rotating Polar SDF Concentric Arcane-Flame Sigil Rings
    else if (u_mode == 7) {
      float wave1 = 0.045 * sin(ang * 6.0 - t * 11.0);
      float wave2 = 0.035 * sin(ang * 4.0 + t * 9.0);
      float r1 = exp(-pow((rG - (0.48 + expn * 0.54 + wave1)) * 13.0, 2.0));
      float r2 = exp(-pow((rG - (0.30 + expn * 0.38 + wave2)) * 11.0, 2.0));
      float halo = smoothstep(0.85, 0.10, rG) * 0.32;
      float combined = (r1 * 1.2 + r2 * 0.9 + halo) * fade;
      if (combined < 0.015) discard;
      col = mix(vec3(1.00, 0.42, 0.14), vec3(1.00, 0.96, 0.72), clamp(r1 + r2 * 0.7, 0.0, 1.0));
      col += vec3(0.95, 0.25, 0.58) * r2 * 0.45;
      alpha = clamp(combined * 0.92, 0.0, 1.0);
    }
    // P09: Anime Hard-Edge Cel Double Polar Ring (12FPS quantized + high-contrast flash!)
    else if (u_mode == 8) {
      float tQ = floor(t * 12.0) / 12.0;
      float pQ = floor(u_boomProg * 14.0) / 14.0;
      float eQ = 1.0 - pow(1.0 - clamp(pQ * 1.5, 0.0, 1.0), 3.0);
      float wob = (vnoise(vec2(ang * 5.0, tQ * 8.0)) - 0.5) * 0.12;
      float tR = 0.36 + eQ * 0.68 + wob;
      float outerRing = smoothstep(0.11, 0.08, abs(rG - tR));
      float innerRing = smoothstep(0.06, 0.04, abs(rG - tR * 0.72));
      float flashBeat = 1.0 - smoothstep(0.0, 0.16, u_boomProg);
      float cel = max(outerRing, innerRing * 0.85) * fade;
      if (cel < 0.02) discard;
      // High-contrast duotone flash on first 3 frames, then crisp fiery cel ring!
      vec3 cOuter = mix(vec3(0.96, 0.22, 0.30), vec3(0.24, 0.10, 0.48), flashBeat * 0.85);
      vec3 cInner = mix(vec3(1.00, 0.86, 0.36), vec3(1.00, 0.99, 0.92), clamp(innerRing + flashBeat, 0.0, 1.0));
      float rimBand = smoothstep(0.08, 0.05, abs(rG - tR));
      col = mix(cOuter, cInner, rimBand);
      alpha = clamp(cel * 0.95, 0.0, 1.0);
    }
    // P10: NPR Curl-Warped Posterized Ground Heat Wave
    else if (u_mode == 9) {
      vec2 cw = curl2(dG * 2.4 + vec2(0.0, -t * 1.4));
      float rW = length(dG + cw * 0.14);
      float tR = 0.34 + expn * 0.62;
      float band = smoothstep(0.16, 0.13, abs(rW - tR)) * fade;
      if (band < 0.02) discard;
      float coreBand = smoothstep(0.08, 0.06, abs(rW - tR));
      col = mix(vec3(0.84, 0.18, 0.28), vec3(1.00, 0.74, 0.22), coreBand);
      alpha = band * 0.86;
    }
    // P11: Pure Trigonometric Resonant Plasma Ripples (Cyan-Solar-Violet)
    else if (u_mode == 10) {
      float wave = sin(rG * 22.0 - t * 18.0 + sin(ang * 3.0 + t * 5.0) * 1.4);
      float env = exp(-pow((rG - (0.32 + expn * 0.62)) * 3.6, 2.0)) * fade;
      float rip = smoothstep(-0.15, 0.85, wave) * env;
      if (rip < 0.015) discard;
      vec3 cVio = vec3(0.46, 0.16, 0.86);
      vec3 cCyn = vec3(0.32, 0.94, 1.00);
      vec3 cSol = vec3(1.00, 0.62, 0.22);
      col = mix(cVio, cCyn, smoothstep(0.1, 0.65, rip));
      col = mix(col, cSol, smoothstep(0.62, 0.95, rip));
      alpha = clamp(rip * 1.05, 0.0, 1.0);
    }
    // P12: 80.lv / RealTimeVFX Ground-Projected Polar Coordinate Inverse-Scale Scroll Shockwave!
    else if (u_mode == 11) {
      float tQ = floor(t * 15.0) / 15.0;
      // Inverse UV tiling as ring grows so polar noise stays razor-sharp!
      float invScale = mix(1.0, 0.55, expn);
      vec2 polarUV = vec2(rG * 3.8 * invScale - tQ * 3.2, ang * 2.546);
      float pNoise = fbm(polarUV * 2.1);
      float tR = 0.32 + expn * 0.68;
      float width = mix(0.24, 0.14, expn);
      float mask = (1.0 - smoothstep(0.0, width, abs(rG - tR))) * fade;
      float eroded = smoothstep(0.22, 0.34, mask * (0.48 + 0.92 * pNoise));
      if (eroded < 0.015) discard;
      float hot = smoothstep(0.42, 0.78, mask * (0.55 + 0.75 * pNoise));
      col = mix(vec3(0.95, 0.24, 0.12), vec3(1.00, 0.72, 0.20), eroded);
      col = mix(col, vec3(1.00, 0.98, 0.86), hot);
      alpha = eroded * 0.94;
    }
    gl_FragColor = vec4(col * alpha, alpha);
    return;
  }

  // ================= MAIN FRONT / FULL PASS (u_pass == 0) =================
  float field = 0.0;
  float headGlow = 0.0;
  if (u_head.w > 0.5) {
    float d = length(px - u_head.xy) / max(1.0, u_head.z);
    if (d < 2.6) {
      field = max(field, exp(-d * d * 1.95) * 1.18);
      headGlow = exp(-d * d * 3.2);
    }
  }

  // Batch 2 (modes 6..11) uses continuous Segment SDF trail (NO disconnected beads!)
  if (u_mode >= 6) {
    if (u_head.w > 0.5 && u_tCount > 0) {
      float hSeg;
      float dSeg = sdSegment(px, u_head.xy, u_trail[0].xy, hSeg);
      float rSeg = mix(u_head.z * 0.92, u_trail[0].w * 0.86, hSeg);
      float dn = dSeg / max(2.0, rSeg);
      if (dn < 2.3) field = max(field, exp(-dn * dn * 2.1) * 1.06);
    }
    for (int i = 0; i < 11; i++) {
      if (i >= u_tCount - 1) break;
      vec4 a = u_trail[i];
      vec4 b = u_trail[i + 1];
      if (length(a.xy - b.xy) > 95.0) continue;
      float hSeg;
      float dSeg = sdSegment(px, a.xy, b.xy, hSeg);
      float ageN = mix(a.z, b.z, hSeg);
      float rSeg = mix(a.w, b.w, hSeg) * mix(0.88, 0.22, ageN);
      float dn = dSeg / max(2.0, rSeg);
      if (dn < 2.2) {
        float fresh = 1.0 - ageN;
        field = max(field, exp(-dn * dn * (2.0 + ageN * 1.2)) * (0.24 + 0.82 * fresh));
      }
    }
  } else {
    // Batch 1 (original P01, P02, P03, P06 preserved faithfully)
    for (int i = 0; i < 12; i++) {
      if (i >= u_tCount) break;
      vec4 pt = u_trail[i];
      float r = pt.w * mix(0.84, 0.34, pt.z);
      float d = length(px - pt.xy) / max(2.0, r);
      if (d < 2.2) {
        float fresh = 1.0 - pt.z;
        field = max(field, exp(-d * d * (2.0 + pt.z)) * (0.28 + 0.76 * fresh));
      }
    }
  }

  float boomMask = 0.0;
  float sdfRing = 0.0;
  vec2 dDomeLocal = vec2(99.0);
  if (u_boomProg >= 0.0 && u_boomProg < 1.0) {
    float expn = 1.0 - pow(1.0 - clamp(u_boomProg * 1.5, 0.0, 1.0), 3.0);
    float fade = 1.0 - smoothstep(0.45, 1.0, u_boomProg);
    float rad = mix(30.0, 108.0, expn);
    dDomeLocal = (px - (u_boomPt + vec2(0.0, -rad * 0.32))) / vec2(rad * 0.88, rad * 0.96);
    float rD = length(dDomeLocal);
    if (rD < 2.2) boomMask = exp(-rD * rD * 1.85) * 1.20 * fade;

    // Batch 1 ground ring (drawn inline for P02 & P06)
    if (u_mode < 6) {
      vec2 dRing = (px - u_boomPt) / vec2(rad * 1.32, rad * 0.46);
      float rR = length(dRing);
      float ang = atan(dRing.y, dRing.x);
      float distAng = (vnoise(vec2(ang * 3.5, t * 4.0)) - 0.5) * 0.14;
      float targetR = 0.42 + expn * 0.62 + distAng;
      sdfRing = exp(-pow((rR - targetR) * 8.5, 2.0)) * fade;
    }
    field = max(field, boomMask);
  }

  if (field < 0.015 && sdfRing < 0.015) discard;

  vec3 col = vec3(0.0);
  float alpha = 0.0;

  // === P01: RIOT LOL STYLE GUIDE ===
  if (u_mode == 0) {
    float tStep = floor(t * 12.0) / 12.0;
    float n = fbm(px * 0.032 + vec2(-tStep * 2.4, tStep * 4.0));
    float f = field * (0.50 + 0.90 * n);
    float body = smoothstep(0.28, 0.33, f);
    if (body < 0.01) discard;
    vec3 cRuby  = vec3(0.76, 0.13, 0.16);
    vec3 cOrg   = vec3(0.96, 0.40, 0.10);
    vec3 cGold  = vec3(0.98, 0.78, 0.24);
    vec3 cCream = vec3(0.96, 0.93, 0.78);
    col = mix(cRuby, cOrg, smoothstep(0.28, 0.46, f));
    col = mix(col, cGold, smoothstep(0.46, 0.68, f));
    col = mix(col, cCream, smoothstep(0.72, 0.92, f));
    float edge = smoothstep(0.28, 0.31, f) * (1.0 - smoothstep(0.34, 0.39, f));
    col = mix(col, vec3(0.58, 0.09, 0.14), edge * 0.55);
    alpha = body * 0.95;
  }
  // === P02: 3-BEAT TECHNICAL VFX + POLAR SDF RING + BURN_AMOUNT DISSOLVE ===
  else if (u_mode == 1) {
    float burnNoise = fbm(px * 0.044 + vec2(-t * 1.8, t * 3.0));
    float burnAmount = u_boomProg >= 0.0 ? smoothstep(0.25, 1.0, u_boomProg) * 0.68 : 0.12;
    float f = field * (0.58 + 0.78 * burnNoise) - burnAmount;
    float body = smoothstep(0.20, 0.28, f);
    float ringCol = sdfRing * 1.15;
    float combined = max(body, clamp(ringCol, 0.0, 1.0));
    if (combined < 0.01) discard;
    vec3 cEdge = vec3(0.92, 0.22, 0.18);
    vec3 cMid  = vec3(1.00, 0.62, 0.18);
    vec3 cCore = vec3(1.00, 0.98, 0.88);
    col = mix(cEdge, cMid, smoothstep(0.20, 0.55, f));
    col = mix(col, cCore, smoothstep(0.58, 0.88, f));
    vec3 rHue = mix(vec3(1.00, 0.54, 0.18), vec3(1.00, 0.97, 0.84), smoothstep(0.35, 0.85, sdfRing));
    col = mix(col, rHue, clamp(sdfRing * 1.2, 0.0, 1.0));
    alpha = clamp(max(body * 0.94, sdfRing * 0.95), 0.0, 1.0);
  }
  // === P03: WEBGL DOUBLE DOMAIN WARP (q + r) SILK MAGIC FLAME ===
  else if (u_mode == 2) {
    vec2 st = px * 0.024;
    vec2 q = vec2(vnoise(st + vec2(0.0, t * 2.2)), vnoise(st + vec2(1.0, t * 2.8)));
    vec2 r = vec2(vnoise(st + q * 1.8 + vec2(1.7, 9.2) + 0.35 * t), vnoise(st + q * 1.8 + vec2(8.3, 2.8) + 0.28 * t));
    float fWarp = vnoise(st + r * 2.1);
    float shape = max(0.0, field - (1.0 - fWarp) * 0.42);
    float a = smoothstep(0.08, 0.38, shape);
    if (a < 0.01) discard;
    vec3 cEdge = vec3(0.82, 0.16, 0.38);
    vec3 cMid  = vec3(1.00, 0.52, 0.16);
    vec3 cCore = vec3(1.00, 0.96, 0.86);
    col = mix(cEdge, cMid, clamp(shape * 1.8, 0.0, 1.0));
    col = mix(col, cCore, clamp((shape - 0.42) * 2.0, 0.0, 1.0));
    alpha = a * 0.90;
  }
  // === P06: CLAUDE CODE / CURSOR ADDITIVE GLOW MAGIC BURST ===
  else if (u_mode == 5) {
    float n = fbm(px * 0.030 + vec2(-t * 2.0, t * 3.4));
    float glowField = field * (0.62 + 0.72 * n);
    float a = smoothstep(0.06, 0.52, glowField);
    float burst = max(a, sdfRing * 0.85);
    if (burst < 0.01) discard;
    vec3 cRed = vec3(0.95, 0.14, 0.08);
    vec3 cOrg = vec3(1.00, 0.52, 0.08);
    vec3 cYel = vec3(1.00, 0.92, 0.42);
    vec3 cWht = vec3(1.00, 1.00, 0.96);
    col = mix(cRed, cOrg, smoothstep(0.08, 0.36, glowField));
    col = mix(col, cYel, smoothstep(0.36, 0.68, glowField));
    col = mix(col, cWht, smoothstep(0.68, 0.96, glowField + headGlow * 0.25));
    col += vec3(1.0, 0.78, 0.32) * sdfRing * 0.85;
    alpha = clamp(burst * 0.92, 0.0, 1.0);
  }
  // === P07: VORONOI CELLULAR FRACTURE + MAGMA BURN-EDGE DISSOLVE ===
  else if (u_mode == 6) {
    vec2 vor = voronoi2(px * 0.045 + vec2(-t * 1.2, t * 2.0), t);
    float n = fbm(px * 0.036 + vec2(0.0, t * 2.2));
    float dissolve = u_boomProg >= 0.0 ? smoothstep(0.18, 1.0, u_boomProg) * 0.76 : 0.10;
    float f = field * (0.56 + 0.54 * (1.0 - vor.x) + 0.36 * n) - dissolve;
    float body = smoothstep(0.18, 0.25, f);
    if (body < 0.01) discard;
    // Glowing Voronoi cell veins + bright magma burn-edge band at dissolve boundary!
    float vein = smoothstep(0.24, 0.03, vor.y);
    float burnEdge = smoothstep(0.18, 0.24, f) * (1.0 - smoothstep(0.25, 0.35, f));
    vec3 cDeep  = vec3(0.62, 0.08, 0.12);
    vec3 cMagma = vec3(0.98, 0.36, 0.08);
    vec3 cVein  = vec3(1.00, 0.86, 0.34);
    vec3 cHot   = vec3(1.00, 0.98, 0.88);
    col = mix(cDeep, cMagma, smoothstep(0.20, 0.56, f));
    col = mix(col, cVein, clamp(vein * 0.82 + smoothstep(0.55, 0.82, f), 0.0, 1.0));
    col = mix(col, cHot, smoothstep(0.76, 0.98, f + vein * 0.28));
    col += vec3(1.00, 0.56, 0.12) * burnEdge * 1.45;
    alpha = body * 0.96;
  }
  // === P08: MOBA SKILLSHOT HIGH-CONTRAST CORE + CLEAN SILHOUETTE ===
  else if (u_mode == 7) {
    float n = fbm(px * 0.038 + vec2(-t * 3.0, t * 3.6));
    float f = field * (0.58 + 0.76 * n);
    float body = smoothstep(0.26, 0.32, f);
    if (body < 0.01) discard;
    vec3 cPlum = vec3(0.74, 0.12, 0.34);
    vec3 cOrg  = vec3(1.00, 0.44, 0.12);
    vec3 cGold = vec3(1.00, 0.86, 0.32);
    vec3 cCore = vec3(1.00, 0.99, 0.90);
    col = mix(cPlum, cOrg, smoothstep(0.26, 0.48, f));
    col = mix(col, cGold, smoothstep(0.48, 0.72, f));
    col = mix(col, cCore, smoothstep(0.74, 0.94, f + headGlow * 0.22));
    alpha = body * 0.95;
  }
  // === P09: ANIME IMPACT FRAME + 12FPS QUANTIZED CEL FLAME ===
  else if (u_mode == 8) {
    float tQ = floor(t * 12.0) / 12.0;
    float n = fbm(px * 0.036 + vec2(-tQ * 2.8, tQ * 4.4));
    float f = field * (0.54 + 0.84 * n);
    float body = smoothstep(0.26, 0.29, f); // Razor-sharp anime cel edge!
    if (body < 0.01) discard;
    float flashBeat = (u_boomProg >= 0.0 && u_boomProg < 0.14) ? 1.0 : 0.0;
    // Hard stepped anime bands
    vec3 cBand1 = mix(vec3(0.86, 0.16, 0.24), vec3(0.26, 0.10, 0.54), flashBeat * 0.9);
    vec3 cBand2 = mix(vec3(1.00, 0.52, 0.12), vec3(1.00, 0.92, 0.55), flashBeat * 0.8);
    vec3 cBand3 = vec3(1.00, 0.98, 0.86);
    col = cBand1;
    col = mix(col, cBand2, smoothstep(0.42, 0.45, f));
    col = mix(col, cBand3, smoothstep(0.68, 0.72, f + flashBeat * 0.18));
    alpha = body * 0.97;
  }
  // === P10: NPR 2D CURL NOISE + 3-BAND POSTERIZE CEL FIRE EROSION ===
  else if (u_mode == 9) {
    vec2 uvFlow = px * 0.022 + vec2(-t * 1.1, t * 2.1);
    vec2 curl = curl2(uvFlow);
    float nCurl = fbm(px * 0.032 + curl * 1.85 + vec2(0.0, t * 2.6));
    float erode = u_boomProg >= 0.0 ? smoothstep(0.22, 0.98, u_boomProg) * 0.62 : 0.06;
    float f = field * (0.52 + 0.92 * nCurl) - erode;
    float cutout = smoothstep(0.24, 0.265, f);
    if (cutout < 0.01) discard;
    // Constant 3-step NPR posterize ramp + crisp plum comic ink rim
    float rimInk = smoothstep(0.24, 0.26, f) * (1.0 - smoothstep(0.29, 0.31, f));
    float band = floor(clamp((f - 0.24) * 3.8, 0.0, 2.99)) / 2.0;
    vec3 cRim  = vec3(0.42, 0.10, 0.30);
    vec3 cRed  = vec3(0.88, 0.18, 0.22);
    vec3 cOrg  = vec3(1.00, 0.62, 0.14);
    vec3 cYel  = vec3(1.00, 0.97, 0.80);
    col = band < 0.25 ? cRed : (band < 0.75 ? cOrg : cYel);
    col = mix(col, cRim, rimInk * 0.85);
    alpha = cutout * 0.97;
  }
  // === P11: INTHEPOND/PROMPT-VFX TRIGONOMETRIC PLASMA INTERFERENCE ===
  else if (u_mode == 10) {
    vec2 center = u_head.w > 0.5 ? u_head.xy : (u_boomPt + vec2(0.0, -34.0));
    vec2 rel = px - center;
    float rr = length(rel);
    float aa = atan(rel.y, rel.x);
    float plasma = 0.5 + 0.5 * sin(rr * 0.22 - t * 12.0 + cos(aa * 3.0 + sin(rr * 0.09 - t * 5.0) * 2.0));
    float plasma2 = 0.5 + 0.5 * cos(rel.x * 0.08 + rel.y * 0.06 - t * 8.0 + plasma * 3.0);
    float pMix = mix(plasma, plasma2, 0.45);
    float f = field * (0.58 + 0.72 * pMix);
    float body = smoothstep(0.16, 0.34, f);
    if (body < 0.01) discard;
    vec3 cVio = vec3(0.44, 0.14, 0.84);
    vec3 cSol = vec3(1.00, 0.48, 0.16);
    vec3 cCyn = vec3(0.40, 0.96, 1.00);
    vec3 cWht = vec3(1.00, 1.00, 0.98);
    col = mix(cVio, cSol, smoothstep(0.18, 0.52, f));
    col = mix(col, cCyn, smoothstep(0.42, 0.78, f * 0.6 + pMix * 0.55));
    col = mix(col, cWht, smoothstep(0.76, 0.98, f + headGlow * 0.22));
    alpha = body * 0.94;
  }
  // === P12: 80.LV / REALTIMEVFX QUANTIZED 15FPS VORONOI CORE ===
  else {
    float tQ = floor(t * 15.0) / 15.0;
    vec2 vor = voronoi2(px * 0.052 + vec2(-tQ * 1.8, tQ * 3.2), tQ);
    float n = fbm(px * 0.040 + vec2(-tQ * 2.2, tQ * 3.6));
    float erode = u_boomProg >= 0.0 ? smoothstep(0.20, 0.98, u_boomProg) * 0.68 : 0.08;
    float f = field * (0.55 + 0.55 * (1.0 - vor.x) + 0.42 * n) - erode;
    float body = smoothstep(0.22, 0.27, f);
    if (body < 0.01) discard;
    float stepF = floor(clamp(f * 5.0, 0.0, 4.99)) / 4.0;
    vec3 cDeep = vec3(0.78, 0.14, 0.14);
    vec3 cOrg  = vec3(1.00, 0.46, 0.10);
    vec3 cGold = vec3(1.00, 0.84, 0.26);
    vec3 cCore = vec3(1.00, 0.99, 0.90);
    col = mix(cDeep, cOrg, smoothstep(0.18, 0.45, stepF));
    col = mix(col, cGold, smoothstep(0.45, 0.72, stepF));
    col = mix(col, cCore, smoothstep(0.72, 0.95, stepF + smoothstep(0.14, 0.02, vor.y) * 0.28));
    alpha = body * 0.96;
  }

  gl_FragColor = vec4(col * alpha, alpha);
}
`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('GLSL compile error: ' + gl.getShaderInfoLog(s));
  return s;
}

let _glCache = null;
function getGL(w = 720, h = 405) {
  if (_glCache && _glCache.w === w && _glCache.h === h) return _glCache;
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true });
  if (!gl) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT_SRC));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC));
  gl.linkProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  _glCache = { w, h, cv, gl, prog, buf };
  return _glCache;
}

// Offscreen 180x101 crisp pixel canvas for P05 (patch-gg/pixelfx style)
const PX_W = 180, PX_H = 101;
const _pxCv = typeof document !== 'undefined' ? document.createElement('canvas') : null;
const _pxCtx = _pxCv ? _pxCv.getContext('2d') : null;
if (_pxCv) { _pxCv.width = PX_W; _pxCv.height = PX_H; }

export function createPromptExampleInstance(promptId) {
  const HERO = { x: 178, y: 244 };
  const TARGET = { x: 486, y: 238 };
  const CHARGE_DUR = (promptId === 1 || promptId >= 6) ? 0.20 : 0.16;
  const FLY_DUR = 0.36;
  const BOOM_DUR = promptId === 0 ? 0.72 : 1.02;

  let age = 0;
  let sx = HERO.x + 26, sy = HERO.y - 16;
  let tx = TARGET.x, ty = TARGET.y - 6, groundY = TARGET.y + 18;
  let headX = sx, headY = sy;
  let parcels = [], chargePts = [], sparks = [], ribbons = [], rings = [], arcs = [];
  let parcelAcc = 0, sparkAcc = 0;
  let hitDone = false, boomAge = 0, hitstopT = 0;
  let onBeatCb = null;
  let rand = mulberry32(promptId * 991 + 777);

  function cast(onBeat = null) {
    age = 0; rand = mulberry32(promptId * 991 + 777);
    headX = sx; headY = sy;
    parcels = []; chargePts = []; sparks = []; ribbons = []; rings = []; arcs = [];
    parcelAcc = 0; sparkAcc = 0; hitDone = false; boomAge = 0; hitstopT = 0; onBeatCb = onBeat;

    const isCyan = promptId === 10;
    const cCnt = (promptId === 1 || promptId >= 6) ? 24 : 16;
    for (let i = 0; i < cCnt; i++) {
      const a = (i / cCnt) * TAU + rand() * 0.4;
      chargePts.push({
        ang: a, r0: lerp(40, 68, rand()), spin: (rand() < 0.5 ? 1 : -1) * lerp(4.5, 8.2, rand()),
        age: 0, life: CHARGE_DUR * lerp(0.8, 1.15, rand()), sz: lerp(2.4, 4.6, rand()),
        col: isCyan ? (i % 2 === 0 ? '#68f4ff' : '#ff8c3a') : (i % 2 === 0 ? '#ffd84c' : '#ff5a18'),
      });
    }

    // Tapered helical ribbons for P04 (jeo-skills), P08 (MOBA Skillshot), and P11 (Plasma)
    if (promptId === 3 || promptId === 7 || promptId === 10) {
      const nR = promptId === 7 ? 2 : 3;
      for (let k = 0; k < nR; k++) {
        const col = promptId === 10
          ? (k === 0 ? '#68f4ff' : k === 1 ? '#ff8c3a' : '#a855f7')
          : (k === 0 ? '#ffe46e' : k === 1 ? '#ff5c18' : '#e02448');
        ribbons.push({ ph: (k / nR) * TAU, pts: [], col, w: promptId === 7 ? 6.5 : 5.2 });
      }
    }
  }

  function spawnSpark(x, y, vx, vy, grav, life, sz, col) {
    const cap = promptId === 3 ? 110 : 160;
    if (sparks.length >= cap) sparks.shift();
    sparks.push({ x, y, px: x, py: y, vx, vy, grav, life, age: 0, sz, col, ph: rand() * TAU });
  }

  function update(rawDt) {
    // P09: Genuine 2~3 frame Hitstop freeze right on impact!
    if (hitstopT > 0) {
      hitstopT = Math.max(0, hitstopT - rawDt);
      return;
    }
    const dt = rawDt;
    age += dt;
    const flyAge = age - CHARGE_DUR;
    const isCyan = promptId === 10;

    for (let i = chargePts.length - 1; i >= 0; i--) {
      chargePts[i].age += dt;
      if (chargePts[i].age >= chargePts[i].life) chargePts.splice(i, 1);
    }
    for (let i = parcels.length - 1; i >= 0; i--) {
      const p = parcels[i]; p.age += dt;
      if (p.age >= p.life) { parcels.splice(i, 1); continue; }
      p.vx *= Math.exp(-3.0 * dt); p.vy = p.vy * Math.exp(-2.0 * dt) - 56 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]; s.age += dt;
      if (s.age >= s.life) { sparks.splice(i, 1); continue; }
      s.px = s.x; s.py = s.y;
      s.vx *= Math.exp(-1.7 * dt); s.vy = s.vy * Math.exp(-1.5 * dt) + s.grav * dt;
      s.x += s.vx * dt; s.y += s.vy * dt;
    }
    for (let i = rings.length - 1; i >= 0; i--) {
      rings[i].age += dt;
      if (rings[i].age >= rings[i].life) rings.splice(i, 1);
    }
    for (let i = arcs.length - 1; i >= 0; i--) {
      arcs[i].age += dt;
      if (arcs[i].age >= arcs[i].life) arcs.splice(i, 1);
    }

    if (flyAge >= 0 && !hitDone) {
      const fu = clamp(flyAge / FLY_DUR, 0, 1);
      headX = lerp(sx, tx, fu);
      headY = lerp(sy, ty, fu) - Math.sin(fu * Math.PI) * (promptId === 7 ? 10 : promptId === 0 ? 18 : 26);

      parcelAcc += dt * (promptId >= 6 ? 48 : 40);
      while (parcelAcc >= 1) {
        parcelAcc -= 1;
        parcels.unshift({
          x: headX + (rand() - 0.5) * 4, y: headY + (rand() - 0.5) * 4,
          vx: -lerp(14, 38, rand()), vy: (rand() - 0.6) * 20,
          age: 0, life: promptId === 0 ? 0.36 : 0.48, rad: promptId === 3 ? 24 : 29,
        });
        if (parcels.length > 12) parcels.pop();
      }

      if (ribbons.length > 0) {
        ribbons.forEach((rb) => {
          const a = rb.ph + age * (promptId === 7 ? 24 : 20);
          const r = (promptId === 7 ? 22 : 18) * Math.sin(clamp(fu * 1.1, 0, 1) * Math.PI);
          rb.pts.unshift({ x: headX + Math.cos(a) * r * 0.42, y: headY + Math.sin(a) * r });
          if (rb.pts.length > 20) rb.pts.pop();
        });
      }

      sparkAcc += dt * (promptId === 3 ? 52 : promptId === 5 ? 65 : 38);
      while (sparkAcc >= 1) {
        sparkAcc -= 1;
        spawnSpark(
          headX, headY + (rand() - 0.5) * 14,
          -lerp(30, 95, rand()), (rand() - 0.65) * 52,
          -52, lerp(0.32, 0.62, rand()), lerp(2.0, 4.0, rand()),
          isCyan ? (rand() < 0.55 ? '#68f4ff' : '#ff8c3a') : (rand() < 0.5 ? '#ffe052' : '#ff4e14'),
        );
      }

      if (fu >= 1) {
        hitDone = true; boomAge = 0;
        if (promptId === 8) hitstopT = 0.045; // 2~3 frame anime hitstop!
        if (onBeatCb) onBeatCb({ shake: promptId === 8 ? 13 : 9, flash: true });
        rings.push({ x: tx, y: groundY, r0: 18, r1: 124, age: 0, life: 0.48 });
        if (promptId === 5 || promptId === 10) {
          rings.push({ x: tx, y: groundY, r0: 14, r1: 152, age: -0.06, life: 0.58 });
        }
        // P09 & P08: Smooth curved sweeping kinetic arcs around impact (ZERO straight spiky rays!)
        if (promptId === 8 || promptId === 7 || promptId === 11) {
          const aCnt = promptId === 8 ? 5 : 4;
          for (let k = 0; k < aCnt; k++) {
            const stA = (k / aCnt) * TAU + rand() * 0.4;
            arcs.push({
              x: tx, y: ty - 10,
              startAng: stA, sweep: lerp(0.85, 1.55, rand()),
              r0: lerp(26, 46, rand()), r1: lerp(88, 128, rand()),
              spin: (k % 2 === 0 ? 1 : -1) * lerp(2.2, 4.0, rand()),
              age: 0, life: lerp(0.28, 0.48, rand()), w: promptId === 8 ? 7.5 : 5.0,
              col: promptId === 8 ? (k % 2 === 0 ? '#fffbe6' : '#ff922b') : '#ffd85c',
            });
          }
        }

        const burstCnt = promptId === 3 ? 42 : promptId === 4 ? 36 : promptId === 5 ? 58 : 38;
        for (let k = 0; k < burstCnt; k++) {
          const a = rand() * TAU, spd = lerp(65, 250, rand());
          const col = isCyan
            ? (k % 3 === 0 ? '#ffffff' : k % 3 === 1 ? '#68f4ff' : '#ff7b29')
            : (k % 3 === 0 ? '#fffbe4' : k % 3 === 1 ? '#ffd038' : '#ff4612');
          spawnSpark(
            tx, ty, Math.cos(a) * spd, Math.sin(a) * spd * 0.5 - lerp(40, 155, rand()),
            k > burstCnt * 0.52 ? -64 : 185, lerp(0.38, 0.88, rand()), lerp(2.2, 4.4, rand()),
            col,
          );
        }
      }
    } else if (hitDone) {
      boomAge += dt;
      if (ribbons.length > 0) {
        ribbons.forEach((rb) => { if (rb.pts.length > 0) rb.pts.pop(); });
      }
    }
  }

  function renderGLPass(ctx, W, H, passIdx, composite = 'source-over') {
    const g = getGL(W, H);
    if (!g) return;
    const { gl, prog, buf, cv } = g;
    const flyAge = age - CHARGE_DUR;
    const boomProg = hitDone && boomAge < BOOM_DUR ? clamp(boomAge / BOOM_DUR, 0, 1) : -1.0;

    gl.viewport(0, 0, W, H);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(gl.getUniformLocation(prog, 'u_res'), W, H);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_time'), age);
    gl.uniform1i(gl.getUniformLocation(prog, 'u_mode'), promptId);
    gl.uniform1i(gl.getUniformLocation(prog, 'u_pass'), passIdx);
    const hRad = flyAge < 0 ? lerp(12, 30, clamp(age / CHARGE_DUR, 0, 1)) : 32;
    gl.uniform4f(gl.getUniformLocation(prog, 'u_head'), headX, headY, hRad, !hitDone ? 1.0 : 0.0);
    const flat = new Float32Array(12 * 4);
    const cnt = Math.min(12, parcels.length);
    for (let i = 0; i < cnt; i++) {
      flat[i * 4] = parcels[i].x; flat[i * 4 + 1] = parcels[i].y;
      flat[i * 4 + 2] = clamp(parcels[i].age / parcels[i].life, 0.04, 1); flat[i * 4 + 3] = parcels[i].rad;
    }
    gl.uniform4fv(gl.getUniformLocation(prog, 'u_trail'), flat);
    gl.uniform1i(gl.getUniformLocation(prog, 'u_tCount'), cnt);
    gl.uniform2f(gl.getUniformLocation(prog, 'u_boomPt'), tx, groundY);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_boomProg'), boomProg);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    ctx.save();
    ctx.globalCompositeOperation = composite;
    ctx.drawImage(cv, 0, 0, W, H);
    ctx.restore();
  }

  // Ground-projected back layer (under monsters' feet!) for Batch 2 (P07 ~ P12)
  function drawBack(ctx) {
    if (promptId < 6) return;
    const W = ctx.canvas.width, H = ctx.canvas.height;
    const flyAge = age - CHARGE_DUR;

    // P08 (MOBA Skillshot): Soft luminous cast indicator lane & target ring during anticipation/flight
    if (promptId === 7 && !hitDone) {
      const fade = flyAge < 0 ? clamp(age / CHARGE_DUR, 0, 1) : 1 - clamp(flyAge / FLY_DUR, 0, 1) * 0.45;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const lg = ctx.createLinearGradient(sx, groundY, tx, groundY);
      lg.addColorStop(0, 'rgba(255, 196, 86, 0.02)');
      lg.addColorStop(0.6, `rgba(255, 166, 62, ${0.26 * fade})`);
      lg.addColorStop(1, `rgba(255, 224, 128, ${0.42 * fade})`);
      ctx.strokeStyle = lg;
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx + 8, groundY); ctx.lineTo(tx, groundY); ctx.stroke();
      ctx.strokeStyle = `rgba(255, 214, 108, ${0.72 * fade})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.ellipse(tx, groundY, 72, 26, 0, 0, TAU); ctx.stroke();
      const innerR = lerp(70, 26, clamp(age / (CHARGE_DUR + FLY_DUR), 0, 1));
      ctx.strokeStyle = `rgba(255, 118, 52, ${0.60 * fade})`;
      ctx.beginPath(); ctx.ellipse(tx, groundY, innerR, innerR * 0.36, 0, 0, TAU); ctx.stroke();
      ctx.restore();
    }

    // P12 (80.lv): Anticipation ground warning ripple at target before impact
    if (promptId === 11 && !hitDone && age > 0.04) {
      const u = clamp(age / (CHARGE_DUR + FLY_DUR), 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `rgba(255, 198, 92, ${(1 - u * 0.4) * 0.55})`;
      ctx.lineWidth = 2.0;
      const r = lerp(22, 62, u);
      ctx.beginPath(); ctx.ellipse(tx, groundY, r, r * 0.36, 0, 0, TAU); ctx.stroke();
      ctx.restore();
    }

    // GLSL Ground Shockwave / Polar Scroll / Voronoi Fracture pass under monsters!
    if (hitDone && boomAge < BOOM_DUR) {
      renderGLPass(ctx, W, H, 1, promptId === 10 ? 'lighter' : 'source-over');
    }
  }

  function draw(ctx) {
    const W = ctx.canvas.width, H = ctx.canvas.height;
    const flyAge = age - CHARGE_DUR;
    const boomProg = hitDone && boomAge < BOOM_DUR ? clamp(boomAge / BOOM_DUR, 0, 1) : -1.0;

    // === P04 (jeo-skills game-vfx): Pure Canvas 2D Budgeted Layered Particles + Ribbons + Soft Bloom ===
    if (promptId === 3) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < parcels.length; i++) {
        const p = parcels[i], u = clamp(p.age / p.life, 0, 1), r = p.rad * (1.25 - u * 0.55);
        const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        gr.addColorStop(0, '#fffce6'); gr.addColorStop(0.35, '#ffbe28'); gr.addColorStop(0.70, '#ff4810'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = (1 - u) * 0.65;
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, TAU); ctx.fill();
      }
      if (!hitDone && flyAge >= 0) {
        const gr = ctx.createRadialGradient(headX, headY, 0, headX, headY, 44);
        gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.28, '#ffe052'); gr.addColorStop(0.62, '#ff4e12'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 0.96; ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(headX, headY, 44, 0, TAU); ctx.fill();
      }
      if (boomProg >= 0) {
        const fade = 1 - Math.pow(boomProg, 1.4);
        const rad = lerp(40, 118, easeOutCubic(boomProg));
        const gr = ctx.createRadialGradient(tx, ty - 10, 0, tx, ty - 10, rad);
        gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.32, '#ffd242'); gr.addColorStop(0.68, '#ff3e0c'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = fade * 0.88; ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(tx, ty - 10, rad, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }

    // === P05 (patch-gg/pixelfx): Crisp 180x101 Pixel Buffer + 5-Color Ramp + 12FPS + Nearest-Neighbor ===
    else if (promptId === 4 && _pxCtx) {
      const sxP = PX_W / W, syP = PX_H / H;
      const stepAge = Math.floor(age * 12) / 12;
      _pxCtx.clearRect(0, 0, PX_W, PX_H);
      const drawPixBlob = (wx, wy, rad, col) => {
        const cx = Math.round(wx * sxP), cy = Math.round(wy * syP), r = Math.max(1, Math.round(rad * sxP));
        _pxCtx.fillStyle = col;
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            if (dx * dx + dy * dy <= r * r) _pxCtx.fillRect(cx + dx, cy + dy, 1, 1);
          }
        }
      };
      const pal5 = ['#7a0e28', '#d92218', '#ff6e14', '#ffe438', '#fffef2'];
      if (!hitDone && flyAge >= 0) {
        for (let i = parcels.length - 1; i >= 0; i--) {
          const p = parcels[i], u = clamp(p.age / p.life, 0, 1), r = p.rad * (0.95 - u * 0.65);
          drawPixBlob(p.x, p.y, r, u > 0.6 ? pal5[0] : u > 0.35 ? pal5[1] : pal5[2]);
          if (u < 0.55) drawPixBlob(p.x, p.y, r * 0.6, pal5[3]);
        }
        drawPixBlob(headX, headY, 28, pal5[1]);
        drawPixBlob(headX, headY, 22, pal5[2]);
        drawPixBlob(headX, headY, 15, pal5[3]);
        drawPixBlob(headX, headY, 8, pal5[4]);
      } else if (boomProg >= 0) {
        const expn = easeOutCubic(boomProg), fade = 1 - boomProg;
        for (let k = 0; k < 9; k++) {
          const a = (k / 9) * TAU + stepAge * 1.4, dist = lerp(12, 82, expn);
          const px = tx + Math.cos(a) * dist, py = ty - expn * 24 + Math.sin(a) * dist * 0.48;
          const r = lerp(34, 8, boomProg);
          drawPixBlob(px, py, r, pal5[0]);
          drawPixBlob(px, py - 2, r * 0.78, pal5[1]);
          drawPixBlob(px, py - 4, r * 0.56, pal5[2]);
          if (fade > 0.35) drawPixBlob(px, py - 4, r * 0.34, pal5[3]);
        }
        if (fade > 0.45) drawPixBlob(tx, ty - 8, lerp(34, 6, boomProg), pal5[4]);
      }
      for (const s of sparks) {
        const u = clamp(s.age / s.life, 0, 1);
        _pxCtx.fillStyle = u < 0.35 ? pal5[4] : u < 0.65 ? pal5[3] : pal5[2];
        const sz = u < 0.5 ? 2 : 1;
        _pxCtx.fillRect(Math.round(s.x * sxP), Math.round(s.y * syP), sz, sz);
      }
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(_pxCv, 0, 0, W, H);
      ctx.restore();
      return;
    }

    // === All WebGL Shader Modes (Batch 1: P01,P02,P03,P06 & Batch 2: P07~P12) ===
    else {
      renderGLPass(ctx, W, H, 0, (promptId === 5 || promptId === 10) ? 'lighter' : 'source-over');
    }

    // Shared kinetic overlays: tapered ribbons, anticipation suction orbs, curved kinetic arcs, sparks
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // Helical / tapered ribbons (P04, P08, P11)
    if (ribbons.length > 0) {
      ctx.lineCap = 'round';
      for (const rb of ribbons) {
        for (let k = 0; k < rb.pts.length - 1; k++) {
          const f = 1 - k / (rb.pts.length - 1), taper = Math.sin(f * Math.PI * 0.9);
          ctx.strokeStyle = rb.col; ctx.globalAlpha = 0.84 * taper; ctx.lineWidth = rb.w * taper;
          ctx.beginPath(); ctx.moveTo(rb.pts[k].x, rb.pts[k].y); ctx.lineTo(rb.pts[k + 1].x, rb.pts[k + 1].y); ctx.stroke();
        }
      }
    }

    // Anticipation suction orbs
    for (const o of chargePts) {
      const u = clamp(o.age / o.life, 0, 1), r = lerp(o.r0, 3, easeInOutQuad(u)), a = o.ang + o.spin * u;
      const x = sx + Math.cos(a) * r, y = sy + Math.sin(a) * r * 0.78;
      const gr = ctx.createRadialGradient(x, y, 0, x, y, o.sz * 2.4);
      gr.addColorStop(0, '#fffce8'); gr.addColorStop(0.45, o.col); gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = Math.sin(u * Math.PI) * 0.88;
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, o.sz * 2.4, 0, TAU); ctx.fill();
    }

    // Smooth 1-2 frame impact core flash bloom for P09 (Anime) & P12 (80.lv)
    if ((promptId === 8 || promptId === 11) && hitDone && boomAge < 0.14) {
      const fu = 1 - boomAge / 0.14;
      const rF = lerp(52, 130, 1 - fu);
      const gr = ctx.createRadialGradient(tx, ty - 14, 0, tx, ty - 14, rF);
      gr.addColorStop(0, '#ffffff');
      gr.addColorStop(0.38, promptId === 8 ? '#fff4b8' : '#ffe478');
      gr.addColorStop(0.74, 'rgba(255, 118, 36, 0.35)');
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = fu * 0.92;
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(tx, ty - 14, rF, 0, TAU); ctx.fill();
    }

    // Curved sweeping kinetic energy arcs (P08, P09, P12 — smooth organic curves, ZERO sharp spikes!)
    ctx.lineCap = 'round';
    for (const ac of arcs) {
      const u = clamp(ac.age / ac.life, 0, 1), fade = 1 - u;
      const rad = lerp(ac.r0, ac.r1, easeOutCubic(u));
      const a0 = ac.startAng + ac.spin * u;
      const a1 = a0 + ac.sweep * (1 - u * 0.4);
      ctx.strokeStyle = ac.col;
      ctx.globalAlpha = fade * 0.85;
      ctx.lineWidth = Math.max(1.2, ac.w * fade);
      ctx.beginPath();
      ctx.ellipse(ac.x, ac.y, rad, rad * 0.56, 0, a0, a1);
      ctx.stroke();
    }

    // Extra additive burst ring for P04 & P06
    if (promptId === 3 || promptId === 5) {
      for (const rg of rings) {
        if (rg.age < 0) continue;
        const u = clamp(rg.age / rg.life, 0, 1), rad = lerp(rg.r0, rg.r1, easeOutCubic(u));
        ctx.strokeStyle = '#ffd24a'; ctx.globalAlpha = (1 - u) * 0.75; ctx.lineWidth = lerp(6, 1.5, u);
        ctx.beginPath(); ctx.ellipse(rg.x, rg.y, rad, rad * 0.40, 0, 0, TAU); ctx.stroke();
      }
    }

    // Sparks & embers
    for (const s of sparks) {
      const u = clamp(s.age / s.life, 0, 1), fade = 1 - u, sz = s.sz * (1 - u * 0.4);
      ctx.strokeStyle = s.col; ctx.globalAlpha = fade * 0.70; ctx.lineWidth = sz;
      ctx.beginPath(); ctx.moveTo(s.px, s.py); ctx.lineTo(s.x, s.y); ctx.stroke();
      const gr = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, sz * 2.2);
      gr.addColorStop(0, '#fffce8'); gr.addColorStop(0.45, s.col); gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = fade * 0.90; ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(s.x, s.y, sz * 2.2, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  return { cast, update, drawBack, draw };
}
