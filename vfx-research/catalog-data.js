window.VFX_RESEARCH_CATALOG = {
  "meta": {
    "title": "마법 이펙트 제작 기법 및 업그레이드 연출 딥 리서치 아카이브",
    "project": "daemaebeopsa-lite (대마법사 키우기 Lite)",
    "generated_at": "2026-12-10",
    "total_count": 137,
    "making_count": 96,
    "upgrade_count": 41,
    "category_counts": {
      "01-2d-handdrawn-fundamentals": 17,
      "02-clipstudio-elemental-guides": 17,
      "03-pixel-art-vfx-tutorials": 15,
      "04-shaders-particles-engines": 18,
      "05-gdc-ndc-korean-lectures": 11,
      "06-open-source-libraries-assets": 18,
      "07-idle-roguelike-upgrades": 19,
      "08-mmo-arpg-moba-jrpg-tiers": 22
    }
  },
  "categories": [
    {
      "id": "01-2d-handdrawn-fundamentals",
      "code": "CAT-01",
      "pillar": "making",
      "name": "2D 핸드드로운 / 형태 / 타이밍 원칙",
      "short": "2D 드로잉 원칙",
      "desc": "실루엣(SML 법칙), 타이밍과 스페이싱, 명도 계층(Value), Riot/RTVFX/DucVuFX/RTFX 등 2D FX 제작의 핵심 원리"
    },
    {
      "id": "02-clipstudio-elemental-guides",
      "code": "CAT-02",
      "pillar": "making",
      "name": "클립스튜디오 & 속성별(화염/빙결/번개/마법진) 제작법",
      "short": "속성별 제작법",
      "desc": "불꽃, 번개, 얼음, 마법진, 발광 블렌드 모드 등 속성별 2D 마법 이펙트 드로잉 및 프레임 애니메이션 튜토리얼"
    },
    {
      "id": "03-pixel-art-vfx-tutorials",
      "code": "CAT-03",
      "pillar": "making",
      "name": "픽셀아트 VFX & 코드 기반 절차적 생성",
      "short": "픽셀 / 코드 VFX",
      "desc": "Saint11, Lospec, AdamCYounis, Ansimuz, Penusbmic, Sprite Fusion 등 픽셀 이펙트 및 코드 생성기"
    },
    {
      "id": "04-shaders-particles-engines",
      "code": "CAT-04",
      "pillar": "making",
      "name": "실시간 셰이더 / 디졸브 / 극좌표 & 엔진 공식 문서",
      "short": "셰이더 / 엔진",
      "desc": "극좌표 UV, 노이즈 디졸브/침식(Erosion), 2D SDF, Unity/Unreal/Godot 파티클 및 2D 광원 공식 매뉴얼"
    },
    {
      "id": "05-gdc-ndc-korean-lectures",
      "code": "CAT-05",
      "pillar": "making",
      "name": "GDC / NDC 강연 & 국내 실무 VFX 강의",
      "short": "GDC / NDC / 강의",
      "desc": "GDC Vault, 넥슨 NDC, 린반, 콜로소, 주뚱, CGENTRY 등 현업 VFX 디렉터 및 아티스트 강연 자료"
    },
    {
      "id": "06-open-source-libraries-assets",
      "code": "CAT-06",
      "pillar": "making",
      "name": "오픈소스 VFX 라이브러리 & CC0/MIT 무료 에셋 팩",
      "short": "오픈소스 / CC0",
      "desc": "웹 Canvas/JS에 바로 참고하거나 커스텀 적용할 수 있는 MIT/CC0 오픈소스 VFX 코드 및 스프라이트 팩"
    },
    {
      "id": "07-idle-roguelike-upgrades",
      "code": "CAT-07",
      "pillar": "upgrade",
      "name": "키우기류 방치형 RPG & 로그라이크 마법 진화 사례",
      "short": "키우기 / 로그라이크",
      "desc": "버섯커 키우기, 소울 스트라이크, 슬레이어 키우기, 뱀파이어 서바이버즈, 하데스, 브로테이토, 매직 서바이벌의 스킬 진화/조합 연출"
    },
    {
      "id": "08-mmo-arpg-moba-jrpg-tiers",
      "code": "CAT-08",
      "pillar": "upgrade",
      "name": "MMO / ARPG / MOBA / JRPG 스킬 등급 및 업그레이드 연출",
      "short": "MMO / ARPG / MOBA",
      "desc": "메이플 6차 오리진/마스터리, 던파 진각성, 로아 트라이포드, LoL 스킨/진화, FF Fire~Firaja, 원신, 디아블로4, PoE, 브롤/클래시 사례"
    }
  ],
  "synthesis": {
    "generated_at": "2026-12-10",
    "total_count": 137,
    "making_count": 96,
    "upgrade_count": 41,
    "six_principles": [
      {
        "num": "01",
        "title": "명도 계층(Value Hierarchy)이 퀄리티의 80%를 결정한다",
        "detail": "Riot VFX 스타일 가이드와 VFX Apprentice가 공통으로 강조하는 1원칙. 배경(어둡고 저채도) -> 외곽 연기/오라(중명도, Alpha 블렌드) -> 중심 코어(순백/고명도, Additive 블렌드) 3단 분리가 되어야 흑백으로 봐도 선명하고 색이 타지 않는다.",
        "sources": [
          "Riot Style Guide",
          "VFX Apprentice #3 Value",
          "GamesIndustry Color"
        ]
      },
      {
        "num": "02",
        "title": "SML(대/중/소) 비대칭 실루엣과 네거티브 스페이스",
        "detail": "단순한 원 겹치기나 정대칭 도형은 '그림이 움직이는 느낌'을 준다. DucVuFX, Saint11, CLIP STUDIO TIPS #4514처럼 대-중-소 덩어리 배치와 불꽃/연기 안쪽에 구멍(결)을 파내는 비대칭 실루엣이 생동감을 만든다.",
        "sources": [
          "DucVu FX",
          "Saint11",
          "CLIP STUDIO #4514"
        ]
      },
      {
        "num": "03",
        "title": "비선형 타이밍: 빠른 임팩트(Fast-in) + 침식 소멸(Slow-out Erosion)",
        "detail": "등속 확대 후 투명도(Alpha)만 줄어드는 페이드는 허접해 보인다. 0.06~0.1초 급팽창 + 1~2프레임 순백 섬광(Impact Flash) 이후, 중심부터 구멍이 뚫리며 녹아내리는 디졸브/침식(Erosion) 소멸이 프로 퀄리티의 핵심이다.",
        "sources": [
          "Ansimuz",
          "VFX Apprentice Timing",
          "MinionsArt",
          "RTVFX Block-ins"
        ]
      },
      {
        "num": "04",
        "title": "속성별 기하 형태 언어의 철저한 분리",
        "detail": "색만 바꾸면 복붙처럼 보인다. 화염은 유기적 S자 상승 곡선과 불티, 얼음은 예각 다각형 결정과 직선 파편, 번개는 테이퍼드 지그재그 분기와 2프레임 점멸, 블랙홀은 극좌표 흡인 소용돌이와 사건의 지평선 링으로 형태 자체를 다르게 설계한다.",
        "sources": [
          "CLIP STUDIO #4618",
          "5대속성 번역",
          "Godot GPUParticles2D"
        ]
      },
      {
        "num": "05",
        "title": "코드 기반 고품질의 비밀: 저해상도 픽셀 스냅 + 팔레트 양자화(Hue Shifting)",
        "detail": "Sprite Fusion과 patch-gg/pixelfx가 입증했듯, 흐릿한 고해상도 원형 그라데이션 대신 저해상도 정수 픽셀 그리드 + Hue Shifting 5~6색 팔레트 양자화 + 밀도 기반 3단 발광을 적용하면 코드만으로도 에셋급 밀도가 나온다.",
        "sources": [
          "Sprite Fusion Blog",
          "patch-gg/pixelfx",
          "Saint11 Hue Shifting"
        ]
      },
      {
        "num": "06",
        "title": "모바일 가독성과 Game Juice(타격감) 균형",
        "detail": "Magic Survival 후반부 사례처럼 무작정 크기와 개수를 키우면 화면이 깨지고 적이 안 보인다. 모바일 390px 화면에서는 '짧은 히트스톱 + 코어 집중 대비 + 지면 반사광 + 후반부 배경 디밍'으로 선명하게 강해 보이게 만든다.",
        "sources": [
          "GDC Overwatch",
          "RTVFX Mobile Juice",
          "Magic Survival Reddit"
        ]
      }
    ],
    "upgrade_matrix": [
      {
        "grade": "C",
        "rank": "초급",
        "color": "#8fd16a",
        "real_refs": "FF Fire / D4 Basic / 뱀서 Lv.1 / 소울스트라이크 일반",
        "our_rule": "기초 술식, 단발/단일. 단, 날렵한 비행 꼬리와 깔끔한 임팩트 디테일은 C등급부터 완성도 있게 보장(사용자 핵심 피드백 반영)."
      },
      {
        "grade": "B",
        "rank": "중급",
        "color": "#4fb4ff",
        "real_refs": "FF Fira / LoL 카이사 Q진화 / 뱀서 Lv.4 / Brotato Tier II",
        "our_rule": "투사체 궤적 보강(이중 리본/서브 불티), 착탄 충격파 링 추가, 범위 +15% 체감 확대."
      },
      {
        "grade": "A",
        "rank": "상급",
        "color": "#c98bff",
        "real_refs": "로스트아크 1~2티어 트라이포드 / 소울스트라이크 3각성 / D4 Core",
        "our_rule": "구조적 첫 도약: 시전 이중 마법진 전개, 착탄 2연 파동(선행 타격 -> 본 폭발), 속성 디버프(화상/동결/감전) 잔류 표시."
      },
      {
        "grade": "S",
        "rank": "특급",
        "color": "#ffad42",
        "real_refs": "FF Firaga / 뱀서 진화(Hellfire) / Hades Duo / 메이플 마스터리 코어",
        "our_rule": "코어 색상 전환(고온 백청/금빛 등) + 지속 장판/강화 제어(착탄 후 타오르는 지면 균열/빙결 지대/전기장) 해방."
      },
      {
        "grade": "SS",
        "rank": "초월",
        "color": "#ff5c7a",
        "real_refs": "브롤스타즈 하이퍼차지 / 클래시로얄 카드 진화 / PoE 다중+연쇄 보조젬",
        "our_rule": "시전자 초월 오라 점화 + 다중 낙하/분기(단순 2회 복제 금지, 선행 소폭발 -> 중심 거대 폭발 강약 빌드업) + 히트스톱/화면 진동 강화."
      },
      {
        "grade": "EX",
        "rank": "신화",
        "color": "#ffe97a",
        "real_refs": "메이플 6차 오리진 / 원신 5성 원소폭발 / FF Firaja / 클래시 스타레벨 황금",
        "our_rule": "금주(禁呪) 전용 대형 역회전 마법진 + 짧은 주변 디밍(대비 극대화) + 황금/신화 테마 코어 + 대재앙 피니시 및 잔류 여운."
      }
    ],
    "agents_md_separation": {
      "verified_external_facts": [
        "소울 스트라이크: 일반~유일 등급 체계, 1각성당 최대레벨 +5, 3각성 및 8각성 시 스킬 진화 효과 해방 (나무위키/공식 라운지 확인)",
        "버섯커 키우기 / 슬레이어 키우기: 등급 상승 시 단일기 -> 광역 낙하/장판/초월 고유 이펙트로 스케일 도약 (공략 DB/나무위키 확인)",
        "Vampire Survivors / Magic Survival: 최대 레벨 + 패시브/융합 조건 달성 시 이름/색상/관통/형태가 완전히 변하는 진화 무기 전환 (공식 Fandom 위키 확인)",
        "메이플스토리 6차 HEXA: 260레벨 해방, 오리진 스킬(전용 컷신+광역 극딜)과 마스터리 코어(기존 주력기 이펙트/타수/범위 전면 개편) (넥슨 공식 가이드 확인)",
        "로스트아크 트라이포드 / PoE 보조젬 / 디아블로4 스킬 트리: 4/7/10레벨 분기, 보조 젬 연결(다중/연쇄/분기), Basic->Ultimate 6클러스터 (공식 가이드/위키 확인)",
        "Final Fantasy / 원신 / 클래시 로얄 / 브롤스타즈: Fire~Firaja 4단 현상 승격, 4성 vs 5성 버스트 위계, 카드 진화+황금 스타레벨, 하이퍼차지 오라 증폭 (위키/DB 확인)"
      ],
      "our_game_custom_tuning": [
        "우리 게임(대마법사 키우기 Lite)의 6단계 그레이드 체계(C #8fd16a / B #4fb4ff / A #c98bff / S #ffad42 / SS #ff5c7a / EX #ffe97a)와 피해 배율(x1.00 ~ x5.20), 승급 여분(3~18권)은 우리 기획 고유 수치",
        "모바일 세로 화면(390x844) 최적화 및 60fps 유지를 위해 원신/메이플식 풀스크린 컷신 대신 0.3초 이내 경량 마법진+디밍+히트스톱으로 압축 적용",
        "후반부(SS/EX) 품질 저하와 중복감을 막기 위해 'C급의 날렵한 비행 디테일 보존 + 등급별 고유 기하 모티프 추가 + 선행 약타/후행 강타 리듬'은 우리 프로젝트 자체 연출 규칙"
      ]
    }
  },
  "items": [
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "Riot Games ArtEdu - Visual Effects 공식 학습 가이드",
      "url": "https://www.riotgames.com/en/artedu/visual-effects",
      "format": "공식 가이드",
      "lang": "EN",
      "source_name": "Riot Games",
      "summary_ko": "라이엇 게임즈가 공개한 실시간 게임 VFX 공식 교육 페이지로, 형태(Shape), 타이밍(Timing), 명도(Value), 게임플레이 가독성 중심의 VFX 제작 커리큘럼을 제시한다.",
      "game_apply_ko": "우리 게임의 모든 속성 마법(화염/빙결/번개/블랙홀)에 '명도 대비 우선 + 게임플레이 판정 가독성' 원칙을 1순위로 적용하는 기준선.",
      "verified_fact": "",
      "tags": [
        "Riot",
        "가독성",
        "형태언어",
        "타이밍"
      ],
      "id": "VFX-001"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "League of Legends VFX Style Guide (PDF 슬라이드)",
      "url": "https://pt.slideshare.net/slideshow/vfx_style_guide-aaaaaaaaaaaaaaaaaaaa-pdf/272115497",
      "format": "스타일 가이드",
      "lang": "EN",
      "source_name": "Riot Games / SlideShare",
      "summary_ko": "라이엇 게임즈의 전설적인 LoL VFX 스타일 가이드로, 60-30-10 색상 비율, 채도 관리, 배경 대비 명도 위계, 시전-비행-충돌 타이밍 곡선을 도해로 설명한다.",
      "game_apply_ko": "C~EX 등급이 올라가도 화면이 하얗게 타지 않도록 배경(저채도)-외곽(중채도)-코어(고명도) 3단 명도 위계를 유지하는 데 직결.",
      "verified_fact": "",
      "tags": [
        "스타일가이드",
        "명도위계",
        "색상비율",
        "LoL"
      ],
      "id": "VFX-002"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "Clarity in League - 게임플레이 가독성과 VFX 위계",
      "url": "https://www.leagueoflegends.com/en-gb/news/dev/clarity-in-league/",
      "format": "개발자 블로그",
      "lang": "EN",
      "source_name": "Riot Games",
      "summary_ko": "스킬의 중요도와 위험도에 따라 시각적 예산(밝기, 크기, 지속 시간)을 차등 배분하는 가독성(Clarity) 원칙을 다룬 공식 개발자 문서다.",
      "game_apply_ko": "자동 전투 키우기 게임에서 일반 C~B 스킬은 간결하게, S~EX 상위 등급이나 궁극기만 시선을 독점하도록 시각 예산을 배분.",
      "verified_fact": "",
      "tags": [
        "Clarity",
        "시각예산",
        "명도계층",
        "가독성"
      ],
      "id": "VFX-003"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "An Introduction to Choosing Colors in Game VFX",
      "url": "https://www.gamesindustry.biz/an-introduction-to-choosing-colors-in-game-vfx",
      "format": "아티클",
      "lang": "EN",
      "source_name": "GamesIndustry.biz",
      "summary_ko": "게임 VFX에서 배경색과 충돌하지 않는 색상 팔레트 선택, 보색 악센트, 어두운 외곽(Multiply/Alpha)과 밝은 코어(Additive) 조합법을 설명한다.",
      "game_apply_ko": "파이어볼 S/SS/EX 단계에서 단순 주황 확대 대신 어두운 흑연 연기 위에 백열-청백/금색 코어를 얹어 발광 대비를 극대화.",
      "verified_fact": "",
      "tags": [
        "색채이론",
        "대비",
        "Additive",
        "팔레트"
      ],
      "id": "VFX-004"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "#3: Value - Artistic Principles of VFX (VFX Apprentice)",
      "url": "https://www.youtube.com/watch?v=3DaBs-7oFhM",
      "format": "영상 강의",
      "lang": "EN",
      "source_name": "VFX Apprentice",
      "summary_ko": "제이슨 카이저(Jason Keyser)가 색보다 명도(Value)가 VFX 퀄리티의 80%를 결정한다는 원리와 흑백 확인법(Grayscale Check)을 시연한다.",
      "game_apply_ko": "마법 이펙트를 흑백으로 봐도 코어-외곽-잔상이 3단계로 읽히는지 검증하는 제작 체크리스트에 반영.",
      "verified_fact": "",
      "tags": [
        "Value",
        "명도",
        "VFXApprentice",
        "흑백검증"
      ],
      "id": "VFX-005"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "Timing in VFX Class - Riot 출신 아티스트의 타이밍 원리",
      "url": "https://www.youtube.com/watch?v=QemufCjqDeE",
      "format": "영상 강의",
      "lang": "EN",
      "source_name": "VFX Apprentice",
      "summary_ko": "예비 동작(Anticipation) - 순간 폭발(Fast-in Impact) - 느린 소멸(Slow-out Dissolve)의 비선형 타이밍 커브가 타격감을 만드는 원리를 다룬다.",
      "game_apply_ko": "단순 등속 이동이나 그림 흔들림 대신 0.08초 급팽창 임팩트와 0.35초 비대칭 소멸 곡선으로 타격 리듬을 개선.",
      "verified_fact": "",
      "tags": [
        "Timing",
        "Anticipation",
        "타격감",
        "스페이싱"
      ],
      "id": "VFX-006"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "Block-ins and Timing - 컬러 전에 형태와 리듬부터 잡기",
      "url": "https://realtimevfx.com/t/block-ins-and-timing/29830",
      "format": "포럼 토론",
      "lang": "EN",
      "source_name": "RealTimeVFX",
      "summary_ko": "색과 글로우를 다 빼고 단색 실루엣 블록인만으로 움직임과 리듬을 먼저 완성하는 프로 VFX 아티스트들의 실무 워크플로우를 논의한다.",
      "game_apply_ko": "새 마법이나 등급 진화 시안을 만들 때 화려한 빛보다 1차 실루엣 변화(단발 -> 링 -> 낙하/분기)가 먼저 읽히도록 설계.",
      "verified_fact": "",
      "tags": [
        "BlockIn",
        "타이밍",
        "실루엣",
        "RTVFX"
      ],
      "id": "VFX-007"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "How To Animate A 2D FX Smoke With Dynamic Motion",
      "url": "https://www.youtube.com/watch?v=Cw4jHMlwltM",
      "format": "영상 튜토리얼",
      "lang": "EN",
      "source_name": "DucVu FX",
      "summary_ko": "2D FX 거장 DucVu가 대-중-소(Big-Medium-Small) 덩어리 배치와 네거티브 스페이스로 역동적인 연기/폭발 실루엣을 그리는 법을 보여준다.",
      "game_apply_ko": "동그란 원형 겹치기 어색함을 없애고 비대칭 3단 크기(대/중/소)와 찢어지는 구멍(Negative Space)을 폭발 연기에 적용.",
      "verified_fact": "",
      "tags": [
        "2DFX",
        "SML원칙",
        "연기",
        "DucVuFX"
      ],
      "id": "VFX-008"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "Smoke/Explosion 2D FX Animation Workflow (TVPaint)",
      "url": "https://www.youtube.com/watch?v=X05DUITOjzs",
      "format": "영상 튜토리얼",
      "lang": "EN",
      "source_name": "RTFX animation",
      "summary_ko": "TVPaint에서 폭발-충격파-연기 소멸까지의 프레임별 키포즈, 인비트윈, 스미어(Smear) 프레임을 실제 제작 과정으로 공개한다.",
      "game_apply_ko": "폭발 첫 1~2프레임에 강한 백색 플래시와 방향성 스미어를 넣고, 이후 연기가 바깥으로 말리며 구멍이 뚫리는 소멸 흐름 참고.",
      "verified_fact": "",
      "tags": [
        "TVPaint",
        "폭발",
        "스미어",
        "RTFX"
      ],
      "id": "VFX-009"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "2D Animation 'Stylized Fire' VFX - 스타일라이즈드 화염 프레임 제작",
      "url": "https://www.youtube.com/watch?v=tk3Gc8bbaSw",
      "format": "영상 튜토리얼",
      "lang": "EN",
      "source_name": "Ivan Boyko",
      "summary_ko": "애니메이션풍 스타일라이즈드 불꽃이 S자 파동을 타며 위로 올라가고 끝부분에서 작은 불씨 조각으로 떨어져 나가는(Break-off) 원리를 시연한다.",
      "game_apply_ko": "파이어볼 비행 꼬리가 정적인 막대가 아니라 파동형 혀(Tongue)와 떨어져 나가는 불티 조각으로 살아 움직이게 구현.",
      "verified_fact": "",
      "tags": [
        "화염",
        "S곡선",
        "BreakOff",
        "2D애니메이션"
      ],
      "id": "VFX-010"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "Joseph Gilland - Elemental Magic 공식 유튜브 채널",
      "url": "https://www.youtube.com/@gilland2000",
      "format": "저자 채널",
      "lang": "EN",
      "source_name": "Joseph Gilland",
      "summary_ko": "디즈니 2D FX 바이블 'Elemental Magic Vol.1/2' 저자 조셉 길랜드의 채널로, 물/불/연기/마법의 물리적 에너지 흐름 원리를 다룬다.",
      "game_apply_ko": "마법 이펙트를 '그려진 그림의 이동'이 아니라 '에너지가 공간에 흐르는 운동'으로 설계하는 기초 이론 레퍼런스.",
      "verified_fact": "",
      "tags": [
        "ElementalMagic",
        "2DFX바이블",
        "에너지흐름"
      ],
      "id": "VFX-011"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "RealTimeVFX - Resources & Knowledge 종합 허브",
      "url": "https://realtimevfx.com/c/resources/8",
      "format": "리소스 허브",
      "lang": "EN",
      "source_name": "RealTimeVFX",
      "summary_ko": "전 세계 게임 VFX 아티스트들이 모이는 최대 커뮤니티의 공식 학습 자료 게시판으로 2D/3D 튜토리얼, 텍스처 팩, 셰이더 팁이 집약되어 있다.",
      "game_apply_ko": "특정 마법 연출(포탈, 충격파, 빔, 장판)이 막힐 때 현업 레퍼런스를 역추적할 수 있는 1차 기술 사전.",
      "verified_fact": "",
      "tags": [
        "RTVFX",
        "커뮤니티",
        "레퍼런스"
      ],
      "id": "VFX-012"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "RealTimeVFX - League of Legends VFX Breakdowns",
      "url": "https://realtimevfx.com/t/league-of-legends-vfx-breakdowns/84",
      "format": "분해 분석",
      "lang": "EN",
      "source_name": "RealTimeVFX",
      "summary_ko": "리그 오브 레전드 챔피언 스킬의 시전 텔 그래프, 투사체 레이어, 착탄 데칼(Decal), 잔여 오라를 프레임 단위로 분해한 대표 스레드다.",
      "game_apply_ko": "우리 게임의 4단계 구조(마법진 시전 -> 투사체 -> 충격파 폭발 -> 잔류 장판)를 표준 레이어 파이프라인으로 설계하는 근거.",
      "verified_fact": "",
      "tags": [
        "LoL분석",
        "프레임분해",
        "데칼",
        "레이어구조"
      ],
      "id": "VFX-013"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "RealTimeVFX - Lightning VFX WIP (번개 형태/타이밍 연구)",
      "url": "https://realtimevfx.com/t/lightning-vfx-wip/3936",
      "format": "WIP 분해",
      "lang": "EN",
      "source_name": "RealTimeVFX",
      "summary_ko": "번개 줄기의 메인 볼트와 서브 분기(Branch), 순간 점멸(1~3프레임 교체)과 잔상 감쇠를 실험하며 피드백을 주고받은 실무 스레드다.",
      "game_apply_ko": "라이트닝 마법이 단순 지그재그 선이 아니라 '강한 메인 축 + 얇은 잔가지 + 2프레임 형태 리롤 + 착탄 스파크'로 보이게 적용.",
      "verified_fact": "",
      "tags": [
        "번개",
        "분기",
        "점멸타이밍",
        "WIP"
      ],
      "id": "VFX-014"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "RealTimeVFX - Hovl's Sketchbook (스타일라이즈드 마법 스케치북)",
      "url": "https://realtimevfx.com/t/hovl-s-sketchbook/6983?page=12",
      "format": "아티스트 스케치북",
      "lang": "EN",
      "source_name": "RealTimeVFX / Hovl",
      "summary_ko": "유명 스타일라이즈드 VFX 제작자 Hovl의 제작 일지로 화염구, 마법진, 빙결 폭발, 레이저 등의 멀티 레이어 조합 예시가 풍부하다.",
      "game_apply_ko": "단일 텍스처가 아니라 코어+트레일+링+파편+지면글로우 5개 레이어를 겹치는 스타일라이즈드 조합 공식을 참고.",
      "verified_fact": "",
      "tags": [
        "스케치북",
        "스타일라이즈드",
        "멀티레이어"
      ],
      "id": "VFX-015"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "RealTimeVFX - Where Should I Start in VFX / Riot Style 로드맵",
      "url": "https://realtimevfx.com/t/where-to-start-for-a-riot-games-type-of-thing/2982",
      "format": "학습 로드맵",
      "lang": "EN",
      "source_name": "RealTimeVFX",
      "summary_ko": "라이엇 스타일의 핸드페인티드/스타일라이즈드 2D-3D VFX를 배우기 위한 텍스처 제작, 색감, 타이밍 핵심 자료를 정리한 인기 스레드다.",
      "game_apply_ko": "픽셀과 카툰 사이에서 우리 게임만의 통일된 스타일라이즈드 톤을 정립할 때 텍스처 선명도와 색수차 제한 기준으로 활용.",
      "verified_fact": "",
      "tags": [
        "라이엇스타일",
        "핸드페인티드",
        "입문로드맵"
      ],
      "id": "VFX-016"
    },
    {
      "category": "01-2d-handdrawn-fundamentals",
      "pillar": "making",
      "title": "ArtStation Blog - Realtime VFX Basics",
      "url": "https://www.artstation.com/joseestrada/blog/gZZe/realtime-vfx-basics",
      "format": "블로그 가이드",
      "lang": "EN",
      "source_name": "ArtStation / Jose Estrada",
      "summary_ko": "게임 VFX의 5대 기초(형태, 타이밍, 색채, 대비, 텍스처 패킹)와 알파 블렌딩 vs 애디티브(Additive) 사용 기준을 알기 쉽게 정리했다.",
      "game_apply_ko": "연기/그을음/외곽은 Alpha, 코어/섬광/마법진은 Additive(Lighter)로 명확히 분리해 탁함 없이 선명한 발광을 구현.",
      "verified_fact": "",
      "tags": [
        "ArtStation",
        "알파블렌드",
        "Additive",
        "기초"
      ],
      "id": "VFX-017"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "CLIP STUDIO TIPS #4514 - 불꽃과 마법 이펙트 그리기 핵심 기법 (사용자 공유 레퍼런스)",
      "url": "https://tips.clip-studio.com/ko-kr/articles/4514",
      "format": "튜토리얼",
      "lang": "KO",
      "source_name": "CLIP STUDIO TIPS",
      "summary_ko": "사용자가 직접 공유한 클립스튜디오 공식 팁 문서로, 외곽 불꽃 결 파내기, 중심부 고명도 처리, 발광 레이어를 이용한 생동감 있는 마법 표현을 다룬다.",
      "game_apply_ko": "그림이 통째로 흔들리는 어색함을 제거하고 불꽃 내부의 어두운 틈(결)과 중심 발광 코어 분리를 구현하는 핵심 기준 문서.",
      "verified_fact": "",
      "tags": [
        "클립스튜디오",
        "불꽃",
        "발광",
        "사용자레퍼런스"
      ],
      "id": "VFX-018"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "CLIP STUDIO TIPS #4552 - 불꽃과 화염 이펙트 단계별 드로잉",
      "url": "https://tips.clip-studio.com/ko-kr/articles/4552",
      "format": "튜토리얼",
      "lang": "KO",
      "source_name": "CLIP STUDIO TIPS",
      "summary_ko": "불꽃의 상승 기류 실루엣 스케치부터 지우개로 결을 파내고 더하기(발광) 레이어와 주변 글로우를 얹는 실전 과정을 다룬다.",
      "game_apply_ko": "화염 투사체와 화염 기둥의 외곽에 날카로운 혓바닥 실루엣과 내부 침식 구멍을 만드는 절차적 패턴 설계에 참고.",
      "verified_fact": "",
      "tags": [
        "클립스튜디오",
        "화염",
        "지우개결",
        "글로우"
      ],
      "id": "VFX-019"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "CLIP STUDIO TIPS #4553 - 판타지 마법 이펙트 색상과 빛 표현",
      "url": "https://tips.clip-studio.com/ko-kr/articles/4553",
      "format": "튜토리얼",
      "lang": "KO",
      "source_name": "CLIP STUDIO TIPS",
      "summary_ko": "마법 에너지의 중심(화이트) -> 중간(고채도 속성색) -> 외곽(어두운 보색/글로우) 그라데이션 구성과 입자 배치를 설명한다.",
      "game_apply_ko": "화염/얼음/번개/블랙홀 전 속성의 공통 색상 램프(3단 컬러 매핑) 설계 기준으로 바로 활용.",
      "verified_fact": "",
      "tags": [
        "클립스튜디오",
        "마법이펙트",
        "컬러램프"
      ],
      "id": "VFX-020"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "CLIP STUDIO TIPS #4618 - 속성별 마법(불/물/번개) 이펙트 표현 팁",
      "url": "https://tips.clip-studio.com/ko-kr/articles/4618",
      "format": "튜토리얼",
      "lang": "KO",
      "source_name": "CLIP STUDIO TIPS",
      "summary_ko": "속성마다 전혀 다른 브러시 스트로크와 형태 언어(불은 상승 곡선, 번개는 예각 직선, 얼음은 다각형 면)를 써야 한다는 점을 비교 설명한다.",
      "game_apply_ko": "4대 마법(파이어볼/프로스트/라이트닝/블랙홀)이 색만 다른 복붙이 되지 않도록 속성별 기하 형태 언어를 철저히 분리.",
      "verified_fact": "",
      "tags": [
        "속성비교",
        "형태언어",
        "불번개얼음"
      ],
      "id": "VFX-021"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "CLIP STUDIO TIPS #4628 - Magic Effect & Glow Painting Guide (EN)",
      "url": "https://tips.clip-studio.com/en-us/articles/4628",
      "format": "튜토리얼",
      "lang": "EN",
      "source_name": "CLIP STUDIO TIPS",
      "summary_ko": "영문판 클립스튜디오 마법 발광 튜토리얼로, 컬러 닷지/애드 글로우 블렌딩과 가우시안 블러 후광 레이어 스택 구성을 상세히 다룬다.",
      "game_apply_ko": "Canvas2D에서 본체(Sharp) + 블러 글로우(Soft) + 코어(White) 3층 합성을 구현할 때 투명도 비율 참고.",
      "verified_fact": "",
      "tags": [
        "Glow",
        "AddGlow",
        "레이어스택"
      ],
      "id": "VFX-022"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "CLIP STUDIO TIPS #7666 - 마법 애니메이션(불꽃/번개/파티클) 타임라인 제작",
      "url": "https://tips.clip-studio.com/ko-kr/articles/7666",
      "format": "애니메이션 팁",
      "lang": "KO",
      "source_name": "CLIP STUDIO TIPS",
      "summary_ko": "어니언 스킨을 활용한 프레임별 불꽃/번개 드로잉과 키프레임 기반 마법진 회전/확대 연출을 함께 설명한다.",
      "game_apply_ko": "정적인 마법진에는 회전/스케일 키프레임을, 불꽃/번개에는 프레임 교체(12fps 스텝)를 섞는 하이브리드 애니메이션 구조에 반영.",
      "verified_fact": "",
      "tags": [
        "애니메이션",
        "어니언스킨",
        "마법진키프레임"
      ],
      "id": "VFX-023"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "CLIP STUDIO TIPS #7688 - 올가미 채우기로 날카로운 번개/에너지 그리기",
      "url": "https://tips.clip-studio.com/ko-kr/articles/7688",
      "format": "튜토리얼",
      "lang": "KO",
      "source_name": "CLIP STUDIO TIPS",
      "summary_ko": "선 브러시 대신 올가미 채우기 도구로 굵기 변화가 뚜렷한 예각 번개와 에너지 슬래시 실루엣을 빠르게 만드는 실전 기법이다.",
      "game_apply_ko": "번개 이펙트를 일정 두께의 선(stroke)으로 그리지 않고 시작은 굵고 끝은 뾰족한 테이퍼드 다각형 면(fill)으로 표현하는 근거.",
      "verified_fact": "",
      "tags": [
        "번개",
        "올가미채우기",
        "테이퍼드실루엣"
      ],
      "id": "VFX-024"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "CLIP STUDIO TIPS #8068 - 동심원 자와 대칭 자로 정교한 마법진 그리기",
      "url": "https://tips.clip-studio.com/ko-kr/articles/8068",
      "format": "튜토리얼",
      "lang": "KO",
      "source_name": "CLIP STUDIO TIPS",
      "summary_ko": "동심원 자, 대칭 자, 다각형 룬 문자를 조합해 입체감 있는 마법진을 만들고 복제+블러 발광으로 공중 부양 느낌을 내는 법을 다룬다.",
      "game_apply_ko": "마법 등급 C(단일 링) -> A(이중 링+기하문양) -> SS/EX(다중 역회전 마법진+룬 문자)로 확장하는 마법진 설계에 직접 반영.",
      "verified_fact": "",
      "tags": [
        "마법진",
        "대칭기하",
        "룬문자",
        "등급확장"
      ],
      "id": "VFX-025"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "CLIP STUDIO TIPS #16347 - 판타지 마법 이펙트와 입자 반짝임 연출",
      "url": "https://tips.clip-studio.com/ko-kr/articles/16347",
      "format": "튜토리얼",
      "lang": "KO",
      "source_name": "CLIP STUDIO TIPS",
      "summary_ko": "메인 이펙트 주변에 크기가 다른 다이아몬드 스파크, 링, 잔여 입자를 분산 배치해 화면 밀도와 마법적 신비감을 높이는 요령을 설명한다.",
      "game_apply_ko": "후반 S~EX 단계에서 메인 폭발 외에 4각 별 스파크와 잔류 엠버가 비동기적으로 반짝이며 남도록 구성.",
      "verified_fact": "",
      "tags": [
        "스파크",
        "입자밀도",
        "판타지마법"
      ],
      "id": "VFX-026"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "CLIP STUDIO TIPS #16591 - 화려한 마법 발광 및 속성 오라 연출",
      "url": "https://tips.clip-studio.com/ko-kr/articles/16591",
      "format": "튜토리얼",
      "lang": "KO",
      "source_name": "CLIP STUDIO TIPS",
      "summary_ko": "어두운 배경 대비를 살려 마법진과 시전 오라의 빛 번짐, 색수차, 반사광을 자연스럽게 녹여내는 마무리 기법을 다룬다.",
      "game_apply_ko": "EX 금주 시전 시 주변 배경을 살짝 어둡게 눌러주는(Dimming) 기법으로 이펙트 대비를 2배 이상 끌어올리는 아이디어.",
      "verified_fact": "",
      "tags": [
        "오라",
        "배경디밍",
        "발광대비"
      ],
      "id": "VFX-027"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "CLIP STUDIO TIPS #16595 - Fantasy Magic VFX & Elemental Polish (EN)",
      "url": "https://tips.clip-studio.com/en-us/articles/16595",
      "format": "튜토리얼",
      "lang": "EN",
      "source_name": "CLIP STUDIO TIPS",
      "summary_ko": "속성 마법의 마무리 단계에서 모션 블러, 방향성 스파크, 광원 림라이트를 추가해 일러스트 퀄리티를 끌어올리는 팁을 소개한다.",
      "game_apply_ko": "투사체 고속 비행 구간에 방향성 모션 스트릭과 속도선을 추가해 속도감을 강조.",
      "verified_fact": "",
      "tags": [
        "모션스트릭",
        "폴리싱",
        "속성마법"
      ],
      "id": "VFX-028"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "클립스튜디오 그림 꿀팁사전 - 마법 같은 발광 효과 내는 법",
      "url": "https://www.clipstudio.net/drawing/archives/163096",
      "format": "공식 아티클",
      "lang": "KO",
      "source_name": "CLIP STUDIO 공식",
      "summary_ko": "스크린, 컬러 닷지, 더하기(발광) 모드의 차이와 어두운 주변광 대비를 이용해 빛이 '진짜 빛나 보이게' 만드는 원리를 설명한다.",
      "game_apply_ko": "과도한 더하기(Additive) 남용으로 색이 허옇게 날아가는 문제를 막기 위해 채도 유지용 중간 레이어 조합법을 적용.",
      "verified_fact": "",
      "tags": [
        "블렌드모드",
        "더하기발광",
        "컬러닷지"
      ],
      "id": "VFX-029"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "Painting Magic Effects Tutorial (CLIP STUDIO PAINT)",
      "url": "https://www.youtube.com/watch?v=0Ngrm0r8lDM",
      "format": "영상 튜토리얼",
      "lang": "EN",
      "source_name": "akia8a",
      "summary_ko": "클립스튜디오에서 마법 구체, 휘감기는 에너지 리본, 주변 광원 입자를 실시간 페인팅으로 완성하는 영상 강좌다.",
      "game_apply_ko": "구체 주위를 입체적으로 감싸고 도는 3D 궤도형 리본(Orbital Ribbon)을 SS/EX 마법 구체 연출에 차용.",
      "verified_fact": "",
      "tags": [
        "마법구체",
        "에너지리본",
        "페인팅"
      ],
      "id": "VFX-030"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "[번역] 5대 속성+ 이펙트를 그리는 법과 요령 일러스트 해설",
      "url": "https://ichinisann.tistory.com/47",
      "format": "번역 블로그",
      "lang": "KO",
      "source_name": "Tistory / ichinisann",
      "summary_ko": "불, 물, 바람, 번개, 얼음, 빛, 어둠 등 5대 이상 속성의 물리 특성과 형태 패턴(곡선/직선/파편/투명도)을 일러스트 도해로 비교 정리했다.",
      "game_apply_ko": "불(유기적 상승) vs 얼음(직선 결정/굴절) vs 번개(예각 분기) vs 공허(중력 흡인) 4속성 디자인 규칙표의 기초 자료.",
      "verified_fact": "",
      "tags": [
        "5대속성",
        "형태도해",
        "한국어번역"
      ],
      "id": "VFX-031"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "Graphixly - Creating Lightning Magic (번개 마법 제작 가이드)",
      "url": "https://graphixly.com/blogs/news/creating-lightning-magic",
      "format": "블로그 튜토리얼",
      "lang": "EN",
      "source_name": "Graphixly",
      "summary_ko": "번개 마법의 고전압 아크 형태, 중심 순백 코어와 외곽 시안/바이올렛 글로우 분리, 주변 반사광 처리법을 단계별로 정리했다.",
      "game_apply_ko": "라이트닝 마법의 색상 팔레트(C 시안 -> A 일렉트릭 블루 -> SS 바이올렛 플라즈마 -> EX 황금 신벌 번개) 설계에 참고.",
      "verified_fact": "",
      "tags": [
        "번개마법",
        "플라즈마",
        "글로우"
      ],
      "id": "VFX-032"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "DucVu Gumroad - Ultimate 2D FX Fire Animation Pack 레퍼런스",
      "url": "https://ducvu.gumroad.com/l/2d-fx-fire-pack",
      "format": "레퍼런스 팩",
      "lang": "EN",
      "source_name": "DucVu FX",
      "summary_ko": "실무 2D FX 아티스트의 화염 애니메이션 시퀀스 구성(점화, 루프, 폭발, 소멸, 불티)을 참고할 수 있는 상용 레퍼런스 페이지다.",
      "game_apply_ko": "화염 마법 1발을 '점화(Cast) -> 비행 루프(Loop) -> 폭발(Impact) -> 잔류(Burn)' 4개 독립 애니메이션 모듈로 쪼개는 기준.",
      "verified_fact": "",
      "tags": [
        "화염시퀀스",
        "모듈분리",
        "레퍼런스"
      ],
      "id": "VFX-033"
    },
    {
      "category": "02-clipstudio-elemental-guides",
      "pillar": "making",
      "title": "CLIP STUDIO TIPS 공식 포털 (마법/이펙트 검색 허브)",
      "url": "https://tips.clip-studio.com",
      "format": "공식 포털",
      "lang": "KO",
      "source_name": "CLIP STUDIO TIPS",
      "summary_ko": "전 세계 일러스트레이터와 2D 애니메이터가 올리는 수천 건의 2D 이펙트, 마법진, 브러시, 프레임 애니메이션 팁 공식 포털이다.",
      "game_apply_ko": "신규 속성(독, 성광, 대지, 바람 등) 확장 시 속성별 2D 표현 레퍼런스를 즉시 추가 확보할 수 있는 메인 소스.",
      "verified_fact": "",
      "tags": [
        "공식포털",
        "2D팁",
        "확장레퍼런스"
      ],
      "id": "VFX-034"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Saint11 (Pedro Medeiros) - Pixel Art Tutorials 전체 아카이브",
      "url": "https://saint11.art/blog/pixel-art-tutorials/",
      "format": "이미지 튜토리얼",
      "lang": "EN",
      "source_name": "Saint11 (Celeste 아티스트)",
      "summary_ko": "셀레스트(Celeste) 픽셀 아티스트 페드로 메데이로스의 전설적인 GIF 튜토리얼 모음으로 불꽃, 폭발, 연기, 번개, 스파크, 타격감을 4~8프레임으로 해부한다.",
      "game_apply_ko": "적은 픽셀과 8~12프레임만으로도 압도적 타격감을 내는 '1프레임 백색 섬광 + 2프레임 팽창 + 도넛형 연기 붕괴' 공식의 원전.",
      "verified_fact": "",
      "tags": [
        "Saint11",
        "픽셀아트",
        "폭발",
        "불꽃"
      ],
      "id": "VFX-035"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Saint11 - Pixel Art Beginner's Guide (색조 이동 Hue Shifting 기초)",
      "url": "https://saint11.art/pixel_art_articles/article1/",
      "format": "아티클",
      "lang": "EN",
      "source_name": "Saint11",
      "summary_ko": "픽셀 아트에서 단순 명도 조절 대신 밝을수록 노랑/하양 쪽으로, 어두울수록 보라/남색 쪽으로 옮기는 Hue Shifting 팔레트 기법을 설명한다.",
      "game_apply_ko": "우리 게임의 모든 픽셀/도트 이펙트 팔레트에 Hue Shifting을 적용해 색이 탁해지지 않고 보석처럼 선명하게 보이도록 설계.",
      "verified_fact": "",
      "tags": [
        "HueShifting",
        "팔레트",
        "픽셀기초"
      ],
      "id": "VFX-036"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Lospec - Pixel Art Fire Tutorials 디렉토리",
      "url": "https://lospec.com/pixel-art-tutorials/tags/fire",
      "format": "큐레이션 디렉토리",
      "lang": "EN",
      "source_name": "Lospec",
      "summary_ko": "픽셀 아트 불꽃 애니메이션, 캠프파이어, 파이어볼, 화염 색상 램프 관련 검증된 커뮤니티 튜토리얼을 모아둔 공식 태그 페이지다.",
      "game_apply_ko": "화염 팔레트(백색-황색-주황-적색-암적색) 5단 양자화(Quantization)와 픽셀 디더링 최소화 원칙 참고.",
      "verified_fact": "",
      "tags": [
        "Lospec",
        "화염픽셀",
        "팔레트램프"
      ],
      "id": "VFX-037"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Lospec - Pixel Art Animation Tutorials 디렉토리",
      "url": "https://lospec.com/pixel-art-tutorials/tags/animation",
      "format": "큐레이션 디렉토리",
      "lang": "EN",
      "source_name": "Lospec",
      "summary_ko": "스미어 프레임, 잔상(Afterimage), 폭발 타이밍, 루프 사이클 등 픽셀 애니메이션 기법을 총망라한 커뮤니티 인덱스다.",
      "game_apply_ko": "고속 투사체 및 번개 타격에 픽셀 스미어와 잔상 트레일을 넣어 저프레임에서도 매끄러운 속도감을 확보.",
      "verified_fact": "",
      "tags": [
        "Lospec",
        "애니메이션",
        "스미어"
      ],
      "id": "VFX-038"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Lospec - Pixel Art Magic Tutorials 디렉토리",
      "url": "https://lospec.com/pixel-art-tutorials/tags/magic",
      "format": "큐레이션 디렉토리",
      "lang": "EN",
      "source_name": "Lospec",
      "summary_ko": "마법진, 포탈, 마나 입자, 크리스탈, 마법 지팡이 발광 등 판타지 마법 픽셀 이펙트 제작 가이드를 모은 태그 허브다.",
      "game_apply_ko": "도트 기반 마법진과 룬 입자 표현에서 안티앨리어싱 없이 글로우처럼 보이게 하는 외곽 계단 색 배치법 참고.",
      "verified_fact": "",
      "tags": [
        "Lospec",
        "마법픽셀",
        "글로우표현"
      ],
      "id": "VFX-039"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Lospec - Pixel Art Tips & FX Generators 소프트웨어 모음",
      "url": "https://lospec.com/software/medium:pixel-art/category:fx-generators",
      "format": "툴 디렉토리",
      "lang": "EN",
      "source_name": "Lospec",
      "summary_ko": "픽셀 아트 VFX를 절차적 파티클/시뮬레이션으로 생성해 스프라이트 시트로 추출할 수 있는 전용 툴들을 비교 정리했다.",
      "game_apply_ko": "수작업 도트 한계를 넘어 코드 기반 저해상도 버퍼 렌더링으로 고품질 픽셀 이펙트를 자동 생성하는 파이프라인 착안.",
      "verified_fact": "",
      "tags": [
        "FX생성기",
        "스프라이트시트",
        "툴비교"
      ],
      "id": "VFX-040"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Pixel Art Class - Animating Fire! (AdamCYounis)",
      "url": "https://www.youtube.com/watch?v=b0iyDxpECJE",
      "format": "영상 강의",
      "lang": "EN",
      "source_name": "AdamCYounis",
      "summary_ko": "인기 픽셀 아티스트 AdamCYounis가 불꽃의 상승 파동, 내부 코어 덩어리, 위쪽에서 갈라지는 연기 소멸을 Aseprite로 상세 시연한다.",
      "game_apply_ko": "파이어볼 꼬리와 화염 장판의 불꽃 덩어리가 매 프레임 유기적으로 상승-분리-소멸하는 루프 알고리즘 설계에 활용.",
      "verified_fact": "",
      "tags": [
        "AdamCYounis",
        "불꽃애니메이션",
        "Aseprite"
      ],
      "id": "VFX-041"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Level Up Your Game Art: Pixel Explosions Tutorial (Ansimuz)",
      "url": "https://www.youtube.com/watch?v=R9oyVwNyHug",
      "format": "영상 튜토리얼",
      "lang": "EN",
      "source_name": "Ansimuz",
      "summary_ko": "레트로 게임 에셋 거장 Ansimuz가 초기 원형 플래시 -> 뭉게구름 팽창 -> 안쪽부터 파먹히는(Erosion) 도넛형 소멸로 이어지는 폭발 7~9프레임 공식을 설명한다.",
      "game_apply_ko": "폭발 마지막에 전체 투명도(alpha)만 줄이는 허접한 페이드를 없애고 중심부가 뚫리며 흩어지는 침식 소멸 구현.",
      "verified_fact": "",
      "tags": [
        "Ansimuz",
        "픽셀폭발",
        "침식소멸"
      ],
      "id": "VFX-042"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Pixel Art Tutorial: Explosions & VFX (Penusbmic)",
      "url": "https://www.youtube.com/watch?v=qcI0mVFZd_U",
      "format": "영상 튜토리얼",
      "lang": "EN",
      "source_name": "Penusbmic",
      "summary_ko": "고퀄리티 액션 픽셀 VFX 작가 Penusbmic이 다크 아웃라인, 극단적 화이트 임팩트 프레임, 파편 궤적을 결합해 묵직한 타격감을 만드는 법을 시연한다.",
      "game_apply_ko": "메이플/인디 액션풍 특유의 쫀득한 타격감을 위해 임팩트 직전 1프레임 반전/백색 플래시와 잔파편 비산 구조를 도입.",
      "verified_fact": "",
      "tags": [
        "Penusbmic",
        "타격감",
        "임팩트프레임"
      ],
      "id": "VFX-043"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Pixel Art Tutorial - Create a Pixel Art Lightning Animation (TutsByKai)",
      "url": "https://www.youtube.com/watch?v=26cIWFCXwWo",
      "format": "영상 튜토리얼",
      "lang": "EN",
      "source_name": "TutsByKai",
      "summary_ko": "번개의 꺾임 각도, 분기 줄기, 발광 테두리, 빠른 점멸 프레임 배치를 픽셀 아트로 구현하는 입문-실전 영상이다.",
      "game_apply_ko": "라이트닝 낙뢰가 떨어질 때 2프레임 풀 브라이트 -> 2프레임 갈라지며 축소 -> 스파크 잔류하는 프레임 시퀀스 참고.",
      "verified_fact": "",
      "tags": [
        "번개픽셀",
        "점멸",
        "TutsByKai"
      ],
      "id": "VFX-044"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Sprite Fusion - How to Make (Good) Pixel Art Effects with Claude",
      "url": "https://www.spritefusion.com/blog/how-to-make-good-pixel-art-effects-with-claude",
      "format": "기술 블로그",
      "lang": "EN",
      "source_name": "Sprite Fusion / Hugo Duprez",
      "summary_ko": "저해상도(64x64~128x128) 오프스크린 캔버스에 물리 시뮬레이션+노이즈+팔레트 양자화를 결합해 코드만으로 고퀄리티 픽셀 VFX를 만드는 설계법을 공개한다.",
      "game_apply_ko": "현재 우리 게임에 도입한 pixelfx 스타일의 고품질 절차적 픽셀 렌더링이 왜 단순 Canvas 원 그리기보다 압도적으로 좋은지 이론적 해답을 제공.",
      "verified_fact": "",
      "tags": [
        "코드VFX",
        "팔레트양자화",
        "저해상도버퍼",
        "SpriteFusion"
      ],
      "id": "VFX-045"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Sprite Fusion - Open Source Pixel Art VFX 라이브러리 (Fire / Explosion)",
      "url": "https://www.spritefusion.com/pixel-art-vfx",
      "format": "오픈소스 데모",
      "lang": "EN",
      "source_name": "Sprite Fusion",
      "summary_ko": "브라우저에서 화염, 폭발, 마법, 연기 등 오픈소스 픽셀 아트 VFX 프리셋을 실시간 확인하고 스프라이트 시트로 추출할 수 있는 웹 도구다.",
      "game_apply_ko": "화염/폭발 프리셋의 프레임 수, 픽셀 스케일, 팔레트 5색 구성을 벤치마킹해 우리 마법 모듈 파라미터 튜닝에 활용.",
      "verified_fact": "",
      "tags": [
        "SpriteFusion",
        "웹데모",
        "프리셋"
      ],
      "id": "VFX-046"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Sprite Fusion - Fire Pixel Art VFX 전용 페이지",
      "url": "https://www.spritefusion.com/pixel-art-vfx/fire",
      "format": "오픈소스 데모",
      "lang": "EN",
      "source_name": "Sprite Fusion",
      "summary_ko": "화염 특화 픽셀 VFX의 색상 단계, 상승 노이즈, 불씨 입자 밀도를 실시간 조절하며 관찰할 수 있는 레퍼런스다.",
      "game_apply_ko": "파이어볼의 지속 연소 장판과 불꽃 기둥 텍스처 밀도 튜닝 기준.",
      "verified_fact": "",
      "tags": [
        "화염VFX",
        "실시간프리뷰"
      ],
      "id": "VFX-047"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "Sprite Fusion - Explosion Pixel Art VFX 전용 페이지",
      "url": "https://www.spritefusion.com/pixel-art-vfx/explosion",
      "format": "오픈소스 데모",
      "lang": "EN",
      "source_name": "Sprite Fusion",
      "summary_ko": "폭발 픽셀 VFX의 충격파 링, 화염구 팽창, 연기 뭉침과 침식 타이밍을 파라미터 단위로 확인할 수 있다.",
      "game_apply_ko": "등급별 폭발 규모(C 소폭발 -> A 2연 폭발 -> EX 대재앙 충격파) 타이밍 간격 설계에 참고.",
      "verified_fact": "",
      "tags": [
        "폭발VFX",
        "충격파",
        "타이밍"
      ],
      "id": "VFX-048"
    },
    {
      "category": "03-pixel-art-vfx-tutorials",
      "pillar": "making",
      "title": "pixelfx: 244 Pixel Art Effects, and Not One Is an Image (구조 해설)",
      "url": "https://www.youtube.com/watch?v=yHOHH3gpUtc",
      "format": "영상 리뷰",
      "lang": "EN",
      "source_name": "AI Repos Explained",
      "summary_ko": "이미지 파일 0장으로 244개 픽셀 VFX를 코드로 그려내는 patch-gg/pixelfx의 아키텍처(저해상도 버퍼, 결정적 RNG, 팔레트 매핑, 레이어 합성)를 해설한다.",
      "game_apply_ko": "우리가 실제 벤더링한 pixelfx의 고퀄리티 비결(정수 픽셀 스냅, 5~6색 팔레트, 밀도 기반 3단 발광)을 향후 커스텀 마법 제작에도 이식.",
      "verified_fact": "",
      "tags": [
        "pixelfx",
        "코드기반VFX",
        "아키텍처"
      ],
      "id": "VFX-049"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "The Book of Shaders - 인터랙티브 프래그먼트 셰이더 교과서",
      "url": "https://thebookofshaders.com/",
      "format": "인터랙티브 교재",
      "lang": "EN",
      "source_name": "Patricio Gonzalez Vivo & Jen Lowe",
      "summary_ko": "쉐이핑 함수(smoothstep), 거리장(Distance Field), 노이즈(Perlin/Value), 셀룰러(Voronoi), FBM 프랙탈까지 마법 셰이더의 수학 기초를 인터랙티브 코드로 가르친다.",
      "game_apply_ko": "Canvas2D/WebGL 마법진, 에너지 파동, 화염 노이즈, 블랙홀 왜곡을 절차적으로 짤 때 필요한 모든 수학 함수 레퍼런스.",
      "verified_fact": "",
      "tags": [
        "GLSL",
        "노이즈",
        "FBM",
        "Smoothstep"
      ],
      "id": "VFX-050"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Inigo Quilez - 2D Distance Functions (2D SDF 수학 공식 사전)",
      "url": "https://iquilezles.org/articles/distfunctions2d/",
      "format": "기술 레퍼런스",
      "lang": "EN",
      "source_name": "Inigo Quilez",
      "summary_ko": "Shadertoy 공동 창시자 이니고 킬레즈의 2D SDF 공식 총정리로, 원/별/육각형/초승달/번개 세그먼트와 부드러운 합집합(smin)을 정확히 계산하는 수식을 제공한다.",
      "game_apply_ko": "마법진 기하 문양, 얼음 결정, 블랙홀 사건의 지평선, 에너지 칼날 실루엣을 해상도 깨짐 없이 선명하게 그리는 핵심 수식.",
      "verified_fact": "",
      "tags": [
        "2DSDF",
        "수학공식",
        "기하도형",
        "IQ"
      ],
      "id": "VFX-051"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "SimonSchreibt - Game Art Tricks (AAA 게임 VFX 트릭 해부)",
      "url": "https://simonschreibt.de/game-art-tricks/",
      "format": "기술 블로그",
      "lang": "EN",
      "source_name": "Simon Schreibt",
      "summary_ko": "실제 상용 게임들의 화염, 폭발, 마법, 광원 VFX가 어떤 영리한 텍스처 패킹과 UV 스크롤, 메쉬 트릭으로 만들어졌는지 리버스 엔지니어링해 공개한다.",
      "game_apply_ko": "무거운 시뮬레이션 없이도 2~3장의 노이즈 스크롤과 마스크 조합만으로 AAA급 마법 질감을 내는 최적화 아이디어 보고.",
      "verified_fact": "",
      "tags": [
        "GameArtTricks",
        "UV스크롤",
        "최적화",
        "리버스엔지니어링"
      ],
      "id": "VFX-052"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "SimonSchreibt - Stylized VFX in RIME (스타일라이즈드 이펙트 분석)",
      "url": "https://simonschreibt.de/gat/stylized-vfx-in-rime/",
      "format": "케이스 스터디",
      "lang": "EN",
      "source_name": "Simon Schreibt",
      "summary_ko": "게임 RIME의 스타일라이즈드 불꽃, 연기, 마법 입자가 어떻게 단색에 가까운 셰이딩과 부드러운 실루엣만으로 고급스러움을 유지하는지 분석한다.",
      "game_apply_ko": "픽셀이 아닌 카툰/스타일라이즈드 트랙에서 그라데이션 과용을 피하고 깔끔한 2~3톤 셀 셰이딩을 유지하는 핵심 참고.",
      "verified_fact": "",
      "tags": [
        "RIME",
        "스타일라이즈드",
        "셀셰이딩"
      ],
      "id": "VFX-053"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "SimonSchreibt - Simon's Old VFX 아카이브",
      "url": "https://simonschreibt.de/gat/simons-old-vfx/",
      "format": "기술 아카이브",
      "lang": "EN",
      "source_name": "Simon Schreibt",
      "summary_ko": "고전 2D/3D 게임 시절 적은 메모리와 스프라이트만으로 강렬한 마법과 폭발을 구현했던 실전 트릭 모음이다.",
      "game_apply_ko": "모바일 웹 Canvas 환경에서 60fps를 지키면서 화려한 SS/EX 마법을 구현하기 위한 경량 레이어링 기법 참고.",
      "verified_fact": "",
      "tags": [
        "경량VFX",
        "모바일최적화",
        "고전트릭"
      ],
      "id": "VFX-054"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Cyanilux - Unity Shader Graph 튜토리얼 허브",
      "url": "https://www.cyanilux.com/",
      "format": "기술 블로그",
      "lang": "EN",
      "source_name": "Cyanilux",
      "summary_ko": "노드 기반 셰이더 그래프(디졸브, 아웃라인, 포탈, 홀로그램, 극좌표 왜곡)를 가장 명확한 도해와 수식으로 정리한 대표 테크니컬 아트 블로그다.",
      "game_apply_ko": "블랙홀 소용돌이(Polar Swirl)와 빙결 크리스탈 굴절/림라이트 표현 로직을 웹 코드로 이식할 때 1차 참고.",
      "verified_fact": "",
      "tags": [
        "Cyanilux",
        "ShaderGraph",
        "디졸브",
        "포탈"
      ],
      "id": "VFX-055"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Cyanilux - Intro to Shader Graph (노드 수식 입문)",
      "url": "https://www.cyanilux.com/tutorials/intro-to-shader-graph/",
      "format": "가이드",
      "lang": "EN",
      "source_name": "Cyanilux",
      "summary_ko": "UV 패닝, Remap, Step/Smoothstep, Voronoi 노이즈, 그라데이션 샘플링 등 마법 이펙트 셰이더의 6대 필수 노드를 설명한다.",
      "game_apply_ko": "그라데이션 램프 매핑(흑백 노이즈 -> 속성 5색 변환) 원리를 모든 속성 마법에 통일 적용하는 기반.",
      "verified_fact": "",
      "tags": [
        "UV패닝",
        "Voronoi",
        "그라데이션매핑"
      ],
      "id": "VFX-056"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "MinionsArt - Stylized VFX Breakdown (Patreon 공개 포스트)",
      "url": "https://www.patreon.com/minionsart/posts/vfx-breakdown-71191108",
      "format": "분해 튜토리얼",
      "lang": "EN",
      "source_name": "MinionsArt",
      "summary_ko": "인디 씬에서 가장 유명한 스타일라이즈드 셰이더 작가 MinionsArt의 마법 VFX 분해 포스트로 노이즈 마스크와 밝은 경계선(Erosion Rim) 구현을 다룬다.",
      "game_apply_ko": "불꽃/에너지가 사라질 때 어두워지며 없어지는 대신 경계선이 가장 밝게 타오르며 침식되는(Glowing Erosion Edge) 연출에 적용.",
      "verified_fact": "",
      "tags": [
        "MinionsArt",
        "ErosionRim",
        "스타일라이즈드"
      ],
      "id": "VFX-057"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Unity VFX Graph - Disintegrate and Dissolve Effect Tutorial",
      "url": "https://www.youtube.com/watch?v=we406Hc_WrM",
      "format": "영상 튜토리얼",
      "lang": "EN",
      "source_name": "Gabriel Aguiar Prod.",
      "summary_ko": "실시간 VFX 교육 대표 채널 Gabriel Aguiar의 디졸브 및 입자 분해(Disintegrate) 튜토리얼로, 침식 경계에서 불티 파티클을 방출하는 기법을 시연한다.",
      "game_apply_ko": "마법 폭발이 꺼질 때 침식되는 외곽선에서 미세 불씨/얼음가루/전기 스파크가 피어오르는 잔여 연출 설계에 활용.",
      "verified_fact": "",
      "tags": [
        "GabrielAguiar",
        "디졸브",
        "분해파티클"
      ],
      "id": "VFX-058"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Using Polar Coordinates in Unity Shader Graphs (극좌표 방사형 마법)",
      "url": "https://www.youtube.com/watch?v=Nj1YynIG9vQ",
      "format": "영상 튜토리얼",
      "lang": "EN",
      "source_name": "World of Zero",
      "summary_ko": "직교 좌표(XY)를 극좌표(각도/반지름)로 변환해 중심에서 사방으로 뻗어 나가는 충격파, 포탈, 블랙홀 소용돌이를 만드는 법을 설명한다.",
      "game_apply_ko": "블랙홀(흡인 소용돌이)과 EX 등급 방사형 충격파(Radial Shockwave)의 UV 회전 수학 모델로 직접 활용.",
      "verified_fact": "",
      "tags": [
        "극좌표",
        "소용돌이",
        "충격파"
      ],
      "id": "VFX-059"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Dissolve Shader Tutorial - Part 1 (노이즈 침식 기초)",
      "url": "https://www.youtube.com/watch?v=ki0LObpYG3I",
      "format": "영상 튜토리얼",
      "lang": "EN",
      "source_name": "Alberto Martinez Villaran",
      "summary_ko": "노이즈 텍스처와 임계값(Threshold)을 비교해 마법과 연기를 자연스럽게 녹여내는 디졸브 셰이더 핵심 원리를 설명한다.",
      "game_apply_ko": "고정 알파 페이드아웃을 대체하는 노이즈 기반 마법 소멸 구현의 기초.",
      "verified_fact": "",
      "tags": [
        "디졸브",
        "임계값",
        "노이즈마스크"
      ],
      "id": "VFX-060"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Unity 공식 매뉴얼 - Shader Graph Polar Coordinates Node",
      "url": "https://docs.unity3d.com/Packages/com.unity.shadergraph@latest/manual/Polar-Coordinates-Node.html",
      "format": "공식 문서",
      "lang": "EN",
      "source_name": "Unity Technologies",
      "summary_ko": "극좌표 노드의 정확한 수학 공식(length, atan2, radial/length scale)과 방사형 패턴 생성 스펙을 정의한 공식 문서다.",
      "game_apply_ko": "웹 Canvas/WebGL에서 원형 마법진 파동 및 블랙홀 회전 왜곡을 구현할 때 정확한 좌표 변환 식 참고.",
      "verified_fact": "",
      "tags": [
        "Unity공식",
        "PolarCoordinates",
        "수학스펙"
      ],
      "id": "VFX-061"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Unity 공식 매뉴얼 - Working with Shader Graph in VFX Graph",
      "url": "https://docs.unity3d.com/Packages/com.unity.visualeffectgraph@latest/manual/Shader-Graph-Integration.html",
      "format": "공식 문서",
      "lang": "EN",
      "source_name": "Unity Technologies",
      "summary_ko": "파티클 수명(Lifetime) 곡선과 커스텀 셰이더 파라미터(디졸브 강도, 발광 배율)를 연동하는 표준 아키텍처를 설명한다.",
      "game_apply_ko": "우리 게임의 파티클 객체에 life(0->1) 커브를 연동해 크기-색상-침식을 단일 타임라인으로 제어하는 구조 참고.",
      "verified_fact": "",
      "tags": [
        "UnityVFXGraph",
        "Lifetime커브",
        "파이프라인"
      ],
      "id": "VFX-062"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Unity 공식 매뉴얼 - URP 2D에서 2D 광원으로 VFX 비추기 (한국어)",
      "url": "https://docs.unity3d.com/kr/current/Manual/urp/2d-visual-effect-graph-compatibility.html",
      "format": "공식 문서",
      "lang": "KO",
      "source_name": "Unity Technologies",
      "summary_ko": "2D 게임에서 마법 이펙트 자체가 동적 2D 광원으로 작용해 주변 지형과 몬스터에 빛 반사를 만드는 2D 라이팅 연동 구조를 설명한다.",
      "game_apply_ko": "파이어볼 비행 시 바닥과 주변 적에게 순간적인 오렌지/시안 광원 글로우를 투사해 배경과 이펙트가 겉돌지 않게 결합.",
      "verified_fact": "",
      "tags": [
        "2D광원",
        "배경융합",
        "URP2D"
      ],
      "id": "VFX-063"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Unity Discussions - Spawn Particles on Dissolving Edges",
      "url": "https://discussions.unity.com/t/spawn-particles-on-dissolving-edges/941757",
      "format": "기술 포럼",
      "lang": "EN",
      "source_name": "Unity Discussions",
      "summary_ko": "디졸브되는 경계 영역에서만 스파크/연기 입자를 스폰하는 테크니컬 아트 해법을 공유하는 개발자 토론 스레드다.",
      "game_apply_ko": "빙결 결정이 깨지거나 화염 구체가 꺼질 때 경계선에서만 반짝이는 잔여 파편 생성 로직 참고.",
      "verified_fact": "",
      "tags": [
        "디졸브엣지",
        "파티클스폰"
      ],
      "id": "VFX-064"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Unreal Engine 공식 문서 - Tutorials for Niagara Effects",
      "url": "https://dev.epicgames.com/documentation/unreal-engine/tutorials-for-niagara-effects-in-unreal-engine",
      "format": "공식 문서",
      "lang": "EN",
      "source_name": "Epic Games",
      "summary_ko": "언리얼 엔진 나이아가라(Niagara)의 스프라이트, 리본(Ribbon), 메쉬 렌더러 조합과 이미터 계층 설계를 다루는 공식 튜토리얼 모음이다.",
      "game_apply_ko": "하나의 마법 시스템을 '코어 스프라이트 + 궤적 리본 + 폭발 버스트 + 지면 데칼' 4개 독립 이미터 묶음으로 설계하는 표준 참고.",
      "verified_fact": "",
      "tags": [
        "UnrealNiagara",
        "리본트레일",
        "이미터설계"
      ],
      "id": "VFX-065"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Godot 공식 문서 - GPUParticles2D & Particle Shaders & 2D Lights",
      "url": "https://docs.godotengine.org/en/stable/classes/class_gpuparticles2d.html",
      "format": "공식 문서",
      "lang": "EN",
      "source_name": "Godot Engine",
      "summary_ko": "2D 게임에서 수백~수천 개의 마법 파티클을 60fps로 처리하는 GPUParticles2D의 어트랙터(흡인력), 궤도 속도, 컬러 램프 스펙을 제공한다.",
      "game_apply_ko": "블랙홀 마법의 구심력(Attractor) + 접선 궤도(Orbit Velocity) 물리 식을 JS 파티클 시스템에 그대로 적용 가능.",
      "verified_fact": "",
      "tags": [
        "Godot2D",
        "GPUParticles2D",
        "구심력물리"
      ],
      "id": "VFX-066"
    },
    {
      "category": "04-shaders-particles-engines",
      "pillar": "making",
      "title": "Godot 공식 문서 - 2D Lights and Shadows & Particle Shader Reference",
      "url": "https://docs.godotengine.org/en/stable/tutorials/shaders/shader_reference/particle_shader.html",
      "format": "공식 문서",
      "lang": "EN",
      "source_name": "Godot Engine",
      "summary_ko": "2D 파티클 셰이더의 커스텀 수명 데이터(INSTANCE_CUSTOM)와 2D 라이트 스냅(픽셀 정렬 광원) 구현 원리를 다룬다.",
      "game_apply_ko": "픽셀 스타일 게임에서 부드러운 원형 블러 광원이 이질적일 때 픽셀 그리드에 스냅된 동심원 라이트로 통일감을 높이는 기법.",
      "verified_fact": "",
      "tags": [
        "GodotShader",
        "픽셀광원스냅",
        "2D라이팅"
      ],
      "id": "VFX-067"
    },
    {
      "category": "05-gdc-ndc-korean-lectures",
      "pillar": "making",
      "title": "GDC Vault - Visual Effects Bootcamp: Artistic Principles of VFX",
      "url": "https://www.gdcvault.com/play/1023943/Visual-Effects-Bootcamp-Artistic-Principles",
      "format": "GDC 강연",
      "lang": "EN",
      "source_name": "GDC Vault (Blizzard / Riot)",
      "summary_ko": "블리자드(Hadidjah Chamberlain)와 라이엇(Jason Keyser)이 공동 발표한 전설의 GDC 강연으로, 게임플레이-형태-타이밍-명도-색채 5대 VFX 원칙을 하스스톤/LoL 사례로 해부한다.",
      "game_apply_ko": "우리 게임 VFX 품질 평가표의 절대 기준: ① 0.1초 내 판정 인지 ② 명도 3단 대비 ③ 비대칭 실루엣 ④ 선-팽창-후-침식 타이밍.",
      "verified_fact": "",
      "tags": [
        "GDC",
        "블리자드",
        "라이엇",
        "VFX5원칙"
      ],
      "id": "VFX-068"
    },
    {
      "category": "05-gdc-ndc-korean-lectures",
      "pillar": "making",
      "title": "GDC Vault - Overwatch: The Elusive Goal (Play by Sound & Visual Clarity)",
      "url": "https://gdcvault.com/play/1023317/Overwatch-The-Elusive-Goal-Play",
      "format": "GDC 강연",
      "lang": "EN",
      "source_name": "GDC Vault (Blizzard)",
      "summary_ko": "오버워치처럼 혼전 상황에서 수많은 스킬이 쏟아질 때 위험도와 등급에 따라 시각/청각 우선순위를 제어하는 설계 철학을 다룬다.",
      "game_apply_ko": "키우기 RPG에서 자동 시전 마법이 겹칠 때 화면 피로도를 줄이고 상위 등급(SS/EX) 마법만 임팩트를 강조하는 우선순위 규칙에 적용.",
      "verified_fact": "",
      "tags": [
        "GDC",
        "오버워치",
        "혼전가독성",
        "우선순위"
      ],
      "id": "VFX-069"
    },
    {
      "category": "05-gdc-ndc-korean-lectures",
      "pillar": "making",
      "title": "RealTimeVFX - Useful Free GDC Talks (무료 GDC VFX 강연 총정리)",
      "url": "https://realtimevfx.com/t/useful-free-gdc-talks/219",
      "format": "강연 큐레이션",
      "lang": "EN",
      "source_name": "RealTimeVFX",
      "summary_ko": "디아블로3(Julian Love), LoL, 오버워치, 인퍼머스 등 무료로 볼 수 있는 역대 최고의 GDC 게임 VFX 강연 링크를 집대성한 명예의 전당 스레드다.",
      "game_apply_ko": "디아블로3의 '마법 시전 시 지면 균열+조명+파편 동시 연동'과 '스킬 파워 스케일링' 원칙을 추가 심화 학습할 때 필수 관문.",
      "verified_fact": "",
      "tags": [
        "GDC모음",
        "디아블로3",
        "VFX명강연"
      ],
      "id": "VFX-070"
    },
    {
      "category": "05-gdc-ndc-korean-lectures",
      "pillar": "making",
      "title": "RealTimeVFX - VFX for Mobile Games and Apps (AKA The Juice)",
      "url": "https://realtimevfx.com/t/vfx-for-mobile-games-and-app-aka-the-juice/10766",
      "format": "실무 토론",
      "lang": "EN",
      "source_name": "RealTimeVFX",
      "summary_ko": "작은 모바일 화면에서 손맛(Game Juice: 히트스톱, 화면 흔들림, 과장된 플래시, 간결한 실루엣)을 극대화하는 모바일 특화 VFX 기법을 정리한다.",
      "game_apply_ko": "우리 게임은 390x844 모바일 세로 화면이 주 무대이므로 미세한 디테일보다 큼직한 실루엣, 짧은 히트스톱, 강한 코어 대비를 최우선.",
      "verified_fact": "",
      "tags": [
        "모바일VFX",
        "GameJuice",
        "히트스톱"
      ],
      "id": "VFX-071"
    },
    {
      "category": "05-gdc-ndc-korean-lectures",
      "pillar": "making",
      "title": "[NDC] 게임 이펙트를 시작하는 법 (넥슨 개발자 컨퍼런스 공식 영상)",
      "url": "https://www.youtube.com/watch?v=2jlaUT5uGSI",
      "format": "NDC 강연",
      "lang": "KO",
      "source_name": "Nexon NDC",
      "summary_ko": "넥슨 현업 VFX 아티스트가 게임 이펙트의 역할(타격감, 판정 전달, 세계관 표현)과 초보자가 흔히 저지르는 실수(과한 글로우, 밋밋한 타이밍)를 짚어준다.",
      "game_apply_ko": "우리 게임 초기 시안에서 겪은 '크기만 키운 밋밋함'과 '후반부 깨짐/과발광' 문제를 진단하고 교정하는 실무 체크리스트로 활용.",
      "verified_fact": "",
      "tags": [
        "NDC",
        "넥슨",
        "타격감",
        "실무입문"
      ],
      "id": "VFX-072"
    },
    {
      "category": "05-gdc-ndc-korean-lectures",
      "pillar": "making",
      "title": "Coloso - VFX 아티스트 이기송의 아티스틱 게임 이펙트 테크닉",
      "url": "https://www.youtube.com/watch?v=9e4YHHlxqOE",
      "format": "국내 강의",
      "lang": "KO",
      "source_name": "Coloso / 이기송",
      "summary_ko": "국내 정상급 VFX 아티스트 이기송의 무료 공개 강의로, 단순 파티클 나열을 넘어 아티스틱한 형태감과 리듬감을 살리는 이펙트 설계를 다룬다.",
      "game_apply_ko": "파티클 개수를 무작정 늘리는 대신 핵심 히어로 형태(Hero Shape) 1~2개와 보조 입자의 주종 관계를 명확히 설정.",
      "verified_fact": "",
      "tags": [
        "콜로소",
        "이기송",
        "히어로형태",
        "한국어"
      ],
      "id": "VFX-073"
    },
    {
      "category": "05-gdc-ndc-korean-lectures",
      "pillar": "making",
      "title": "Coloso - 김충겸 무료특강: 파티클 시스템만을 활용한 2D 이펙트 제작",
      "url": "https://coloso.co.kr/products/free-gamegraphic-kimchungkyeom",
      "format": "국내 특강",
      "lang": "KO",
      "source_name": "Coloso / 김충겸",
      "summary_ko": "복잡한 3D 메쉬 없이 2D 파티클 시스템과 텍스처 조합만으로 완성도 높은 게임 마법/타격 이펙트를 뽑아내는 실무 노하우 특강이다.",
      "game_apply_ko": "2D Canvas 기반인 우리 프로젝트에서 최소 리소스로 최대 퀄리티를 내는 2D 파티클 레이어 설계에 직접 부합.",
      "verified_fact": "",
      "tags": [
        "콜로소",
        "2D파티클",
        "김충겸"
      ],
      "id": "VFX-074"
    },
    {
      "category": "05-gdc-ndc-korean-lectures",
      "pillar": "making",
      "title": "주뚱 - 2D 이펙트 드로잉 튜토리얼 (연기/폭발 실전)",
      "url": "https://www.youtube.com/watch?v=f38SW5yul4A",
      "format": "국내 튜토리얼",
      "lang": "KO",
      "source_name": "주뚱",
      "summary_ko": "국내 인기 2D FX 크리에이터 주뚱이 2D 연기/폭발의 덩어리 잡기, 프레임 변화, 외곽 강약 조절을 짧고 명쾌하게 시연한다.",
      "game_apply_ko": "폭발 후 남는 연기가 동그란 원이 아니라 덩어리진 구름 실루엣으로 흩어지게 만드는 드로잉 감각 참고.",
      "verified_fact": "",
      "tags": [
        "주뚱",
        "2D드로잉",
        "연기표현"
      ],
      "id": "VFX-075"
    },
    {
      "category": "05-gdc-ndc-korean-lectures",
      "pillar": "making",
      "title": "린반의 게임이펙트 - 언리얼5 스타일라이즈드 무료강의 (인프런)",
      "url": "https://www.inflearn.com/course/%EB%A6%B0%EB%B0%98%EC%9D%98%EA%B2%8C%EC%9E%84%EC%9D%B4%ED%8E%99%ED%8A%B8%EC%96%B8%EB%A6%AC%EC%96%BC5-%EC%8A%A4%ED%83%80%EC%9D%BC%EB%9D%BC%EC%9D%B4%EC%A6%88%EB%93%9C?cid=338307",
      "format": "국내 강의",
      "lang": "KO",
      "source_name": "린반 / 인프런",
      "summary_ko": "넥슨 FX 파트장 출신 린반 강사의 스타일라이즈드 이펙트 강의로, 번개/스킬 이펙트의 텍스처 제작부터 타이밍/연출 조립까지 다룬다.",
      "game_apply_ko": "한국형 RPG(메이플/던파/키우기류) 유저들이 선호하는 화려하고 깔끔한 스타일라이즈드 마법 감성 기준 참고.",
      "verified_fact": "",
      "tags": [
        "린반",
        "스타일라이즈드",
        "한국RPG감성"
      ],
      "id": "VFX-076"
    },
    {
      "category": "05-gdc-ndc-korean-lectures",
      "pillar": "making",
      "title": "CGENTRY - 2D 이펙트 시퀀스 소스 제작 초급/고급(다이나믹) 강좌",
      "url": "https://www.youtube.com/watch?v=s8msP93IvN4",
      "format": "국내 강의",
      "lang": "KO",
      "source_name": "CGENTRY",
      "summary_ko": "국내 게임 그래픽 아카데미 CGENTRY의 시퀀스 스프라이트 제작 및 다이나믹 스킬 연출 강의 프리뷰로 프레임 시퀀스 설계법을 보여준다.",
      "game_apply_ko": "마법 시퀀스를 8~16프레임 스프라이트 시트로 구울 때 프레임 간 이동량(Spacing) 가속/감속 곡선 참고.",
      "verified_fact": "",
      "tags": [
        "CGENTRY",
        "시퀀스소스",
        "스프라이트"
      ],
      "id": "VFX-077"
    },
    {
      "category": "05-gdc-ndc-korean-lectures",
      "pillar": "making",
      "title": "EP-06 - VFX for Games 인터뷰 (Simon Schreibt)",
      "url": "https://www.youtube.com/watch?v=4Mf9AoH1XfM",
      "format": "인터뷰 팟캐스트",
      "lang": "EN",
      "source_name": "Jack the Generalist",
      "summary_ko": "테크니컬 아티스트 Simon Schreibt가 실무 게임 VFX에서 가독성, 성능, 아트 디렉션 균형을 어떻게 맞추는지 깊이 있게 이야기한다.",
      "game_apply_ko": "웹/모바일 2D 게임에서 무리한 실시간 셰이더 대신 '잘 설계된 텍스처+간결한 코드'로 60fps와 고퀄리티를 동시에 잡는 철학.",
      "verified_fact": "",
      "tags": [
        "인터뷰",
        "SimonSchreibt",
        "실무철학"
      ],
      "id": "VFX-078"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "patch-gg/pixelfx - 코드 기반 244개 픽셀 아트 VFX 라이브러리 (MIT)",
      "url": "https://github.com/patch-gg/pixelfx",
      "format": "GitHub (MIT)",
      "lang": "EN",
      "source_name": "GitHub / patch-gg",
      "summary_ko": "이미지 파일 없이 순수 JS/Canvas 코드로 244개 픽셀 VFX(화염, 폭발, 번개, 얼음, 신성, 암흑, 마법진, 충격파)를 생성하는 MIT 오픈소스다.",
      "game_apply_ko": "현재 우리 게임 public/pixelfx/에 직접 벤더링하여 4대 마법 x 6등급(C~EX)의 핵심 렌더링 엔진으로 사용 중.",
      "verified_fact": "",
      "tags": [
        "MIT",
        "pixelfx",
        "244종",
        "적용완료"
      ],
      "id": "VFX-079"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "Jeff-FX-forge - 순수 JS 픽셀 전투 VFX 31종 생성기 (MIT)",
      "url": "https://github.com/Smidle/Jeff-FX-forge",
      "format": "GitHub (MIT)",
      "lang": "EN",
      "source_name": "GitHub / jeffstudio-dev",
      "summary_ko": "의존성 없는 순수 JavaScript로 참격, 화염구, 번개, 빙결, 폭발 등 31종의 RPG 전투 픽셀 VFX를 실시간 렌더링하는 오픈소스다.",
      "game_apply_ko": "단일 파일 Canvas2D 구조에서 턴제/액션 전투 스킬 연출과 타격 프레임을 경량화하는 코드 패턴 참고.",
      "verified_fact": "",
      "tags": [
        "MIT",
        "전투VFX",
        "순수JS"
      ],
      "id": "VFX-080"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "vetyj2/open-RPGFXS - 315종 오픈 RPG 마법 이펙트 시트 + SFX (CC0)",
      "url": "https://github.com/vetyj2/open-RPGFXS",
      "format": "GitHub (CC0)",
      "lang": "EN",
      "source_name": "GitHub / vetyj2",
      "summary_ko": "화염, 빙결, 번개, 성광, 암흑 등 클래식 RPG 스타일 마법 애니메이션 스프라이트 시트와 효과음을 CC0로 공개한 저장소다.",
      "game_apply_ko": "Track B(CC0 에셋 리터치) 실험에서 확인했듯, 기존 스프라이트 시트의 프레임 구성과 색조 보정 파이프라인 벤치마킹에 유용.",
      "verified_fact": "",
      "tags": [
        "CC0",
        "RPG이펙트",
        "스프라이트시트"
      ],
      "id": "VFX-081"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "Kenney.nl - Particle Pack 공식 배포 페이지 (CC0 80+ 텍스처)",
      "url": "https://kenney.nl/assets/particle-pack",
      "format": "CC0 에셋",
      "lang": "EN",
      "source_name": "Kenney.nl",
      "summary_ko": "게임 개발계의 표준 CC0 텍스처 팩으로 연기, 불꽃, 스파크, 마법 링, 별빛, 충격파 마스크 80여 종을 퍼블릭 도메인으로 제공한다.",
      "game_apply_ko": "고해상도 카툰/스타일라이즈드 트랙에서 노이즈/스파크/충격파 링의 베이스 알파 마스크 소스로 즉시 상용 활용 가능.",
      "verified_fact": "",
      "tags": [
        "CC0",
        "Kenney",
        "파티클텍스처"
      ],
      "id": "VFX-082"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "Calinou/kenney-particle-pack - Kenney 파티클 팩 GitHub 미러 (CC0)",
      "url": "https://github.com/Calinou/kenney-particle-pack",
      "format": "GitHub (CC0)",
      "lang": "EN",
      "source_name": "GitHub / Calinou",
      "summary_ko": "Kenney Particle Pack의 모든 PNG 텍스처(화염, 연기, 마법, 별빛)를 GitHub에서 직접 파일 단위로 조회하고 내려받을 수 있게 정리한 저장소다.",
      "game_apply_ko": "우리 프로젝트 public/cc0-vfx/에 필요한 연기/스파크/링 PNG를 버전 관리 가능하게 도입할 때 출처 추적용으로 활용.",
      "verified_fact": "",
      "tags": [
        "CC0",
        "Kenney미러",
        "PNG팩"
      ],
      "id": "VFX-083"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "shorepine/kenney & subsoap/kenney_particle_pack_defold (CC0)",
      "url": "https://github.com/subsoap/kenney_particle_pack_defold",
      "format": "GitHub (CC0)",
      "lang": "EN",
      "source_name": "GitHub / subsoap",
      "summary_ko": "Kenney 파티클 텍스처를 실제 게임용 화염/연기/마법 이미터 프리셋으로 조립해 둔 오픈소스 구현 예시 모음이다.",
      "game_apply_ko": "단순 텍스처 1장을 어떤 수명/회전/스케일/블렌드 커브로 조립해야 진짜 마법처럼 보이는지 프리셋 수치를 참고.",
      "verified_fact": "",
      "tags": [
        "CC0",
        "이미터프리셋",
        "조립예시"
      ],
      "id": "VFX-084"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "drawcall/Proton - 경량 JavaScript 파티클 애니메이션 엔진 (MIT)",
      "url": "https://github.com/drawcall/Proton",
      "format": "GitHub (MIT)",
      "lang": "EN",
      "source_name": "GitHub / drawcall",
      "summary_ko": "HTML5 Canvas/WebGL/PixiJS에서 동작하는 성숙한 MIT JS 파티클 엔진으로 중력, 반발력, 소용돌이(Vortex), 컬러 트윈 행동을 내장한다.",
      "game_apply_ko": "복잡한 물리 기반 마법 입자(블랙홀 흡인, 유성우 중력 낙하, 화염 상승 기류)를 짤 때 Behavior 아키텍처 참고.",
      "verified_fact": "",
      "tags": [
        "MIT",
        "JS파티클엔진",
        "물리행동"
      ],
      "id": "VFX-085"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "tsparticles/tsparticles - 고성능 웹 파티클 라이브러리 (MIT)",
      "url": "https://github.com/tsparticles/tsparticles",
      "format": "GitHub (MIT)",
      "lang": "EN",
      "source_name": "GitHub / tsParticles",
      "summary_ko": "TypeScript/Canvas 기반 웹 파티클 생태계 표준 라이브러리로 트레일, 어트랙터, 에미터 체이닝, 60fps 오브젝트 풀링 최적화를 제공한다.",
      "game_apply_ko": "모바일 브라우저에서 수백 개 입자가 동시 폭발해도 GC 끊김이 없도록 오브젝트 풀링과 배치 드로우 패턴을 참고.",
      "verified_fact": "",
      "tags": [
        "MIT",
        "TypeScript",
        "성능최적화"
      ],
      "id": "VFX-086"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "MapleRecall/html5-particles - 경량 HTML5 Canvas 파티클 생성기",
      "url": "https://github.com/MapleRecall/html5-particles",
      "format": "GitHub (오픈소스)",
      "lang": "EN",
      "source_name": "GitHub / MapleRecall",
      "summary_ko": "의존성 없는 순수 HTML5 Canvas에서 화염/폭발/스파크 파티클을 빠르게 프로토타이핑하는 경량 코드 베이스다.",
      "game_apply_ko": "가벼운 실험 페이지(vfx-test.html)에서 빠르게 파티클 물리 수식을 테스트할 때 참고.",
      "verified_fact": "",
      "tags": [
        "HTML5Canvas",
        "경량코드",
        "프로토타입"
      ],
      "id": "VFX-087"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "rehan-remade/hollow-crown - 메이플풍 픽셀 RPG 오픈소스 (MIT)",
      "url": "https://github.com/rehan-remade/hollow-crown",
      "format": "GitHub (MIT)",
      "lang": "EN",
      "source_name": "GitHub / rehan-remade",
      "summary_ko": "메이플스토리에서 영감을 받은 웹 픽셀 액션 RPG 오픈소스로, 12fps 액팅 타이밍, 히트스톱, 데미지 플로팅, 스킬 이펙트 구조를 직접 열람할 수 있다.",
      "game_apply_ko": "우리 게임이 지향하는 메이플풍 2D 횡스크롤/아레나 타격감과 스킬 시전-히트스톱 연동 구조의 실전 코드 레퍼런스.",
      "verified_fact": "",
      "tags": [
        "MIT",
        "메이플풍",
        "12fps",
        "히트스톱"
      ],
      "id": "VFX-088"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "HuggingFace Dataset - nyuuzyou/OpenGameArt-CC0",
      "url": "https://huggingface.co/datasets/nyuuzyou/OpenGameArt-CC0",
      "format": "CC0 데이터셋",
      "lang": "EN",
      "source_name": "Hugging Face",
      "summary_ko": "OpenGameArt의 퍼블릭 도메인(CC0) 게임 에셋들을 메타데이터와 함께 검색/조회할 수 있게 인덱싱한 오픈 데이터셋이다.",
      "game_apply_ko": "저작권 걱정 없는 100% CC0 마법/폭발/아이콘 소스를 대량 탐색할 때 라이선스 검증 시간을 대폭 단축.",
      "verified_fact": "",
      "tags": [
        "CC0",
        "OpenGameArt",
        "데이터셋"
      ],
      "id": "VFX-089"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "OpenGameArt.org - 오픈 게임 아트 공식 저장소",
      "url": "https://opengameart.org",
      "format": "에셋 포털",
      "lang": "EN",
      "source_name": "OpenGameArt",
      "summary_ko": "CC0 및 CC-BY 라이선스의 2D 폭발, 파이어볼, 번개, 얼음, 마법진 스프라이트 시트와 효과음이 가장 많이 축적된 무료 에셋 포털이다.",
      "game_apply_ko": "라이선스 필터를 CC0로 고정해 Ansimuz, CodeManu 등의 고품질 픽셀/2D 마법 시트를 확보하는 기본 채널.",
      "verified_fact": "",
      "tags": [
        "OpenGameArt",
        "CC0검색",
        "스프라이트"
      ],
      "id": "VFX-090"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "Paistra - 2D Spell Effects: Free VFX (CC0)",
      "url": "https://paistra.com/assets/2d-spell-effects",
      "format": "CC0 에셋",
      "lang": "EN",
      "source_name": "Paistra",
      "summary_ko": "화염구, 번개 구체, 암흑 폭발 등 2D 마법 이펙트 PNG/GIF 스프라이트 시트를 CC0 라이선스로 무료 배포하는 큐레이션 페이지다.",
      "game_apply_ko": "속성별 기본 투사체와 폭발 프레임 수(8~12프레임) 및 해상도 규격(64x64/128x128) 벤치마킹 소스.",
      "verified_fact": "",
      "tags": [
        "CC0",
        "2D마법시트",
        "투사체폭발"
      ],
      "id": "VFX-091"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "SpritePilot - Free Pixel Art Effects: Explosion, Fire & Smoke (CC0)",
      "url": "https://spritepilot.com/free-game-assets/effects",
      "format": "CC0 에셋",
      "lang": "EN",
      "source_name": "SpritePilot",
      "summary_ko": "폭발, 불꽃, 연기, 마법 투사체, 참격 픽셀 아트 이펙트 스프라이트 시트를 CC0 퍼블릭 도메인으로 무료 제공한다.",
      "game_apply_ko": "픽셀 이펙트 실루엣과 연기 흩어짐 프레임을 실제 PNG로 뜯어보며 우리 코드 이펙트 퀄리티와 1:1 비교하는 기준.",
      "verified_fact": "",
      "tags": [
        "CC0",
        "픽셀시트",
        "화염연기폭발"
      ],
      "id": "VFX-092"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "Skulitom (itch.io) - Pixel Art Explosion Sprite Sheet (Free, CC0)",
      "url": "https://skulitom.itch.io/pixel-art-explosion-sprite-sheet",
      "format": "CC0 에셋",
      "lang": "EN",
      "source_name": "itch.io / Skulitom",
      "summary_ko": "깔끔한 4색 팔레트와 선명한 충격파 링을 갖춘 CC0 픽셀 폭발 스프라이트 시트 무료 배포 페이지다.",
      "game_apply_ko": "폭발 프레임별 크기 증가율과 팔레트 4단계 변화(백 -> 황 -> 주황 -> 짙은 회갈색 연기) 비율 참고.",
      "verified_fact": "",
      "tags": [
        "CC0",
        "itch.io",
        "픽셀폭발"
      ],
      "id": "VFX-093"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "itch.io 무료 2D VFX 에셋 큐레이션 (tag-2d / tag-vfx)",
      "url": "https://itch.io/game-assets/free/tag-2d/tag-vfx",
      "format": "에셋 허브",
      "lang": "EN",
      "source_name": "itch.io",
      "summary_ko": "전 세계 인디 픽셀/2D 아티스트들이 올리는 무료 2D 마법, 타격, 오라, 스킬 이펙트 팩(Spellspark, PVFX Foundry 등)을 모아둔 허브다.",
      "game_apply_ko": "우리 디자인 톤(어두운 외곽선 + 쨍한 채도)에 맞는 외부 에셋을 찾아 리터치(Track B)할 때 최우선 탐색처.",
      "verified_fact": "",
      "tags": [
        "itch.io",
        "무료VFX",
        "리터치소스"
      ],
      "id": "VFX-094"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "itch.io 무료 화염/마법 픽셀 에셋 (tag-fire / tag-magic / tag-pixel-art)",
      "url": "https://itch.io/game-assets/free/tag-magic/tag-pixel-art",
      "format": "에셋 허브",
      "lang": "EN",
      "source_name": "itch.io",
      "summary_ko": "파이어볼, 얼음 가시, 번개, 마법진, 힐링 오라 등 마법 전용 무료 픽셀 아트 스프라이트 팩 모음이다.",
      "game_apply_ko": "신규 마법 속성 추가 시 기존 픽셀 아티스트들이 각 속성을 몇 프레임, 어떤 색조로 표현했는지 빠르게 조사.",
      "verified_fact": "",
      "tags": [
        "itch.io",
        "마법픽셀",
        "속성팩"
      ],
      "id": "VFX-095"
    },
    {
      "category": "06-open-source-libraries-assets",
      "pillar": "making",
      "title": "ellisonleao/magictools - 오픈소스 게임 개발 툴 & VFX 리소스 총람",
      "url": "https://github.com/ellisonleao/magictools/blob/main/README.md",
      "format": "GitHub 큐레이션",
      "lang": "EN",
      "source_name": "GitHub / magictools",
      "summary_ko": "파티클 에디터, 스프라이트 시트 패커, 픽셀 툴, 무료 사운드/VFX 리소스 등 오픈소스 게임 개발 도구 수백 종을 분류해 둔 어썸 리스트다.",
      "game_apply_ko": "스프라이트 패킹, 팔레트 변환, WebGL 셰이더 파이프라인 도입 시 검증된 오픈소스 도구를 선정하는 참고 목록.",
      "verified_fact": "",
      "tags": [
        "AwesomeList",
        "오픈소스툴",
        "파이프라인"
      ],
      "id": "VFX-096"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "소울 스트라이크 (나무위키) - 스킬 등급(일반~유일) & 3각성/8각성 진화 시스템",
      "url": "https://namu.wiki/w/%EC%86%8C%EC%9A%B8%20%EC%8A%A4%ED%8A%B8%EB%9D%BC%EC%9D%B4%ED%81%AC",
      "format": "게임 위키",
      "lang": "KO",
      "source_name": "나무위키",
      "summary_ko": "컴투스홀딩스의 인기 키우기 RPG '소울 스트라이크'의 스킬 등급(일반-고급-희귀-영웅-전설-신화-유일)과 3각성/8각성 시 스킬 구조 자체가 진화하는 체계를 정리했다.",
      "game_apply_ko": "우리 게임의 C~EX 6단계 승급에서 단순 데미지 배율만 올리지 않고, 특정 등급(A, S, EX)마다 '구조적 진화'(2연 파동, 지속 장판, 금주 마법진)를 여는 핵심 키우기류 레퍼런스.",
      "verified_fact": "원작 확인: 일반~유일 등급 체계, 1각성당 최대레벨 +5, 3각성/8각성 도달 시 스킬 진화 추가 효과 해방.",
      "tags": [
        "소울스트라이크",
        "키우기류",
        "3각성진화",
        "등급체계"
      ],
      "id": "VFX-097"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "[겜별사] 요즘 대세 키우기 게임에 핵앤슬래시 끼얹은 '소울 스트라이크'",
      "url": "http://www.inews24.com/view/1684565",
      "format": "게임 분석 기사",
      "lang": "KO",
      "source_name": "아이뉴스24",
      "summary_ko": "키우기 게임에서 핵앤슬래시 쾌감을 만들어내는 핵심 요소로 '화면 전체를 쓸어버리는 광역 스킬 연출'과 '등급 상승 시 체감되는 타격 범위 확장'을 분석했다.",
      "game_apply_ko": "방치형 자동 전투 화면에서 상위 등급 마법이 터질 때 몬스터 웨이브를 시원하게 정리하는 시각적 카타르시스 설계 근거.",
      "verified_fact": "원작 확인: 다수의 적을 몰아 잡는 핵앤슬래시 전투와 화려한 등급별 광역 스킬 조합이 핵심 재미.",
      "tags": [
        "소울스트라이크",
        "핵앤슬래시",
        "광역연출"
      ],
      "id": "VFX-098"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "소울 스트라이크 공식 라운지 - 신화/유일 스킬 운용 및 각성 공략",
      "url": "https://game.naver.com/lounge/Soul_Strike/board/detail/3699115",
      "format": "공식 커뮤니티",
      "lang": "KO",
      "source_name": "네이버 게임 라운지",
      "summary_ko": "신화 등급 스킬이 3각성 전후로 연출 밀도와 지속 타격 구조가 어떻게 달라지며 유저들이 체감하는지 실제 플레이어 공략을 담고 있다.",
      "game_apply_ko": "유저가 '승급할 가치가 있다'고 느끼는 분기점은 숫자 20% 증가가 아니라 추가 타격/상태이상/범위 구조 변화임을 확인.",
      "verified_fact": "",
      "tags": [
        "소울스트라이크",
        "신화스킬",
        "유저체감"
      ],
      "id": "VFX-099"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "소울 스트라이크 공식 라운지 - 속성 시너지 및 상위 스킬 조합 가이드",
      "url": "https://game.naver.com/lounge/Soul_Strike/board/detail/4167617",
      "format": "공식 커뮤니티",
      "lang": "KO",
      "source_name": "네이버 게임 라운지",
      "summary_ko": "화상/출혈/빙결 등 상태이상 시너지와 상위 등급 스킬의 시각적 구분(색상 및 장판 잔류)을 조합하는 실제 유저 가이드다.",
      "game_apply_ko": "우리 게임 A등급 이상에서 부여되는 속성 디버프(화상/동결/감전/중력붕괴)가 시각적으로 적 위와 지면에 남아 읽히도록 설계.",
      "verified_fact": "",
      "tags": [
        "상태이상",
        "장판잔류",
        "키우기공략"
      ],
      "id": "VFX-100"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "버섯커 키우기 스킬 티어 백과사전 - 등급별 스킬 분류 및 효과",
      "url": "https://mush.sulsulbus.com/%EB%B2%84%EC%84%AF%EC%BB%A4-%ED%82%A4%EC%9A%B0%EA%B8%B0-%EC%8A%A4%ED%82%AC-%ED%8B%B0%EC%96%B4-%EB%B0%B1%EA%B3%BC%EC%82%AC%EC%A0%84/",
      "format": "공략 데이터베이스",
      "lang": "KO",
      "source_name": "버섯커 키우기 공략사령부",
      "summary_ko": "글로벌 메가 히트 방치형 RPG '버섯커 키우기'의 일반~불멸 등급 스킬별 연출 성격(단발 -> 낙하/광역 -> 장판/변신/초월)을 정리한 백과사전이다.",
      "game_apply_ko": "하위 등급은 단일 투사체/버프, 상위 등급(전설/신화/불멸)은 화면 전체 낙하물/거대 소환/전용 오라로 스케일이 점프하는 키우기 표준 문법 확인.",
      "verified_fact": "원작 확인: 일반~불멸 등급 스킬 티어가 올라갈수록 단일 공격에서 광역 낙하/지속 제어/고유 이펙트로 스케일 확장.",
      "tags": [
        "버섯커키우기",
        "등급별스케일",
        "방치형RPG"
      ],
      "id": "VFX-101"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "버섯커 키우기 초보자 공략 - 전직 트리별 스킬 및 직업 초월",
      "url": "https://www.ggemguide.com/guides/mobile/665/",
      "format": "게임 공략",
      "lang": "KO",
      "source_name": "GG게임 모바일공략",
      "summary_ko": "마법사(선지자/마도사) 전직 트리에 따른 스킬 쿨타임 가속, 연쇄 발동, 상위 초월 시 화면 밀도 변화를 다룬다.",
      "game_apply_ko": "마법사 키우기 장르에서 '속도감 + 연쇄 발동 + 화려한 등급별 색상 대비'가 성장 쾌감의 핵심임을 확인.",
      "verified_fact": "",
      "tags": [
        "버섯커키우기",
        "마법사전직",
        "성장쾌감"
      ],
      "id": "VFX-102"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "버섯커 키우기 티어표 공략 (동료/스킬/직업 편)",
      "url": "https://beforeforget.co.kr/349",
      "format": "게임 공략",
      "lang": "KO",
      "source_name": "beforeforget",
      "summary_ko": "실제 유저들이 선호하는 최상위 티어 스킬의 공통점(즉각적 광역 판정, 명확한 쿨타임/지속 표시, 군중 제어 연출)을 정리했다.",
      "game_apply_ko": "화려하지만 선딜이 너무 길어 답답한 연출을 피하고, 시전(0.2초 내) -> 즉각 타격 -> 화려한 후폭풍 리듬을 채택.",
      "verified_fact": "",
      "tags": [
        "버섯커키우기",
        "선딜최소화",
        "스킬티어"
      ],
      "id": "VFX-103"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "버섯커 키우기 공식 네이버 라운지 - 초월 및 상위 스킬 이펙트 소식",
      "url": "https://game.naver.com/lounge/MushWarrior/board/detail/5241630",
      "format": "공식 커뮤니티",
      "lang": "KO",
      "source_name": "네이버 게임 라운지",
      "summary_ko": "버섯커 키우기 공식 라운지의 상위 스킬 및 초월 콘텐츠 업데이트 논의로, 고등급일수록 전용 색상 코드(초록->파랑->보라->주황->빨강->금빛)가 엄격히 지켜진다.",
      "game_apply_ko": "우리 게임의 C(#8fd16a) -> B(#4fb4ff) -> A(#c98bff) -> S(#ffad42) -> SS(#ff5c7a) -> EX(#ffe97a) 6단계 등급 색상이 키우기류 표준 인지 문법과 완벽히 일치함을 재검증.",
      "verified_fact": "",
      "tags": [
        "등급색상코드",
        "초월연출",
        "버섯커키우기"
      ],
      "id": "VFX-104"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "슬레이어 키우기 시스템 분석 4편 - 스킬 구조 및 성장 연출",
      "url": "https://coolcalmjoon.tistory.com/208",
      "format": "기획 분석",
      "lang": "KO",
      "source_name": "Tistory / 게임기획 분석",
      "summary_ko": "국내 대표 키우기 RPG '슬레이어 키우기'의 액티브/패시브 스킬 등급 확장과 속성별 광역 스킬('전광석화', 화염/빙결/번개 스킬) 구조를 게임 기획 관점에서 분석했다.",
      "game_apply_ko": "단순 수치 상승형 스킬과 화면 장악형 핵심 스킬을 분리하고, 강화할수록 타격 횟수/범위/잔상이 함께 커지는 구조 참고.",
      "verified_fact": "원작 확인: 불/물/바람/땅 4대 속성 기반 액티브 스킬 및 등급별 상위 광역기 해금 구조.",
      "tags": [
        "슬레이어키우기",
        "기획분석",
        "속성스킬"
      ],
      "id": "VFX-105"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "슬레이어 키우기 (나무위키) - 스킬 마스터리 & 정령 전설 해방",
      "url": "https://namu.wiki/w/%EC%8A%AC%EB%A0%88%EC%9D%B4%EC%96%B4%20%ED%82%A4%EC%9A%B0%EA%B8%B0/%EC%8A%A4%ED%82%AC%20%EB%A7%88%EC%8A%A4%ED%84%B0%EB%A6%AC",
      "format": "게임 위키",
      "lang": "KO",
      "source_name": "나무위키",
      "summary_ko": "스킬 레벨업이 누적되어 마스터리 노드가 열릴 때 기존 스킬에 추가 효과와 시각적 오라가 덧붙는 2중 성장 구조를 정리한다.",
      "game_apply_ko": "마법 승급(C~EX)에서 하위 단계의 장점을 버리지 않고(예: C급의 멋진 비행 디테일 유지) 상위 레이어를 누적 추가하는 '가산형 진화' 원칙과 연결.",
      "verified_fact": "",
      "tags": [
        "슬레이어키우기",
        "마스터리",
        "누적진화"
      ],
      "id": "VFX-106"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "Vampire Survivors Wiki - Weapons & Evolution 시스템",
      "url": "https://vampire-survivors.fandom.com/wiki/Weapons",
      "format": "게임 위키",
      "lang": "EN",
      "source_name": "Fandom Wiki",
      "summary_ko": "뱀서라이크의 원조 Vampire Survivors에서 Lv.1~8 점진 성장(투사체 수/범위/속도 증가) 후 최종 진화(Evolution) 시 색상 반전, 형태 변형, 신규 메커니즘(예: Fire Wand -> Hellfire 관통 거대화염)으로 도약하는 공식을 기록한다.",
      "game_apply_ko": "C~A는 점진적 스케일/파동 강화, S~EX는 색상 코어 변화(Hellfire형)와 메커니즘 변형(다중 낙하/지속 장판/금주)으로 확실한 도약을 주는 모델.",
      "verified_fact": "원작 확인: 최대레벨(보통 Lv.8) + 대응 패시브 보유 후 상자 획득 시 이름/색상/관통/범위가 완전히 바뀌는 진화 무기로 전환.",
      "tags": [
        "VampireSurvivors",
        "무기진화",
        "Hellfire",
        "점진+도약"
      ],
      "id": "VFX-107"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "Vampire Survivors Guide for All Weapon Evolutions (BlueStacks)",
      "url": "https://www.bluestacks.com/blog/game-guides/vampire-survivors/vps-weapon-evolution-guide-en.html",
      "format": "진화 가이드",
      "lang": "EN",
      "source_name": "BlueStacks",
      "summary_ko": "채찍 -> 피눈물(적색 크리티컬), 지팡이 -> 성수/지옥불 등 모든 무기의 진화 전/후 시각 변화와 기능 변화를 비교 정리했다.",
      "game_apply_ko": "진화 전(기본색/단일 기능) vs 진화 후(극적 색상 전환 + 흡혈/관통/지속장판 추가)의 대비 공식을 우리 S->SS->EX 전환에 적용.",
      "verified_fact": "",
      "tags": [
        "진화비교",
        "색상전환",
        "기능추가"
      ],
      "id": "VFX-108"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "Vampire Survivors Weapon Evolution Visual Chart (Reddit 최신판)",
      "url": "https://www.reddit.com/r/VampireSurvivors/comments/1oilkha/weapon_evolution_chart_incl_dlc_as_of_update_114/",
      "format": "시각 차트",
      "lang": "EN",
      "source_name": "Reddit",
      "summary_ko": "DLC 포함 전체 무기 진화 계통을 아이콘 색상과 실루엣 변화만으로 한눈에 읽을 수 있게 정리한 커뮤니티 표준 차트다.",
      "game_apply_ko": "아이콘과 실제 필드 이펙트의 색상/실루엣이 1:1로 동기화되어 유저가 업그레이드 순간을 즉각 인지하게 하는 UX 원칙 참고.",
      "verified_fact": "",
      "tags": [
        "진화차트",
        "아이콘동기화",
        "시각인지"
      ],
      "id": "VFX-109"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "Hades Wiki - Duo Boons (이중 속성 결합 마법 진화)",
      "url": "https://hades.fandom.com/wiki/Duo_Boons",
      "format": "게임 위키",
      "lang": "EN",
      "source_name": "Fandom Wiki",
      "summary_ko": "로그라이크 액션의 정점 Hades에서 두 신의 속성이 결합(예: 제우스 번개 + 포세이돈 파도, 데메테르 빙결 + 디오니소스 안개)될 때 기존 스킬에 2차 속성 이펙트가 덧씌워지는 진화 방식을 다룬다.",
      "game_apply_ko": "SS/EX 초월 단계에서 단일 속성 색만 키우지 않고 '화염+태양금빛(EX)', '빙결+오로라 시안', '번개+자주빛 플라즈마'처럼 2차 속성 악센트를 결합하는 아이디어.",
      "verified_fact": "원작 확인: 두 신의 핵심 은혜를 보유 시 발동하며 기존 투사체/장판에 두 번째 신의 시각 효과와 판정이 중첩 결합.",
      "tags": [
        "Hades",
        "DuoBoons",
        "복합속성",
        "시너지"
      ],
      "id": "VFX-110"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "Hades Duo Boons Interactive Matrix & Design Breakdown",
      "url": "https://orlp.github.io/hades-boons/duo_boons.html",
      "format": "인터랙티브 매트릭스",
      "lang": "EN",
      "source_name": "GitHub Pages / orlp",
      "summary_ko": "하데스의 모든 듀오 은혜 조합표와 발동 조건, 기존 마법이 어떻게 변형되는지(예: 정지된 장판이 추적형 빔으로 진화)를 체계적으로 보여준다.",
      "game_apply_ko": "단순 크기 확대 대신 '투사체 -> 추적/연쇄 -> 지속 장판 -> 다중 낙하'로 행동 패턴 자체가 진화하는 설계 참고.",
      "verified_fact": "",
      "tags": [
        "행동패턴변화",
        "듀오매트릭스",
        "Hades"
      ],
      "id": "VFX-111"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "Hades Duo Boons Design Critique (Reddit 심층 분석)",
      "url": "https://www.reddit.com/r/HadesTheGame/comments/ozv06s/duo_boons_1_overall_designbad_duos_chthonic/",
      "format": "디자인 비평",
      "lang": "EN",
      "source_name": "Reddit",
      "summary_ko": "좋은 업그레이드(플레이 체감과 비주얼이 확실히 바뀜)와 나쁜 업그레이드(숫자만 오르고 티가 안 남)를 사례별로 비평한 명문 분석 글이다.",
      "game_apply_ko": "사용자가 지적한 '업그레이드되는 느낌이 없음'과 '중복 구간'을 근본적으로 없애기 위한 6단계 차별화 검수 기준으로 활용.",
      "verified_fact": "",
      "tags": [
        "업그레이드비평",
        "체감차별화",
        "중복제거"
      ],
      "id": "VFX-112"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "Brotato Wiki - Weapons Tier I~IV 시각/수치 등급 체계",
      "url": "https://brotato.wiki.spellsandguns.com/Weapons",
      "format": "게임 위키",
      "lang": "EN",
      "source_name": "Spells and Guns Wiki",
      "summary_ko": "브로테이토의 무기 4등급(회색 I -> 파랑 II -> 보라 III -> 빨강 IV) 합성과 등급 상승 시 발사체 크기, 관통, 폭발 범위 확장을 정리한다.",
      "game_apply_ko": "등급 컬러 프레임(회/초/파/보/주/빨/금)과 1~2초 내 인지되는 시각적 위력 증가의 직관적 매핑 참고.",
      "verified_fact": "원작 확인: 동일 무기 2개 합성 시 Tier I(흰색) -> II(파랑) -> III(보라) -> IV(빨강)으로 승급하며 스탯 및 발사/폭발 성능 강화.",
      "tags": [
        "Brotato",
        "티어I-IV",
        "합성진화"
      ],
      "id": "VFX-113"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "Magic Survival Wiki - Magic Combination (마법 조합/융합 진화)",
      "url": "https://magic-survival-rpg.fandom.com/wiki/Magic_Combination",
      "format": "게임 위키",
      "lang": "EN",
      "source_name": "Fandom Wiki",
      "summary_ko": "국산 인디 신화 '매직 서바이벌'에서 기본 마법(Fireball, Electric Zone 등)을 최대 레벨까지 올린 뒤 특성 분기 -> 최종 융합 마법(Nuclear Fusion 등)으로 완전히 탈바꿈시키는 진화 시스템을 정리한다.",
      "game_apply_ko": "우리 게임의 기본 마법(C~B) -> 특성 각성(A~S) -> 초월/금주 융합(SS~EX)으로 이어지는 3막 구조 서사 설계의 직접적 한국형 모델.",
      "verified_fact": "원작 확인: 기본 마법 최대 레벨 도달 시 3종 특성 중 택1, 특정 레벨(25/50/75)에서 두 마법을 융합해 형태와 이름이 완전히 바뀐 조합 마법 해방.",
      "tags": [
        "매직서바이벌",
        "마법융합",
        "국산로그라이크"
      ],
      "id": "VFX-114"
    },
    {
      "category": "07-idle-roguelike-upgrades",
      "pillar": "upgrade",
      "title": "Magic Survival Reddit - 후반부 마법 이펙트 과밀로 인한 시인성 문제 토론",
      "url": "https://www.reddit.com/r/magic_survival/comments/1r2jvwj/i_cant_see_clearly_bc_of_all_the_spells_and/",
      "format": "유저 피드백",
      "lang": "EN",
      "source_name": "Reddit",
      "summary_ko": "후반부 마법 크기와 개수가 과도하게 겹치면서 화면이 완전히 가려져 적과 캐릭터가 안 보이게 되는 '시각적 공해(Visual Clutter)' 실패 사례 토론이다.",
      "game_apply_ko": "SS/EX 후반 등급이 화려하면서도 몬스터와 화면을 깨뜨리지 않도록 '외곽 투명도 조절 + 코어 집중 + 배경 대비 유지' 안전장치 설계의 반면교사.",
      "verified_fact": "",
      "tags": [
        "시각공해방지",
        "후반가독성",
        "반면교사"
      ],
      "id": "VFX-115"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "메이플스토리 공식 가이드 - 6차 전직 & HEXA 매트릭스 시스템",
      "url": "https://maplestory.nexon.com/Guide/N23GameInformation/Articles/405",
      "format": "공식 가이드",
      "lang": "KO",
      "source_name": "넥슨 메이플스토리",
      "summary_ko": "260레벨 이후 해방되는 HEXA 매트릭스의 4대 코어(스킬/마스터리/강화/공용) 구조를 공식 안내하며, 특히 마스터리 코어가 기존 주력기의 이펙트와 판정을 완전히 리메이크함을 설명한다.",
      "game_apply_ko": "우리 게임의 메이플 감성 구현 시 'C~B 기본기 -> A~S 마스터리 리메이크 -> EX 오리진 금주 연출' 3단 도약 구조의 공식 원전.",
      "verified_fact": "원작 확인: 260레벨 해방, 오리진 스킬(전용 컷신+광역 무적 극딜)과 마스터리 코어(기존 4차 이하 주력기 이펙트/타수/범위 전면 강화)로 구성.",
      "tags": [
        "메이플스토리",
        "6차전직",
        "HEXA",
        "마스터리코어"
      ],
      "id": "VFX-116"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "메이플스토리 공식 테스트월드 - 6차 전직 스킬 및 이펙트 업데이트 노트",
      "url": "https://maplestory.nexon.com/testworld/news/update/198",
      "format": "공식 패치노트",
      "lang": "KO",
      "source_name": "넥슨 메이플스토리",
      "summary_ko": "신규 마스터리 코어와 6차 스킬 도입 시 기존 스킬의 시전 모션, 투사체 형태, 피격 이펙트, 후딜레이가 구체적으로 어떻게 업그레이드되는지 상세 기록되어 있다.",
      "game_apply_ko": "업그레이드 시 투사체만 바꾸지 않고 '시전 오라 + 비행 디테일 + 피격 히트 이펙트' 3박자를 세트로 업그레이드해야 체감이 살아남을 확인.",
      "verified_fact": "",
      "tags": [
        "메이플공식",
        "히트이펙트",
        "세트업그레이드"
      ],
      "id": "VFX-117"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "메이플스토리 6차 전직 (나무위키) - 오리진 스킬 & 마스터리 코어 총정리",
      "url": "https://namu.wiki/w/%EB%A9%94%EC%9D%B4%ED%94%8C%EC%8A%A4%ED%86%A0%EB%A6%AC/6%EC%B0%A8%20%EC%A0%84%EC%A7%81",
      "format": "게임 위키",
      "lang": "KO",
      "source_name": "나무위키",
      "summary_ko": "전 직업 6차 오리진 스킬의 연출 문법(화면 암전 -> 배경 변환/거대 마법진 -> 다단 히트 피니시)과 기존 4차 스킬의 마스터리 리메이크 사례를 망라한다.",
      "game_apply_ko": "EX(신화) 금주 연출의 3박자(전용 대형 마법진 전개 -> 다중/집중 낙하 -> 최종 대폭발 여운)를 2D 경량 구조로 압축 설계하는 핵심 모델.",
      "verified_fact": "",
      "tags": [
        "오리진스킬",
        "금주연출",
        "메이플6차"
      ],
      "id": "VFX-118"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "[투표] 전 직업 6차 모아보기! 최고로 멋진 오리진 스킬은? (메이플 인벤)",
      "url": "https://www.inven.co.kr/webzine/news/?news=285674&site=maple",
      "format": "웹진 기사",
      "lang": "KO",
      "source_name": "인벤",
      "summary_ko": "유저들이 열광한 6차 오리진 스킬들의 공통점(직업 정체성 상징물, 강렬한 색 대비, 컷신 후 화면을 가르는 시원한 피니시)과 혹평받은 스킬(단순 빔/반복 컷)의 차이를 보여준다.",
      "game_apply_ko": "후반 SS/EX가 '앞에 나왔던 이펙트 2번 반복'처럼 보이지 않게 매 등급 고유한 상징 모티프(링, 성좌, 왕관, 균열)를 부여해야 함을 입증.",
      "verified_fact": "",
      "tags": [
        "유저선호분석",
        "상징모티프",
        "반복금지"
      ],
      "id": "VFX-119"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "[메이플] 전직업 6차 신규 마스터리 코어 모음 (유튜브 비교 영상)",
      "url": "https://www.youtube.com/watch?v=05mZYmnBl9g",
      "format": "비교 영상",
      "lang": "KO",
      "source_name": "유튜브 / 김카링",
      "summary_ko": "기존 4차 주력 스킬이 6차 마스터리 코어를 얻었을 때 실루엣, 잔상, 타격 파편, 색감이 얼마나 극적으로 고급스러워지는지 실제 인게임 영상으로 비교한다.",
      "game_apply_ko": "우리 게임 C(기본 파이어볼)의 날렵한 비행감을 유지하면서 S/SS/EX로 갈수록 화염 궤적과 피격 불꽃 밀도만 정교하게 끌어올리는 레퍼런스.",
      "verified_fact": "",
      "tags": [
        "마스터리비교",
        "인게임영상",
        "메이플VFX"
      ],
      "id": "VFX-120"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "던전앤파이터 최고레벨 확장 및 '진 각성' 업데이트 (인벤)",
      "url": "https://www.inven.co.kr/webzine/news/?news=232584",
      "format": "웹진 기사",
      "lang": "KO",
      "source_name": "인벤",
      "summary_ko": "2D 도트 액션 RPG의 정점 던파에서 1차 각성 -> 2차 각성 -> 진(3차) 각성으로 올라가며 도트 스케일, 화면 장악력, 이펙트 레이어 밀도가 진화하는 과정을 다룬다.",
      "game_apply_ko": "2D 픽셀/도트 그래픽에서 해상도가 깨지지 않으면서도 최상위 궁극기의 스케일을 키우는 법(고밀도 작은 픽셀 입자 + 대형 기하 실루엣 조합) 참고.",
      "verified_fact": "원작 확인: 1각 -> 2각 -> 진각성(100레벨)으로 확장되며 전용 애니메이션 컷신과 도트 기반 초광역 피니시 연출을 도입.",
      "tags": [
        "던전앤파이터",
        "진각성",
        "2D도트스케일"
      ],
      "id": "VFX-121"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "던전앤파이터 총검사 '진 각성' 연출 분석 (인벤)",
      "url": "https://m.inven.co.kr/webzine/wznews.php?idx=254568&iskin=lostark",
      "format": "웹진 기사",
      "lang": "KO",
      "source_name": "인벤",
      "summary_ko": "진 각성 업데이트에서 기존 스킬의 연계감, 피격 이펙트 개선, 최상위 각성기의 3단 빌드업(준비-연타-마무리 폭발) 리듬을 소개한다.",
      "game_apply_ko": "후반 등급에서 두 번 터지는 이펙트의 뒷부분이 허접해 보이지 않도록 '1차 선행 타격(작고 빠름) -> 2차 본 피니시(크고 묵직함)' 강약 역전 구조를 적용.",
      "verified_fact": "",
      "tags": [
        "빌드업리듬",
        "강약설계",
        "진각성"
      ],
      "id": "VFX-122"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "로스트아크 공식 리샤의 편지 - 핵심 전투 시스템 트라이포드 가이드",
      "url": "https://m-lostark.game.onstove.com/News/GMNote/Views/12?page=4&searchtype=0&searchtext=",
      "format": "공식 개발노트",
      "lang": "KO",
      "source_name": "스마일게이트 로스트아크",
      "summary_ko": "스킬 레벨 4/7/10마다 1/2/3티어 트라이포드를 선택해 스킬의 속성(화염/냉기/번개), 형태(단일->광역/다중 투사체), 잔류 장판으로 완전히 변형시키는 시스템을 공식 해설한다.",
      "game_apply_ko": "우리 게임의 등급별 체감 변화표(C 단일 -> B 투사체/범위 -> A 2연파동/디버프 -> S 코어색/지속장판 -> SS 다중분기 -> EX 금주)는 트라이포드식 구조 변형의 정석.",
      "verified_fact": "원작 확인: 스킬 레벨 4/7/10 도달 시 1/2/3티어 트라이포드가 해금되며 속성 전환, 범위/형태 변경, 특수 메커니즘 추가를 선택 가능.",
      "tags": [
        "로스트아크",
        "트라이포드",
        "형태변형"
      ],
      "id": "VFX-123"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "Final Fantasy Wiki - Magic Tier System (Fire -> Fira -> Firaga -> Firaja)",
      "url": "https://finalfantasy.fandom.com/wiki/Magic_tier_system",
      "format": "게임 위키",
      "lang": "EN",
      "source_name": "Fandom Wiki",
      "summary_ko": "JRPG 마법 업그레이드 표현의 원형인 파이널 판타지 4단계 계층(Fire 단발 불씨 -> Fira 화염 기둥/폭발 -> Firaga 거대 화염구 폭발 -> Firaja 대재앙 연쇄 폭발)을 정리했다.",
      "game_apply_ko": "단순 크기 배수가 아니라 1단계(구체) -> 2단계(링/폭발) -> 3단계(기둥/구체폭발) -> 4단계(대지/공간 붕괴)로 '물리 현상 자체'를 승격시키는 고전 황금 공식.",
      "verified_fact": "원작 확인: -ra(2단), -ga(3단), -ja(4단) 접미사 체계로 단일 소형 화염에서 광역 대폭발 및 연쇄 재앙 연출로 단계별 승격.",
      "tags": [
        "FinalFantasy",
        "Fire-Firaja",
        "현상승격"
      ],
      "id": "VFX-124"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "Final Fantasy Wiki - Firaja (최종 4단계 화염 마법 연출 계보)",
      "url": "https://finalfantasy.fandom.com/wiki/Firaja",
      "format": "게임 위키",
      "lang": "EN",
      "source_name": "Fandom Wiki",
      "summary_ko": "FF12, FFT, 킹덤하츠 등에서 최고위 화염 마법 Firaja가 어떤 거대 구체/용암 균열/연쇄 폭발로 하위 마법과 격차를 두는지 계보를 정리했다.",
      "game_apply_ko": "EX 등급 파이어볼의 '태양 코어 + 지면 용암 균열 + 다중 여진 폭발' 피니시 콘셉트 원천.",
      "verified_fact": "",
      "tags": [
        "Firaja",
        "최종마법",
        "용암균열"
      ],
      "id": "VFX-125"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "Final Fantasy VII Rebirth Wiki - Firaga (현대 ARPG 3단계 마법 연출)",
      "url": "https://finalfantasy7rebirth.wiki.fextralife.com/Firaga",
      "format": "게임 위키",
      "lang": "EN",
      "source_name": "Fextralife",
      "summary_ko": "현대 액션 RPG로 재해석된 FF7 리버스의 Fire/Fira/Firaga가 시전 시간, 추적성, 폭발 반경, 충격파 단계에서 어떻게 차등을 두는지 보여준다.",
      "game_apply_ko": "상위 마법일수록 '시전 준비 마법진의 웅장함'과 '폭발 후 남는 열기/연기 여운'이 함께 길어지는 연출 균형 참고.",
      "verified_fact": "",
      "tags": [
        "FF7Rebirth",
        "Firaga",
        "충격파"
      ],
      "id": "VFX-126"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "Genshin Impact Wiki - Elemental Burst (4성 vs 5성 궁극기 연출 위계)",
      "url": "https://genshin-impact.fandom.com/wiki/Elemental_Burst",
      "format": "게임 위키",
      "lang": "EN",
      "source_name": "Fandom Wiki",
      "summary_ko": "원신에서 4성 캐릭터(실시간 필드 내 깔끔한 원소 이펙트)와 5성 캐릭터(전용 카메라/연출 + 압도적 상징 이펙트) 간 등급별 시각 격차를 만드는 설계를 정리한다.",
      "game_apply_ko": "C~S 등급은 실시간 빠른 템포 유지, 최상위 EX 등급만 짧은 화면 암전+전용 대형 마법진 전개로 '5성 궁극기급' 특별함을 부여.",
      "verified_fact": "원작 확인: 4성은 인게임 실시간 연출만 수행, 5성은 전용 클로즈업 컷인 연출과 함께 대형 원소 폭발 이펙트를 발동.",
      "tags": [
        "원신",
        "원소폭발",
        "4성vs5성위계"
      ],
      "id": "VFX-127"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "Genshin Impact Reddit - 4성 vs 5성 원소폭발 연출 차이 커뮤니티 분석",
      "url": "https://www.reddit.com/r/Genshin_Impact/comments/msuzdz/elemebtal_burst_animations_for_4_star_characters/",
      "format": "유저 분석",
      "lang": "EN",
      "source_name": "Reddit",
      "summary_ko": "유저들이 컷신 유무와 이펙트 체류 시간만으로 4성과 5성의 등급 차이를 즉각 체감하면서도, 반복 전투에서 피로감을 느끼는 지점을 토론한다.",
      "game_apply_ko": "자동 사냥 반복 빈도가 높은 키우기 RPG에서는 풀스크린 컷신 대신 0.3초 이내의 '경량 시그니처 마법진+코어 변색'으로 피로 없이 5성 감각 구현.",
      "verified_fact": "",
      "tags": [
        "반복전투피로",
        "경량궁극기",
        "원신"
      ],
      "id": "VFX-128"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "League of Legends - Kai'Sa 스킬 진화 메커니즘 (Wiki / Liquipedia)",
      "url": "https://liquipedia.net/leagueoflegends/Kai%27Sa",
      "format": "게임 위키",
      "lang": "EN",
      "source_name": "Liquipedia",
      "summary_ko": "카이사(Kai'Sa)가 경기 중 스탯 임계치에 도달하면 Q(미사일 수 6발->12발), W(강화 폭발), E(은신 오라)가 영구 진화하며 VFX와 실루엣이 즉시 격상되는 대표 사례다.",
      "game_apply_ko": "단순 데미지 증가가 아니라 '발사체 수 증가 + 궤적 보강 + 착탄 2차 폭발'로 즉각 눈으로 보이는 인게임 진화 모델.",
      "verified_fact": "원작 확인: 공격력/주문력/공격속도 임계치 달성 시 기본 스킬 Q/W/E가 개별 진화하며 미사일 수 증가(6->12발) 등 시각/기능 업그레이드.",
      "tags": [
        "LoL",
        "카이사",
        "투사체진화"
      ],
      "id": "VFX-129"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "Syndra Visual Effect Update Comparison (SkinSpotlights 비교 영상)",
      "url": "https://www.youtube.com/watch?v=2YJslhV4oOo",
      "format": "VFX 비교 영상",
      "lang": "EN",
      "source_name": "SkinSpotlights",
      "summary_ko": "마법사 챔피언 신드라(Syndra)의 구버전 vs 리메이크 VFX와 스킨 티어별 어둠 구체, 바닥 균열, 파동 이펙트의 퀄리티 상승 포인트를 나란히 비교한다.",
      "game_apply_ko": "구체 마법이 '그냥 떠다니는 동그라미'가 되지 않으려면 내부 소용돌이, 외곽 오라 링, 지면 그림자/반사광이 필수임을 시각적으로 증명.",
      "verified_fact": "",
      "tags": [
        "신드라",
        "구체디테일",
        "VFX리메이크"
      ],
      "id": "VFX-130"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "All Viktor Skins VFX Update & This Epic Skin Is Better Than Legendary",
      "url": "https://www.youtube.com/watch?v=KKj4PUQbOPs",
      "format": "티어 비교 분석",
      "lang": "EN",
      "source_name": "YouTube / exoLL",
      "summary_ko": "LoL의 에픽(1350 RP) vs 레전더리(1820 RP) 스킨 VFX의 차이를 비교하며, 유저들이 '고등급'이라 느끼는 핵심 요인이 모델 크기보다 '고유한 실루엣, 변형 모션, 잔여 지면 데칼'임을 밝힌다.",
      "game_apply_ko": "S -> SS -> EX 등급에서 크기만 키우면 오히려 저퀄리티로 보인다는 사용자 피드백과 완벽히 일치! '고유 문양 + 모션 변형 + 지면 잔류'로 승부.",
      "verified_fact": "",
      "tags": [
        "스킨티어",
        "에픽vs레전더리",
        "지면데칼"
      ],
      "id": "VFX-131"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "Diablo IV (Maxroll) - Skill Trees & Sorcerer Class Overview",
      "url": "https://maxroll.gg/d4/getting-started/skill-trees",
      "format": "시스템 가이드",
      "lang": "EN",
      "source_name": "Maxroll.gg",
      "summary_ko": "디아블로4 원소술사(Sorcerer)의 6단계 클러스터(Basic -> Core -> Defensive -> Conjuration -> Mastery -> Ultimate)와 랭크 상승/강화 분기 구조를 정리한다.",
      "game_apply_ko": "초급 화염탄(Basic) -> 화염구(Core) -> 유성(Mastery) -> 지옥불(Ultimate)로 이어지는 원소술사 마법 위계 서사를 6등급 진화에 매핑.",
      "verified_fact": "원작 확인: 기본(Basic) -> 핵심(Core) -> 방어/구현/숙련 -> 궁극기(Ultimate) 6클러스터 및 스킬별 강화(Enhancement)+2택 업그레이드 분기.",
      "tags": [
        "디아블로4",
        "원소술사",
        "스킬클러스터"
      ],
      "id": "VFX-132"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "Diablo IV (Maxroll) - Meteor & Blizzard Sorcerer Endgame VFX 구조",
      "url": "https://maxroll.gg/d4/build-guides/meteor-sorcerer-guide",
      "format": "빌드 가이드",
      "lang": "EN",
      "source_name": "Maxroll.gg",
      "summary_ko": "엔드게임 메테오/블리자드 빌드가 단발 마법에서 다중 낙하(Multi-drop)와 지속 화염/빙결 장판 중첩으로 화면을 지배하는 메커니즘을 보여준다.",
      "game_apply_ko": "파이어볼/프로스트 SS~EX 단계에서 단일 착탄 이후 다중 보조 낙하와 지속 장판 중첩으로 이어지는 상위 마법 판타지 레퍼런스.",
      "verified_fact": "",
      "tags": [
        "메테오",
        "블리자드",
        "다중낙하"
      ],
      "id": "VFX-133"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "Path of Exile Wiki - Support Gems (스킬 변형 메커니즘)",
      "url": "https://www.poewiki.net/wiki/Support_gem",
      "format": "게임 위키",
      "lang": "EN",
      "source_name": "PoE Wiki",
      "summary_ko": "단일 파이어볼 액티브 젬에 다중 투사체(GMP), 연쇄(Chain), 분기(Fork), 주문 메아리(Spell Echo), 범위 증가(AoE) 보조 젬을 꽂아 시각/기능을 조합 진화시키는 ARPG 최고봉 시스템이다.",
      "game_apply_ko": "우리 게임 등급 업그레이드 시 추가할 수 있는 '5대 시각 변형 축'(개수/연쇄/분기/2연파동/장판)의 완벽한 분류 체계.",
      "verified_fact": "원작 확인: 액티브 스킬 젬에 다중 투사체, 분기, 연쇄, 광역 확대 등 보조 젬을 연결해 투사체 수와 폭발 패턴을 실시간 변형.",
      "tags": [
        "PathOfExile",
        "보조젬",
        "5대변형축"
      ],
      "id": "VFX-134"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "Path of Exile 공식 샵 - Alternate Skill Effects (스킬 MTX 테마 변형)",
      "url": "https://www.pathofexile.com/shop/category/alternate-skill-effects",
      "format": "공식 카탈로그",
      "lang": "EN",
      "source_name": "Grinding Gear Games",
      "summary_ko": "동일한 파이어볼/번개/빙결 스킬을 용(Dragon), 성운(Celestial), 흑염(Stygian), 황금(Solaris) 테마로 재해석한 수백 종의 상용 스킬 VFX 카탈로그다.",
      "game_apply_ko": "EX(신화) 등급에서 단순 원색 화염을 넘어 '성운/태양/신화 금빛' 테마로 격을 올릴 때 색상 팔레트와 상징 모티프 영감 원천.",
      "verified_fact": "",
      "tags": [
        "PoE_MTX",
        "테마변형",
        "성운황금"
      ],
      "id": "VFX-135"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "Clash Royale Wiki - Card Evolution & Star Levels (카드 진화 & 스타 레벨)",
      "url": "https://clashroyale.fandom.com/wiki/Card_Evolution",
      "format": "게임 위키",
      "lang": "EN",
      "source_name": "Fandom Wiki",
      "summary_ko": "슈퍼셀 클래시 로얄의 2가지 업그레이드 표현: ① Card Evolution(보라색 진화 오라 + 게임 판도를 바꾸는 2차 효과) ② Star Levels(스탯 불변, 황금 틴트/스폰 반짝임으로만 고급감 부여).",
      "game_apply_ko": "우리 게임의 S/SS(기능+오라 진화)와 EX(황금/신화 금빛 마감 + 전용 소환 이펙트)를 구분하는 모바일 액션 게임 최고 수준의 시각 피드백 사례.",
      "verified_fact": "원작 확인: Card Evolution은 주기 도달 시 보라색 진화 상태와 특수 효과 발동, Star Levels는 최대 3단계 황금 외형/등장 이펙트 부여.",
      "tags": [
        "클래시로얄",
        "카드진화",
        "황금스타레벨"
      ],
      "id": "VFX-136"
    },
    {
      "category": "08-mmo-arpg-moba-jrpg-tiers",
      "pillar": "upgrade",
      "title": "Brawl Stars - Hypercharge 시각/기능 증폭 시스템 (Brawldle / Fandom)",
      "url": "https://www.brawldle.gg/hypercharge",
      "format": "게임 DB",
      "lang": "EN",
      "source_name": "Brawldle",
      "summary_ko": "브롤스타즈의 하이퍼차지(Hypercharge) 발동 시 보라색 불꽃 오라가 캐릭터를 감싸고 기존 궁극기에 거대화, 잔류 장판, 추가 투사체 같은 2차 진화 효과가 붙는 연출을 정리했다.",
      "game_apply_ko": "모바일 2D 탑뷰/쿼터뷰 화면에서 '시전자 오라 점화 + 기존 스킬의 명확한 2차 변이(예: 폭탄 후 장판 생성)'만으로 최고조의 업그레이드 쾌감을 주는 공식.",
      "verified_fact": "원작 확인: 파워 11 해금, 발동 시 보라색 화염 오라+스탯 버프와 함께 궁극기에 범위 확대/장판/추가 효과 등 고유 증폭 VFX 적용.",
      "tags": [
        "브롤스타즈",
        "하이퍼차지",
        "시전자오라"
      ],
      "id": "VFX-137"
    }
  ]
};
