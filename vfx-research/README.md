# 마법 이펙트 제작 & 업그레이드 연출 리서치 아카이브

- **총 검증 자료 수**: **137건** (중복 0건, 모든 URL 리다이렉트 해소 및 원문 검증 완료)
  - **마법 이펙트 그리는 방법 (제작 기법 / 셰이더 / 픽셀 / 오픈소스)**: 96건
  - **마법 업그레이드 / 진화 표현 사례 (키우기류 / 로그라이크 / MMO / ARPG / MOBA)**: 41건
- **인터랙티브 HTML 리포트**: [index.html](./index.html) (검색, 대분류/카테고리/언어/형식 필터 지원)
- **통합 JSON 데이터**: [catalog.json](./catalog.json)

## 디렉토리 구성 (`sources/`)

| 파일 | 대분류 | 건수 | 설명 |
| --- | --- | ---: | --- |
| [sources/01-2d-handdrawn-fundamentals.json](./sources/01-2d-handdrawn-fundamentals.json) | 이펙트 제작법 | 17 | 2D 핸드드로운 / 형태 / 타이밍 원칙 |
| [sources/02-clipstudio-elemental-guides.json](./sources/02-clipstudio-elemental-guides.json) | 이펙트 제작법 | 17 | 클립스튜디오 & 속성별(화염/빙결/번개/마법진) 제작법 |
| [sources/03-pixel-art-vfx-tutorials.json](./sources/03-pixel-art-vfx-tutorials.json) | 이펙트 제작법 | 15 | 픽셀아트 VFX & 코드 기반 절차적 생성 |
| [sources/04-shaders-particles-engines.json](./sources/04-shaders-particles-engines.json) | 이펙트 제작법 | 18 | 실시간 셰이더 / 디졸브 / 극좌표 & 엔진 공식 문서 |
| [sources/05-gdc-ndc-korean-lectures.json](./sources/05-gdc-ndc-korean-lectures.json) | 이펙트 제작법 | 11 | GDC / NDC 강연 & 국내 실무 VFX 강의 |
| [sources/06-open-source-libraries-assets.json](./sources/06-open-source-libraries-assets.json) | 이펙트 제작법 | 18 | 오픈소스 VFX 라이브러리 & CC0/MIT 무료 에셋 팩 |
| [sources/07-idle-roguelike-upgrades.json](./sources/07-idle-roguelike-upgrades.json) | 업그레이드 표현 | 19 | 키우기류 방치형 RPG & 로그라이크 마법 진화 사례 |
| [sources/08-mmo-arpg-moba-jrpg-tiers.json](./sources/08-mmo-arpg-moba-jrpg-tiers.json) | 업그레이드 표현 | 22 | MMO / ARPG / MOBA / JRPG 스킬 등급 및 업그레이드 연출 |

## 원작/공식 사례 vs 우리 게임 고유 수치 구분 (`AGENTS.md` 준수)

### 외부 게임 및 공식 문서에서 확인한 사실
- 소울 스트라이크: 일반~유일 등급 체계, 1각성당 최대레벨 +5, 3각성 및 8각성 시 스킬 진화 효과 해방 (나무위키/공식 라운지 확인)
- 버섯커 키우기 / 슬레이어 키우기: 등급 상승 시 단일기 -> 광역 낙하/장판/초월 고유 이펙트로 스케일 도약 (공략 DB/나무위키 확인)
- Vampire Survivors / Magic Survival: 최대 레벨 + 패시브/융합 조건 달성 시 이름/색상/관통/형태가 완전히 변하는 진화 무기 전환 (공식 Fandom 위키 확인)
- 메이플스토리 6차 HEXA: 260레벨 해방, 오리진 스킬(전용 컷신+광역 극딜)과 마스터리 코어(기존 주력기 이펙트/타수/범위 전면 개편) (넥슨 공식 가이드 확인)
- 로스트아크 트라이포드 / PoE 보조젬 / 디아블로4 스킬 트리: 4/7/10레벨 분기, 보조 젬 연결(다중/연쇄/분기), Basic->Ultimate 6클러스터 (공식 가이드/위키 확인)
- Final Fantasy / 원신 / 클래시 로얄 / 브롤스타즈: Fire~Firaja 4단 현상 승격, 4성 vs 5성 버스트 위계, 카드 진화+황금 스타레벨, 하이퍼차지 오라 증폭 (위키/DB 확인)

### 우리 게임(daemaebeopsa-lite)에서 자체 정의한 기획/연출 기준
- 우리 게임(대마법사 키우기 Lite)의 6단계 그레이드 체계(C #8fd16a / B #4fb4ff / A #c98bff / S #ffad42 / SS #ff5c7a / EX #ffe97a)와 피해 배율(x1.00 ~ x5.20), 승급 여분(3~18권)은 우리 기획 고유 수치
- 모바일 세로 화면(390x844) 최적화 및 60fps 유지를 위해 원신/메이플식 풀스크린 컷신 대신 0.3초 이내 경량 마법진+디밍+히트스톱으로 압축 적용
- 후반부(SS/EX) 품질 저하와 중복감을 막기 위해 'C급의 날렵한 비행 디테일 보존 + 등급별 고유 기하 모티프 추가 + 선행 약타/후행 강타 리듬'은 우리 프로젝트 자체 연출 규칙
