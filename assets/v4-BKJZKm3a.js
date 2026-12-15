var qt=Object.defineProperty;var jt=(e,a,t)=>a in e?qt(e,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[a]=t;var q=(e,a,t)=>jt(e,typeof a!="symbol"?a+"":a,t);import"./hero-paperdoll-D_eejG-V.js";import{c as Et,a as ve,R as Dt,b as Nt,C as le,s as Ht,d as Gt,p as lt,e as Ft,f as At,g as _t,H as Ce}from"./renderer-Y7WvSECj.js";const Ue=["초입","중기","후기","극성","원만"],Ot="daemaebeopsa-v5-reboot-v3",ke=["ancient","mythic","legend","epic","rare","common"],j={common:{label:"일반",soulDecompose:5,soulExchangeCost:0,shardScale:1,color:"#6ee7b7"},rare:{label:"레어",soulDecompose:12,soulExchangeCost:0,shardScale:1,color:"#38bdf8"},epic:{label:"에픽",soulDecompose:30,soulExchangeCost:40,shardScale:.85,color:"#c084fc"},legend:{label:"전설",soulDecompose:80,soulExchangeCost:120,shardScale:.7,color:"#fbbf24"},mythic:{label:"신화",soulDecompose:200,soulExchangeCost:350,shardScale:.55,color:"#fb7185"},ancient:{label:"고대",soulDecompose:450,soulExchangeCost:700,shardScale:.45,color:"#fde047"}},Wt={1:1,2:2,3:4,4:6,5:4,6:6,7:8,8:10,9:12,10:10,11:14,12:18,13:22,14:26},re=[0,20,60,150,350,800,1800,4e3,8500,15e3],_={1:60,10:500,30:1400},Ke={1:70,10:600};function Ut(e){return e==="ancient"?7:e==="mythic"?5:e==="legend"?4:e==="epic"?2:1}function Kt(e){return e%10===0?80:e%5===0?40:0}const rt=[{common:.84,rare:.16,epic:0,legend:0,mythic:0,ancient:0},{common:.7,rare:.26,epic:.04,legend:0,mythic:0,ancient:0},{common:.58,rare:.32,epic:.1,legend:0,mythic:0,ancient:0},{common:.48,rare:.34,epic:.16,legend:.02,mythic:0,ancient:0},{common:.4,rare:.34,epic:.2,legend:.055,mythic:.005,ancient:0},{common:.34,rare:.33,epic:.23,legend:.088,mythic:.012,ancient:0},{common:.28,rare:.31,epic:.25,legend:.13,mythic:.028,ancient:.002},{common:.23,rare:.28,epic:.26,legend:.17,mythic:.052,ancient:.008},{common:.18,rare:.25,epic:.26,legend:.21,mythic:.082,ancient:.018},{common:.14,rare:.22,epic:.25,legend:.24,mythic:.115,ancient:.035}],ce=[{id:"intro",index:0,name:"입문",startStage:1,endStage:90,hpMult:1,goldMult:1,unlockCircle:1,weakCombo:"any",weakLabel:"균형 (전 콤보 유효)",tint:"rgba(0,0,0,0)"},{id:"adept",index:1,name:"숙련",startStage:91,endStage:180,hpMult:1.6,goldMult:1.55,unlockCircle:5,weakCombo:"melt",weakLabel:"융해 약점 (+35%)",tint:"rgba(20,50,120,0.16)"},{id:"hero",index:2,name:"영웅",startStage:181,endStage:270,hpMult:2.6,goldMult:2.35,unlockCircle:6,weakCombo:"storm",weakLabel:"뇌전폭풍 약점 (+35%)",tint:"rgba(70,25,130,0.18)"},{id:"legend",index:3,name:"전설",startStage:271,endStage:360,hpMult:4.4,goldMult:3.6,unlockCircle:7,weakCombo:"overload",weakLabel:"마력과부하 약점 (+35%)",tint:"rgba(130,35,30,0.18)"},{id:"mythic",index:4,name:"신화",startStage:361,endStage:450,hpMult:7.5,goldMult:5.5,unlockCircle:8,weakCombo:"any",weakLabel:"복합 원소 증폭 (+25%)",tint:"rgba(120,85,10,0.18)"},{id:"chaos",index:5,name:"혼돈",startStage:451,endStage:540,hpMult:13,goldMult:8.5,unlockCircle:9,weakCombo:"any",weakLabel:"혼돈 극한 (+40% 콤보)",tint:"rgba(145,15,65,0.22)"}];function T(e,a,t,s,o,r,d){return[{star:1,evolvedName:e,mult:Number(r.toFixed(2)),note:"기본 시전 단계"},{star:2,evolvedName:a,mult:Number((r+d).toFixed(2)),note:"피해·범위 강화"},{star:3,evolvedName:t,mult:Number((r+d*2.3).toFixed(2)),note:"중간 진화 · 연쇄 효과"},{star:4,evolvedName:s,mult:Number((r+d*3.9).toFixed(2)),note:"고위 증폭 · 콤보 강화"},{star:5,evolvedName:o,mult:Number((r+d*6).toFixed(2)),note:"황금 ★5 완성 · 초월 개방"}]}const w=[{id:"akashic",name:"아카식 제네시스",rarity:"ancient",elem:"arcane",role:"창세초월",cd:10.5,aoe:12,img:"fusion-lab/compare/rank-ring.webp",unlockCircle:9,ownedPerStar:120,desc:"서고 Lv.7+에서 극악 확률로 깨어나는 고대 금주. 차원의 고리를 열어 전장 전체를 재창조합니다.",tiers:T("아카식 제네시스","차원의 서약","창세의 서고","시공 붕괴","태초의 아카식",16.5,4.2)},{id:"eternal_nova",name:"이터널 이클립스",rarity:"ancient",elem:"fire",role:"태양일식",cd:9.8,aoe:12,img:"fusion-lab/compare/soul.webp",unlockCircle:9,ownedPerStar:115,desc:"태양과 심연이 겹치는 고대 마법. 빙결 대상에게 융해 초신성을 터뜨립니다.",tiers:T("이터널 이클립스","홍염 일식","성좌 소멸","태양신 강림","영원의 일식",15.8,4)},{id:"solar",name:"솔라 노바",rarity:"mythic",elem:"fire",role:"전장지배",cd:9,aoe:10,img:"fusion-lab/compare/solar.webp",unlockCircle:5,ownedPerStar:75,desc:"전장 전체를 태양으로 덮어 빙결 적에게 초대형 융해 폭발을 일으키는 신화 마법.",tiers:[{star:1,evolvedName:"솔라 노바",mult:11.5,note:"전장 전체 1,150% 화염 낙하"},{star:2,evolvedName:"솔라 플레어",mult:14.5,note:"화상 부여 · 피해 +26%"},{star:3,evolvedName:"태양 강림",mult:18.5,note:"중간 진화 · 화염 기둥 3연쇄"},{star:4,evolvedName:"아포칼립스 선",mult:24,note:"치명 피해 +40%"},{star:5,evolvedName:"창세의 태양신",mult:32,note:"황금 ★5 완성 · 2연속 초신성"}]},{id:"zero",name:"절대영도",rarity:"mythic",elem:"ice",role:"전장빙결",cd:8.5,aoe:10,img:"fusion-lab/img/spell-frost.webp",unlockCircle:5,ownedPerStar:70,desc:"전장 모든 적을 빙결시켜 화염 마법과의 융해 콤보를 상시 발동시키는 신화 빙결술.",tiers:T("절대영도","빙하 시대","영원의 겨울","시간 동결","아카식 제로",10.5,3.2)},{id:"zeus_wrath",name:"제우스의 천벌",rarity:"mythic",elem:"lightning",role:"초감전",cd:8.2,aoe:9,img:"fusion-lab/compare/thunderstorm.webp",unlockCircle:6,ownedPerStar:68,desc:"하늘을 가르는 신화급 천둥 폭풍. 모든 적을 감전시켜 뇌전 폭풍을 극대화합니다.",tiers:T("제우스의 천벌","뇌신 강림","천둥의 심판","신역 뇌옥","창공의 주신",10.8,3.1)},{id:"void_tempest",name:"공허 폭풍",rarity:"mythic",elem:"wind",role:"차원돌풍",cd:7.8,aoe:10,img:"fusion-lab/compare/haste.webp",unlockCircle:6,ownedPerStar:66,desc:"감전된 적을 차원 폭풍으로 찢어발겨 뇌전 폭풍 콤보를 연쇄 발동하는 신화 바람술.",tiers:T("공허 폭풍","차원 태풍","허공 절단","성운 회오리","공허의 지배자",10.2,3)},{id:"comet",name:"메테오 코멧",rarity:"legend",elem:"fire",role:"초광역",cd:7.5,aoe:7,img:"fusion-lab/compare/comet.webp",unlockCircle:4,ownedPerStar:36,desc:"거대 성운 운석을 투하해 광역 화상과 폭발 피해를 주는 전설 마법.",tiers:[{star:1,evolvedName:"메테오 코멧",mult:5.4,note:"중형 운석 2발 + 화상"},{star:2,evolvedName:"트윈 코멧",mult:7.2,note:"폭발 반경 +25%"},{star:3,evolvedName:"메테오 샤워",mult:9.8,note:"중간 진화 · 운석 5발 연쇄"},{star:4,evolvedName:"스타폴",mult:13,note:"성운 중력장 집결"},{star:5,evolvedName:"스타폴 아포칼립스",mult:17.5,note:"황금 ★5 완성 · 초대형 행성 낙하"}]},{id:"dragon",name:"드래곤 브레스",rarity:"legend",elem:"fire",role:"보스극딜",cd:6,aoe:4,img:"fusion-lab/compare/dragon.webp",unlockCircle:4,ownedPerStar:32,desc:"화염룡의 숨결을 전방에 집중 분사하는 보스전 특화 전설 마법.",tiers:T("파이어 브레스","플레임 스트림","인페르노 브레스","드래곤 로드","진홍룡의 포효",4.6,2)},{id:"glacier_lance",name:"빙하의 창",rarity:"legend",elem:"ice",role:"관통빙결",cd:5.8,aoe:5,img:"fusion-lab/compare/ice-shard.webp",unlockCircle:4,ownedPerStar:30,desc:"거대 빙결 창을 투창해 전방 적들을 관통·빙결시키는 전설 마법.",tiers:T("빙하의 창","서리 관통창","빙룡의 창","설원 심판","극한의 빙창",4.8,1.9)},{id:"star_judgment",name:"성좌의 심판",rarity:"legend",elem:"arcane",role:"과부하극딜",cd:6.4,aoe:6,img:"fusion-lab/img/spell-star.webp",unlockCircle:5,ownedPerStar:34,desc:"화상 상태의 적에게 별빛 광선을 내리꽂아 마력 과부하(쿨감)를 극대화합니다.",tiers:T("성좌의 심판","성운 광선","천체 낙인","은하 폭발","성좌의 왕관",5,2)},{id:"frost",name:"프로스트 링",rarity:"epic",elem:"ice",role:"빙결시너지",cd:4.5,aoe:5,img:"fusion-lab/img/spell-frost.webp",unlockCircle:2,ownedPerStar:18,desc:"주변 적을 빙결시켜 화염 마법 시전 시 [융해 폭발 1.5배]를 열어주는 핵심 에픽 마법.",tiers:T("프로스트 링","아이스 노바","프로즌 웨이브","글래시어 버스트","블리자드 엠페러",2.6,1)},{id:"arcane",name:"아케인 빔",rarity:"epic",elem:"arcane",role:"쿨감과부하",cd:4,aoe:3,img:"fusion-lab/compare/beam.webp",unlockCircle:2,ownedPerStar:16,desc:"화상 대상 명중 시 [마력 과부하]를 일으켜 모든 마법 쿨타임을 0.4초 단축합니다.",tiers:T("아케인 빔","프리즘 레이저","아스트랄 빔","보이드 캐논","차원 붕괴광",2.4,.95)},{id:"flame_nova",name:"플레임 노바",rarity:"epic",elem:"fire",role:"화염파동",cd:4.4,aoe:6,img:"fusion-lab/img/spell-blast.webp",unlockCircle:2,ownedPerStar:17,desc:"주변 전방위에 화염 고리를 터뜨려 다수 몬스터에게 화상을 입힙니다.",tiers:T("플레임 노바","화염 폭파","이그니션 링","홍련 폭발","불사조 파동",2.5,.95)},{id:"thorn_prison",name:"가시 덩굴 감옥",rarity:"epic",elem:"wind",role:"속박광역",cd:4.8,aoe:5,img:"fusion-lab/compare/thorns.webp",unlockCircle:3,ownedPerStar:16,desc:"날카로운 마력 가시 돌풍으로 적을 속박하고 뇌전 콤보를 유발합니다.",tiers:T("가시 감옥","폭풍 덩굴","칼날 숲","태풍 가시진","세계수의 심판",2.45,.9)},{id:"meteor_stone",name:"마력 운석탄",rarity:"epic",elem:"arcane",role:"충격파",cd:4.6,aoe:4,img:"fusion-lab/compare/stone.webp",unlockCircle:3,ownedPerStar:15,desc:"응축된 마력 암석을 투하해 보스에게 묵직한 단일·범위 충격을 줍니다.",tiers:T("마력 운석탄","중력 암석","성석 낙하","행성 파편","거신석 붕괴",2.55,.92)},{id:"chain",name:"체인 라이트닝",rarity:"rare",elem:"lightning",role:"감전연쇄",cd:3.2,aoe:4,img:"fusion-lab/img/spell-lightning.webp",unlockCircle:1,ownedPerStar:10,desc:"적 4명에게 연쇄 감전을 부여해 바람 마법과 [뇌전 폭풍]을 완성하는 레어 마법.",tiers:T("스파크 체인","체인 라이트닝","볼트 아크","라이트닝 스톰","뇌신의 심판",1.75,.6)},{id:"tornado",name:"토네이도",rarity:"rare",elem:"wind",role:"광역콤보",cd:3.6,aoe:5,img:"fusion-lab/img/spell-whirl.webp",unlockCircle:1,ownedPerStar:9,desc:"감전 상태 적에게 적중 시 [뇌전 폭풍 1.35배]를 폭발시키는 레어 광역기.",tiers:T("윈드 컷","토네이도","트윈 사이클론","허리케인 랩소디","천공 대폭풍",1.65,.58)},{id:"firebolt",name:"파이어 볼트",rarity:"rare",elem:"fire",role:"고속연사",cd:2.2,aoe:2,img:"fusion-lab/compare/firebolt.webp",unlockCircle:1,ownedPerStar:9,desc:"빠른 주기로 화염 화살을 연사해 안정적으로 화상을 유지하는 레어 마법.",tiers:T("파이어 볼트","더블 볼트","플레임 애로우","화염 연사포","불꽃 유성탄",1.55,.52)},{id:"ice_shard",name:"아이스 샤드",rarity:"rare",elem:"ice",role:"속공빙결",cd:2.6,aoe:3,img:"fusion-lab/img/spell-frost.webp",unlockCircle:1,ownedPerStar:9,desc:"날카로운 얼음 파편을 3발 발사해 빠르게 빙결 상태를 부여합니다.",tiers:T("아이스 샤드","프로스트 엣지","빙결 난사","수정 파편폭풍","빙하 칼날비",1.6,.54)},{id:"mana_heal",name:"마력 재생의 빛",rarity:"rare",elem:"arcane",role:"증폭보조",cd:5,aoe:3,img:"fusion-lab/compare/heal.webp",unlockCircle:1,ownedPerStar:11,desc:"마력을 순환시켜 주변 적에게 신성 피해를 주고 마력 과부하를 돕습니다.",tiers:T("재생의 빛","성광 파동","마력 축복","성역 광휘","대현자의 은총",1.5,.52)},{id:"fireball",name:"파이어볼",rarity:"common",elem:"fire",role:"주력화염",cd:2,aoe:2,img:"fusion-lab/img/spell-fireball.webp",unlockCircle:1,ownedPerStar:5,desc:"초반 최우선 ★5 완성 추천 마법! 빙결 적에게 [융해 폭발 1.5배]를 터뜨립니다.",tiers:[{star:1,evolvedName:"파이어볼",mult:1.25,note:"단일 화염구 + 화상"},{star:2,evolvedName:"그레이트 파이어볼",mult:1.65,note:"폭발 반경 +25%"},{star:3,evolvedName:"이그니스 버스트",mult:2.15,note:"중간 진화 · 2연발 화염구"},{star:4,evolvedName:"블레이즈 오어",mult:2.8,note:"화염 회오리 잔류"},{star:5,evolvedName:"인페르노 메테오",mult:3.6,note:"황금 ★5 완성 · 3연발 유성"}]},{id:"orb",name:"마력탄",rarity:"common",elem:"arcane",role:"기본속사",cd:1.6,aoe:1,img:"fusion-lab/img/spell-orb.webp",unlockCircle:1,ownedPerStar:5,desc:"빠른 속사 기본기. 화상 적 명중 시 [마력 과부하]로 쿨타임을 줄여줍니다.",tiers:T("마력탄","트윈 마력탄","비전 산탄","호밍 아케인","성좌 마력포",1.05,.34)},{id:"scroll_slash",name:"바람의 서",rarity:"common",elem:"wind",role:"고속칼날",cd:2.1,aoe:2,img:"fusion-lab/img/spell-scroll.webp",unlockCircle:1,ownedPerStar:5,desc:"마법 스크롤에서 바람 칼날을 날려 감전 적에게 뇌전 폭풍을 일으킵니다.",tiers:T("바람의 서","질풍 스크롤","쌍풍 칼날","폭풍 장서","천풍 비전서",1.15,.36)},{id:"shield",name:"마력 수호막",rarity:"common",elem:"arcane",role:"반사충격",cd:3.8,aoe:3,img:"fusion-lab/img/spell-shield.webp",unlockCircle:1,ownedPerStar:6,desc:"주변 적을 밀치며 광역 피해를 주는 마력 결계. 보유 효과 효율이 뛰어납니다.",tiers:T("마력 수호막","비전 방벽","성광 결계","천사의 장막","절대 결계",1.2,.36)}],P=[{circle:1,title:"견습 마법사",slots:2,archiveName:"마법 입문자",bonusMult:1,stageBand:[1,10],reqStage:1,reqStatLv:1,reqResLv:0,reqSeals:0,reqHighSpells:{minRarity:"common",count:1},robeName:"견습 블루 로브",examinerName:"입학 마력 허수아비",unlockSummary:"기본 2슬롯 · 자동 사냥 시작"},{circle:2,title:"수습 마법사",slots:3,archiveName:"3슬롯 개방",bonusMult:1.85,stageBand:[11,25],reqStage:10,reqStatLv:60,reqResLv:2,reqSeals:0,reqHighSpells:{minRarity:"rare",count:1},robeName:"학도 네이비 로브",examinerName:"숲의 수호 골렘",unlockSummary:"3슬롯 · 30초 각성 피버 · 마력 ×1.85"},{circle:3,title:"정식 마법사",slots:3,archiveName:"지팡이·원소숙련",bonusMult:3.4,stageBand:[26,55],reqStage:25,reqStatLv:150,reqResLv:6,reqSeals:0,reqHighSpells:{minRarity:"epic",count:1},robeName:"비전 퍼플 로브",examinerName:"폭풍의 시험관",unlockSummary:"지팡이 축 · 원소 숙련 · 마력 ×3.4"},{circle:4,title:"숙련 마도사",slots:4,archiveName:"4슬롯 개방",bonusMult:6.8,stageBand:[56,110],reqStage:50,reqStatLv:300,reqResLv:12,reqSeals:0,reqHighSpells:{minRarity:"epic",count:2},robeName:"성좌 골드 로브",examinerName:"서리 결계사",unlockSummary:"4슬롯 · 100Lv 초월 스탯 · 마력 ×6.8"},{circle:5,title:"대마도사 후보",slots:4,archiveName:"정령·숙련난이도",bonusMult:15,stageBand:[111,190],reqStage:90,reqStatLv:500,reqResLv:20,reqSeals:0,reqHighSpells:{minRarity:"legend",count:1},robeName:"홍염 전공 로브",examinerName:"홍련의 마도사",unlockSummary:"정령 사역마 4슬롯 · 숙련 난이도"},{circle:6,title:"상급 대마도사",slots:5,archiveName:"각인·적성★6~10",bonusMult:38,stageBand:[191,290],reqStage:150,reqStatLv:750,reqResLv:35,reqSeals:3,reqHighSpells:{minRarity:"legend",count:2},robeName:"아스트랄 망토",examinerName:"공허의 감시자",unlockSummary:"5슬롯 · 마법 각인 · 적성★6~10"},{circle:7,title:"마탑 장로",slots:5,archiveName:"성좌판·전설난이도",bonusMult:110,stageBand:[291,410],reqStage:240,reqStatLv:1050,reqResLv:55,reqSeals:10,reqHighSpells:{minRarity:"mythic",count:1},robeName:"마탑주 예복",examinerName:"유성 시험관 아크리치",unlockSummary:"성좌판 개방 · 전설 난이도 · 오버킬"},{circle:8,title:"현자",slots:6,archiveName:"6슬롯 완성",bonusMult:360,stageBand:[411,500],reqStage:360,reqStatLv:1450,reqResLv:80,reqSeals:22,reqHighSpells:{minRarity:"mythic",count:2},robeName:"성현의 백의",examinerName:"시간의 수문장",unlockSummary:"6슬롯 완성 · 신화 난이도"},{circle:9,title:"태초의 대마법사",slots:6,archiveName:"신성✦11~15·혼돈",bonusMult:1200,stageBand:[501,540],reqStage:460,reqStatLv:2e3,reqResLv:115,reqSeals:40,reqHighSpells:{minRarity:"ancient",count:1},robeName:"아카식 신화 로브",examinerName:"대현자의 환영",unlockSummary:"신성 ✦11~15 · 혼돈·무한심연 완성"}],Se=[{id:"cast_spd",track:"basic",name:"고속 영창 기초",maxLv:30,baseCostRp:20,durationSec:30,unlockCircle:1,effectPerLv:8,desc:"모든 마법 시전 속도 +8%/Lv (연구 전용)",img:"fusion-lab/img/spell-orb.webp"},{id:"mana_amp",track:"basic",name:"마력 회로 증폭",maxLv:40,baseCostRp:25,durationSec:45,unlockCircle:1,effectPerLv:10,desc:"모든 마법 피해 +10%/Lv",img:"fusion-lab/img/mage-book.webp"},{id:"gold_flow",track:"basic",name:"마나 연금술",maxLv:40,baseCostRp:30,durationSec:50,unlockCircle:2,effectPerLv:12,desc:"처치 및 방치 골드 +12%/Lv",img:"fusion-lab/img/spell-scroll.webp"},{id:"melt_amp",track:"elem",name:"융해 폭발 극대화",maxLv:30,baseCostRp:50,durationSec:90,unlockCircle:3,effectPerLv:10,desc:"빙결+화염 콤보 추가 피해 +10%/Lv",img:"fusion-lab/img/spell-fireball.webp"},{id:"storm_amp",track:"elem",name:"뇌전 폭풍 증폭",maxLv:30,baseCostRp:55,durationSec:95,unlockCircle:4,effectPerLv:10,desc:"감전+바람 콤보 추가 피해 +10%/Lv",img:"fusion-lab/img/spell-lightning.webp"},{id:"dbl_cast",track:"high",name:"이중 영창 (Double)",maxLv:25,baseCostRp:80,durationSec:180,unlockCircle:5,effectPerLv:4,desc:"마법 시전 시 2연발 확률 +4%/Lv",img:"fusion-lab/img/spell-star.webp"},{id:"own_amp",track:"high",name:"아카식 보유 효과 증폭",maxLv:30,baseCostRp:110,durationSec:240,unlockCircle:6,effectPerLv:15,desc:"전체 보유 효과 효율 +15%/Lv",img:"fusion-lab/compare/comet.webp"},{id:"seal_eff",track:"high",name:"고위 금주 · 성좌 공명",maxLv:30,baseCostRp:160,durationSec:420,unlockCircle:9,effectPerLv:18,desc:"성좌판 및 지팡이·정령 총합 +18%/Lv",img:"fusion-lab/compare/rank-ring.webp"}],Vt=["atk","hp","crit","critDmg","goldGain"],H={atk:{name:"마력",short:"마력",ico:"⚡",baseCost:18,growth:1.068,step:2,color:"#fb923c",unlockCircle:1,unit:""},hp:{name:"체력",short:"체력",ico:"♥",baseCost:16,growth:1.066,step:14,color:"#4ade80",unlockCircle:1,unit:""},crit:{name:"치명타",short:"치명타",ico:"🎯",baseCost:30,growth:1.085,step:.5,color:"#fde047",unlockCircle:1,unit:"%"},critDmg:{name:"치명피해",short:"치피",ico:"💥",baseCost:34,growth:1.082,step:4,color:"#fb7185",unlockCircle:1,unit:"%"},goldGain:{name:"골드획득",short:"골드",ico:"🪙",baseCost:24,growth:1.078,step:5,color:"#fbbf24",unlockCircle:1,unit:"%"},mag:{name:"보조마력",short:"마력",ico:"✦",baseCost:25,growth:1.105,step:7,color:"#c084fc",unlockCircle:99,unit:""},speed:{name:"시전속도",short:"속도",ico:"💨",baseCost:45,growth:1.135,step:.02,color:"#38bdf8",unlockCircle:99,unit:"×"},elemMastery:{name:"원소 숙련",short:"원소",ico:"❄",baseCost:400,growth:1.125,step:4,color:"#2dd4bf",unlockCircle:99,unit:"%"},bossDmg:{name:"보스 추가피해",short:"보스",ico:"⚔",baseCost:1200,growth:1.125,step:5,color:"#fb7185",unlockCircle:99,unit:"%"},overkillAmp:{name:"오버킬 폭발",short:"폭발",ico:"🔥",baseCost:3500,growth:1.13,step:3,color:"#f59e0b",unlockCircle:99,unit:"%"}},fe=[{id:"oak",name:"참나무 지팡이",rarity:"common",eqMultPct:18,castBonusPct:2,ownedPerLvPct:5,spriteIdx:0,desc:"견습 마법사의 첫 지팡이"},{id:"sapphire",name:"청옥 스태프",rarity:"rare",eqMultPct:35,castBonusPct:4,ownedPerLvPct:10,spriteIdx:1,desc:"마력 전도율이 높은 청옥 지팡이"},{id:"amethyst",name:"자수정 로드",rarity:"rare",eqMultPct:48,castBonusPct:5,ownedPerLvPct:12,spriteIdx:2,desc:"원소 증폭에 특화된 마도구"},{id:"astral",name:"성좌 완드",rarity:"epic",eqMultPct:85,castBonusPct:8,ownedPerLvPct:22,spriteIdx:3,desc:"별빛이 깃든 상급 지팡이"},{id:"phoenix",name:"불사조의 깃털창",rarity:"legend",eqMultPct:155,castBonusPct:12,ownedPerLvPct:42,spriteIdx:4,desc:"화염·융해 폭발을 극대화하는 전설 지팡이"},{id:"glacier",name:"빙하의 셉터",rarity:"legend",eqMultPct:165,castBonusPct:13,ownedPerLvPct:45,spriteIdx:5,desc:"전장 빙결과 보스 피해를 높이는 전설 셉터"},{id:"sage_orb",name:"현자의 보주",rarity:"mythic",eqMultPct:310,castBonusPct:18,ownedPerLvPct:85,spriteIdx:8,desc:"모든 마법 계수를 폭증시키는 신화 마도구"},{id:"akashic_s",name:"아카식 성유물",rarity:"ancient",eqMultPct:580,castBonusPct:25,ownedPerLvPct:150,spriteIdx:9,desc:"태초의 서고에 봉인된 고대 성유물"}],te=[{id:"f_ember",name:"불꽃이",rarity:"rare",elem:"fire",dmgMult:.75,intervalSec:2.2,ownedPct:14,color:"#fb923c",img:"fusion-lab/compare/firebolt.webp",desc:"주기적으로 불씨를 날려 화상을 부여합니다"},{id:"f_frost",name:"서리령",rarity:"rare",elem:"ice",dmgMult:.78,intervalSec:2.4,ownedPct:15,color:"#38bdf8",img:"fusion-lab/compare/ice-shard.webp",desc:"적에게 서리 결정을 발사해 빙결을 유지합니다"},{id:"f_volt",name:"번개새",rarity:"epic",elem:"lightning",dmgMult:1.15,intervalSec:2,ownedPct:28,color:"#fde047",img:"fusion-lab/img/spell-lightning.webp",desc:"고속 전격으로 적을 감전시켜 뇌전폭풍을 돕습니다"},{id:"f_sylph",name:"바람 요정",rarity:"epic",elem:"wind",dmgMult:1.2,intervalSec:2.1,ownedPct:30,color:"#4ade80",img:"fusion-lab/img/spell-whirl.webp",desc:"감전된 적에게 돌풍을 날려 콤보를 자동 촉발합니다"},{id:"f_star",name:"별빛 아기룡",rarity:"legend",elem:"arcane",dmgMult:1.85,intervalSec:1.8,ownedPct:55,color:"#c084fc",img:"fusion-lab/compare/familiar.webp",desc:"화상 적에게 별빛탄을 쏘아 마력 과부하를 돕습니다"},{id:"f_cosmos",name:"아카식 정령왕",rarity:"mythic",elem:"arcane",dmgMult:3.1,intervalSec:1.5,ownedPct:110,color:"#fb7185",img:"fusion-lab/compare/solar.webp",desc:"최상위 정령왕. 모든 원소 콤보와 마력을 증폭합니다"}],Ve={atkPct:{label:"공격력",baseMax:120},magPct:{label:"마력",baseMax:120},bossPct:{label:"보스 추가피해",baseMax:150},comboPct:{label:"원소 콤보 피해",baseMax:90},goldPct:{label:"획득 골드",baseMax:100},critDmgPct:{label:"치명타 피해",baseMax:140}},ye={C:{mult:.2,weight:40,color:"#94a3b8"},B:{mult:.38,weight:30,color:"#38bdf8"},A:{mult:.6,weight:18,color:"#c084fc"},S:{mult:.82,weight:9,color:"#fbbf24"},SS:{mult:1,weight:3,color:"#fb7185"}},Pe=[{id:"c_aries",name:"백양좌 · 투지",maxLv:20,baseEssence:40,baseSeals:1,effectPerLv:18,effectKind:"allDmg",desc:"전체 공격력·마력 +18%/Lv (곱연산)",color:"#fb923c"},{id:"c_gemini",name:"쌍둥이좌 · 공명",maxLv:20,baseEssence:45,baseSeals:1,effectPerLv:15,effectKind:"combo",desc:"모든 원소 콤보 피해 +15%/Lv",color:"#38bdf8"},{id:"c_leo",name:"사자좌 · 왕관",maxLv:20,baseEssence:50,baseSeals:2,effectPerLv:20,effectKind:"boss",desc:"보스·주간 레이드 피해 +20%/Lv",color:"#fbbf24"},{id:"c_libra",name:"천칭좌 · 풍요",maxLv:20,baseEssence:35,baseSeals:1,effectPerLv:20,effectKind:"gold",desc:"처치·방치 골드 +20%/Lv",color:"#4ade80"},{id:"c_scorpio",name:"전갈좌 · 과잉",maxLv:15,baseEssence:55,baseSeals:2,effectPerLv:10,effectKind:"overkill",desc:"오버킬 보너스 골드 +10%/Lv",color:"#fb7185"},{id:"c_crown",name:"북극성 · 아카식",maxLv:15,baseEssence:75,baseSeals:3,effectPerLv:25,effectKind:"ownedAmp",desc:"전체 보유 효과 효율 +25%/Lv",color:"#c084fc"}],Re=[{title:"마력 Lv.3 달성",desc:"하단 마력 카드로 공격력 강화",rewardGems:60,targetTab:"grow",spotlight:"buy-atk",check:e=>({cur:e.stats.atk,max:3})},{title:"체력 Lv.3 달성",desc:"보스전을 대비해 체력 강화",rewardGems:60,targetTab:"grow",spotlight:"buy-hp",check:e=>({cur:e.stats.hp,max:3})},{title:"골드 획득 Lv.1 강화",desc:"사냥 골드 수급량 상승",rewardGems:60,targetTab:"grow",spotlight:null,check:e=>({cur:e.stats.goldGain,max:1})},{title:"상점 무료 1회 소환",desc:"좌측 상점에서 마법 소환",rewardGems:80,targetTab:"summon",spotlight:"summon-1",check:e=>({cur:e.metrics.summons,max:1})},{title:"마법 장착 또는 진화",desc:"좌측 마법서에서 편성·진화",rewardGems:80,targetTab:"book",spotlight:"book-equip",check:e=>({cur:e.metrics.bookActions+e.metrics.evolutions,max:1})},{title:"1-1 보스 돌파",desc:"클리어 시 빙결 마법 확정!",rewardGems:100,rewardSpellId:"ice_shard",targetTab:"grow",spotlight:"field-boss",check:e=>({cur:Math.max(0,e.highestStage-1),max:1})},{title:"던전 즉시 소탕 1회",desc:"우측 던전에서 1탭 소탕",rewardGems:100,targetTab:"dungeon",spotlight:"dungeon-sweep",check:e=>({cur:e.dungeonBest.gold-1+(e.dungeonBest.shards-1)+(e.dungeonBest.rp-1),max:1})},{title:"마법 10회 소환 달성",desc:"첫 10연차 · 청옥 스태프 외형!",rewardGems:120,rewardWardrobe:{part:"staff",idx:1,label:"청옥 스태프"},targetTab:"summon",spotlight:"summon-10",check:e=>({cur:e.totalSummons,max:10})},{title:"마법서 연구 Lv.1",desc:"마법 탭에서 고속 영창 연구",rewardGems:120,targetTab:"research",spotlight:"research-1",check:e=>({cur:ie(e),max:1})},{title:"1-5 중간 보스 돌파",desc:"돌파 시 학도 네이비 로브!",rewardGems:150,rewardWardrobe:{part:"robe",idx:1,label:"학도 네이비 로브"},targetTab:"grow",spotlight:null,check:e=>({cur:e.highestStage,max:5})},{title:"마력 Lv.25 마일스톤",desc:"25Lv ×1.25 증폭 체험",rewardGems:180,targetTab:"grow",spotlight:null,check:e=>({cur:Math.max(e.stats.atk,e.stats.mag),max:25})},{title:"2서클 초급 마법사 승급",desc:"우측 승급에서 2서클 도전!",rewardGems:250,rewardWardrobe:{part:"robe",idx:2,label:"비전 퍼플 로브"},targetTab:"circle",spotlight:null,check:e=>({cur:e.circle,max:2})}];function ae(e,a,t){return e.unlockedWardrobe||(e.unlockedWardrobe={robe:[0],face:[0],staff:[0]}),e.unlockedWardrobe[a].includes(t)?!1:(e.unlockedWardrobe[a].push(t),!0)}function Xe(e,a,t,s){var o,r;return s<=e.circle?!0:!!((r=(o=e.unlockedWardrobe)==null?void 0:o[a])!=null&&r.includes(t))}function Xt(e){const a=Re[e.guideIndex];if(!a)return{ok:!1,rewardGems:0};const t=a.check(e);if(t.cur<t.max)return{ok:!1,rewardGems:0};e.gems+=a.rewardGems;let s;if(a.rewardSpellId&&e.spells[a.rewardSpellId]){const r=e.spells[a.rewardSpellId];r.owned?r.shards+=2:(r.owned=!0,r.stars=1,r.lv=1),s=a.rewardSpellId;const d=A(e.circle);for(const i of["hunt","boss"])if(!e.decks[i].includes(a.rewardSpellId)){const c=e.decks[i].findIndex((g,p)=>p<d&&!g);c>=0&&(e.decks[i][c]=a.rewardSpellId)}}let o;return a.rewardWardrobe&&(ae(e,a.rewardWardrobe.part,a.rewardWardrobe.idx),o=a.rewardWardrobe),e.guideIndex+=1,{ok:!0,step:a,rewardGems:a.rewardGems,grantedSpellId:s,grantedWardrobe:o}}const se=[{day:1,title:"보석 150",sub:"환영 선물",gems:150},{day:2,title:"입장권 3 + 40RP",sub:"던전·연구 지원",tickets:3,rp:40},{day:3,title:"자수정 로드 외형",sub:"지팡이 + 💎150",gems:150,wardrobe:{part:"staff",idx:2,label:"자수정 로드"},highlight:!0},{day:4,title:"보석 250 + 영혼석",sub:"영혼석 15개",gems:250,soulStones:15},{day:5,title:"프로스트 링",sub:"에픽 빙결 + 💎200",gems:200,spellId:"frost",highlight:!0},{day:6,title:"성좌 골드 로브",sub:"로브 + 💎300",gems:300,wardrobe:{part:"robe",idx:3,label:"성좌 골드 로브"},highlight:!0},{day:7,title:"메테오 코멧",sub:"전설 확정 + 💎500",gems:500,spellId:"comet",highlight:!0}];function ut(e,a=Date.now()){return(e.attendanceDays??0)>=se.length?!1:e.attendanceLastDay!==U(a)}function Jt(e,a=Date.now()){if((e.attendanceDays??0)>=se.length)return{ok:!1,message:"7일 출석 보상을 모두 수령했습니다!"};const t=U(a);if(e.attendanceLastDay===t)return{ok:!1,message:"오늘의 출석 보상을 이미 받았습니다 (내일 0시 초기화)"};const s=se[e.attendanceDays??0];if(!s)return{ok:!1,message:"출석 보상을 찾을 수 없습니다"};if(s.gems&&(e.gems+=s.gems),s.tickets&&(e.tickets+=s.tickets),s.rp&&(e.rp+=s.rp),s.soulStones&&(e.soulStones+=s.soulStones),s.spellId&&e.spells[s.spellId]){const o=e.spells[s.spellId];o.owned?o.shards+=2:(o.owned=!0,o.stars=1,o.lv=1)}return s.wardrobe&&ae(e,s.wardrobe.part,s.wardrobe.idx),e.attendanceDays=(e.attendanceDays??0)+1,e.attendanceLastDay=t,{ok:!0,def:s}}function E(e,a){return a==="summon"?e.grimoireOpens>=1||e.metrics.summons>0||e.highestStage>=2||e.guideIndex>=3:a==="book"?e.grimoireOpens>=1||e.metrics.evolutions>0||e.metrics.bookActions>0||e.highestStage>=2||e.guideIndex>=4:a==="dungeon"?e.highestStage>=2||e.grimoireOpens>=2||e.tickets<3||e.dungeonBest.gold+e.dungeonBest.shards+e.dungeonBest.rp>3||e.guideIndex>=6:a==="research"?e.rp>=25||ie(e)>0||!!e.activeResearch||e.highestStage>=2||e.guideIndex>=8:a==="grow"?e.highestStage>=3||e.grimoireOpens>=3||e.circle>=2||e.guideIndex>=7:e.highestStage>=3||e.grimoireOpens>=3||e.totalSummons>=10||e.circle>1||e.guideIndex>=9}function Yt(e,a=Math.random){if(e.grimoireCharge<100&&!e.fieldDropReady)return{ok:!1,rpGain:0,gemGain:0,unlockedTabs:!1};const t=e.grimoireOpens===0;e.grimoireCharge=0,e.fieldDropReady=!1,e.grimoireOpens+=1,e.totalSummons+=1,e.metrics.summons+=1;let s=w.find(p=>p.id==="chain")??w[0];if(!t||e.spells[s.id].owned){const p=kt(e.circle,e.totalSummons),m=a();let b=0,f="common";for(const $ of["ancient","mythic","legend","epic","rare","common"])if(b+=p[$],m<=b){f=$;break}const v=w.filter($=>$.rarity===f);s=v[Math.floor(a()*v.length)]??w[0]}const o=e.spells[s.id],r=!o.owned,d=xe(e.circle);r?(o.owned=!0,o.stars=1,o.lv=1):o.stars>=d?e.soulStones+=j[s.rarity].soulDecompose:o.shards+=1;const i=A(e.circle);for(const p of["hunt","boss"])if(!e.decks[p].includes(s.id)){const m=e.decks[p].findIndex((b,f)=>f<i&&!b);m>=0&&(e.decks[p][m]=s.id)}const c=t?20:15,g=t?80:40;return e.rp+=c,e.gems+=g,{ok:!0,spellId:s.id,spellName:s.name,rarity:s.rarity,isNew:r,rpGain:c,gemGain:g,unlockedTabs:t}}function U(e=Date.now()){return new Date(e+9*36e5).toISOString().slice(0,10)}function mt(e=Date.now()){const a=new Date(e+324e5),t=new Date(Date.UTC(a.getUTCFullYear(),0,1)),s=Math.floor((a.getTime()-t.getTime())/864e5),o=Math.ceil((s+t.getUTCDay()+1)/7);return`${a.getUTCFullYear()}-W${String(o).padStart(2,"0")}`}function Me(e=Date.now()){const a={};for(const c of w)a[c.id]={owned:!1,stars:0,shards:0,lv:0};a.fireball={owned:!0,stars:1,shards:0,lv:1},a.orb={owned:!0,stars:1,shards:0,lv:1};const t={};for(const c of Se)t[c.id]=0;const s={};for(const c of fe)s[c.id]={owned:!1,lv:0,shards:0};s.oak={owned:!0,lv:1,shards:0};const o={};for(const c of te)o[c.id]={owned:!1,lv:0,shards:0};const r={};for(const c of Pe)r[c.id]=0;const d=[{stat:"atkPct",grade:"C",value:18,locked:!1},{stat:"magPct",grade:"C",value:18,locked:!1},{stat:"bossPct",grade:"C",value:22,locked:!1},{stat:"comboPct",grade:"C",value:14,locked:!1},{stat:"goldPct",grade:"C",value:16,locked:!1}],i=U(e);return{version:3,lastSavedAt:e,stage:1,highestStage:1,stageKills:0,farmingBossWall:!1,circle:1,circlePhase:1,huntStyle:"swarm",gold:0,gems:100,rp:10,soulStones:0,pityCount:0,totalSummons:0,gearSummons:0,freeSummonDay:"",tickets:3,ticketDay:i,dungeonBest:{gold:1,shards:1,rp:1},weeklyKey:mt(e),weeklyRaidLeft:3,weeklyRaidBest:1,starEssence:0,ascendSeals:0,stats:{atk:1,mag:0,hp:1,crit:0,critDmg:0,goldGain:0,speed:0,elemMastery:0,bossDmg:0,overkillAmp:0},spells:a,preset:"hunt",decks:{hunt:["fireball","orb",null,null,null,null],boss:["fireball","orb",null,null,null,null]},researchLevels:t,activeResearch:null,staffs:s,equippedStaffId:"oak",familiars:o,equippedFamiliars:[null,null,null,null],engravings:d,constellations:r,feverUntil:0,grimoireCharge:70,grimoireOpens:0,fieldDropReady:!1,bossRecords:{},guideIndex:0,unlockedWardrobe:{robe:[0],face:[0],staff:[0]},attendanceDays:0,attendanceLastDay:"",metrics:{upgrades:0,kills:0,summons:0,evolutions:0,bookActions:0,combos:0,overkills:0},wardrobe:{robe:0,face:0,staff:0}}}function Qt(e,a=Date.now()){var d,i,c;const t=Me(a);if(!e||typeof e!="object")return t;const s={...t,...e,version:3,farmingBossWall:!!e.farmingBossWall,stats:{...t.stats,...e.stats??{}},dungeonBest:{...t.dungeonBest,...e.dungeonBest??{}},spells:{...t.spells,...e.spells??{}},researchLevels:{...t.researchLevels,...e.researchLevels??{}},staffs:{...t.staffs,...e.staffs??{}},familiars:{...t.familiars,...e.familiars??{}},constellations:{...t.constellations,...e.constellations??{}},metrics:{...t.metrics,...e.metrics??{}},wardrobe:{...t.wardrobe,...e.wardrobe??{}},engravings:Array.isArray(e.engravings)&&e.engravings.length===5?e.engravings:t.engravings,equippedFamiliars:Array.isArray(e.equippedFamiliars)&&e.equippedFamiliars.length===4?e.equippedFamiliars:t.equippedFamiliars,unlockedWardrobe:{robe:Array.isArray((d=e.unlockedWardrobe)==null?void 0:d.robe)?[...new Set([0,...e.unlockedWardrobe.robe])]:[0],face:Array.isArray((i=e.unlockedWardrobe)==null?void 0:i.face)?[...new Set([0,...e.unlockedWardrobe.face])]:[0],staff:Array.isArray((c=e.unlockedWardrobe)==null?void 0:c.staff)?[...new Set([0,...e.unlockedWardrobe.staff])]:[0]},attendanceDays:Math.max(0,Math.min(se.length,e.attendanceDays??0)),attendanceLastDay:typeof e.attendanceLastDay=="string"?e.attendanceLastDay:""};s.totalSummons<s.metrics.summons&&(s.totalSummons=s.metrics.summons),s.circle=Math.min(9,Math.max(1,s.circle)),s.circlePhase=Math.min(5,Math.max(1,s.circlePhase||1)),["march","swarm","pursuit","patrol","lure"].includes(s.huntStyle)||(s.huntStyle="swarm");const o=U(a);s.ticketDay!==o&&(s.tickets=3,s.ticketDay=o);const r=mt(a);return s.weeklyKey!==r&&(s.weeklyRaidLeft=3,s.weeklyKey=r),s}function V(e){let a=1;for(let r=0;r<re.length;r++)e>=re[r]&&(a=r+1);const t=re[a-1],s=a<re.length?re[a]:null,o=s===null?100:Math.min(100,Math.round((e-t)/(s-t)*100));return{lv:a,curInLv:e-t,nextReq:s,pct:o}}const Zt={1:100,2:250,3:450,4:700,5:1e3,6:1400,7:1900,8:2500,9:Number.POSITIVE_INFINITY};function W(e,a){const t=Math.max(1,Math.min(9,Math.floor(e))),s=Zt[t]??Number.POSITIVE_INFINITY;return a==="crit"?Math.min(s,184):s}function xe(e){return e>=9?15:e>=6?10:5}function Be(e,a){const t=Wt[a]??99;return a<=4&&(e==="common"||e==="rare")?t:Math.max(1,Math.round(t*j[e].shardScale))}function et(e){return e>=11?{tier:"divine",displayStars:e-10,label:`신성 ✦${e-10}`,color:"#fde047",symbol:"✦"}:e>=6?{tier:"crimson",displayStars:e-5,label:`적성 ★${e-5}`,color:"#fb7185",symbol:"★"}:{tier:"golden",displayStars:Math.max(0,e),label:`황금 ★${Math.max(0,e)}`,color:"#fde047",symbol:"★"}}function J(e){for(let a=ce.length-1;a>=0;a--)if(e>=ce[a].startStage)return ce[a];return ce[0]}function bt(e){return e<=10?18:e<=30?24:30}function Le(e){const a=Math.max(1,e);if(a<=15)return Math.round(115*1.24**(a-1));const t=115*1.24**14;if(a<=90){const d=Math.min(9,Math.floor((a-1)/10)+1);return Math.round(t*1.155**(a-15)*1.05**Math.max(0,d-2))}const s=J(a),o=t*1.155**75*1.05**7,r=a>540?1.13**(a-540):1;return Math.round(o*1.115**Math.min(450,a-90)*s.hpMult*r)}function ea(e){const a=e%10===0?18:e%5===0?14:10;return Math.round(Le(e)*a)}function Je(e){const a=Math.max(1,e),t=a<=90?22*1.145**(a-1):22*1.145**89*1.105**(a-90)*J(a).hpMult*.45;return Math.round(t)}function ht(e){const a=P[Math.min(P.length-1,Math.max(0,e-1))],t=Math.max(10,a.reqStage);return Math.round(Le(t)*48)}function ta(e){const a=P[Math.min(P.length-1,Math.max(0,e-1))];return Math.round(Je(Math.max(10,a.reqStage))*1.35)}function Y(e){const a=(160+e.stats.hp*H.hp.step)*tt(e.stats.hp),t=1+(e.circle-1)*.65+(e.circlePhase-1)*.08;return Math.round(a*t)}function Ge(e){return Math.max(2,Math.round(Y(e)*.035))}function ne(e,a){return e.circle<6?0:e.engravings.reduce((t,s)=>t+(s.stat===a?s.value:0),0)}function oe(e,a){if(e.circle<7)return 0;const t=1+(e.researchLevels.seal_eff??0)*.18;let s=0;for(const o of Pe)o.effectKind===a&&(s+=(e.constellations[o.id]??0)*o.effectPerLv);return Math.round(s*t)}function xt(e){return 1+(e.stats.goldGain??0)*(H.goldGain.step/100)}function X(e,a=e.stage){const t=Math.max(1,a),s=xt(e),o=1+(e.researchLevels.gold_flow??0)*.12,r=1+ne(e,"goldPct")/100,d=1+oe(e,"gold")/100,i=Date.now()<e.feverUntil?2:1,c=t<=15?12*1.19**(t-1):t<=90?12*1.19**14*1.135**(t-15):12*1.19**14*1.135**75*1.105**(t-90)*J(t).goldMult;return Math.round(c*s*o*r*d*i)}function ue(e,a){const t=H[e];return Math.round(t.baseCost*t.growth**a)}function tt(e){return 1.25**Math.floor(e/25)*1.6**Math.floor(e/100)}function ie(e){return Object.values(e.researchLevels).reduce((a,t)=>a+t,0)}function at(e){if(e.circle<3)return{eqPct:0,ownedPct:0,castPct:0};let a=0,t=0,s=0;for(const r of fe){const d=e.staffs[r.id];d!=null&&d.owned&&(a+=r.ownedPerLvPct*Math.max(1,d.lv),e.equippedStaffId===r.id&&(t=Math.round(r.eqMultPct*(1+(d.lv-1)*.25)),s=r.castBonusPct))}const o=1+(e.researchLevels.seal_eff??0)*.18;return{eqPct:Math.round(t*o),ownedPct:Math.round(a*o),castPct:s}}function vt(e){if(e.circle<5)return 0;let a=0;for(const s of te){const o=e.familiars[s.id];o!=null&&o.owned&&(a+=s.ownedPct*Math.max(1,o.lv))}const t=1+(e.researchLevels.seal_eff??0)*.18;return Math.round(a*t)}function aa(e){let a=0;for(const s of w){const o=e.spells[s.id];if(!(o!=null&&o.owned)||o.stars<=0)continue;const r=o.stars>=11?3:o.stars>=6?1.8:1;a+=s.ownedPerStar*o.stars*r}const t=1+(e.researchLevels.own_amp??0)*.15+oe(e,"ownedAmp")/100;return Math.round(a*t)}function sa(e){return P[Math.min(P.length-1,Math.max(0,e-1))].bonusMult}function yt(e){return 1.12**Math.max(0,Math.min(5,e)-1)}function wt(e,a){const t=P[Math.min(P.length-1,Math.max(0,e-1))],[s,o]=t.stageBand,d=(Math.min(5,Math.max(2,a+1))-1)/4;return Math.max(s,Math.round(s+(o-s)*d))}function na(e,a=Date.now()){if(e.circlePhase>=5)return{ok:!1,message:"이미 원만(5단계)에 도달했습니다! 대승급 시험에 도전하세요",newPhase:5,rewardGems:0};const t=wt(e.circle,e.circlePhase);if(e.highestStage<t)return{ok:!1,message:`스테이지 ${t} 돌파가 필요합니다`,newPhase:e.circlePhase,rewardGems:0};e.circlePhase+=1;const s=60+e.circle*15;return e.gems+=s,e.feverUntil=Math.max(e.feverUntil,a+1e4),{ok:!0,newPhase:e.circlePhase,rewardGems:s}}function A(e){return P[Math.min(P.length-1,Math.max(0,e-1))].slots}function de(e){const a=(24+e.stats.atk*H.atk.step)*tt(e.stats.atk)*(1+(ne(e,"atkPct")+ne(e,"magPct"))/100),t=sa(e.circle)*yt(e.circlePhase),s=1+aa(e)/100,o=1+(e.researchLevels.mana_amp??0)*.1,r=1+Math.min(9,e.circle)*.04,d=at(e),i=1+(d.eqPct+d.ownedPct)/100,c=1+vt(e)/100,g=1+oe(e,"allDmg")/100;return a*t*s*o*r*i*c*g}function $t(e){const a=e.circle>=5?e.stats.bossDmg*(H.bossDmg.step/100):0,t=ne(e,"bossPct")/100,s=oe(e,"boss")/100;return 1+a+t+s}function Te(e){return Math.min(1,.08+e.stats.crit*(H.crit.step/100))}function Ie(e){return 1.5+(e.stats.critDmg??0)*(H.critDmg.step/100)+ne(e,"critDmgPct")/100}function ct(e,a=Date.now(),t=!1){const s=de(e),o=1+Te(e)*(Ie(e)-1),r=st(e,a),d=t?"boss":e.preset,i=e.decks[d],c=A(e.circle);let g=0;const p=new Set;for(let v=0;v<c;v++){const $=i[v];if(!$)continue;const k=w.find(R=>R.id===$),z=e.spells[$];k&&(z!=null&&z.owned)&&(g+=me(k,z)/k.cd,p.add(k.elem))}let m=1;p.has("fire")&&p.has("ice")&&(m+=.18),p.has("lightning")&&p.has("wind")&&(m+=.15),p.has("fire")&&p.has("arcane")&&(m+=.1);const b=Math.max(1,.72+g*1.15),f=t?$t(e):1;return s*o*r*b*m*f}function st(e,a=Date.now()){const t=1+(e.researchLevels.cast_spd??0)*.08,s=1+at(e).castPct/100,o=a<e.feverUntil?2:1;return t*s*o}function me(e,a){const t=Math.min(e.tiers.length-1,Math.max(0,a.stars-1)),s=e.tiers[t].mult,o=a.stars>5?1.28**(a.stars-5):1;return s*o*(1+Math.max(0,a.lv-1)*.04)}function oa(e,a){const t=Math.min(e.tiers.length-1,Math.max(0,a.stars-1)),s=e.tiers[t].evolvedName;return a.stars>=11?`✦신성 ${s}`:a.stars>=6?`★적성 ${s}`:s}function D(e){const a=de(e),t=1+Te(e)*(Ie(e)-1),s=st(e,0),o=e.decks[e.preset],r=A(e.circle);let d=0;for(let g=0;g<r;g++){const p=o[g];if(!p)continue;const m=w.find(f=>f.id===p),b=e.spells[p];m&&(b!=null&&b.owned)&&(d+=me(m,b)/m.cd)}const i=Math.max(1,.8+d*1.4),c=1+($t(e)-1)*.35;return Math.round(a*t*s*i*c*4.2)}function ia(e,a,t){const s=H[a];if(e.circle<s.unlockCircle)return{ok:!1,levels:0,spent:0,hitMilestone:!1,hitSuperMilestone:!1,capped:!1};const o=W(e.circle,a),r=Math.max(0,o-e.stats[a]);if(r<=0)return{ok:!1,levels:0,spent:0,hitMilestone:!1,hitSuperMilestone:!1,capped:!0};let d=0,i=0;const c=Math.floor(e.stats[a]/25),g=Math.floor(e.stats[a]/100),p=Math.min(r,t==="MAX"?200:t);for(;d<p;){const f=ue(a,e.stats[a]+d);if(i+f>e.gold)break;i+=f,d++}if(d===0)return{ok:!1,levels:0,spent:0,hitMilestone:!1,hitSuperMilestone:!1,capped:!1};e.gold-=i,e.stats[a]+=d,e.metrics.upgrades+=d;const m=Math.floor(e.stats[a]/25),b=Math.floor(e.stats[a]/100);return{ok:!0,levels:d,spent:i,hitMilestone:m>c,hitSuperMilestone:b>g,capped:e.stats[a]>=o}}function la(e,a,t,s,o){let r=null,d=1,i=0;const c=(e.circle>=3?e.stats.elemMastery*.04:0)+ne(e,"comboPct")/100+oe(e,"combo")/100;if(a==="fire"&&o.frozen?(r="melt",d=1.5+(e.researchLevels.melt_amp??0)*.1+c):a==="wind"&&o.shocked?(r="storm",d=1.35+(e.researchLevels.storm_amp??0)*.1+c):a==="arcane"&&o.burned&&(r="overload",d=1.15+c*.5,i=.4),r&&e.stage>90){const b=J(e.stage);b.weakCombo===r?d*=1.35:b.index>=4&&(d*=1.25)}const g=Math.round(t*d),p=s>0&&g>=s*2,m=(e.circle>=7?e.stats.overkillAmp*.03:0)+oe(e,"overkill")/100;return{damage:g,combo:r,comboBonusMult:d,cooldownTrimSec:i,overkill:p,bonusGoldMult:p?1.2+m:1,spawnDelayFactor:p?.7:1}}function qe(e){return rt[Math.min(rt.length-1,Math.max(0,e-1))]}function kt(e,a=0){const t=V(a).lv;return qe(t)}function ra(e,a,t=Math.random,s=Date.now()){const o=U(s),r=a===1&&e.freeSummonDay!==o,d=r?0:_[a];if(e.gems<d)return{ok:!1,message:`보석이 부족합니다 (${d} 보석 필요)`,items:[],rpGain:0,leveledUp:!1};e.gems-=d,r&&(e.freeSummonDay=o);const i=V(e.totalSummons).lv,c=qe(i),g=xe(e.circle),p=[];for(let f=0;f<a;f++){e.pityCount++,e.totalSummons++;let v="common";if(e.pityCount>=100){e.pityCount=0;const L=V(e.totalSummons).lv;v=L>=7?"ancient":L>=5?"mythic":L>=4?"legend":L>=2?"epic":"rare"}else{const L=t();let y=0;for(const B of ke)if(y+=c[B],L<y){v=B;break}}let $=w.filter(L=>L.rarity===v);$.length===0&&($=w.filter(L=>L.rarity==="common"));const k=$[Math.floor(t()*$.length)]??w[w.length-1],z=e.spells[k.id];let R=!1,S=0;z.owned?z.stars>=g?(S=j[k.rarity].soulDecompose,e.soulStones+=S):z.shards+=1:(z.owned=!0,z.stars=1,z.lv=1,R=!0),p.push({spellId:k.id,rarity:k.rarity,isNew:R,soulGain:S})}const m=a*10;e.rp+=m,e.metrics.summons+=a;const b=V(e.totalSummons).lv;return{ok:!0,items:p,rpGain:m,leveledUp:b>i}}function ca(e,a,t=Math.random){if(e.circle<2&&e.totalSummons<20)return{ok:!1,message:"마법 서고 Lv.2 또는 2서클 달성 시 열립니다",items:[]};const s=Ke[a];if(e.gems<s)return{ok:!1,message:`보석이 부족합니다 (${s} 보석 필요)`,items:[]};e.gems-=s;const o=V(e.gearSummons).lv,r=qe(o),d=[];for(let i=0;i<a;i++){e.gearSummons++;const c=t();let g=0,p="common";for(const b of ke)if(g+=r[b],c<g){p=b;break}if(e.circle>=5&&t()<.42){let b=te.filter(k=>k.rarity===p);b.length===0&&(b=te);const f=b[Math.floor(t()*b.length)],v=e.familiars[f.id];let $=!1;if(v.owned)v.shards+=1,v.shards>=v.lv*2&&(v.shards-=v.lv*2,v.lv+=1);else{v.owned=!0,v.lv=1,$=!0;const k=e.equippedFamiliars.indexOf(null);k>=0&&(e.equippedFamiliars[k]=f.id)}d.push({kind:"familiar",id:f.id,name:f.name,rarity:f.rarity,isNew:$})}else{let b=fe.filter(k=>k.rarity===p);b.length===0&&(b=fe);const f=b[Math.floor(t()*b.length)],v=e.staffs[f.id];let $=!1;v.owned?(v.shards+=1,v.shards>=v.lv*2&&(v.shards-=v.lv*2,v.lv+=1)):(v.owned=!0,v.lv=1,$=!0),d.push({kind:"staff",id:f.id,name:f.name,rarity:f.rarity,isNew:$})}}return{ok:!0,items:d}}function da(e,a=Math.random){if(e.circle<6)return{ok:!1,message:"6서클 승급 후 마법 각인이 해금됩니다",costGold:0};const t=e.engravings.filter(i=>i.locked).length;if(t>=5)return{ok:!1,message:"최소 1줄 이상 잠금 해제해야 합니다",costGold:0};const s=Math.round(X(e,e.highestStage)*(15+t*18));if(e.gold<s)return{ok:!1,message:"골드가 부족합니다",costGold:s};e.gold-=s;const o=Object.keys(Ve),r=["C","B","A","S","SS"],d=r.reduce((i,c)=>i+ye[c].weight,0);for(const i of e.engravings){if(i.locked)continue;let c=a()*d,g="C";for(const f of r)if(c-=ye[f].weight,c<=0){g=f;break}const p=o[Math.floor(a()*o.length)],m=Ve[p],b=ye[g].mult;i.stat=p,i.grade=g,i.value=Math.max(5,Math.round(m.baseMax*b*(.85+a()*.15)))}return{ok:!0,costGold:s}}function pa(e){if(e.weeklyRaidLeft<=0)return{ok:!1,message:"이번 주 레이드 횟수를 모두 소진했습니다 (월요일 초기화)",essenceGain:0,sealGain:0};e.weeklyRaidLeft-=1;const a=e.weeklyRaidBest,t=35+a*12+e.circle*5,s=1+Math.floor((a+e.circle)/6);return e.starEssence+=t,e.ascendSeals+=s,e.weeklyRaidBest=Math.min(50,a+1),{ok:!0,essenceGain:t,sealGain:s}}function ga(e,a){if(e.circle<7)return{ok:!1,message:"7서클 달성 시 성좌판이 해금됩니다",newLv:0};const t=Pe.find(d=>d.id===a);if(!t)return{ok:!1,message:"별자리를 찾을 수 없습니다",newLv:0};const s=e.constellations[a]??0;if(s>=t.maxLv)return{ok:!1,message:"최대 성좌 레벨입니다",newLv:s};const o=Math.round(t.baseEssence*(1+s*.4)),r=t.baseSeals+Math.floor(s/4);return e.starEssence<o?{ok:!1,message:`성좌 정수 부족 (${o} 필요)`,newLv:s}:e.ascendSeals<r?{ok:!1,message:`초월 인장 부족 (${r} 필요)`,newLv:s}:(e.starEssence-=o,e.ascendSeals-=r,e.constellations[a]=s+1,{ok:!0,newLv:s+1})}function Q(e,a=1,t="common"){const s=xe(a);if(!e.owned||e.stars>=s)return!1;const o=Be(t,e.stars);return e.shards>=o}function St(e,a){const t=w.find(d=>d.id===a),s=e.spells[a];if(!t||!s||!Q(s,e.circle,t.rarity))return{ok:!1,fromStar:(s==null?void 0:s.stars)??0,toStar:(s==null?void 0:s.stars)??0};const o=s.stars,r=Be(t.rarity,o);return s.shards-=r,s.stars+=1,s.lv+=5,e.metrics.evolutions+=1,{ok:!0,fromStar:o,toStar:s.stars}}function fa(e){const a=[];for(const t of w){const s=e.spells[t.id],o=s.stars;for(;Q(s,e.circle,t.rarity);)St(e,t.id);s.stars>o&&a.push({spellId:t.id,fromStar:o,toStar:s.stars})}return{evolved:a}}function ua(e,a){const t=w.find(r=>r.id===a);if(!t)return{ok:!1,message:"마법을 찾을 수 없습니다"};const s=j[t.rarity].soulExchangeCost;if(s<=0)return{ok:!1,message:"교환 대상 마법이 아닙니다"};if(e.soulStones<s)return{ok:!1,message:"마도 영혼석이 부족합니다"};e.soulStones-=s;const o=e.spells[a];return o.owned?o.shards+=1:(o.owned=!0,o.stars=1,o.lv=1),{ok:!0}}function je(e){if(e.circle>=P.length)return{ready:!1,items:[]};const a=P[e.circle],t=p=>ke.length-ke.indexOf(p),s=w.filter(p=>e.spells[p.id].owned&&t(p.rarity)>=t(a.reqHighSpells.minRarity)).length,o=ie(e),r=Math.max(e.stats.atk,e.stats.mag),d=J(a.reqStage),i=(a.reqStage-1)%90+1,g=[{label:a.reqStage<=90?`스테이지 ${Math.ceil(a.reqStage/10)}-${(a.reqStage-1)%10+1} 돌파`:`[${d.name}] ${Math.ceil(i/10)}-${(i-1)%10+1} 돌파`,cur:e.highestStage,req:a.reqStage,ok:e.highestStage>=a.reqStage,targetTab:"grow"},{label:`마력 Lv.${a.reqStatLv} 달성`,cur:r,req:a.reqStatLv,ok:r>=a.reqStatLv,targetTab:"grow"},{label:`${e.circle}서클 5단계(원만) 달성`,cur:e.circlePhase,req:5,ok:e.circlePhase>=5,targetTab:"circle"},{label:`${j[a.reqHighSpells.minRarity].label} 이상 마법 ${a.reqHighSpells.count}종`,cur:s,req:a.reqHighSpells.count,ok:s>=a.reqHighSpells.count,targetTab:"summon"},{label:`마법서 연구 Lv.${a.reqResLv} 달성`,cur:o,req:a.reqResLv,ok:o>=a.reqResLv,targetTab:"research"}];return a.reqSeals>0&&g.push({label:`주간 초월 인장 ${a.reqSeals}개 보유`,cur:e.ascendSeals,req:a.reqSeals,ok:e.ascendSeals>=a.reqSeals,targetTab:"dungeon"}),{ready:g.every(p=>p.ok),next:a,items:g}}function ma(e,a=Date.now()){if(e.circle>=P.length)return{ok:!1,newCircle:e.circle,rewardGems:0};const t=P[e.circle];t.reqSeals>0&&e.ascendSeals>=t.reqSeals&&(e.ascendSeals-=t.reqSeals),e.circle+=1,e.circlePhase=1,e.feverUntil=a+3e4;const s=200+e.circle*80;e.gems+=s;const o=Math.min(9,e.circle-1);return ae(e,"robe",o),ae(e,"staff",o),{ok:!0,newCircle:e.circle,rewardGems:s,unlockedRobeIdx:o}}function ba(e,a,t){const s=e.bossRecords[a]??{attempts:0},o=s.prevRemainPct,r=o!==void 0?Math.max(0,Math.round(o-t)):0;return s.prevRemainPct=t,s.bestRemainPct=s.bestRemainPct===void 0?t:Math.min(s.bestRemainPct,t),s.attempts+=1,e.bossRecords[a]=s,{prevRemainPct:o,improvedByPct:r}}function ha(e,a){return Math.round(e.durationSec*(1+a*.45+(a>=10?(a-9)*1.2:0)))}function xa(e,a,t=Date.now()){const s=Se.find(i=>i.id===a);if(!s)return{ok:!1,message:"연구를 찾을 수 없습니다"};if(e.circle<s.unlockCircle)return{ok:!1,message:`${s.unlockCircle}서클에 해금됩니다`};const o=e.researchLevels[a]??0;if(o>=s.maxLv)return{ok:!1,message:"최대 레벨입니다"};const r=Math.round(s.baseCostRp*(1+o*.35));if(e.rp<r)return{ok:!1,message:"연구 포인트(RP)가 부족합니다"};e.rp-=r;const d=ha(s,o);return e.activeResearch={nodeId:a,startedAt:t,endsAt:t+d*1e3},{ok:!0}}function Mt(e,a=!1,t=Date.now()){const s=e.activeResearch;if(!s)return{ok:!1};if(!a&&t<s.endsAt)return{ok:!1};e.researchLevels[s.nodeId]=(e.researchLevels[s.nodeId]??0)+1;const o={ok:!0,nodeId:s.nodeId,newLv:e.researchLevels[s.nodeId]};return e.activeResearch=null,o}function va(e,a){if(e.tickets<=0)return{ok:!1,message:"입장권이 부족합니다"};e.tickets-=1;const t=e.dungeonBest[a];if(a==="gold"){const o=Math.round(X(e,e.highestStage)*(60+t*18));return e.gold+=o,e.dungeonBest.gold=Math.min(100,t+1),{ok:!0,rewardText:`골드 +${o.toLocaleString()}`}}if(a==="shards"){const o=12+t*4;return e.soulStones+=o,e.dungeonBest.shards=Math.min(100,t+1),{ok:!0,rewardText:`마도 영혼석 +${o}`}}const s=40+t*16;return e.rp+=s,e.dungeonBest.rp=Math.min(100,t+1),{ok:!0,rewardText:`연구 포인트 +${s} RP`}}function ya(e,a=Date.now()){const t=Math.min(43200,Math.max(0,Math.floor((a-e.lastSavedAt)/1e3)));if(t<60)return{elapsedSec:t,gold:0,rp:0,gems:0};const o=Math.round(X(e,e.highestStage)*.55*t*.65),r=Math.floor(t/240)*5;return{elapsedSec:t,gold:o,rp:r,gems:0}}function wa(e){const a=w.find(t=>t.id===e);return a?e==="shield"?"shield":e==="dragon"||e==="flame_nova"||e==="meteor_stone"?"blast":e==="star_judgment"||e==="akashic"||e==="eternal_nova"?"star":a.elem==="fire"?"fireball":a.elem==="ice"?"frost":a.elem==="lightning"?"lightning":a.elem==="wind"?"whirl":"orb":"orb"}function Fe(e){return Math.max(0,Math.min(5,e))}class $a{constructor(a,t){q(this,"gState");q(this,"combat");q(this,"renderer");q(this,"ready",!1);q(this,"lastDeckSig","");q(this,"lastWardSig","");q(this,"lastStyle","swarm");q(this,"prevTotalKills",0);q(this,"familiarTick",0);q(this,"simAccumulator",0);q(this,"scaledEnemies",new WeakSet);q(this,"scaledDamage",new WeakSet);q(this,"callouts",[]);q(this,"heroHp",180);q(this,"heroMaxHp",180);q(this,"stageBoss",null);q(this,"lastRealDamage",0);q(this,"critsLanded",0);this.canvas=a,this.gState=Et(),this.gState.preferredHunt=t,this.lastStyle=t,this.combat=ve(this.gState,Math.random,t),this.combat.capturePresentation=!0,this.renderer=new Dt(a)}async init(a){await this.renderer.load("cute"),this.ready=!0,this.heroMaxHp=Y(a),this.heroHp=this.heroMaxHp,this.syncFromReboot(a,!1,Date.now())}getSlotCooldowns(){const a=Nt(this.gState);return[0,1,2,3,4,5].map(t=>{const s=this.gState.equipped[t];if(!s)return{remaining:0,total:0,ratio:0};const o=Math.max(.2,le.runes[s.kind].cooldown*a),r=this.combat.runeClocks[s.id]??o,d=Math.max(0,o-r),i=Math.max(0,Math.min(1,d/o));return{remaining:d,total:o,ratio:i}})}setStyle(a){this.lastStyle=a,this.gState.preferredHunt=a,Ht(this.combat,a,Math.random)}startStageBoss(a){const t=ea(a.stage);if(this.stageBoss={stage:a.stage,hp:t,maxHp:t,timeLeft:20,dps:Je(a.stage)},this.heroMaxHp=Y(a),this.heroHp=this.heroMaxHp,this.gState.stage=(a.stage-1)%40+1,this.gState.stageKills=0,this.combat=ve(this.gState,Math.random,"swarm"),this.combat.capturePresentation=!0,this.combat.hunt=void 0,this.scaledDamage=new WeakSet,this.combat.enemies.length>0){const s=this.combat.enemies[0];s.size=70,s.hp=1e12,s.maxHp=1e12,this.combat.enemies=[s]}}enterExamBoss(a,t){if(this.stageBoss=null,this.heroMaxHp=Y(a),this.heroHp=this.heroMaxHp,this.gState.stage=Math.min(40,Math.max(10,t*4)),this.gState.stageKills=0,this.combat=ve(this.gState,Math.random,"swarm"),this.combat.capturePresentation=!0,this.combat.hunt=void 0,this.scaledDamage=new WeakSet,this.combat.enemies.length>0){const s=this.combat.enemies[0];s.size=78,s.hp=1e12,s.maxHp=1e12,this.combat.enemies=[s]}}returnToField(a){this.stageBoss=null,this.heroMaxHp=Y(a),this.heroHp=this.heroMaxHp,this.gState.stage=(a.stage-1)%40+1,this.gState.stageKills=0,this.combat=ve(this.gState,Math.random,a.huntStyle),this.combat.capturePresentation=!0,this.scaledEnemies=new WeakSet,this.scaledDamage=new WeakSet,this.prevTotalKills=this.gState.metrics.kills}syncFromReboot(a,t,s){const o=t||!!this.stageBoss,r=(a.stage-1)%40+1;!o&&this.gState.stage!==r&&(this.gState.stage=r,this.combat.fieldStage=r),!o&&a.huntStyle!==this.lastStyle&&this.setStyle(a.huntStyle);const d=Y(a);d>this.heroMaxHp&&(this.heroHp+=d-this.heroMaxHp),this.heroMaxHp=d,this.heroHp>this.heroMaxHp&&(this.heroHp=this.heroMaxHp);const i=o?"boss":a.preset,c=A(a.circle),g=a.decks[i].slice(0,c),p=`${i}:${c}:${g.map(f=>{var v;return f?`${f}@${((v=a.spells[f])==null?void 0:v.stars)??0}`:"_"}).join(",")}`;if(p!==this.lastDeckSig){this.lastDeckSig=p;let f=1,v=1,$=1;this.gState.equipped=[0,1,2,3,4,5].map(k=>{var L;const z=g[k];if(!z||!((L=a.spells[z])!=null&&L.owned))return null;const R=wa(z),S=a.spells[z].stars;return(R==="fireball"||R==="blast")&&(f=Math.max(f,S)),R==="frost"&&(v=Math.max(v,S)),R==="lightning"&&($=Math.max($,S)),{id:k+1,kind:R}}),Gt(Fe(f)),At(Fe(v)),_t(Fe($))}const m=`${a.wardrobe.robe}:${a.wardrobe.face}:${a.wardrobe.staff}`;this.ready&&m!==this.lastWardSig&&(this.lastWardSig=m,a.wardrobe.robe===0&&a.wardrobe.face===0&&a.wardrobe.staff===0?this.renderer.applyDressup(null):this.renderer.applyDressup({outfit:a.wardrobe.robe,face:a.wardrobe.face,weapon:a.wardrobe.staff})),this.gState.stats.power=2;const b=s<a.feverUntil?1.8:1;if(this.gState.stats.cooldown=Math.min(35,Math.round((st(a,s)-1)*16+(b>1?10:0))),!o){const f=de(a),v=Le(a.stage),$=Math.max(.08,Math.min(2.4,f/Math.max(1,v))),z=lt(this.gState)*1.18,R=Math.max(18,Math.round(z/$));for(const S of this.combat.enemies)if(!this.scaledEnemies.has(S)||Math.abs(S.maxHp-R)>2){this.scaledEnemies.add(S);const L=S.maxHp>0?Math.min(1,S.hp/S.maxHp):1;S.maxHp=R,S.hp=Math.max(1,Math.round(R*L))}}}syncRealDamageNumbers(a,t){const s=Math.max(1,lt(this.gState)),o=de(a),r=Te(a),d=Ie(a);for(const i of this.combat.damage){if(this.scaledDamage.has(i))continue;this.scaledDamage.add(i);const c=Math.max(1,i.value),g=Math.max(.75,Math.min(4.5,c/s));let p=o*g;if(Math.random()<r){if(i.critical=!0,p*=d,this.critsLanded+=1,!t&&i.impact){const b=this.combat.enemies.find(f=>f.id===i.impact.id);b&&(b.hp=Math.max(1,b.hp-c*(d-1)*.65))}}else i.critical=!1;const m=Math.max(1,Math.round(p));i.value=m,this.lastRealDamage=m}}step(a,t,s,o,r,d,i,c,g){this.syncFromReboot(a,o,s);const p=Math.min(.05,t)*(s<a.feverUntil?1.55:1);this.simAccumulator=Math.min(le.tick*4,this.simAccumulator+p);const m=()=>{for(;this.simAccumulator>=le.tick;)Ft(this.gState,this.combat,le.tick,Math.random),this.simAccumulator-=le.tick};if(this.gState.gate=null,this.gState.stageKills=0,o&&r){r.timeLeft-=t;const f=ct(a,s,!0)*1.45;r.bossHp=Math.max(0,r.bossHp-f*t);const v=ta(r.targetCircle);if(this.heroHp=Math.min(this.heroMaxHp,this.heroHp+Ge(a)*t-v*t),this.combat.enemies[0]&&(this.combat.enemies[0].maxHp=r.bossMaxHp,this.combat.enemies[0].hp=Math.max(1,r.bossHp)),m(),this.syncRealDamageNumbers(a,!0),r.bossHp<=0){c(!0,0,"win");return}if(this.heroHp<=0){c(!1,Math.max(1,Math.round(r.bossHp/r.bossMaxHp*100)),"dead");return}if(r.timeLeft<=0){c(!1,Math.max(1,Math.round(r.bossHp/r.bossMaxHp*100)),"timeout");return}return}if(this.stageBoss){const f=this.stageBoss;f.timeLeft-=t;const v=ct(a,s,!0)*1.45;if(f.hp=Math.max(0,f.hp-v*t),this.heroHp=Math.min(this.heroMaxHp,this.heroHp+Ge(a)*t-f.dps*t),this.combat.enemies[0]&&(this.combat.enemies[0].maxHp=f.maxHp,this.combat.enemies[0].hp=Math.max(1,f.hp)),m(),this.syncRealDamageNumbers(a,!0),f.hp<=0){const $=f.stage;a.stageKills=0,a.farmingBossWall=!1,a.stage=$+1;let k=0;a.stage>a.highestStage&&(a.highestStage=a.stage,k=Kt($),k>0&&(a.gems+=k)),a.gold+=Math.round(X(a,$)*6),a.grimoireCharge=100,a.fieldDropReady=!0,this.returnToField(a),d(a.stage,k);return}if(this.heroHp<=0||f.timeLeft<=0){const $=this.heroHp<=0?"dead":"timeout";a.farmingBossWall=!0,a.stageKills=0,this.returnToField(a),i($);return}return}this.heroHp=Math.min(this.heroMaxHp,this.heroHp+Ge(a)*2.5*t),this.prevTotalKills=this.gState.metrics.kills,m(),this.syncRealDamageNumbers(a,!1);const b=Math.max(0,this.gState.metrics.kills-this.prevTotalKills);if(this.combat.enemies.length>=4&&(this.heroHp=Math.max(this.heroMaxHp*.25,this.heroHp-Je(a.stage)*.14*t)),a.circle>=5&&a.equippedFamiliars.some(Boolean)&&(this.familiarTick+=t,this.familiarTick>=2.2)){this.familiarTick=0;const f=a.equippedFamiliars.filter(Boolean).length;a.gold+=Math.round(X(a)*.35*f)}if(b>0){const f=a.decks[a.preset].filter(Boolean),v=f.some(S=>{var L;return((L=w.find(y=>y.id===S))==null?void 0:L.elem)==="ice"}),$=f.some(S=>{var L;return((L=w.find(y=>y.id===S))==null?void 0:L.elem)==="fire"}),k=f.some(S=>{var L;return((L=w.find(y=>y.id===S))==null?void 0:L.elem)==="lightning"}),z=f.some(S=>{var L;return((L=w.find(y=>y.id===S))==null?void 0:L.elem)==="wind"}),R=f.some(S=>{var L;return((L=w.find(y=>y.id===S))==null?void 0:L.elem)==="arcane"});for(let S=0;S<b;S++){a.metrics.kills+=1;const L=de(a)*1.4,y=la(a,$?"fire":z?"wind":"arcane",L,Le(a.stage),{frozen:v,shocked:k,burned:$&&R});if(a.gold+=Math.round(X(a)*y.bonusGoldMult),a.grimoireCharge=Math.min(100,(a.grimoireCharge??0)+16),a.grimoireCharge>=100&&(a.fieldDropReady=!0),y.combo&&Math.random()<.45){a.metrics.combos+=1;const B=y.combo==="melt"?"융해 폭발 ×1.5!":y.combo==="storm"?"뇌전 폭풍!":"마력 과부하 -0.4s!";this.callouts.push({text:B,color:"#fde047",age:0})}if(y.overkill&&(a.metrics.overkills+=1,Math.random()<.5&&this.callouts.push({text:"OVERKILL +20%G",color:"#86efac",age:0})),!a.farmingBossWall&&(a.stageKills+=1,a.stageKills>=bt(a.stage))){this.startStageBoss(a);break}}g&&g(b)}this.callouts=this.callouts.filter(f=>(f.age+=t,f.age<1.1))}render(a,t,s,o){if(!this.ready)return;const r=s||!!this.stageBoss,d=r?"battle":"main";this.renderer.render(this.gState,this.combat,d,null,t);const i=this.canvas.getContext("2d");if(!i)return;const c=Math.min(window.devicePixelRatio||1,3);i.save(),i.setTransform(c,0,0,c,0,0);const g=J(a.stage);if(!r&&g.index>0&&(i.fillStyle=g.tint,i.fillRect(0,0,390,t)),o<a.feverUntil&&(i.strokeStyle="rgba(253,224,71,0.55)",i.lineWidth=4,i.strokeRect(2,2,386,t-4)),r||this.heroHp<this.heroMaxHp*.99){const b=t>500?t-180:t>320?t-126:t-14,f=Math.max(0,Math.min(1,this.heroHp/Math.max(1,this.heroMaxHp)));i.fillStyle="rgba(5,12,28,0.82)",i.fillRect(146,b-1,98,9),i.fillStyle=f<.3?"#ef4444":"#22c55e",i.fillRect(147,b,96*f,7)}if(a.circle>=5){const p=a.equippedFamiliars.filter(Boolean);p.forEach((m,b)=>{const f=te.find(R=>R.id===m);if(!f)return;const v=o*.0028+b*(Math.PI*2/Math.max(1,p.length)),$=195+Math.cos(v)*44,k=t*.56+Math.sin(v)*18,z=i.createRadialGradient($,k,1,$,k,9);z.addColorStop(0,"#fff"),z.addColorStop(.5,f.color),z.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=z,i.beginPath(),i.arc($,k,9,0,Math.PI*2),i.fill()})}this.callouts.slice(-2).forEach((p,m)=>{const b=Math.max(0,1-p.age/1.1),f=Math.max(106,t*.36-p.age*28-m*18);i.globalAlpha=b,i.font="900 12.5px 'Jua', sans-serif",i.textAlign="center",i.strokeStyle="#06142e",i.lineWidth=3,i.strokeText(p.text,290,f),i.fillStyle=p.color,i.fillText(p.text,290,f)}),i.restore()}}const x={sword:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none"><path d="M18.5 3.5L20.5 5.5L11 15L9 13L18.5 3.5Z" fill="#fde047" stroke="#1e1b4b" stroke-width="1.4"/><path d="M7.5 11.5L12.5 16.5M6 15L9 18L5.5 20.5L3.5 18.5L6 15Z" fill="#fb923c" stroke="#1e1b4b" stroke-width="1.3" stroke-linecap="round"/></svg>',coin:'<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="10" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/><text x="12" y="15.5" text-anchor="middle" font-size="10" font-weight="900" fill="#78350f">G</text></svg>',gem:'<svg viewBox="0 0 24 24" width="16" height="16"><polygon points="12,2 21,9 12,22 3,9" fill="#e879f9" stroke="#4c1d95" stroke-width="1.4"/></svg>',gear:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#cde1ff" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.4"/><path d="M12 2.5v2.3M12 19.2v2.3M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.3M19.2 12h2.3M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>',calendar:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><rect x="3.5" y="5" width="17" height="15.5" rx="3" stroke="#fde68a" stroke-width="1.8" fill="rgba(253,224,71,.16)"/><path d="M3.5 9.8h17M8 3.2v3.2M16 3.2v3.2" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round"/><path d="M12 12.2l1.1 2.2 2.4.3-1.8 1.6.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.6 2.4-.3 1.1-2.2z" fill="#fde047"/></svg>',gGrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12 3l3.2 5.2H13v6.5h-2V8.2H8.8L12 3z" fill="#4ade80" stroke="#062010" stroke-width="1.1"/><rect x="4" y="16" width="16" height="4.5" rx="2" fill="#38bdf8" stroke="#082f49" stroke-width="1.1"/></svg>',gCircle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><circle cx="12" cy="12" r="8.5" stroke="#ffd23f" stroke-width="1.8"/><polygon points="12,4.5 18.5,15.8 5.5,15.8" stroke="#38bdf8" stroke-width="1.5" fill="rgba(56,189,248,.18)"/><circle cx="12" cy="12" r="2.2" fill="#fde047"/></svg>',gBook:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M4 5.5C4 4.4 4.9 3.5 6 3.5h12.5v16H6c-1.1 0-2 .9-2 2V5.5z" fill="#a855f7" stroke="#2e1065" stroke-width="1.4"/><path d="M6 17.5h12.5v3H6a1.5 1.5 0 010-3z" fill="#fef3c7" stroke="#2e1065" stroke-width="1.2"/><path d="M12 7.2l1.2 2.4 2.6.4-1.9 1.8.4 2.6-2.3-1.2-2.3 1.2.4-2.6-1.9-1.8 2.6-.4L12 7.2z" fill="#fde047"/></svg>',gDungeon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M5 20V10a7 7 0 0114 0v10H5z" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/><path d="M9 20v-7a3 3 0 016 0v7" fill="#7c3aed" stroke="#c4b5fd" stroke-width="1.2"/></svg>',gSummon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12 2.5l2.2 6.8L21 11.5l-6.8 2.2L12 20.5l-2.2-6.8L3 11.5l6.8-2.2L12 2.5z" fill="#fde047" stroke="#78350f" stroke-width="1.2"/></svg>',close:'<svg viewBox="0 0 20 20" width="13" height="13" fill="none"><path d="M5 5l10 10M15 5L5 15" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',lock:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="#475569" stroke="#cbd5e1" stroke-width="1.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 017 0v3" stroke="#cbd5e1" stroke-width="1.8"/></svg>',flask:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none"><path d="M9 3h6M10 3v5.5L5.2 17.8A2 2 0 007 20.5h10a2 2 0 001.8-2.7L14 8.5V3" stroke="#93c5fd" stroke-width="1.8" stroke-linecap="round"/><path d="M7.5 15.5h9l1.2 2.4a1 1 0 01-.9 1.4H7.2a1 1 0 01-.9-1.4l1.2-2.4z" fill="#38bdf8"/></svg>',check:'<svg viewBox="0 0 20 20" width="14" height="14" fill="none"><circle cx="10" cy="10" r="8.5" fill="#16a34a"/><path d="M6 10.3l2.6 2.6L14.2 7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',spark:'<svg viewBox="0 0 20 20" width="13" height="13" fill="none"><path d="M10 1.5l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" fill="#fde047"/></svg>',ticket:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none"><rect x="3" y="6" width="18" height="12" rx="2.5" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.4"/></svg>',info:'<svg viewBox="0 0 20 20" width="13" height="13" fill="none"><circle cx="10" cy="10" r="8" stroke="#93c5fd" stroke-width="1.7"/><path d="M10 9v5M10 6.2h.01" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',wardrobe:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none"><path d="M12 4l4 3 4 2-2 4-2-1v8H8v-8l-2 1-2-4 4-2 4-3z" fill="#c084fc" stroke="#3b0764" stroke-width="1.4"/></svg>',shop:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M4 9.5h16l-1.3 10.2a1.5 1.5 0 01-1.5 1.3H6.8a1.5 1.5 0 01-1.5-1.3L4 9.5z" fill="#fbbf24" stroke="#451a03" stroke-width="1.5"/><path d="M3 9.5L5.2 4h13.6L21 9.5H3z" fill="#fb7185" stroke="#451a03" stroke-width="1.4"/><path d="M9.5 14h5v7h-5v-7z" fill="#fef3c7"/></svg>',crown:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M3.5 17.5L5 7.5l4.8 4L12 5.5l2.2 6L19 7.5l1.5 10H3.5z" fill="#fde047" stroke="#78350f" stroke-width="1.5" stroke-linejoin="round"/><rect x="4" y="17.5" width="16" height="2.6" rx="1.2" fill="#f59e0b" stroke="#78350f" stroke-width="1.2"/></svg>',bossSkull:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none"><path d="M12 3C7.6 3 4.5 6 4.5 10c0 2.3 1.1 4.1 2.7 5.2V18a1.5 1.5 0 001.5 1.5h6.6a1.5 1.5 0 001.5-1.5v-2.8c1.6-1.1 2.7-2.9 2.7-5.2 0-4-3.1-7-7.5-7z" fill="#fb7185" stroke="#4c0519" stroke-width="1.6"/><circle cx="9.2" cy="10.2" r="1.5" fill="#1e0a14"/><circle cx="14.8" cy="10.2" r="1.5" fill="#1e0a14"/><path d="M9.5 16.5v2M12 16.5v2M14.5 16.5v2" stroke="#4c0519" stroke-width="1.4" stroke-linecap="round"/></svg>'},K=["견습","초급","중급","마도사","대마도사","현자","성법사","마성","대마법사"],we={robe:{lbl:"로브 (10)",img:"art-preview/parts-outfits.webp",names:["견습 블루","학도 네이비","비전 퍼플","성좌 골드","홍염 마도","빙결 성녀","뇌전 로브","아스트랄","성현 백의","아카식 신화"],locks:[1,2,3,4,5,5,6,7,8,9]},face:{lbl:"얼굴 (10)",img:"art-preview/parts-faces-thumb.webp",names:["기본 미소","초롱 눈빛","진지 집중","윙크","자신만만","신비 오드","졸린 천재","불꽃 투지","차분 현자","각성 황금안"],locks:[1,1,2,2,3,4,5,6,7,9]},staff:{lbl:"지팡이 (10)",img:"art-preview/parts-weapons.webp",names:["참나무","청옥 스태프","자수정 로드","성좌 완드","불사조","빙하 셉터","뇌신의 창","별빛 지팡이","현자의 보주","아카식 성유물"],locks:[1,2,3,4,5,5,6,7,8,9]}},Lt=2;function ka(e){return e.highestStage>=Lt||(e.stats.crit??0)>0||(e.stats.critDmg??0)>0}const Sa={atk:'<svg width="13" height="13" viewBox="0 0 24 24" fill="#38bdf8"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>',hp:'<svg width="12" height="12" viewBox="0 0 24 24" fill="#4ade80"><path d="M12 21s-7.5-4.8-9.5-9.2C1 8.2 3.3 5 6.8 5c2 0 3.7 1.1 5.2 2.8C13.5 6.1 15.2 5 17.2 5c3.5 0 5.8 3.2 4.3 6.8C19.5 16.2 12 21 12 21z"/></svg>',goldGain:'<svg width="13" height="13" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#fbbf24" stroke="#78350f" stroke-width="1.6"/><text x="12" y="15.5" text-anchor="middle" font-size="10" font-weight="900" fill="#78350f">G</text></svg>',crit:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="2.4"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5" fill="#c084fc"/></svg>',critDmg:'<svg width="13" height="13" viewBox="0 0 24 24" fill="#fb7185"><path d="M12 2l2.6 6.4L21 10l-5 4.4L17.6 21 12 17.4 6.4 21 8 14.4 3 10l6.4-1.6L12 2z"/></svg>'},nt="daemaebeopsa-free-shop-day";function ot(){try{return localStorage.getItem(nt)!==U()}catch{return!0}}function Ma(){try{localStorage.setItem(nt,U())}catch{}}const La="daemaebeopsa-ux-mode";function za(){var e;try{if(((e=new URLSearchParams(location.search).get("ux"))==null?void 0:e.toLowerCase())==="b")return"b"}catch{}return"c"}let F=za();function Ee(){return`${Ot}-${F}`}function zt(e=!1){const a=Date.now(),t=Ee();try{const s=new URLSearchParams(location.search);if(e||s.get("reset")==="1"||s.get("fresh")==="1")return localStorage.removeItem(t),{state:Me(a),offline:null};const o=localStorage.getItem(t);if(o){const r=JSON.parse(o);if(r&&r.stats&&r.spells){const d=Qt(r,a),i=ya(d,a);return d.lastSavedAt=a,{state:d,offline:i.elapsedSec>=60?i:null}}}}catch{}return{state:Me(a),offline:null}}function M(e){e.lastSavedAt=Date.now();try{localStorage.setItem(Ee(),JSON.stringify(e))}catch{}}const dt=["","K","M","B","T","Qa","Qi","Sx","Sp","Oc","No","Dc"];function C(e){if(!Number.isFinite(e))return"∞";const a=Math.abs(e);if(a<1e4)return Math.round(e).toLocaleString("ko-KR");const t=Math.min(dt.length-1,Math.floor(Math.log10(a)/3)),s=e/10**(t*3);return s.toFixed(s>=100?0:s>=10?1:2)+dt[t]}function Ct(e){const a=et(e),t=a.tier==="divine"?"s-divine":a.tier==="crimson"?"s-crim":"s-on";let s="";for(let o=1;o<=5;o++)s+=`<span class="${o<=a.displayStars?t:"s-off"}">${a.symbol}</span>`;return s}const Pt=zt();let n=Pt.state;const l={tab:"none",growSub:"staff",circleSub:"curriculum",dungeonMode:"daily",shopSub:"summon",summonSub:"magic",statPage:"basic",critTabSeen:!1,mult:1,rarityFilter:"all",resTrack:"basic",dungeonTab:"gold",wardTab:"robe",circleView:Math.min(9,n.circle+1),detailSpellId:null,detailTab:"basic",slotPickerSpellId:null,showProbPop:!1,showSoulModal:!1,showSettings:!1,showAttendance:!1,unlockModal:null,summonSkip:!1,summonResult:null,grimoireModal:null,gearSummonResult:null,bulkResult:null,promoteSuccess:null,wallModal:null,offlineModal:Pt.offline,exam:null},Rt=document.getElementById("battle-canvas"),N=new $a(Rt,n.huntStyle);N.init(n);const Ae=Object.keys(Ce);function h(e){const a=document.getElementById("cp-toast");a&&(a.textContent=e,a.classList.add("show"),clearTimeout(window._t),window._t=window.setTimeout(()=>a.classList.remove("show"),1900))}let pt=performance.now(),_e=0,Oe=0,it=844,Ye="";function We(e,a,t,s,o){const r=document.getElementById("app-root");if(!r)return;const d=document.createElement("div");d.className=e==="coin"?"coin-fly":"orb-fly",d.style.left=`${a}px`,d.style.top=`${t}px`,r.appendChild(d),requestAnimationFrame(()=>{d.style.left=`${s}px`,d.style.top=`${o}px`,window.setTimeout(()=>{d.style.opacity="0",window.setTimeout(()=>d.remove(),200)},440)})}function Ca(e,a){n.activeResearch&&a>=n.activeResearch.endsAt&&Mt(n,!1,a).ok&&(h(`▲ 마법서 연구 완료! (총 Lv.${ie(n)})`),u()),N.step(n,e,a,!!l.exam,l.exam,(t,s)=>{const o=t<=540?(t-1)%90+1:t-540;let r="";t===6&&ae(n,"robe",1)?r=" · 👘 학도 네이비 로브 해금!":t===11&&ae(n,"staff",2)&&(r=" · 🪄 자수정 로드 외형 해금!"),M(n),u();const d=t===Lt?" · ✦ 치명타 강화 해금!":"";h(`★ 스테이지 ${Math.ceil(o/10)}-${(o-1)%10+1} 돌파!${s>0?` (+${s} 보석)`:""}${d}${r}`)},t=>{M(n),u(),h(t==="dead"?"체력 부족으로 보스 패배! 하단 [♥ 체력]을 올려 다시 도전하세요":"시간 초과! 마력 강화·마법 장착 후 보스에 재도전하세요")},(t,s,o)=>{var r;if(t){const d=ma(n,a);l.exam=null,l.circleView=Math.min(9,n.circle+1),l.promoteSuccess={newCircle:d.newCircle,rewardGems:d.rewardGems,unlockedRobeIdx:d.unlockedRobeIdx};const i=A(n.circle),c=w.filter(g=>n.spells[g.id].owned).map(g=>g.id);for(const g of["hunt","boss"])for(let p=0;p<i;p++)if(!n.decks[g][p]){const m=c.find(b=>!n.decks[g].includes(b));m&&(n.decks[g][p]=m)}N.returnToField(n),M(n),u(),h(`★ ${d.newCircle}서클 대승급 성공! 30초 각성 피버 발동!`)}else{const d=((r=l.exam)==null?void 0:r.targetCircle)??n.circle+1,i=ba(n,d,s);l.exam=null,l.wallModal={targetCircle:d,remainPct:s,prevRemainPct:i.prevRemainPct,improvedByPct:i.improvedByPct},N.returnToField(n),M(n),u(),o==="dead"&&h("시험관의 공격에 쓰러졌습니다! 체력·화력을 보강하세요")}},()=>{if(l.tab==="none"&&!l.exam){const t=140+Math.round(Math.random()*130),s=F==="b"?190+Math.round(Math.random()*120):250+Math.round(Math.random()*180);F==="b"?(We("coin",t,s,58,650),We("orb",t,s,195,650)):We("coin",t,s,72,Math.max(540,it-54))}ze(a)}),_e+=e,_e>=.25&&(_e=0,ze(a)),Oe+=e,Oe>=5&&(Oe=0,M(n))}function ze(e){const a=document.getElementById("hdr-cp"),t=document.getElementById("hdr-gold"),s=document.getElementById("hdr-gems");a&&(a.textContent=C(D(n))),t&&(t.textContent=C(n.gold)),s&&(s.textContent=C(n.gems));const o=document.getElementById("live-stage-txt"),r=document.getElementById("live-wave-fill"),d=document.getElementById("live-wave-cnt");if(o){const y=J(n.stage),B=n.stage<=540?(n.stage-1)%90+1:n.stage-540,I=Math.ceil(B/10),G=(B-1)%10+1,O=["고요한 숲","어두운 숲","황금 사막","가을 숲","홍련 협곡","빙하 요새","성좌 신전","시공 틈새","마법탑 정상"],Z=`${n.stage>540?'<span style="color:#fb7185">[심연]</span> ':y.index>0?`<span style="color:#c4b5fd">[${y.name}]</span> `:""}<span style="color:#ffd23f">${I}-${G}</span> ${O[Math.min(O.length-1,I-1)]}`;Z!==Ye&&(Ye=Z,o.innerHTML=Z)}const i=bt(n.stage);r&&(r.style.width=`${Math.min(100,Math.round(n.stageKills/i*100))}%`),d&&(d.textContent=`${n.stageKills}/${i}`);const c=document.getElementById("fever-banner");if(c){const y=Math.max(0,(n.feverUntil-e)/1e3);y>0?(c.style.display="flex",c.textContent=`✦ 각성 피버! 시전·골드 2배 (${y.toFixed(0)}초)`):c.style.display="none"}const g=N.stageBoss,p=document.getElementById("stage-boss-hud");if(p&&(p.style.display=g&&!l.exam?"flex":"none"),g&&!l.exam){const y=document.getElementById("sb-hp-fill"),B=document.getElementById("sb-hp-txt"),I=document.getElementById("sb-timer"),G=Math.max(0,Math.round(g.hp/g.maxHp*100));y&&(y.style.width=`${G}%`),B&&(B.textContent=`보스 HP ${G}% (${C(g.hp)})`),I&&(I.textContent=`${Math.max(0,g.timeLeft).toFixed(1)}초`)}if(l.exam){const y=document.getElementById("exam-hp-fill"),B=document.getElementById("exam-hp-txt"),I=document.getElementById("exam-timer"),G=Math.max(0,Math.round(l.exam.bossHp/l.exam.bossMaxHp*100));y&&(y.style.width=`${G}%`),B&&(B.textContent=`HP ${G}% (${C(l.exam.bossHp)} / ${C(l.exam.bossMaxHp)})`),I&&(I.textContent=`${Math.max(0,l.exam.timeLeft).toFixed(1)}초`)}const m=document.getElementById("res-rem"),b=document.getElementById("res-fill");if(n.activeResearch&&m&&b){const y=Math.max(0,Math.ceil((n.activeResearch.endsAt-e)/1e3)),B=Math.max(1,(n.activeResearch.endsAt-n.activeResearch.startedAt)/1e3),I=Math.min(100,Math.round((B-y)/B*100));b.style.width=`${I}%`;const G=String(Math.floor(y/60)).padStart(2,"0"),O=String(y%60).padStart(2,"0");m.textContent=`${G}:${O}`}for(const y of Vt){const B=document.getElementById(`qstat-${y}`);if(!B)continue;const I=Bt(y),G=y==="atk"||y==="hp";if(F==="b"){const He=G?"side-orb gbtn":"tri-stat gbtn";B.className=`${He} ${I.isMax?"gbtn-gold":I.can?y==="atk"?"gbtn-green breathe":"gbtn-green":"gbtn-off"}`}else{const He=y==="goldGain"?" o3-gold":"";B.className=`o3-card${He} ${I.isMax?"o3-max":I.can?"o3-on":"o3-off"}`}const O=document.getElementById(`qs-lv-${y}`),Ne=document.getElementById(`qs-val-${y}`),Z=document.getElementById(`qs-cost-${y}`);O&&(O.textContent=I.lvText),Ne&&(Ne.textContent=be(y)),Z&&(Z.textContent=I.btnText)}const f=Math.min(100,Math.round(n.grimoireCharge??0)),v=document.getElementById("live-charge-fill"),$=document.getElementById("live-charge-txt"),k=document.getElementById("b-core-btn"),z=document.getElementById("b-core-lbl");v&&(v.style.width=`${f}%`),$&&($.textContent=`${f}%`),k&&(k.className=f>=100?"core-orb-btn core-ready":"core-orb-btn"),z&&(z.textContent=f>=100?"✦ 터치 개봉!":`마력 ${f}%`);const R=document.getElementById("c-field-drop");R&&(R.style.display=n.fieldDropReady?"flex":"none");const S=Re[n.guideIndex],L=document.getElementById("guide-strip");if(L&&S){const y=S.check(n),B=y.cur>=y.max;L.className=B?"guide-strip ready breathe":"guide-strip";const I=document.getElementById("guide-prog"),G=document.getElementById("guide-rwd");if(I&&(I.textContent=`${Math.min(y.cur,y.max)}/${y.max}`),G){const O=S.rewardSpellId?"❄+":S.rewardWardrobe?"✨+":"";G.textContent=B?`수령! ${O}💎${S.rewardGems}`:`${O}💎${S.rewardGems}`}}}function be(e){const a=n.stats[e]??0;return e==="atk"?C(Math.round((24+a*H.atk.step)*tt(a))):e==="hp"?C(Y(n)):e==="crit"?`${(Te(n)*100).toFixed(1)}%`:e==="critDmg"?`${Math.round(Ie(n)*100)}%`:e==="goldGain"?`+${Math.round((xt(n)-1)*100)}%`:`Lv.${a}`}function Qe(e){const a=H[e],t=n.stats[e]??0,s=W(n.circle,e),o=Math.max(1,s-t),r=ue(e,t);if(l.mult===10){const d=Math.min(10,o);return Math.round(r*((a.growth**d-1)/(a.growth-1)))}return r}function Bt(e){const a=n.stats[e]??0,t=W(n.circle,e),s=a>=t,o=s&&(n.circle>=9||e==="crit"&&a>=184),r=!s&&n.gold>=ue(e,a),d=s?"MAX":Number.isFinite(t)?`${a}/${t}`:`Lv.${a}`,i=s?o?"✦ MAX":`MAX · ${n.circle+1}서클 ↗`:`${C(Qe(e))} G`;return{lv:a,cap:t,isMax:s,isHardMax:o,can:r,lvText:d,btnText:i}}function Pa(){return`<div style="display:flex;gap:3px;flex:none">${[1,10,"MAX"].map(e=>`<button class="mult-chip ${l.mult===e?"on":""}" data-act="mult" data-val="${e}">${e==="MAX"?"MAX":"×"+e}</button>`).join("")}</div>`}function De(){const e=je(n),a=w.filter(r=>Q(n.spells[r.id],n.circle,r.rarity)).length,t=n.freeSummonDay!==U(),s=n.tickets+n.weeklyRaidLeft;return[{id:"summon",label:"소환",ico:x.gSummon,dot:t?"N":void 0},{id:"book",label:"마법서",ico:x.gBook,dot:a>0?String(a):void 0},{id:"dungeon",label:"던전",ico:x.gDungeon,dot:s>0?String(s):void 0},{id:"circle",label:"서클",ico:x.gCircle,dot:e.ready?"!":void 0,pulse:e.ready},{id:"grow",label:"장비",ico:x.gGrow}].filter(r=>E(n,r.id))}function Ra(){const e=K[Math.max(0,Math.min(K.length-1,n.circle-1))],a=ut(n,Date.now());return`
    <header class="g-hdr">
      <button class="g-prof" data-act="open-wardrobe" title="마법사 외형 · 장비">
        <div class="g-ava"><div class="g-ava-spr"></div></div>
        <span class="g-cbadge">${n.circle}서클</span>
        <div class="g-cpbox">
          <span class="g-cplbl">${e} · 전투력</span>
          <span class="g-cpval tn">${x.sword}<span id="hdr-cp">${C(D(n))}</span></span>
        </div>
      </button>
      <div class="g-cur-wrap">
        <div class="g-cur">${x.coin}<span class="g-cur-val tn" id="hdr-gold">${C(n.gold)}</span></div>
        <div class="g-cur">${x.gem}<span class="g-cur-val tn" id="hdr-gems">${C(n.gems)}</span></div>
      </div>
      <button class="g-gear ${a?"cal-on":""}" data-act="open-att" title="7일 출석 보상">${x.calendar}${a?'<span class="rdot rdot-pulse" style="top:-3px;right:-3px;min-width:13px;height:13px;font-size:8px">!</span>':""}</button>
      <button class="g-gear" data-act="settings" title="설정">${x.gear}</button>
    </header>
    <div class="cp-toast" id="cp-toast"></div>
  `}function Ba(){const e=Re[n.guideIndex];if(!e||l.exam)return"";const a=e.check(n),t=a.cur>=a.max,s=e.rewardSpellId?"❄+":e.rewardWardrobe?"✨+":"";return`
    <button id="guide-strip" class="guide-strip ${t?"ready breathe":""}" data-act="guide-tap">
      <span class="guide-num">Q${n.guideIndex+1}</span>
      <span class="guide-txt">${e.title}</span>
      <span id="guide-prog" class="guide-prog tn">${Math.min(a.cur,a.max)}/${a.max}</span>
      <span id="guide-rwd" class="guide-rwd tn">${t?`수령! ${s}💎${e.rewardGems}`:`${s}💎${e.rewardGems}`}</span>
    </button>
  `}function gt(e,a=!1){const t=A(n.circle),s=["","","2C","4C","6C","8C"],o=n.decks[e];return`
    <div class="deck-row">
      ${[0,1,2,3,4,5].map(r=>{if(r>=t)return`<div class="dslot locked">${x.lock}<span style="font-size:9px;font-weight:800;color:#7c97c7">${s[r]}</span></div>`;const d=o[r];if(!d)return'<button class="dslot locked" data-act="tab" data-val="book" style="border-color:#ffd23f"><span class="j" style="font-size:10px;color:#fde047">+ 편성</span></button>';const i=w.find(g=>g.id===d),c=n.spells[d];return`
          <button class="dslot gr-${i.rarity}" data-act="detail" data-val="${d}">
            <img src="${i.img}" alt="${i.name}">
            <span class="dgr gt-${i.rarity}">${j[i.rarity].label}</span>
            <span class="dlv tx-sm" style="color:#fde047">★${c.stars}</span>
            ${a?`<div class="cd-mask tn" id="cd-mask-${r}" style="display:none"></div>`:""}
          </button>
        `}).join("")}
    </div>
  `}function ft(e,a=38,t=!1){const s=A(n.circle),o=n.decks[e];return[0,1,2,3,4,5].slice(0,s).map(r=>{const d=o[r];if(!d)return`<button class="dslot locked" data-act="tab" data-val="book" style="width:${a}px;height:${a}px;border-color:#ffd23f;flex:none;box-shadow:0 3px 8px rgba(0,0,0,.48)"><span class="j" style="font-size:9.5px;color:#fde047">+</span></button>`;const i=w.find(g=>g.id===d),c=n.spells[d];return`
      <button class="dslot gr-${i.rarity}" data-act="detail" data-val="${d}" style="width:${a}px;height:${a}px;flex:none;box-shadow:0 3px 8px rgba(0,0,0,.55)">
        <img src="${i.img}" alt="${i.name}">
        ${t?`<div class="cd-curtain" id="cd-cur-${r}"></div><div class="cd-sec tn" id="cd-sec-${r}"></div>`:""}
        <span class="dlv tx-sm" style="color:#fde047;z-index:4">★${c.stars}</span>
      </button>
    `}).join("")}function Ta(){const e=je(n),a=w.filter(c=>Q(n.spells[c.id],n.circle,c.rarity)).length,t=n.freeSummonDay!==U()||ot(),s=n.tickets+n.weeklyRaidLeft,o=l.tab==="research"?"book":l.tab==="wardrobe"?"grow":l.tab,r=[],d=[];if(E(n,"grow")&&r.push({act:"gnb",val:"grow",label:"장비",ico:x.gGrow,tone:"sr-green",on:o==="grow"}),E(n,"book")&&r.push({act:"gnb",val:"book",label:"마법",ico:x.gBook,tone:"sr-purple",dot:a>0?String(a):void 0,on:o==="book"}),E(n,"summon")&&r.push({act:"gnb",val:"summon",label:"상점",ico:x.shop,tone:"sr-gold",dot:t?"N":void 0,on:o==="summon"}),E(n,"circle")){const g={swarm:"포위",march:"돌파",pursuit:"추격",patrol:"순찰",lure:"유인"}[n.huntStyle]??"사냥";d.push({act:"cycle-hunt",val:"",label:g,ico:x.sword,tone:"sr-green"})}E(n,"dungeon")&&d.push({act:"gnb",val:"dungeon",label:"던전",ico:x.gDungeon,tone:"sr-cyan",dot:s>0?String(s):void 0,on:o==="dungeon"}),E(n,"circle")&&d.push({act:"gnb",val:"circle",label:"승급",ico:x.crown,tone:"sr-red",dot:e.ready?"!":void 0,pulse:e.ready,on:o==="circle"});const i=c=>`
    <button class="srail-btn ${c.tone} ${c.on?"sr-active":""}" data-act="${c.act}" data-val="${c.val}">
      <span class="srail-orb">${c.ico}</span>
      <span class="tx-sm">${c.label}</span>
      ${c.dot?`<span class="rdot ${c.pulse?"rdot-pulse":""}">${c.dot}</span>`:""}
    </button>
  `;return`
    ${r.length>0?`<div class="side-rail left">${r.map(i).join("")}</div>`:""}
    ${d.length>0?`<div class="side-rail right">${d.map(i).join("")}</div>`:""}
  `}function Ia(){if(F==="c")return"";const e=De();if(e.length===0)return"";const a=l.tab==="research"?"book":l.tab;return`
    <nav class="g-gnb">
      ${e.map(t=>`
        <button class="gnb-btn ${a===t.id?"on":""}" data-act="gnb" data-val="${t.id}">
          ${t.ico}
          <span>${t.label}</span>
          ${t.dot?`<span class="rdot ${t.pulse?"rdot-pulse":""}">${t.dot}</span>`:""}
        </button>
      `).join("")}
    </nav>
  `}function qa(){const e=De().length>0?58:0;if(l.exam)return`
      <section class="g-sheet plum" style="top:550px;bottom:0;border-radius:16px 16px 0 0">
        <div class="g-sheet-body" style="padding:10px 12px 14px;gap:9px">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:10px;background:rgba(251,113,133,.14);border:1px solid rgba(251,113,133,.4)">
            <span class="j" style="font-size:12.5px;color:#fecdd3">[보스] 프리셋 자동 적용됨</span>
            <button class="g-close-sm" data-act="quit-exam">${x.close} 포기</button>
          </div>
          ${gt("boss",!0)}
          <div class="g-well" style="padding:8px 10px;display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:800">
            <span style="color:#93c5fd">승리 보상</span>
            <span style="color:#fde68a">${l.exam.targetCircle}서클 마법진 · 30초 각성 피버 · 보석 +${200+l.exam.targetCircle*50}</span>
          </div>
        </div>
      </section>
    `;if(l.tab==="none"){if(F==="b"){const a=Math.min(100,Math.round(n.grimoireCharge??0)),t=o=>{const r=H[o],d=n.stats[o]??0,i=n.gold>=ue(o,d);return`
          <button id="qstat-${o}" class="side-orb gbtn ${i?o==="atk"?"gbtn-green breathe":"gbtn-green":"gbtn-off"}" data-act="quick-stat" data-val="${o}">
            <span class="tx-sm" style="font-size:12.5px;color:${r.color}">${r.ico} ${r.short}</span>
            <span class="tn tx-sm" style="font-size:10.5px;color:#fff"><b id="qs-lv-${o}">Lv.${d}</b> · <span id="qs-val-${o}" style="color:#bbf7d0">${be(o)}</span></span>
            <span id="qs-cost-${o}" class="tn tx-sm" style="font-size:10.5px;color:#fef08a">${C(Qe(o))} G</span>
          </button>
        `},s=o=>{const r=H[o],d=n.stats[o]??0,i=n.gold>=ue(o,d);return`
          <button id="qstat-${o}" class="tri-stat gbtn ${i?"gbtn-green":"gbtn-off"}" data-act="quick-stat" data-val="${o}">
            <span class="tx-sm" style="font-size:11px;color:${r.color}">${r.ico} ${r.short} <span id="qs-lv-${o}" class="tn" style="font-size:9.5px;color:#fff">Lv.${d}</span></span>
            <span id="qs-val-${o}" class="tn tx-sm" style="font-size:11.5px;color:#bbf7d0">${be(o)}</span>
            <span id="qs-cost-${o}" class="tn tx-sm" style="font-size:9.5px;color:#fef08a">${C(Qe(o))} G</span>
          </button>
        `};return`
        <section class="core-hub" style="bottom:${e}px">
          <div style="display:flex;align-items:center;gap:6px;width:100%">
            <span class="gtag gt-epic" style="font-size:9.5px;padding:2px 6px;flex:none">마력</span>
            <div style="flex:1;height:8px;border-radius:99px;background:#080614;overflow:hidden;border:1px solid rgba(192,132,252,.38)">
              <div id="live-charge-fill" style="width:${a}%;height:100%;background:linear-gradient(90deg,#38bdf8,#c084fc,#fde047);transition:width .2s"></div>
            </div>
            <span id="live-charge-txt" class="tn" style="font-size:10px;font-weight:900;color:#fde68a;width:30px">${a}%</span>
            ${Pa()}
          </div>
          <div class="core-row">
            ${t("atk")}
            <button id="b-core-btn" class="core-orb-btn ${a>=100?"core-ready":""}" data-act="open-grimoire">
              <img src="fusion-lab/img/mage-book.webp" style="width:62px;height:62px;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,.6))">
              <span id="b-core-lbl" class="j tx-sm" style="font-size:11px;color:#fde047;margin-top:1px">${a>=100?"✦ 터치 개봉!":`마력 ${a}%`}</span>
            </button>
            ${t("hp")}
          </div>
          <div class="core-tri">
            ${s("crit")}
            ${s("critDmg")}
            ${s("goldGain")}
          </div>
        </section>
      `}return""}if(E(n,"circle"),l.tab==="grow"){const a=at(n),t=vt(n),s=n.engravings.filter(c=>c.locked).length,o=Math.round(X(n,n.highestStage)*(15+s*18)),r={robe:{lbl:"로브 (10)",img:"art-preview/parts-outfits.webp",names:["견습 블루","학도 네이비","비전 퍼플","성좌 골드","홍염 마도","빙결 성녀","뇌전 로브","아스트랄","성현 백의","아카식 신화"],locks:[1,2,3,4,5,5,6,7,8,9]},face:{lbl:"얼굴 (10)",img:"art-preview/parts-faces-thumb.webp",names:["기본 미소","초롱 눈빛","진지 집중","윙크","자신만만","신비 오드","졸린 천재","불꽃 투지","차분 현자","각성 황금안"],locks:[1,1,2,2,3,4,5,6,7,9]},staff:{lbl:"지팡이 (10)",img:"art-preview/parts-weapons.webp",names:["참나무","청옥 스태프","자수정 로드","성좌 완드","불사조","빙하 셉터","뇌신의 창","별빛 지팡이","현자의 보주","아카식 성유물"],locks:[1,2,3,4,5,5,6,7,8,9]}},d=r[l.wardTab],i=n.wardrobe[l.wardTab];return`
      <section class="g-sheet" style="top:208px;bottom:${e}px">
        <div class="g-sheet-hdr">
          ${x.gGrow}
          <span class="j tx-sm" style="font-size:15px">장비 · 외형</span>
          <span style="margin-left:auto;font-size:10px;font-weight:800;color:#86efac">지팡이 +${a.eqPct+a.ownedPct}% · 정령 +${t}%</span>
          <button class="g-close" data-act="close">${x.close}</button>
        </div>
        <div class="g-sheet-body" style="gap:7px;padding:7px 10px 9px">
          <div class="g-subtabs-4">
            <button class="g-subtab ${l.growSub==="staff"?"on":""}" data-act="grow-sub" data-val="staff" style="font-size:11.5px">지팡이</button>
            <button class="g-subtab ${l.growSub==="familiar"?"on":""}" data-act="grow-sub" data-val="familiar" style="font-size:11.5px">정령</button>
            <button class="g-subtab ${l.growSub==="engrave"?"on":""}" data-act="grow-sub" data-val="engrave" style="font-size:11.5px">각인</button>
            <button class="g-subtab ${l.growSub==="wardrobe"?"on":""}" data-act="grow-sub" data-val="wardrobe" style="font-size:11.5px">옷장</button>
          </div>

          ${l.growSub==="staff"?`
            <div class="g-card-plum" style="padding:8px 9px;display:flex;flex-direction:column;gap:7px">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span class="j" style="font-size:13px;color:#fde68a">지팡이 · 마도구 ${n.circle<3?"(3서클 중급 해금)":""}</span>
                <button data-act="go-gear-summon" style="padding:3px 8px;border-radius:7px;background:rgba(255,210,63,.16);border:1px solid #ffd23f;color:#fde047;font-size:10px;font-weight:900">상점 소환 ↗</button>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
                ${fe.map(c=>{const g=n.staffs[c.id],p=n.equippedStaffId===c.id;return`
                    <button data-act="equip-staff" data-val="${c.id}" class="g-card gr-${c.rarity}" style="padding:5px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;position:relative;opacity:${g.owned?1:.52}">
                      <div style="width:48px;height:48px;border-radius:8px;background:#0a0f22 url('art-preview/parts-weapons.webp') ${c.spriteIdx*-48}px 0px / 480px 48px no-repeat"></div>
                      <span style="font-size:9px;font-weight:900;color:${p?"#fde047":"#e2e8f0"};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:100%">${c.name}</span>
                      <span class="tn" style="font-size:8.5px;color:#86efac">${g.owned?`Lv.${g.lv} +${c.eqMultPct}%`:j[c.rarity].label}</span>
                      ${p?'<span class="scard-eq" style="top:3px;bottom:auto">장착</span>':""}
                    </button>
                  `}).join("")}
              </div>
            </div>
          `:l.growSub==="familiar"?`
            <div class="g-card-plum" style="padding:8px 9px;display:flex;flex-direction:column;gap:7px">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span class="j" style="font-size:13px;color:#7dd3fc">정령 사역마 4슬롯 ${n.circle<5?"(5서클 대마도사 해금)":""}</span>
                <span class="gtag gt-rare">${n.equippedFamiliars.filter(Boolean).length}/4 출격</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
                ${te.map(c=>{const g=n.familiars[c.id],p=n.equippedFamiliars.includes(c.id);return`
                    <button data-act="toggle-fam" data-val="${c.id}" class="g-card gr-${c.rarity}" style="padding:6px;display:flex;flex-direction:column;align-items:center;gap:3px;position:relative;opacity:${g.owned?1:.52}">
                      <img src="${c.img}" style="width:44px;height:44px;border-radius:9px;object-fit:cover">
                      <span class="j" style="font-size:10.5px;color:${p?"#fde047":"#fff"}">${c.name}</span>
                      <span style="font-size:8.5px;color:#86efac">${g.owned?`Lv.${g.lv} · +${c.ownedPct}%`:j[c.rarity].label}</span>
                      ${p?'<span class="scard-eq" style="top:3px;bottom:auto">출격</span>':""}
                    </button>
                  `}).join("")}
              </div>
              <button class="gbtn gbtn-gold" data-act="go-gear-summon" style="height:36px;width:100%;font-size:12.5px"><span class="tx-sm">상점에서 지팡이·정령 소환하기 ↗</span></button>
            </div>
          `:l.growSub==="engrave"?`
            <div style="display:flex;flex-direction:column;gap:7px">
              <div class="g-card-gold" style="padding:8px 10px;font-size:10.5px;font-weight:800;color:#fde68a">
                ✦ 마법 각인 (6서클 현자 해금) · 원하는 S/SS 옵션을 잠그고 나머지만 리롤하세요!
              </div>
              <div style="display:flex;flex-direction:column;gap:6px">
                ${n.engravings.map((c,g)=>{const p=ye[c.grade].color;return`
                    <div class="g-card-plum" style="padding:8px 10px;display:flex;align-items:center;gap:9px;opacity:${n.circle<6?.6:1}">
                      <span style="width:28px;height:26px;border-radius:7px;background:rgba(0,0,0,.45);border:1.5px solid ${p};color:${p};font-family:'Jua',sans-serif;font-size:13px;display:flex;align-items:center;justify-content:center;flex:none">${c.grade}</span>
                      <div style="flex:1">
                        <div class="j" style="font-size:13px;color:#fff">${Ve[c.stat].label} <span class="tn" style="color:${p}">+${c.value}%</span></div>
                        <div style="font-size:9.5px;color:#93c5fd">슬롯 ${g+1} · ${c.locked?"잠금됨 (리롤 시 유지)":"변경 가능"}</div>
                      </div>
                      <button data-act="lock-eng" data-val="${g}" style="padding:5px 9px;border-radius:8px;font-size:10.5px;font-weight:900;border:1px solid ${c.locked?"#ffd23f":"rgba(148,163,184,.35)"};background:${c.locked?"rgba(255,210,63,.2)":"#121833"};color:${c.locked?"#fde047":"#cbd5e1"}">${c.locked?"🔒 잠금":"해제"}</button>
                    </div>
                  `}).join("")}
              </div>
              <button class="gbtn ${n.circle>=6&&n.gold>=o?"gbtn-purple sheen":"gbtn-slate"}" data-act="reroll-eng" style="height:44px;width:100%;font-size:14px">
                <span class="tx">${n.circle>=6?`잠금 제외 각인 리롤 (${C(o)} G)`:"6서클(현자) 승급 후 해금"}</span>
              </button>
            </div>
          `:`
            <div style="display:flex;flex-direction:column;gap:8px">
              <div class="g-well" style="padding:3px;display:grid;grid-template-columns:repeat(3,1fr);gap:4px">
                ${["robe","face","staff"].map(c=>`
                  <button data-act="wtab" data-val="${c}" style="height:28px;border-radius:8px;font-family:'Jua',sans-serif;font-size:12px;background:${l.wardTab===c?"linear-gradient(180deg,#5b439e,#3d2b73)":"transparent"};color:${l.wardTab===c?"#fff":"#94a3b8"}">${r[c].lbl}</button>
                `).join("")}
              </div>
              <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">
                ${d.names.map((c,g)=>{const p=!Xe(n,l.wardTab,g,d.locks[g]),m=i===g;return`
                    <button data-act="wpick" data-val="${g}" class="g-card-plum" style="padding:4px;border:${m?"2px solid #ffd23f":"1px solid rgba(165,180,252,.22)"};display:flex;flex-direction:column;align-items:center;gap:3px;position:relative;opacity:${p?.6:1}">
                      <div style="width:52px;height:52px;border-radius:8px;background:#0d1024 url('${d.img}') ${g*-52}px 0px / 520px 52px no-repeat"></div>
                      <span style="font-size:9px;font-weight:800;color:${m?"#fde047":"#cbd5e1"};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:100%">${c}</span>
                      ${p?`<span class="gtag gt-epic" style="position:absolute;left:3px;top:3px;font-size:8px;padding:0 4px">${d.locks[g]}서클</span>`:""}
                    </button>
                  `}).join("")}
              </div>
              <div class="g-well" style="padding:6px 10px;text-align:center;font-size:10.5px;font-weight:800;color:#86efac">
                현재 외형 수집 보너스: 마력 +${n.circle*4}% (서클 승급 시 새 외형 자동 해금)
              </div>
            </div>
          `}
        </div>
      </section>
    `}if(l.tab==="circle"){const a=P[n.circle-1],t=P[Math.min(P.length-1,l.circleView-1)],s=je(n),o=J(n.stage);Ue[n.circlePhase-1];const r=wt(n.circle,n.circlePhase),d=n.circlePhase<5&&n.highestStage>=r,i=a.bonusMult*yt(n.circlePhase),c=K[a.circle-1]??"마법사",g=K[t.circle-1]??"마법사";return`
      <section class="g-sheet plum" style="top:208px;bottom:58px">
        <div class="g-sheet-hdr">
          ${x.crown}
          <span class="j tx-sm" style="font-size:15px">마법사 승급</span>
          <span class="gtag gt-legend" style="margin-left:auto">${c} · ${n.circle}서클</span>
          <button class="g-close" data-act="close">${x.close}</button>
        </div>
        <div class="g-sheet-body" style="gap:6px;padding:7px 10px 8px">
          <div style="padding:5px 9px;border-radius:9px;background:rgba(253,224,71,.1);border:1px solid rgba(253,224,71,.32);font-size:10px;font-weight:800;color:#fef08a;line-height:1.35">
            ✦ <b>서클 = 마법사 계급!</b> 견습(1서클) → 대마법사(9서클) 승급 시 마법 슬롯·화력·새 콘텐츠가 열립니다.
          </div>
          <div class="g-subtabs">
            <button class="g-subtab ${l.circleSub==="curriculum"?"on":""}" data-act="circle-sub" data-val="curriculum">계급 승급 (1~9서클)</button>
            <button class="g-subtab ${l.circleSub==="constellation"?"on":""}" data-act="circle-sub" data-val="constellation">성좌 각성 ${n.circle<7?"🔒7서클":`✦${n.starEssence}`}</button>
          </div>

          ${l.circleSub==="curriculum"?`
            <div class="g-well" style="padding:5px;display:flex;flex-direction:column;gap:4px">
              <div style="display:grid;grid-template-columns:repeat(9,1fr);gap:2.5px">
                ${P.map(p=>{const m=p.circle<=n.circle,b=p.circle===l.circleView,f=K[p.circle-1]??"";return`<button data-act="circle-view" data-val="${p.circle}" style="height:32px;border-radius:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05;border:${b?"2px solid #ffd23f":m?"1px solid #38bdf8":"1px solid rgba(148,163,184,.25)"};background:${b?"linear-gradient(180deg,#ffe066,#d97706)":m?"linear-gradient(180deg,#1d4ed8,#1e3a8a)":"#0e1326"};color:${b?"#231100":m?"#fff":"#64748b"}"><span class="j" style="font-size:10px">${p.circle}</span><span style="font-size:7px;font-weight:900;opacity:.92">${f.slice(0,3)}</span></button>`}).join("")}
              </div>
              <div style="display:flex;align-items:center;gap:4px;padding-top:2px">
                <div style="flex:1;display:grid;grid-template-columns:repeat(5,1fr);gap:3px">
                  ${Ue.map((p,m)=>{const b=m+1,f=b<=n.circlePhase;return`<div style="padding:2px 0;border-radius:5px;text-align:center;font-size:9px;font-weight:900;border:1px solid ${f?"#4ade80":"rgba(148,163,184,.22)"};background:${f?"rgba(34,197,94,.2)":"#0a0f22"};color:${f?"#86efac":"#64748b"}">${b}.${p}</div>`}).join("")}
                </div>
                <button class="gbtn ${d?"gbtn-green sheen":"gbtn-slate"}" data-act="phase-up" style="width:90px;height:26px;font-size:9.5px;border-radius:7px;flex:none">
                  <span class="tx-sm">${n.circlePhase>=5?"원만 완료!":d?"단계 돌파!":`St.${r} 돌파`}</span>
                </button>
              </div>
            </div>

            <div class="g-card-gold" style="padding:7px 8px">
              <div style="display:grid;grid-template-columns:1fr 18px 1fr;align-items:center;gap:4px">
                <div class="g-well" style="padding:6px;text-align:center">
                  <span class="gtag gt-rare">현재 · ${c} (${a.circle}서클)</span>
                  <div class="j" style="font-size:12px;margin-top:2px">${a.title}</div>
                  <div class="tn" style="font-size:10.5px;color:#93c5fd;font-weight:800;margin-top:3px">마력 ×${i<100?i.toFixed(2):C(i)}</div>
                  <div style="font-size:9px;color:#cbd5e1">슬롯 ${a.slots}칸 · 스탯 상한 ${Number.isFinite(W(a.circle,"atk"))?`Lv.${W(a.circle,"atk")}`:"무제한"}</div>
                </div>
                <div class="j" style="text-align:center;font-size:15px;color:#fde047">&raquo;</div>
                <div style="padding:6px;text-align:center;border-radius:10px;background:linear-gradient(180deg,rgba(255,210,63,.16),rgba(139,92,246,.16));border:1.5px solid rgba(255,210,63,.65)">
                  <span class="gtag gt-legend">${t.circle===n.circle+1?"다음 승급":"미리보기"} · ${g} (${t.circle}서클)</span>
                  <div class="j" style="font-size:12px;margin-top:2px;color:#fef08a">${t.title}</div>
                  <div class="tn" style="font-size:11px;color:#86efac;font-weight:900;margin-top:3px">마력 ×${t.bonusMult<100?t.bonusMult.toFixed(2):C(t.bonusMult)} ▲</div>
                  <div style="font-size:9px;color:#fde68a;font-weight:800">상한 ${Number.isFinite(W(t.circle,"atk"))?`Lv.${W(t.circle,"atk")}`:"무제한"} ▲ · ${t.unlockSummary}</div>
                </div>
              </div>
            </div>

            <div class="g-well" style="padding:4px 6px;display:grid;grid-template-columns:repeat(6,1fr);gap:3px;text-align:center">
              ${ce.map(p=>{const m=n.circle>=p.unlockCircle,b=o.id===p.id;return`<div style="padding:3px 2px;border-radius:6px;border:1px solid ${b?"#ffd23f":m?"rgba(56,189,248,.4)":"rgba(148,163,184,.18)"};background:${b?"rgba(255,210,63,.16)":"#0a0f22"};opacity:${m?1:.5}"><div class="j" style="font-size:9.5px;color:${b?"#fde047":"#e2e8f0"}">${p.name}</div><div style="font-size:7.5px;color:#93c5fd">${p.unlockCircle}서클</div></div>`}).join("")}
            </div>

            <div class="g-card-plum" style="padding:6px 9px;display:flex;flex-direction:column;gap:4px;overflow-y:auto;flex:1">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span class="j" style="font-size:12px;color:#fde68a">${n.circle<P.length?`${K[n.circle]} (${n.circle+1}서클) 승급 자격`:"최고 계급 9서클 대마법사 달성!"}</span>
                <span class="gtag ${s.ready?"gt-common":"gt-rare"}">${s.ready?"승급 가능!":"진행 중"}</span>
              </div>
              ${s.items.map(p=>`
                <div style="display:flex;align-items:center;gap:6px;padding:3.5px 7px;border-radius:7px;background:rgba(10,14,32,.6);border:1px solid ${p.ok?"rgba(74,222,128,.35)":"rgba(148,163,184,.2)"}">
                  ${p.ok?x.check:x.lock}
                  <span style="font-size:10px;font-weight:800;flex:1">${p.label}</span>
                  <span class="tn" style="font-size:9.5px;font-weight:900;color:${p.ok?"#86efac":"#fde047"}">${p.cur} / ${p.req}</span>
                  ${!p.ok&&p.targetTab!=="circle"?`<button data-act="tab" data-val="${p.targetTab}" style="padding:1px 6px;border-radius:5px;background:rgba(56,189,248,.16);border:1px solid rgba(56,189,248,.4);font-size:8.5px;font-weight:800;color:#7dd3fc">이동</button>`:""}
                </div>
              `).join("")}
            </div>

            <div style="margin-top:auto">
              <button class="gbtn ${s.ready?"gbtn-gold sheen":"gbtn-slate"}" data-act="start-exam" style="height:42px;width:100%;font-size:14px">
                <span class="tx">${n.circle>=P.length?"9서클 대마법사 완성!":s.ready?`${K[n.circle]} (${n.circle+1}서클) 승급 시험 도전!`:`${K[n.circle]} (${n.circle+1}서클) 승급 조건을 달성하세요`}</span>
                ${n.circle<P.length?`<span style="font-size:9px;color:${s.ready?"#3d1d00":"#cbd5e1"};font-weight:900">시험관: ${P[n.circle].examinerName} · HP ${C(ht(n.circle+1))}</span>`:""}
              </button>
            </div>
          `:`
            <div class="g-card-gold" style="padding:8px 10px;display:flex;align-items:center;justify-content:space-between">
              <div>
                <div class="j" style="font-size:13px;color:#fde047">아카식 성좌판 (7서클 해금)</div>
                <div style="font-size:9.5px;color:#cbd5e1">주간 레이드 한정 재화로 점등하는 장기 곱연산 축</div>
              </div>
              <div style="text-align:right;font-size:10.5px;font-weight:900" class="tn">
                <div style="color:#7dd3fc">성좌 정수 ${n.starEssence}</div>
                <div style="color:#f472b6">초월 인장 ${n.ascendSeals}</div>
              </div>
            </div>
            <div style="flex:1;display:flex;flex-direction:column;gap:6px;overflow-y:auto;padding-right:2px">
              ${Pe.map(p=>{const m=n.constellations[p.id]??0,b=Math.round(p.baseEssence*(1+m*.4)),f=p.baseSeals+Math.floor(m/4),v=n.circle>=7&&m<p.maxLv&&n.starEssence>=b&&n.ascendSeals>=f;return`
                  <div class="g-card-plum" style="padding:7px 9px;display:flex;align-items:center;gap:9px;opacity:${n.circle<7?.6:1}">
                    <div style="width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,${p.color},#120e24);border:1.5px solid ${p.color};display:flex;align-items:center;justify-content:center;font-family:'Jua',sans-serif;font-size:13px;color:#fff;flex:none">✦</div>
                    <div style="flex:1;min-width:0">
                      <div class="j" style="font-size:12.5px">${p.name} <span class="tn" style="font-size:10px;color:#93c5fd">Lv.${m}/${p.maxLv}</span></div>
                      <div style="font-size:10px;font-weight:800;color:#86efac">${p.desc}</div>
                    </div>
                    <button class="gbtn ${v?"gbtn-gold":"gbtn-slate"}" data-act="up-const" data-val="${p.id}" style="width:80px;height:34px;font-size:10.5px;flex:none">
                      <span class="tx-sm">${m>=p.maxLv?"완성":"성좌 점등"}</span>
                      <span class="tn" style="font-size:8.5px;color:#fef08a">정수${b}·인장${f}</span>
                    </button>
                  </div>
                `}).join("")}
            </div>
            <div class="g-well" style="padding:5px 9px;display:flex;align-items:center;justify-content:space-between;font-size:10px;font-weight:800">
              <span style="color:#cbd5e1">성좌 정수·인장 획득처</span>
              <button data-act="go-weekly" style="padding:3px 8px;border-radius:6px;background:rgba(244,114,182,.18);border:1px solid #f472b6;color:#fbcfe8">주간 레이드 ›</button>
            </div>
          `}
        </div>
      </section>
    `}if(l.tab==="book"){const a=xe(n.circle),t=w.filter(i=>Q(n.spells[i.id],n.circle,i.rarity)).length,s=l.rarityFilter==="all"?w:w.filter(i=>i.rarity===l.rarityFilter),o=w.filter(i=>n.spells[i.id].owned).length,r=[["all","전체"],["ancient","고대"],["mythic","신화"],["legend","전설"],["epic","에픽"],["rare","레어"],["common","일반"]],d=E(n,"research");return`
      <section class="g-sheet plum" style="top:208px;bottom:58px">
        <div class="g-sheet-hdr">
          ${x.gBook}
          <span class="j tx-sm" style="font-size:15px">마법</span>
          <span class="gtag gt-epic" style="font-size:9px">상한 ★${a}</span>
          <button data-act="go-shop" style="margin-left:auto;padding:2.5px 8px;border-radius:999px;background:rgba(255,210,63,.16);border:1px solid #ffd23f;font-size:9.5px;font-weight:900;color:#fde047">상점 소환 ↗</button>
          <button class="g-close" data-act="close">${x.close}</button>
        </div>
        <div class="g-sheet-body" style="gap:6px;padding:7px 10px 8px">
          ${d?`
            <div class="g-subtabs">
              <button class="g-subtab on" data-act="tab" data-val="book">마법 목록 (${o}/${w.length})</button>
              <button class="g-subtab" data-act="tab" data-val="research">${x.flask} 마법서 연구 <span class="gtag gt-legend" style="font-size:8.5px;padding:0 4px">Lv.${ie(n)}</span></button>
            </div>
          `:""}

          <div class="g-well" style="padding:6px 8px;display:flex;flex-direction:column;gap:5px">
            <div style="display:flex;align-items:center;gap:5px">
              <span class="j" style="font-size:11.5px;color:#cbd5e1">프리셋</span>
              <button data-act="preset" data-val="hunt" style="padding:2px 8px;border-radius:7px;font-size:10px;font-weight:900;border:1px solid ${n.preset==="hunt"?"#ffd23f":"rgba(148,163,184,.3)"};background:${n.preset==="hunt"?"linear-gradient(180deg,#ffe066,#d98200)":"#131c38"};color:${n.preset==="hunt"?"#231100":"#94a3b8"}">1. 사냥</button>
              <button data-act="preset" data-val="boss" style="padding:2px 8px;border-radius:7px;font-size:10px;font-weight:900;border:1px solid ${n.preset==="boss"?"#fb7185":"rgba(148,163,184,.3)"};background:${n.preset==="boss"?"linear-gradient(180deg,#fb7185,#be123c)":"#131c38"};color:${n.preset==="boss"?"#fff":"#94a3b8"}">2. 보스</button>
              <button data-act="auto-equip" style="margin-left:auto;padding:2px 8px;border-radius:7px;font-size:9.5px;font-weight:900;background:rgba(56,189,248,.16);border:1px solid rgba(56,189,248,.55);color:#7dd3fc">자동 편성</button>
            </div>
            ${gt(n.preset,!1)}
          </div>

          <div style="display:flex;gap:2.5px">
            ${r.map(([i,c])=>`
              <button data-act="rfilter" data-val="${i}" style="flex:1;padding:3px 0;border-radius:999px;font-size:9px;font-weight:900;border:1px solid ${l.rarityFilter===i?"#ffd23f":"rgba(165,180,252,.2)"};background:${l.rarityFilter===i?"linear-gradient(180deg,#4c3888,#312260)":"#120e24"};color:${l.rarityFilter===i?"#fde047":"#94a3b8"}">${c}</button>
            `).join("")}
          </div>

          <div class="g-grid4" style="flex:1;align-content:start;overflow-y:auto;padding-right:2px">
            ${s.map(i=>{const c=n.spells[i.id],g=!c.owned,p=c.owned&&c.stars>=a,m=Be(i.rarity,c.stars),b=Q(c,n.circle,i.rarity),f=g?0:p?100:Math.min(100,Math.round(c.shards/m*100)),v=n.decks[n.preset].includes(i.id),$=et(c.stars);return`
                <button class="scard gr-${i.rarity} ${g?"dimmed":""}" data-act="detail" data-val="${i.id}">
                  <div class="scard-art" style="height:56px">
                    <img src="${i.img}" alt="${i.name}">
                    <div class="scard-top">
                      <span class="gtag gt-${i.rarity}" style="font-size:8px;padding:1px 3.5px">${j[i.rarity].label}</span>
                      ${g?"":`<span class="tx-sm tn" style="font-size:8.5px;font-weight:900">Lv.${c.lv}</span>`}
                    </div>
                    ${v?'<span class="scard-eq" style="bottom:14px">장착</span>':""}
                    ${b?`<span style="position:absolute;left:3px;bottom:14px;padding:0 4px;border-radius:4px;background:linear-gradient(180deg,#4ade80,#16a34a);color:#042010;font-family:'Jua',sans-serif;font-size:8px">★진화</span>`:""}
                    ${g?`<div class="scard-lock">${x.lock}<span style="font-size:8px;font-weight:900;color:#fde68a">서고 Lv.${Ut(i.rarity)}</span></div>`:`<div class="stars-row">${Ct(c.stars)}</div>`}
                  </div>
                  <div class="scard-name">${i.name}</div>
                  <div class="scard-bar">
                    <div class="scard-fill ${p?"maxed":b?"ready":""}" style="width:${f}%"></div>
                    <span class="scard-bartxt tn">${g?"미보유":p?`${$.label} MAX`:`${c.shards}/${m}`}</span>
                  </div>
                </button>
              `}).join("")}
          </div>

          <div style="display:grid;grid-template-columns:1fr 1.25fr;gap:8px;margin-top:auto">
            <button class="gbtn gbtn-purple" data-act="soul-open" style="height:40px;font-size:12.5px">
              <span class="tx-sm">영혼석 교환 (${n.soulStones})</span>
            </button>
            <button class="gbtn ${t>0?"gbtn-gold sheen breathe":"gbtn-off"}" data-act="bulk-evo" style="height:40px;font-size:13.5px">
              <span class="gbtn-row tx">${x.spark} 일괄 진화 (${t})</span>
            </button>
          </div>
        </div>
      </section>
    `}if(l.tab==="research"){const a=w.filter(o=>n.spells[o.id].owned).length,t=Se.filter(o=>o.track===l.resTrack),s=n.activeResearch?Se.find(o=>o.id===n.activeResearch.nodeId):null;return`
      <section class="g-sheet plum" style="top:208px;bottom:58px">
        <div class="g-sheet-hdr">
          ${x.flask}
          <span class="j tx-sm" style="font-size:15.5px">마법서 연구</span>
          <div style="margin-left:auto;padding:2px 8px;border-radius:999px;background:rgba(56,189,248,.16);border:1px solid rgba(56,189,248,.48);font-size:10px;font-weight:900;color:#7dd3fc" class="tn">${C(n.rp)} RP</div>
          <button class="g-close" data-act="close">${x.close}</button>
        </div>
        <div class="g-sheet-body" style="gap:7px;padding:7px 10px 8px">
          <div class="g-subtabs">
            <button class="g-subtab" data-act="tab" data-val="book">마법 목록 (${a}/${w.length})</button>
            <button class="g-subtab on" data-act="tab" data-val="research">${x.flask} 마법서 연구 <span class="gtag gt-legend" style="font-size:8.5px;padding:0 4px">Lv.${ie(n)}</span></button>
          </div>

          ${s?`
            <div class="g-card-gold" style="padding:8px 10px;display:flex;align-items:center;gap:9px">
              <img src="${s.img}" style="width:44px;height:44px;border-radius:9px;object-fit:cover" class="gr-epic">
              <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:3px">
                <div class="j" style="font-size:12.5px;color:#fef08a">${s.name} (Lv.${n.researchLevels[s.id]}→${n.researchLevels[s.id]+1})</div>
                <div style="display:flex;align-items:center;gap:6px">
                  <div style="flex:1;height:8px;border-radius:999px;background:#080c1c;overflow:hidden"><div id="res-fill" style="width:30%;height:100%;background:linear-gradient(90deg,#38bdf8,#c084fc)"></div></div>
                  <span id="res-rem" class="tn" style="font-size:9.5px;font-weight:900;color:#7dd3fc">00:30</span>
                </div>
              </div>
              <button class="gbtn gbtn-green sheen breathe" data-act="finish-res" style="width:66px;height:38px;font-size:11px;flex:none"><span class="tx-sm">즉시 완료</span></button>
            </div>
          `:""}

          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px">
            ${[["basic","기초 술식"],["elem","원소 콤보"],["high","고위 금주"]].map(([o,r])=>`
              <button data-act="rtrack" data-val="${o}" style="padding:5px 4px;border-radius:8px;font-size:10.5px;font-weight:900;border:1px solid ${l.resTrack===o?"#ffd23f":"rgba(148,163,184,.25)"};background:${l.resTrack===o?"linear-gradient(180deg,#44337a,#2b1e54)":"#120e24"};color:${l.resTrack===o?"#fde047":"#94a3b8"}">${r}</button>
            `).join("")}
          </div>

          <div style="flex:1;display:flex;flex-direction:column;gap:6px;overflow-y:auto">
            ${t.map(o=>{const r=n.researchLevels[o.id]??0,d=n.circle<o.unlockCircle,i=r>=o.maxLv,c=Math.round(o.baseCostRp*(1+r*.35)),g=!d&&!i&&!n.activeResearch&&n.rp>=c;return`
                <div class="g-card-plum" style="padding:7px 8px;display:flex;align-items:center;gap:8px;opacity:${d?.65:1}">
                  <img src="${o.img}" style="width:40px;height:40px;border-radius:8px;object-fit:cover" class="${i?"gr-legend":"gr-rare"}">
                  <div style="flex:1;min-width:0">
                    <div class="j" style="font-size:12.5px">${o.name} <span class="tn" style="font-size:10px;color:#93c5fd">Lv.${r}/${o.maxLv}</span></div>
                    <div style="font-size:10px;font-weight:800;color:#86efac">${o.desc}</div>
                  </div>
                  ${d?`<span class="gtag gt-epic">${o.unlockCircle}C</span>`:i?'<span class="gtag gt-legend">완료</span>':`
                    <button class="gbtn ${g?"gbtn-blue":"gbtn-off"}" data-act="start-res" data-val="${o.id}" style="width:72px;height:34px;font-size:11px;flex:none">
                      <span class="tx-sm">연구 시작</span>
                      <span class="tn" style="font-size:9.5px;color:#fef08a">${c} RP</span>
                    </button>
                  `}
                </div>
              `}).join("")}
          </div>

          ${E(n,"dungeon")?`
            <div class="g-well" style="padding:6px 9px;display:flex;align-items:center;justify-content:space-between;font-size:10px;font-weight:800;margin-top:auto">
              <span style="color:#cbd5e1">RP 던전</span>
              <button data-act="go-dungeon" data-val="rp" style="padding:3px 7px;border-radius:6px;background:rgba(56,189,248,.16);border:1px solid rgba(56,189,248,.45);color:#7dd3fc">고대 서고 ›</button>
            </div>
          `:""}
        </div>
      </section>
    `}if(l.tab==="dungeon")return Tt();if(l.tab==="summon"){const a=n.freeSummonDay!==U(),t=ot(),s=V(n.totalSummons),o=V(n.gearSummons);return`
      <section class="g-sheet plum" style="top:208px;bottom:58px">
        <div class="g-sheet-hdr">
          ${x.shop}
          <span class="j tx-sm" style="font-size:15px">상점 · 소환</span>
          ${l.shopSub==="summon"?`
            <button data-act="toggle-skip" style="margin-left:auto;padding:3px 7px;border-radius:999px;font-size:9.5px;font-weight:800;border:1px solid ${l.summonSkip?"#4ade80":"rgba(148,163,184,.35)"};background:${l.summonSkip?"rgba(34,197,94,.2)":"#120e24"};color:${l.summonSkip?"#86efac":"#94a3b8"}">스킵 ${l.summonSkip?"ON":"OFF"}</button>
            <button data-act="prob-open" style="display:inline-flex;align-items:center;gap:3px;padding:3px 7px;border-radius:999px;background:rgba(56,189,248,.16);border:1px solid rgba(56,189,248,.4);font-size:9.5px;font-weight:800;color:#93c5fd">${x.info} 확률</button>
          `:`<span style="margin-left:auto;font-size:10px;font-weight:800;color:#fde68a">영혼석 ${n.soulStones}개</span>`}
          <button class="g-close" data-act="close">${x.close}</button>
        </div>
        <div class="g-sheet-body" style="gap:7px;padding:7px 10px 9px">
          <div class="g-subtabs-3">
            <button class="g-subtab ${l.shopSub==="summon"?"on":""}" data-act="shop-sub" data-val="summon">소환 ${a?'<span class="gtag gt-common" style="font-size:8px;padding:0 4px">무료</span>':""}</button>
            <button class="g-subtab ${l.shopSub==="exchange"?"on":""}" data-act="shop-sub" data-val="exchange">교환 ${t?'<span class="gtag gt-legend" style="font-size:8px;padding:0 4px">N</span>':""}</button>
            <button class="g-subtab ${l.shopSub==="package"?"on":""}" data-act="shop-sub" data-val="package">패키지</button>
          </div>

          ${l.shopSub==="summon"?`
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
              <button data-act="sum-sub" data-val="magic" style="height:28px;border-radius:8px;font-family:'Jua',sans-serif;font-size:11.5px;border:1.5px solid ${l.summonSub==="magic"?"#ffd23f":"rgba(165,180,252,.22)"};background:${l.summonSub==="magic"?"rgba(255,210,63,.16)":"#0d1024"};color:${l.summonSub==="magic"?"#fde047":"#94a3b8"}">마법 소환 · Lv.${s.lv}</button>
              <button data-act="sum-sub" data-val="gear" style="height:28px;border-radius:8px;font-family:'Jua',sans-serif;font-size:11.5px;border:1.5px solid ${l.summonSub==="gear"?"#4ade80":"rgba(165,180,252,.22)"};background:${l.summonSub==="gear"?"rgba(74,222,128,.16)":"#0d1024"};color:${l.summonSub==="gear"?"#86efac":"#94a3b8"}">지팡이·정령 ${n.circle<2&&n.totalSummons<20?"🔒Lv2":`Lv.${o.lv}`}</button>
            </div>

            ${l.summonSub==="magic"?`
              <div class="g-card-gold" style="padding:10px;text-align:center;background:radial-gradient(circle at 50% 30%,#3d286b,#181132 72%)">
                <div style="display:flex;justify-content:center;gap:6px;margin-bottom:4px">
                  <span class="gtag gt-rare">마법 소환 Lv.${s.lv} / 10</span>
                  <span class="gtag gt-common">+10 RP / 1회</span>
                </div>
                <div style="height:78px;display:flex;align-items:center;justify-content:center">
                  <img src="fusion-lab/img/mage-book.webp" style="width:70px;height:70px;object-fit:contain;filter:drop-shadow(0 8px 14px rgba(0,0,0,.65))">
                </div>
                <div style="display:flex;align-items:center;gap:6px;margin-top:4px">
                  <span style="font-size:9.5px;font-weight:900;color:#fde68a">Lv.${s.lv}</span>
                  <div style="flex:1;height:7px;border-radius:999px;background:#080c1c;overflow:hidden"><div style="width:${s.pct}%;height:100%;background:linear-gradient(90deg,#38bdf8,#fde047)"></div></div>
                  <span class="tn" style="font-size:9.5px;font-weight:900;color:#7dd3fc">${s.nextReq?`${n.totalSummons}/${s.nextReq}`:"MAX"}</span>
                </div>
              </div>

              <div class="g-card-plum" style="padding:8px 10px;display:flex;flex-direction:column;gap:5px">
                <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800">
                  <span style="color:#fde68a">전설 확정 천장</span>
                  <span class="tn" style="color:#86efac">${n.pityCount} / 100</span>
                </div>
                <div style="height:8px;border-radius:999px;background:#090d1f;overflow:hidden"><div style="width:${Math.min(100,n.pityCount)}%;height:100%;background:linear-gradient(90deg,#a855f7,#ffd23f)"></div></div>
              </div>

              <div style="display:grid;grid-template-columns:1fr 1.2fr 1fr;gap:7px">
                <button class="gbtn ${a?"gbtn-green sheen breathe":n.gems>=_[1]?"gbtn-blue":"gbtn-off"}" data-act="summon" data-val="1" style="height:48px;font-size:13px">
                  <span class="tx-sm">1회 소환</span>
                  <span style="font-size:10px;color:${a?"#fef08a":"#dbeafe"};font-weight:900">${a?"무료!":`보석 ${_[1]}`}</span>
                </button>
                <button class="gbtn ${n.gems>=_[10]?"gbtn-gold sheen breathe":"gbtn-off"}" data-act="summon" data-val="10" style="height:48px;font-size:14.5px">
                  <span class="tx">10회 소환</span>
                  <span class="gbtn-row tn" style="font-size:10.5px;color:${n.gems>=_[10]?"#2b1200":"#cbd5e1"};font-weight:900">${x.gem} ${_[10]}</span>
                </button>
                <button class="gbtn ${n.gems>=_[30]?"gbtn-purple":"gbtn-off"}" data-act="summon" data-val="30" style="height:48px;font-size:13px">
                  <span class="tx-sm">30회 소환</span>
                  <span class="gbtn-row tn" style="font-size:10px;color:#fef08a">${x.gem} ${_[30]}</span>
                </button>
              </div>
            `:`
              <div class="g-card-gold" style="padding:11px;text-align:center;background:radial-gradient(circle at 50% 30%,#273c6b,#13102b 72%)">
                <div style="display:flex;justify-content:center;gap:6px;margin-bottom:5px">
                  <span class="gtag gt-rare">지팡이·정령 Lv.${o.lv}</span>
                  <span class="gtag gt-epic">${n.circle>=5?"지팡이+정령 출현":"마법 소환 Lv2 해금"}</span>
                </div>
                <div style="height:82px;display:flex;align-items:center;justify-content:center">
                  <img src="fusion-lab/compare/familiar.webp" style="width:70px;height:70px;border-radius:14px;object-fit:cover" class="gr-legend">
                </div>
                <div style="display:flex;align-items:center;gap:6px;margin-top:6px">
                  <span style="font-size:9.5px;font-weight:900;color:#fde68a">Lv.${o.lv}</span>
                  <div style="flex:1;height:7px;border-radius:999px;background:#080c1c;overflow:hidden"><div style="width:${o.pct}%;height:100%;background:linear-gradient(90deg,#4ade80,#38bdf8)"></div></div>
                  <span class="tn" style="font-size:9.5px;font-weight:900;color:#7dd3fc">${o.nextReq?`${n.gearSummons}/${o.nextReq}`:"MAX"}</span>
                </div>
              </div>

              <div style="display:grid;grid-template-columns:1fr 1.35fr;gap:8px">
                <button class="gbtn ${n.circle>=2||n.totalSummons>=20?"gbtn-blue":"gbtn-slate"}" data-act="gear-summon" data-val="1" style="height:48px;font-size:13.5px">
                  <span class="tx-sm">1회 소환</span>
                  <span class="gbtn-row tn" style="font-size:10px;color:#fef08a">${x.gem} ${Ke[1]}</span>
                </button>
                <button class="gbtn ${n.circle>=2||n.totalSummons>=20?"gbtn-gold sheen":"gbtn-slate"}" data-act="gear-summon" data-val="10" style="height:48px;font-size:14px">
                  <span class="tx">${n.circle>=2||n.totalSummons>=20?"10회 지팡이·정령 소환":"마법 소환 Lv.2 해금"}</span>
                  <span class="gbtn-row tn" style="font-size:10.5px;color:#2b1200;font-weight:900">${x.gem} ${Ke[10]}</span>
                </button>
              </div>
            `}
          `:l.shopSub==="exchange"?`
            <div style="display:flex;flex-direction:column;gap:7px">
              <div class="g-card-gold" style="padding:9px 10px;display:flex;align-items:center;gap:10px">
                <div style="width:40px;height:40px;border-radius:10px;background:rgba(232,121,249,.18);border:1.5px solid #e879f9;display:flex;align-items:center;justify-content:center;flex:none">${x.gem}</div>
                <div style="flex:1">
                  <div class="j" style="font-size:13.5px;color:#fde047">일일 무료 보석 지원</div>
                  <div style="font-size:10px;color:#cbd5e1">매일 1회 보석 +50 무료 수령</div>
                </div>
                <button class="gbtn ${t?"gbtn-green sheen":"gbtn-off"}" data-act="claim-free-gem" style="width:82px;height:36px;font-size:12px">
                  <span class="tx-sm">${t?"무료 받기":"수령 완료"}</span>
                </button>
              </div>

              <div class="g-card-plum" style="padding:9px 10px;display:flex;align-items:center;gap:10px">
                <div style="width:40px;height:40px;border-radius:10px;background:rgba(56,189,248,.18);border:1.5px solid #38bdf8;display:flex;align-items:center;justify-content:center;flex:none">${x.ticket}</div>
                <div style="flex:1">
                  <div class="j" style="font-size:13.5px;color:#fff">던전 입장권 +1</div>
                  <div style="font-size:10px;color:#93c5fd">현재 보유: ${n.tickets}장 (소탕 즉시 가능)</div>
                </div>
                <button class="gbtn ${n.gems>=120?"gbtn-blue":"gbtn-off"}" data-act="buy-ticket" style="width:82px;height:36px;font-size:11.5px">
                  <span class="gbtn-row tx-sm tn">${x.gem} 120</span>
                </button>
              </div>

              <div class="g-card-plum" style="padding:9px 10px;display:flex;align-items:center;gap:10px">
                <div style="width:40px;height:40px;border-radius:10px;background:rgba(168,85,247,.22);border:1.5px solid #c084fc;display:flex;align-items:center;justify-content:center;flex:none">${x.gBook}</div>
                <div style="flex:1">
                  <div class="j" style="font-size:13.5px;color:#e9d5ff">영혼석 마법 확정 교환</div>
                  <div style="font-size:10px;color:#cbd5e1">보유 영혼석 ${n.soulStones}개로 전설~고대 지정 획득</div>
                </div>
                <button class="gbtn gbtn-purple" data-act="soul-open" style="width:82px;height:36px;font-size:11.5px">
                  <span class="tx-sm">교환소 ›</span>
                </button>
              </div>
            </div>
          `:`
            <div style="display:flex;flex-direction:column;gap:7px">
              <div class="g-card-gold" style="padding:10px 11px;display:flex;align-items:center;justify-content:space-between;gap:8px">
                <div>
                  <span class="gtag gt-legend">인기</span>
                  <div class="j" style="font-size:14px;color:#fde047;margin-top:2px">초보자 대마법사 스타터 팩</div>
                  <div style="font-size:10px;color:#dbeafe">보석 3,000 + 전설 마법 선택권 + 광고 제거</div>
                </div>
                <button class="gbtn gbtn-slate" data-act="pkg-soon" style="width:76px;height:36px;font-size:11px;flex:none"><span class="tx-sm">준비 중</span></button>
              </div>
              <div class="g-card-plum" style="padding:10px 11px;display:flex;align-items:center;justify-content:space-between;gap:8px">
                <div>
                  <span class="gtag gt-epic">월정액</span>
                  <div class="j" style="font-size:14px;color:#fff;margin-top:2px">마법탑 VIP 패스 (30일)</div>
                  <div style="font-size:10px;color:#cbd5e1">매일 보석 +300 · 던전 입장권 +2 · 시전속도 +15%</div>
                </div>
                <button class="gbtn gbtn-slate" data-act="pkg-soon" style="width:76px;height:36px;font-size:11px;flex:none"><span class="tx-sm">준비 중</span></button>
              </div>
              <div class="g-well" style="padding:8px 10px;text-align:center;font-size:10px;color:#93c5fd">
                현재 프로토타입 버전은 100% 무과금으로 모든 콘텐츠를 체험할 수 있습니다.
              </div>
            </div>
          `}
        </div>
      </section>
    `}if(l.tab==="wardrobe"){const a={robe:{lbl:"로브 (10)",img:"art-preview/parts-outfits.webp",names:["견습 블루","학도 네이비","비전 퍼플","성좌 골드","홍염 마도","빙결 성녀","뇌전 로브","아스트랄","성현 백의","아카식 신화"],locks:[1,2,3,4,5,5,6,7,8,9]},face:{lbl:"얼굴 (10)",img:"art-preview/parts-faces-thumb.webp",names:["기본 미소","초롱 눈빛","진지 집중","윙크","자신만만","신비 오드","졸린 천재","불꽃 투지","차분 현자","각성 황금안"],locks:[1,1,2,2,3,4,5,6,7,9]},staff:{lbl:"지팡이 (10)",img:"art-preview/parts-weapons.webp",names:["참나무","청옥 스태프","자수정 로드","성좌 완드","불사조","빙하 셉터","뇌신의 창","별빛 지팡이","현자의 보주","아카식 성유물"],locks:[1,2,3,4,5,5,6,7,8,9]}},t=a[l.wardTab],s=n.wardrobe[l.wardTab];return`
      <section class="g-sheet plum" style="top:208px;bottom:58px">
        <div class="g-sheet-hdr">
          ${x.wardrobe}
          <span class="j tx-sm" style="font-size:15.5px">마법사 옷장</span>
          <span style="margin-left:auto;font-size:10px;font-weight:800;color:#86efac">외형 보너스 +${n.circle*4}%</span>
          <button class="g-close" data-act="close">${x.close}</button>
        </div>
        <div class="g-sheet-body" style="gap:8px">
          <div class="g-well" style="padding:3px;display:grid;grid-template-columns:repeat(3,1fr);gap:4px">
            ${["robe","face","staff"].map(o=>`
              <button data-act="wtab" data-val="${o}" style="height:30px;border-radius:8px;font-family:'Jua',sans-serif;font-size:12.5px;background:${l.wardTab===o?"linear-gradient(180deg,#5b439e,#3d2b73)":"transparent"};color:${l.wardTab===o?"#fff":"#94a3b8"}">${a[o].lbl}</button>
            `).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;flex:1;align-content:start">
            ${t.names.map((o,r)=>{const d=!Xe(n,l.wardTab,r,t.locks[r]),i=s===r;return`
                <button data-act="wpick" data-val="${r}" class="g-card-plum" style="padding:4px;border:${i?"2px solid #ffd23f":"1px solid rgba(165,180,252,.22)"};display:flex;flex-direction:column;align-items:center;gap:3px;position:relative;opacity:${d?.6:1}">
                  <div style="width:52px;height:52px;border-radius:8px;background:#0d1024 url('${t.img}') ${r*-52}px 0px / 520px 52px no-repeat"></div>
                  <span style="font-size:9px;font-weight:800;color:${i?"#fde047":"#cbd5e1"};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:100%">${o}</span>
                  ${d?`<span class="gtag gt-epic" style="position:absolute;left:3px;top:3px;font-size:8px;padding:0 4px">${t.locks[r]}C</span>`:""}
                </button>
              `}).join("")}
          </div>
        </div>
      </section>
    `}return""}function ja(){var a;let e="";if(l.detailSpellId){const t=w.find(p=>p.id===l.detailSpellId),s=n.spells[t.id],o=j[t.rarity],r=xe(n.circle),d=Be(t.rarity,s.stars),i=Q(s,n.circle,t.rarity),c=s.owned&&s.stars>=r,g=et(s.stars);e+=`
      <div class="g-modal-bg" data-act="detail-close">
        <div class="g-modal" style="max-height:92%;padding:0">
          <div class="g-sheet-hdr" style="height:42px">
            <span class="gtag gt-${t.rarity}">${o.label} 마법</span>
            <span class="j tx-sm" style="font-size:15px">${s.owned?oa(t,s):t.name}</span>
            <button class="g-close" data-act="detail-close" style="margin-left:auto">${x.close}</button>
          </div>
          <div style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;overflow-y:auto">
            <div class="g-card-plum" style="padding:9px;display:flex;gap:10px;align-items:center">
              <div class="gr-${t.rarity}" style="width:68px;height:68px;border-radius:11px;overflow:hidden;position:relative;flex:none">
                <img src="${t.img}" style="width:100%;height:100%;object-fit:cover">
                <div class="stars-row" style="bottom:2px">${Ct(s.stars)}</div>
              </div>
              <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px">
                <div style="font-size:10px;font-weight:800;color:#7dd3fc">${t.role} · 쿨타임 ${t.cd}초 · ${g.label} (상한 ★${r})</div>
                <div style="font-size:11px;color:#dbeafe;line-height:1.4">${t.desc}</div>
              </div>
            </div>
            <div class="g-well" style="padding:3px;display:grid;grid-template-columns:1fr 1fr;gap:4px">
              <button data-act="dtab-mode" data-val="basic" style="height:29px;border-radius:8px;font-family:'Jua',sans-serif;font-size:12.5px;background:${l.detailTab==="basic"?"#4c3888":"transparent"};color:#fff">기본 효과</button>
              <button data-act="dtab-mode" data-val="evo" style="height:29px;border-radius:8px;font-family:'Jua',sans-serif;font-size:12.5px;background:${l.detailTab==="evo"?"#4c3888":"transparent"};color:#fff">진화 · 3단 초월 (★1→15)</button>
            </div>
            ${l.detailTab==="basic"?`
              <div class="g-card-plum" style="padding:9px 11px;font-size:12px;font-weight:800;display:flex;flex-direction:column;gap:6px">
                <div style="display:flex;justify-content:space-between"><span style="color:#93c5fd">장착 계수</span><span class="tn">${s.owned?Math.round(me(t,s)*100)+"%":Math.round(t.tiers[0].mult*100)+"%"}</span></div>
                <div style="display:flex;justify-content:space-between"><span style="color:#86efac">보유 효과 (미장착 영구)</span><span class="tn" style="color:#86efac">+${Math.round(t.ownedPerStar*Math.max(1,s.stars)*(s.stars>=11?3:s.stars>=6?1.8:1))}% 공격·마력</span></div>
                <div style="font-size:10px;color:#fde68a">6서클: 적성 초월(★6~10, 보유×1.8) · 9서클: 신성 초월(✦11~15, 보유×3.0)</div>
              </div>
            `:`
              <div style="display:flex;flex-direction:column;gap:5px">
                ${t.tiers.map(p=>`
                  <div style="padding:6px 8px;border-radius:8px;background:${p.star===s.stars?"rgba(255,210,63,.16)":"rgba(8,12,28,.65)"};border:1px solid ${p.star===s.stars?"#ffd23f":"rgba(148,163,184,.18)"};display:flex;align-items:center;gap:8px">
                    <span class="gtag ${p.star===3||p.star===5?"gt-legend":"gt-rare"}">★${p.star}</span>
                    <div style="flex:1"><div class="j" style="font-size:12px">${p.evolvedName} (${Math.round(p.mult*100)}%)</div><div style="font-size:10px;color:#cbd5e1">${p.note}</div></div>
                  </div>
                `).join("")}
              </div>
            `}
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <button class="gbtn ${i?"gbtn-green sheen":"gbtn-slate"}" data-act="evo-one" data-val="${t.id}" style="height:44px;font-size:13.5px">
                <span class="tx">${c?`${g.label} 상한!`:i?`★${s.stars+1} 진화!`:`조각 ${s.shards}/${d}`}</span>
              </button>
              <button class="gbtn ${s.owned?"gbtn-gold":"gbtn-slate"}" data-act="equip-pick" data-val="${t.id}" style="height:44px;font-size:13.5px">
                <span class="tx">${s.owned?"슬롯 장착·교체":"미보유"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `}if(l.slotPickerSpellId){const t=w.find(o=>o.id===l.slotPickerSpellId),s=A(n.circle);e+=`
      <div class="g-modal-bg" data-act="slot-close">
        <div class="g-modal" style="padding:14px;gap:10px;text-align:center">
          <div class="j tx-sm" style="font-size:15.5px">${t.name} 장착 슬롯 선택 (${n.preset==="hunt"?"사냥":"보스"})</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
            ${[0,1,2,3,4,5].map(o=>{const r=o>=s,d=n.decks[n.preset][o],i=d?w.find(c=>c.id===d):null;return`
                <button ${r?"disabled":`data-act="assign-slot" data-val="${o}"`} class="g-well" style="height:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border:${r?"1px dashed rgba(148,163,184,.3)":"1.5px solid #ffd23f"};opacity:${r?.45:1}">
                  ${r?`${x.lock}<span style="font-size:9px;color:#94a3b8">잠금</span>`:`${i?`<img src="${i.img}" style="width:32px;height:32px;border-radius:7px">`:'<span class="j" style="color:#fde047">빈 칸</span>'}<span style="font-size:9.5px;color:#fde68a">슬롯 ${o+1}</span>`}
                </button>
              `}).join("")}
          </div>
        </div>
      </div>
    `}if(l.showSoulModal&&(e+=`
      <div class="g-modal-bg" data-act="soul-close">
        <div class="g-modal" style="padding:14px;gap:9px;border-color:#c084fc">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span class="j tx-sm" style="font-size:15px;color:#e9d5ff">마도 영혼석 천장 교환소 (${n.soulStones}개)</span>
            <button class="g-close" data-act="soul-close">${x.close}</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px">
            ${["frost","comet","solar","akashic"].map(t=>{const s=w.find(r=>r.id===t),o=j[s.rarity].soulExchangeCost;return`
                <div class="g-card-plum" style="padding:7px 9px;display:flex;align-items:center;gap:8px">
                  <img src="${s.img}" style="width:36px;height:36px;border-radius:8px;object-fit:cover" class="gr-${s.rarity}">
                  <div style="flex:1"><div class="j" style="font-size:12px">[${j[s.rarity].label}] ${s.name}</div><div style="font-size:10px;color:#93c5fd">확정 조각 +1 (미보유 시 즉시 획득!)</div></div>
                  <button class="gbtn ${n.soulStones>=o?"gbtn-gold":"gbtn-slate"}" data-act="exchange-soul" data-val="${t}" style="width:62px;height:30px;font-size:11px;flex:none"><span class="tx-sm">${o}개</span></button>
                </div>
              `}).join("")}
          </div>
        </div>
      </div>
    `),l.showProbPop){const t=V(l.summonSub==="gear"?n.gearSummons:n.totalSummons),s=l.summonSub==="gear"?qe(Math.max(t.lv,n.circle>=5?3:2)):kt(n.circle,n.totalSummons);e+=`
      <div class="g-modal-bg" data-act="prob-close">
        <div class="g-modal" style="padding:14px;gap:8px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span class="j tx-sm" style="font-size:15px">서고 Lv.${t.lv} 출현 확률표</span>
            <button class="g-close" data-act="prob-close">${x.close}</button>
          </div>
          <div class="g-well" style="padding:10px;display:flex;flex-direction:column;gap:6px">
            ${["common","rare","epic","legend","mythic","ancient"].map(o=>`
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800">
                <span class="gtag gt-${o}">${j[o].label}</span>
                <span class="tn" style="color:${s[o]>0?"#fde68a":"#64748b"}">${s[o]>0?(s[o]*100).toFixed(2)+"%":"상위 서고 레벨 해금"}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `}if(l.gearSummonResult){const t=l.gearSummonResult;e+=`
      <div class="g-modal-bg" data-act="gearres-close">
        <div class="g-modal gold" style="padding:14px 12px;gap:10px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span class="j tx" style="font-size:17px;color:#fde68a">지팡이·정령 소환 결과 (${t.length}회)</span>
            <button class="g-close" data-act="gearres-close">${x.close}</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px">
            ${t.map(s=>`
              <div class="scard gr-${s.rarity}" style="background:#14102b;padding:5px 3px;text-align:center;gap:3px">
                <span class="gtag gt-${s.rarity}" style="font-size:8px">${j[s.rarity].label}</span>
                <div class="j" style="font-size:9.5px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s.name}</div>
                <span style="font-size:8px;color:${s.isNew?"#fb7185":"#86efac"};font-weight:900">${s.isNew?"NEW!":s.kind==="familiar"?"정령+1":"지팡이+1"}</span>
              </div>
            `).join("")}
          </div>
          <button class="gbtn gbtn-gold" data-act="gearres-close" style="height:40px;width:100%;font-size:14px"><span class="tx">확인</span></button>
        </div>
      </div>
    `}if(l.summonResult){const t=l.summonResult;e+=`
      <div class="g-modal-bg" data-act="sumres-close">
        <div class="g-modal gold" style="padding:14px 12px;gap:10px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span class="j tx" style="font-size:18px;color:#fde68a">소환 결과 (${t.items.length}회 · +${t.rpGain} RP)</span>
            <button class="g-close" data-act="sumres-close">${x.close}</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;max-height:360px;overflow-y:auto">
            ${t.items.slice(0,15).map(s=>{const o=w.find(r=>r.id===s.spellId);return`
                <div class="scard gr-${s.rarity}" style="background:#14102b">
                  <div class="scard-art" style="height:56px">
                    <img src="${o.img}" alt="${o.name}">
                    <span class="gtag gt-${s.rarity}" style="position:absolute;left:2px;top:2px;font-size:7.5px;padding:0 3px">${j[s.rarity].label}</span>
                    ${s.isNew?'<span style="position:absolute;right:2px;bottom:2px;padding:0 3px;border-radius:3px;background:#ef4444;font-size:7.5px;font-weight:900">NEW</span>':s.soulGain>0?`<span style="position:absolute;right:2px;bottom:2px;padding:0 3px;border-radius:3px;background:#7e22ce;color:#fef08a;font-size:7px;font-weight:900">영혼+${s.soulGain}</span>`:'<span style="position:absolute;right:2px;bottom:2px;padding:0 3px;border-radius:3px;background:rgba(15,23,42,.9);color:#86efac;font-size:7.5px;font-weight:900">+1</span>'}
                  </div>
                  <div class="scard-name" style="font-size:8.5px">${o.name}</div>
                </div>
              `}).join("")}
          </div>
          <div style="display:grid;grid-template-columns:${t.items.length===1||n.gems<_[10]?"1fr":"1fr 1.25fr"};gap:7px">
            ${t.items.length===1||n.gems<_[10]?`
              <button class="gbtn gbtn-gold sheen" data-act="sumres-close" style="height:44px;font-size:14.5px"><span class="tx">확인</span></button>
            `:`
              <button class="gbtn gbtn-green" data-act="sumres-book" style="height:44px;font-size:13px"><span class="tx-sm">마법서 진화</span></button>
              <button class="gbtn gbtn-gold sheen" data-act="summon" data-val="10" style="height:44px;font-size:13.5px"><span class="tx">10회 다시 소환 (${_[10]})</span></button>
            `}
          </div>
        </div>
      </div>
    `}if(l.bulkResult){const t=l.bulkResult;e+=`
      <div class="g-modal-bg" data-act="bulk-close">
        <div class="g-modal gold" style="padding:15px 14px;text-align:center;gap:10px">
          <div class="j tx" style="font-size:20px;color:#fde047">일괄 진화 완료!</div>
          <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap">
            ${t.evolved.map(s=>{const o=w.find(r=>r.id===s.spellId);return`
                <div class="g-card-plum gr-${o.rarity}" style="width:104px;padding:7px;display:flex;flex-direction:column;align-items:center;gap:4px">
                  <img src="${o.img}" style="width:46px;height:46px;border-radius:8px;object-fit:cover">
                  <div class="j" style="font-size:12px;color:#fde047">★${s.fromStar} &raquo; ★${s.toStar}</div>
                  <div style="font-size:10px;font-weight:800">${o.name}</div>
                </div>
              `}).join("")}
          </div>
          <div class="j tn" style="font-size:17px;color:#86efac">▲ 전투력 +${C(t.cpGain)}</div>
          <button class="gbtn gbtn-gold" data-act="bulk-close" style="height:40px;width:100%;font-size:14.5px"><span class="tx">확인</span></button>
        </div>
      </div>
    `}if(l.promoteSuccess){const t=l.promoteSuccess,s=P[t.newCircle-1],o=t.unlockedRobeIdx??Math.min(9,t.newCircle-1),r=we.robe.names[o]??s.robeName;e+=`
      <div class="g-modal-bg" data-act="promo-close">
        <div class="g-modal gold" style="padding:16px 14px;text-align:center;gap:10px">
          <div class="j tx" style="font-size:23px;color:#fde047">${t.newCircle}서클 승급 성공!</div>
          <div class="j" style="font-size:14px;color:#c4b5fd">${s.title} · ${s.archiveName} 해금!</div>
          <div class="g-card-plum" style="padding:8px 10px;display:flex;align-items:center;gap:10px;text-align:left">
            <div class="gr-legend" style="width:52px;height:52px;border-radius:10px;flex:none;background:#0d1024 url('art-preview/parts-outfits.webp') ${o*-52}px 0px / 520px 52px no-repeat"></div>
            <div style="flex:1">
              <span class="gtag gt-legend">새 계급 외형 해금</span>
              <div class="j" style="font-size:13.5px;color:#fef08a;margin-top:2px">${r} 로브</div>
              <div style="font-size:10px;color:#cbd5e1">장착 슬롯 ${s.slots}칸 · 보석 +${t.rewardGems} · 30초 피버!</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <button class="gbtn gbtn-purple sheen" data-act="promo-wear" data-val="${o}" style="height:44px;font-size:13.5px"><span class="tx">새 로브 바로 입기!</span></button>
            <button class="gbtn gbtn-gold" data-act="promo-close" style="height:44px;font-size:13.5px"><span class="tx">피버 즐기러 가기</span></button>
          </div>
        </div>
      </div>
    `}if(l.wallModal){const t=l.wallModal;e+=`
      <div class="g-modal-bg" data-act="wall-close">
        <div class="g-modal" style="padding:15px 14px;gap:10px;border-color:#fb7185">
          <div style="text-align:center">
            <span class="gtag gt-mythic">아깝게 실패!</span>
            <div class="j tx" style="font-size:20px;color:#fecdd3">${t.targetCircle}서클 시험관 · 남은 HP ${t.remainPct}%</div>
            ${t.prevRemainPct!==void 0?`<div style="font-size:11.5px;font-weight:900;color:#86efac;margin-top:4px">이전 기록 ${t.prevRemainPct}% &rarr; 이번 ${t.remainPct}% ${t.improvedByPct>0?`(▲ ${t.improvedByPct}% 더 깎았습니다!)`:""}</div>`:""}
          </div>
          <div style="display:flex;flex-direction:column;gap:6px">
            <button class="g-card-plum" data-act="wall-jump" data-val="grow" style="padding:9px;text-align:left;display:flex;justify-content:space-between;align-items:center"><span class="j" style="font-size:13px">1. 25Lv 마일스톤 골드 강화</span><span class="gtag gt-common">이동 ›</span></button>
            <button class="g-card-plum" data-act="wall-jump" data-val="book" style="padding:9px;text-align:left;display:flex;justify-content:space-between;align-items:center"><span class="j" style="font-size:13px">2. 마법 일괄 진화 &amp; 원소 콤보 편성</span><span class="gtag gt-legend">이동 ›</span></button>
            <button class="g-card-plum" data-act="wall-jump" data-val="research" style="padding:9px;text-align:left;display:flex;justify-content:space-between;align-items:center"><span class="j" style="font-size:13px">3. 마법서 연구 완료</span><span class="gtag gt-rare">이동 ›</span></button>
          </div>
          <button class="gbtn gbtn-slate" data-act="wall-close" style="height:40px;width:100%;font-size:13.5px"><span class="tx-sm">자동 사냥 복귀</span></button>
        </div>
      </div>
    `}if(l.offlineModal){const t=l.offlineModal,s=Math.floor(t.elapsedSec/60);e+=`
      <div class="g-modal-bg" data-act="claim-offline">
        <div class="g-modal gold" style="padding:16px 14px;text-align:center;gap:10px">
          <div class="j tx" style="font-size:20px;color:#fde047">방치 사냥 정산 완료!</div>
          <div style="font-size:11.5px;color:#cbd5e1;font-weight:800">부재 시간 ${s>=60?`${Math.floor(s/60)}시간 ${s%60}분`:`${s}분`} (최대 12시간 보존)</div>
          <div class="g-well" style="padding:10px;display:flex;justify-content:space-around;font-family:'Jua',sans-serif;font-size:14px">
            <span style="color:#fde047">+${C(t.gold)} G</span>
            <span style="color:#7dd3fc">+${t.rp} RP</span>
          </div>
          <button class="gbtn gbtn-gold sheen" data-act="claim-offline" style="height:44px;width:100%;font-size:15px"><span class="tx">보상 모두 수령!</span></button>
        </div>
      </div>
    `}if(l.grimoireModal&&l.grimoireModal.spellId){const t=l.grimoireModal,s=w.find(o=>o.id===t.spellId);e+=`
      <div class="g-modal-bg" data-act="grimoire-close">
        <div class="g-modal gold" style="padding:16px 14px;text-align:center;gap:10px">
          <div class="j tx" style="font-size:20px;color:#fde047">${t.isNew?"새 마법 획득!":"고대 마도서 개봉!"}</div>
          <div style="display:flex;justify-content:center">
            <div class="g-card-plum gr-${s.rarity}" style="width:132px;padding:10px;display:flex;flex-direction:column;align-items:center;gap:5px">
              <span class="gtag gt-${s.rarity}">${j[s.rarity].label}</span>
              <img src="${s.img}" style="width:62px;height:62px;border-radius:11px;object-fit:cover">
              <div class="j" style="font-size:14px;color:#fff">${s.name}</div>
              <span style="font-size:10px;font-weight:900;color:${t.isNew?"#fb7185":"#86efac"}">${t.isNew?"NEW · 보유 효과 +!":"조각 +1"}</span>
            </div>
          </div>
          <div class="g-well" style="padding:8px;display:flex;justify-content:space-around;font-family:'Jua',sans-serif;font-size:13px">
            <span style="color:#f0abfc">+${t.gemGain} 보석</span>
            <span style="color:#7dd3fc">+${t.rpGain} RP</span>
          </div>
          ${t.unlockedTabs?`<div class="j" style="font-size:12.5px;color:#86efac">${F==="c"?"✦ 좌측 사이드 [상점] · [마법] 해금!":"✦ [상점] · [마법] 해금!"}</div>`:""}
          <button class="gbtn gbtn-gold sheen" data-act="grimoire-close" style="height:42px;width:100%;font-size:15px"><span class="tx">확인</span></button>
        </div>
      </div>
    `}if(l.showAttendance){const t=n.attendanceDays??0,s=ut(n,Date.now()),o=c=>{if(c.spellId){const g=w.find(p=>p.id===c.spellId);if(g)return`<img src="${g.img}" class="gr-${g.rarity}" style="width:40px;height:40px;border-radius:9px;object-fit:cover">`}return c.wardrobe?`<div class="gr-epic" style="width:40px;height:40px;border-radius:9px;background:#0d1024 url('${we[c.wardrobe.part].img}') ${c.wardrobe.idx*-40}px 0px / 400px 40px no-repeat"></div>`:`<div style="width:40px;height:40px;border-radius:9px;background:rgba(30,41,72,.85);border:1px solid rgba(148,197,255,.32);display:flex;align-items:center;justify-content:center">${c.tickets?x.ticket:x.gem}</div>`},r=se[6],d=t>=7,i=s&&t===6;e+=`
      <div class="g-modal-bg" data-act="att-close">
        <div class="g-modal gold" style="padding:14px 12px;gap:10px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span class="j tx" style="font-size:17px;color:#fde047">📅 신규 마법사 7일 출석부</span>
            <button class="g-close" data-act="att-close">${x.close}</button>
          </div>
          <div class="att-grid">
            ${se.slice(0,6).map((c,g)=>{const p=g<t,m=s&&g===t;return`
                <div class="att-card ${c.highlight?"hi":""} ${m?"cur":""} ${p?"done":""}">
                  <span style="font-size:9px;font-weight:900;color:${m?"#fde047":"#93c5fd"}">${c.day}일차</span>
                  ${o(c)}
                  <div class="j" style="font-size:10.5px;color:#fff;line-height:1.15">${c.title}</div>
                  <div style="font-size:8.5px;color:#cbd5e1">${p?"✓ 수령 완료":c.sub}</div>
                </div>
              `}).join("")}
            <div class="att-card att-day7 ${i?"cur":""} ${d?"done":""}">
              <div style="display:flex;align-items:center;gap:10px">
                ${o(r)}
                <div>
                  <span class="gtag gt-legend">7일차 최종 보상</span>
                  <div class="j" style="font-size:14px;color:#fef08a;margin-top:2px">[전설] ${r.title} 확정!</div>
                  <div style="font-size:10px;color:#fde68a">${d?"✓ 수령 완료":r.sub}</div>
                </div>
              </div>
              <span class="j" style="font-size:12px;color:#fde047">${d?"✓":"7일차"}</span>
            </div>
          </div>
          <button class="gbtn ${s?"gbtn-gold sheen":"gbtn-slate"}" data-act="claim-att" style="height:44px;width:100%;font-size:14.5px">
            <span class="tx">${t>=7?"7일 출석 모두 완료!":s?`${t+1}일차 보상 받기!`:"오늘 수령 완료 (내일 0시 초기화)"}</span>
          </button>
        </div>
      </div>
    `}if(l.unlockModal){const t=l.unlockModal;let s="";if(t.kind==="spell"&&t.spellId){const o=w.find(r=>r.id===t.spellId);o&&(s=`<img src="${o.img}" class="gr-${o.rarity}" style="width:68px;height:68px;border-radius:12px;object-fit:cover">`)}else t.kind==="wardrobe"&&t.part!==void 0&&t.idx!==void 0&&(s=`<div class="gr-legend" style="width:68px;height:68px;border-radius:12px;background:#0d1024 url('${we[t.part].img}') ${t.idx*-68}px 0px / 680px 68px no-repeat"></div>`);e+=`
      <div class="g-modal-bg" data-act="unlock-close">
        <div class="g-modal gold" style="padding:16px 14px;text-align:center;gap:10px">
          <div class="j tx" style="font-size:19px;color:#fde047">${t.title}</div>
          <div style="display:flex;justify-content:center">${s}</div>
          <div style="font-size:12px;font-weight:800;color:#dbeafe;line-height:1.4">${t.subtitle}</div>
          ${t.rewardGems?`<div class="g-well" style="padding:6px 10px;font-family:'Jua',sans-serif;font-size:13px;color:#f0abfc">💎 보석 +${t.rewardGems} 획득!</div>`:""}
          <div style="display:grid;grid-template-columns:1fr 1.25fr;gap:8px">
            <button class="gbtn gbtn-slate" data-act="unlock-close" style="height:42px;font-size:13px"><span class="tx-sm">나중에</span></button>
            ${t.kind==="wardrobe"?`
              <button class="gbtn gbtn-purple sheen" data-act="unlock-wear" style="height:42px;font-size:14px"><span class="tx">바로 입기!</span></button>
            `:`
              <button class="gbtn gbtn-green sheen" data-act="unlock-equip-spell" style="height:42px;font-size:14px"><span class="tx">바로 장착!</span></button>
            `}
          </div>
        </div>
      </div>
    `}return l.showSettings&&(e+=`
      <div class="g-modal-bg" data-act="settings-close">
        <div class="g-modal" style="padding:14px;gap:10px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span class="j tx-sm" style="font-size:16px">설정</span>
            <button class="g-close" data-act="settings-close">${x.close}</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:5px">
            <span style="font-size:11px;font-weight:800;color:#93c5fd">사냥 방식</span>
            <button class="gbtn gbtn-green" data-act="cycle-hunt" style="height:40px;width:100%;font-size:13px">
              <span class="tx-sm">⚔ ${((a=Ce[n.huntStyle])==null?void 0:a.name)??"사방 포위"} (탭하여 변경)</span>
            </button>
          </div>
          <div class="g-well" style="padding:8px 9px;font-size:10.5px;color:#93c5fd;line-height:1.45">
            스탯 버튼을 <b>꾹 누르면 연속 강화</b>됩니다.<br>
            저장 키: <b>${Ee()}</b> (독립 저장 · v2 미접촉)
          </div>
          <button class="gbtn gbtn-red" data-act="reset-save" style="height:40px;width:100%;font-size:13.5px"><span class="tx-sm">처음부터 다시 시작</span></button>
        </div>
      </div>
    `),e}function Tt(){const e=E(n,"circle");!e&&l.dungeonMode!=="daily"&&(l.dungeonMode="daily");const a={gold:{name:"정령 무리",sub:"골드",r1:`${C(Math.round(X(n,n.highestStage)*(60+n.dungeonBest.gold*18)))} G`,bg:"fusion-lab/img/spell-whirl.webp"},shards:{name:"마력 광산",sub:"영혼석",r1:`영혼석 +${12+n.dungeonBest.shards*4}`,bg:"fusion-lab/img/spell-orb.webp"},rp:{name:"고대 서고",sub:"연구 RP",r1:`+${40+n.dungeonBest.rp*16} RP`,bg:"fusion-lab/img/mage-book.webp"}},t=a[l.dungeonTab],s=35+n.weeklyRaidBest*12+n.circle*5,o=1+Math.floor((n.weeklyRaidBest+n.circle)/6);return`
    <section class="g-sheet" style="top:208px;bottom:${De().length>0?58:0}px">
      <div class="g-sheet-hdr">
        ${x.gDungeon}
        <span class="j tx-sm" style="font-size:15px">${e?"파밍 던전 · 주간 레이드":"파밍 던전"}</span>
        <span style="margin-left:auto;display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;background:#07122b;border:1px solid #38bdf8;font-size:10px;font-weight:800">${x.ticket} <b class="tn" style="color:#fde047">${l.dungeonMode==="daily"?`${n.tickets}/3`:`주 ${n.weeklyRaidLeft}/3`}</b></span>
        <button class="g-close" data-act="close">${x.close}</button>
      </div>
      <div class="g-sheet-body" style="gap:8px;padding:7px 10px 8px">
        ${e?`
          <div class="g-subtabs">
            <button class="g-subtab ${l.dungeonMode==="daily"?"on":""}" data-act="dmode" data-val="daily">일일 던전 (${n.tickets}/3)</button>
            <button class="g-subtab ${l.dungeonMode==="weekly"?"on":""}" data-act="dmode" data-val="weekly">주간 레이드 (${n.weeklyRaidLeft}/3)</button>
          </div>
        `:""}

        ${l.dungeonMode==="daily"?`
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
            ${["gold","shards","rp"].map(d=>`
              <button data-act="dtab" data-val="${d}" style="padding:7px 4px;border-radius:10px;border:1.5px solid ${l.dungeonTab===d?"#ffd23f":"rgba(145,185,255,.2)"};background:${l.dungeonTab===d?"linear-gradient(180deg,#26468a,#162c5c)":"#0c1633"};text-align:center">
                <div class="j" style="font-size:12.5px;color:${l.dungeonTab===d?"#fde047":"#cbd5e1"}">${a[d].name}</div>
                <div style="font-size:9.5px;color:#93c5fd;font-weight:800">${a[d].sub}</div>
              </button>
            `).join("")}
          </div>
          <div class="g-card" style="padding:12px;display:flex;gap:12px;align-items:center">
            <img src="${t.bg}" style="width:68px;height:68px;border-radius:12px;object-fit:cover" class="gr-epic">
            <div style="flex:1;display:flex;flex-direction:column;gap:5px">
              <div class="j tx-sm" style="font-size:18px">${t.name} <span style="color:#7dd3fc">${n.dungeonBest[l.dungeonTab]}단계</span></div>
              <div class="tn" style="font-size:12.5px;color:#fde68a;font-weight:900">보상: ${t.r1}</div>
            </div>
          </div>
          <div style="margin-top:auto">
            <button class="gbtn ${n.tickets>0?"gbtn-green sheen breathe":"gbtn-off"}" data-act="sweep" style="height:50px;width:100%;font-size:15.5px">
              <span class="tx">${n.tickets>0?"즉시 소탕":"입장권 소진"}</span>
              <span style="font-size:10px;color:#dcfce7">${t.r1} · 입장권 1</span>
            </button>
          </div>
        `:`
          <div class="g-card-gold" style="padding:12px;display:flex;gap:12px;align-items:center">
            <img src="fusion-lab/compare/dragon.webp" style="width:72px;height:72px;border-radius:12px;object-fit:cover" class="gr-mythic">
            <div style="flex:1;display:flex;flex-direction:column;gap:4px">
              <span class="gtag gt-mythic" style="align-self:flex-start">주간 레이드</span>
              <div class="j tx-sm" style="font-size:17px">심연의 수호자 · ${n.weeklyRaidBest}단계</div>
              <div style="font-size:11px;color:#fde68a;font-weight:900">성좌 정수 +${s} · 초월 인장 +${o}</div>
            </div>
          </div>
          <div style="margin-top:auto">
            <button class="gbtn ${n.weeklyRaidLeft>0?"gbtn-purple sheen":"gbtn-off"}" data-act="run-weekly" style="height:50px;width:100%;font-size:15.5px">
              <span class="tx">${n.weeklyRaidLeft>0?`즉시 토벌 (${n.weeklyRaidLeft}/3)`:"이번 주 완료"}</span>
              <span style="font-size:10px;color:#f5d0fe">성좌 정수 +${s} · 초월 인장 +${o}</span>
            </button>
          </div>
        `}
      </div>
    </section>
  `}function u(){var b;const e=document.getElementById("ui-root"),a=document.getElementById("field-host");if(!e)return;const t=F==="b"&&De().length>0?58:0,s=F==="b"?844-t-314:844,o=l.exam?550:F==="c"?844:l.tab==="none"?s:210;it=o,Ye="",a&&(a.style.height=`${o}px`,Rt.style.height=`${o}px`);const r=F==="b"&&o<240,d=l.tab==="dungeon"&&!l.exam?Tt():qa(),i=F==="c"&&l.tab!=="none"&&!l.exam&&d?`<div class="g-pop-backdrop" data-act="close">${d}</div>`:d,c=((b=Ce[n.huntStyle])==null?void 0:b.name)??"사방 포위",g=E(n,"circle"),p=ka(n);!p&&l.statPage==="crit"&&(l.statPage="basic");const m=(f,v)=>{const $=H[f],k=Bt(f),z=f==="goldGain"?" o3-gold":"",R=k.isMax?"o3-max":k.can?"o3-on":"o3-off";return`
      <button id="qstat-${f}" class="o3-card${z} ${R}" data-act="quick-stat" data-val="${f}">
        <div class="o3-body">
          <div class="o3-head">
            <span class="o3-top">${Sa[f]??""}${v??$.short}</span>
            <span id="qs-lv-${f}" class="o3-lv tn">${k.lvText}</span>
          </div>
          <div id="qs-val-${f}" class="o3-num tn">${be(f)}</div>
        </div>
        <div id="qs-cost-${f}" class="o3-btn tn">${k.btnText}</div>
      </button>
    `};e.innerHTML=`
    ${Ra()}
    <div class="field-hud-layer" style="height:${o}px">
      ${r&&g?`<button class="g-live-tag" data-act="cycle-hunt" title="사냥 방식 전환"><span class="g-live-dot"></span>${c}</button>`:""}
      <div id="fever-banner" style="display:none;position:absolute;left:50%;top:${r?96:134}px;transform:translateX(-50%);z-index:7;padding:3px 11px;border-radius:999px;background:linear-gradient(90deg,#d97706,#f59e0b);border:1.5px solid #fef08a;color:#241100;font-family:'Jua',sans-serif;font-size:11.5px;white-space:nowrap;box-shadow:0 4px 12px rgba(245,158,11,.55)"></div>
      ${l.exam?`
        <div style="position:absolute;left:12px;right:12px;top:52px;z-index:5;display:flex;flex-direction:column;gap:4px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="j tx-sm" style="font-size:13.5px;color:#fda4af">${l.exam.title}</span>
            <span id="exam-timer" class="j tn" style="padding:2px 9px;border-radius:999px;background:rgba(120,20,35,.9);border:1.5px solid #ffd23f;color:#fde047;font-size:13px">${l.exam.timeLeft.toFixed(1)}초</span>
          </div>
          <div style="height:14px;border-radius:999px;background:#1a0812;border:1.5px solid #fb7185;overflow:hidden;position:relative">
            <div id="exam-hp-fill" style="width:100%;height:100%;background:linear-gradient(90deg,#e11d48,#fb7185)"></div>
            <span id="exam-hp-txt" class="tn" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:900"></span>
          </div>
        </div>
      `:`
        <div class="g-stage-pill">
          <div id="live-stage-txt" class="j tx-sm" style="font-size:${r?12:13.5}px"></div>
          ${n.farmingBossWall?`
            <button class="gbtn gbtn-red sheen breathe" data-act="retry-stage-boss" style="padding:2px 10px;height:22px;font-size:10.5px;border-radius:999px">
              <span class="tx-sm">⚔ 보스 재도전</span>
            </button>
          `:`
            <div style="display:flex;align-items:center;gap:5px">
              <div class="g-wavebar"><div id="live-wave-fill" class="g-wavefill" style="width:0%"></div></div>
              ${x.bossSkull}
              <span id="live-wave-cnt" class="tn" style="font-size:9.5px;font-weight:800;color:#bfdbfe"></span>
            </div>
          `}
        </div>
        ${r?"":Ba()}
        <div id="stage-boss-hud" style="display:${N.stageBoss?"flex":"none"};position:absolute;left:56px;right:56px;top:${r?100:136}px;z-index:6;flex-direction:column;gap:2px;background:rgba(36,8,18,.88);border:1.5px solid #fb7185;border-radius:10px;padding:4px 8px">
          <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:900">
            <span style="color:#fda4af">⚔ 보스전</span>
            <span id="sb-timer" class="tn" style="color:#fde047">20.0초</span>
          </div>
          <div style="height:10px;border-radius:999px;background:#14060d;overflow:hidden;position:relative">
            <div id="sb-hp-fill" style="width:100%;height:100%;background:linear-gradient(90deg,#e11d48,#fb7185)"></div>
            <span id="sb-hp-txt" class="tn" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:8.5px;font-weight:900"></span>
          </div>
        </div>
      `}
      ${!r&&!l.exam?`
        ${F==="b"?`
          ${g?`
            <button class="gbtn gbtn-purple" data-act="tab" data-val="wardrobe" style="position:absolute;left:10px;top:54px;z-index:5;padding:5px 9px;font-size:11px"><span class="gbtn-row tx-sm">${x.wardrobe} 옷장</span></button>
            <button data-act="cycle-hunt" style="position:absolute;left:10px;top:88px;z-index:5;padding:3px 8px;border-radius:999px;background:rgba(6,16,38,.78);backdrop-filter:blur(5px);border:1px solid rgba(74,222,128,.55);color:#86efac;font-size:9.5px;font-weight:900">⚔ ${c} ↻</button>
            <button class="gbtn gbtn-red" data-act="tab" data-val="circle" style="position:absolute;right:10px;top:54px;z-index:5;padding:5px 9px;font-size:11px"><span class="tx-sm">${n.circle<9?`${n.circle+1}C 승급`:"9C 완성"}</span></button>
          `:""}
          <div style="position:absolute;left:10px;bottom:10px;display:flex;gap:5px;z-index:8;pointer-events:auto">
            ${ft(n.preset,40)}
          </div>
        `:`
          ${Ta()}
          <button id="c-field-drop" class="drop-tome" data-act="open-grimoire" style="left:252px;top:360px;display:${n.fieldDropReady?"flex":"none"}">
            <div class="drop-tome-halo">
              <div class="drop-tome-ring"></div>
              <img src="fusion-lab/img/spell-scroll.webp" alt="마법서">
            </div>
            <span class="gtag gt-legend" style="font-size:10px;box-shadow:0 2px 8px rgba(0,0,0,.55)">${n.highestStage>=2?"✦ 보스 전리품":"✦ 마법서 획득"}</span>
          </button>
          <div class="mid-spell-bar">
            ${ft(n.preset,38,!0)}
            ${A(n.circle)<6?`<button data-act="tab" data-val="circle" style="height:38px;padding:0 8px;border-radius:10px;border:1.5px dashed rgba(253,224,71,.48);background:rgba(12,20,42,.58);color:#fde68a;font-family:'Jua',sans-serif;font-size:9.5px;display:inline-flex;align-items:center">+${n.circle+1}서클</button>`:""}
          </div>
          <div class="float-dock">
            <div class="o3-bar">
              ${p?`
                <div class="o3-seg">
                  <button class="o3-seg-btn ${l.statPage==="basic"?"act":""}" data-act="stat-page" data-val="basic">기본</button>
                  <button class="o3-seg-btn ${l.statPage==="crit"?"act":""}" data-act="stat-page" data-val="crit">치명${!l.critTabSeen&&l.statPage!=="crit"?'<span class="o3-seg-dot"></span>':""}</button>
                </div>
              `:"<span></span>"}
              <button class="m-toggle" data-act="cycle-mult">${l.mult==="MAX"?"MAX":`×${l.mult}`} ↻</button>
            </div>
            ${l.statPage==="basic"?`
              <div class="o3-row3">
                ${m("atk")}
                ${m("hp")}
                ${m("goldGain")}
              </div>
            `:`
              <div class="o3-row2">
                ${m("crit","치명타 확률")}
                ${m("critDmg","치명타 피해")}
              </div>
            `}
          </div>
        `}
      `:""}
    </div>
    ${i}
    ${l.exam?"":Ia()}
    ${ja()}
  `,ze(Date.now())}let pe=null,$e=null,ee=!1,ge=0;function Ze(e,a,t){const s=D(n),o=ia(n,e,l.mult);if(!o.ok){if(!t&&o.capped){const i=W(n.circle,e);if(n.circle>=9||e==="crit"&&(n.stats[e]??0)>=184)h(`✦ ${H[e].name} 최고 한계(MAX) 달성!`);else if(E(n,"circle")){const g=W(n.circle+1,e);l.tab="circle",u(),h(`👑 ${n.circle+1}서클 승급 시 상한 ${Number.isFinite(g)?`Lv.${g}`:"무제한"} 개방!`)}else h(`★ ${n.circle}서클 상한(Lv.${i}) 도달! 스테이지 3 돌파 후 [승급]에서 확장하세요`);return!1}return!t&&a==="buy-stat"&&h("골드가 부족하거나 상위 서클 해금이 필요합니다!"),!1}const r=D(n)-s;if(t||M(n),a==="buy-stat")u();else{ze(Date.now());const i=document.getElementById(`qstat-${e}`);i&&(i.classList.add("fpill-pop"),window.setTimeout(()=>i.classList.remove("fpill-pop"),65))}const d=H[e].name;if(o.capped){const i=W(n.circle,e);h(n.circle<9?`★ ${d} ${n.circle}서클 MAX(Lv.${i}) 달성! ${n.circle+1}서클 승급으로 확장!`:`✦ ${d} 최고 한계 달성!`)}else o.hitSuperMilestone?h(`✦ ${d} 100Lv 초월 ×2.0 버스트! 전투력 ▲ +${C(r)}`):o.hitMilestone?h(`★ ${d} 25Lv 마일스톤 ×1.25 버스트! 전투력 ▲ +${C(r)}`):t||h(e==="goldGain"?`🪙 골드 획득 ${be("goldGain")} (+${o.levels}Lv)`:`▲ ${d} +${o.levels}Lv (전투력 +${C(r)})`);return!0}function he(){pe!==null&&(window.clearTimeout(pe),pe=null),$e!==null&&(window.clearTimeout($e),$e=null),ge>0&&(M(n),h(`▲ 연속 강화 +${ge}회 완료!`),ge=0)}document.addEventListener("pointerdown",e=>{var d;if(e.button!==0&&e.pointerType==="mouse")return;const a=(d=e.target)==null?void 0:d.closest('[data-act="quick-stat"],[data-act="buy-stat"]');if(!a)return;const t=a.dataset.act,s=a.dataset.val;he(),ee=!1,ge=0;let o=0;const r=()=>{if(!Ze(s,t,!0)){he();return}ee=!0,ge+=1,o+=1;const c=o>=5?55:80;$e=window.setTimeout(r,c)};pe=window.setTimeout(()=>{pe=null,r()},260)});window.addEventListener("pointerup",he);window.addEventListener("pointercancel",he);window.addEventListener("blur",he);document.addEventListener("contextmenu",e=>{var a;(a=e.target)!=null&&a.closest('[data-act="quick-stat"],[data-act="buy-stat"]')&&e.preventDefault()});document.addEventListener("click",e=>{var o,r,d;const a=e.target.closest("[data-act]");if(!a||(a.classList.contains("g-modal-bg")||a.classList.contains("g-pop-backdrop"))&&e.target!==a)return;const t=a.dataset.act,s=a.dataset.val??"";if(t==="close"){l.tab="none",u();return}if(t==="tab"){const i=s;if(i!=="none"&&!E(n,i)){h(i==="circle"?"스테이지 3 돌파 시 [승급]이 열립니다! (서클=마법사 계급)":"스테이지 진행 시 자동으로 열립니다");return}l.tab=i,u();return}if(t==="gnb"){const i=s;if(i!=="none"&&!E(n,i)){h("퀘스트 진행 시 해금됩니다");return}const c=l.tab===i||i==="book"&&l.tab==="research";l.tab=c?"none":i,u();return}if(t==="mult"){l.mult=s==="MAX"?"MAX":Number(s),u();return}if(t==="cycle-mult"){l.mult=l.mult===1?10:l.mult===10?"MAX":1,u();return}if(t==="stat-page"){l.statPage=s==="crit"?"crit":"basic",l.statPage==="crit"&&(l.critTabSeen=!0),u();return}if(t==="buy-stat"){if(ee){ee=!1;return}Ze(s,"buy-stat",!1);return}if(t==="quick-stat"){if(ee){ee=!1;return}Ze(s,"quick-stat",!1);return}if(t==="guide-tap"){const i=Re[n.guideIndex];if(!i)return;const c=i.check(n);if(c.cur>=c.max){const g=Xt(n);if(!g.ok)return;if(M(n),g.grantedSpellId){const p=w.find(m=>m.id===g.grantedSpellId);l.unlockModal={kind:"spell",title:`❄ [${j[p.rarity].label}] ${p.name} 획득!`,subtitle:"파이어볼과 함께 장착하면 [융해 폭발 ×1.5] 원소 콤보가 발동합니다!",spellId:p.id,rewardGems:g.rewardGems}}else g.grantedWardrobe?l.unlockModal={kind:"wardrobe",title:"✨ 새 외형 해금!",subtitle:`[${g.grantedWardrobe.label}] 외형을 획득했습니다. 바로 입어보세요!`,part:g.grantedWardrobe.part,idx:g.grantedWardrobe.idx,rewardGems:g.rewardGems}:h(`✦ 가이드 완료! 💎 보석 +${g.rewardGems}`);u();return}if(i.targetTab!=="grow"&&E(n,i.targetTab)){i.targetTab==="research"?l.tab="research":l.tab=i.targetTab,u();return}if(i.spotlight==="buy-atk"||i.spotlight==="buy-hp"){const g=i.spotlight==="buy-atk"?"atk":"hp",p=document.getElementById(`qstat-${g}`);p&&(p.classList.add("fpill-pop"),window.setTimeout(()=>p.classList.remove("fpill-pop"),220))}h(`✦ ${i.title}: ${i.desc}`);return}if(t==="open-att"){l.showAttendance=!0,u();return}if(t==="att-close"){l.showAttendance=!1,u();return}if(t==="claim-att"){const i=Jt(n,Date.now());if(!i.ok||!i.def){h(i.message??"수령할 보상이 없습니다");return}if(M(n),l.showAttendance=!1,i.def.spellId){const c=w.find(g=>g.id===i.def.spellId);l.unlockModal={kind:"spell",title:`★ ${i.def.day}일차 [${j[c.rarity].label}] ${c.name}!`,subtitle:"출석 특별 보상 마법이 지급되었습니다! 바로 장착해 보세요.",spellId:c.id,rewardGems:i.def.gems}}else i.def.wardrobe?l.unlockModal={kind:"wardrobe",title:`✨ ${i.def.day}일차 외형 보상 해금!`,subtitle:`[${i.def.wardrobe.label}] 외형을 획득했습니다! 바로 입어보세요.`,part:i.def.wardrobe.part,idx:i.def.wardrobe.idx,rewardGems:i.def.gems}:h(`📅 ${i.def.day}일차 출석 보상 수령! (${i.def.title})`);u();return}if(t==="unlock-close"){l.unlockModal=null,u();return}if(t==="unlock-wear"){const i=l.unlockModal;i&&i.kind==="wardrobe"&&i.part&&i.idx!==void 0&&(n.wardrobe[i.part]=i.idx,l.unlockModal=null,M(n),u(),h("✨ 새 외형 즉시 착용 완료!"));return}if(t==="unlock-equip-spell"){const i=l.unlockModal;if(i&&i.kind==="spell"&&i.spellId){const c=A(n.circle),g=n.decks[n.preset];if(!g.slice(0,c).includes(i.spellId)){const p=g.findIndex((b,f)=>f<c&&!b),m=p>=0?p:Math.max(0,c-1);g[m]=i.spellId}n.metrics.bookActions+=1,l.unlockModal=null,M(n),u(),h("❄ 새 원소 마법 즉시 장착 완료!")}return}if(t==="promo-wear"){const i=Number(s);n.wardrobe.robe=i,n.wardrobe.staff=i,l.promoteSuccess=null,l.tab="none",M(n),u(),h("👘 새 서클 외형 착용 완료! 30초 각성 피버!");return}if(t==="open-grimoire"){const i=Yt(n,Math.random);if(!i.ok){h(`사냥으로 마력 충전 중 (${Math.round(n.grimoireCharge)}%)`);return}l.grimoireModal=i,M(n),u();return}if(t==="grimoire-close"){l.grimoireModal=null,u();return}if(t==="switch-ux"){const i=s==="b"?"b":"c";F=i;try{localStorage.setItem(La,i)}catch{}const c=new URL(location.href);c.searchParams.set("ux",i),c.searchParams.delete("reset"),history.replaceState(null,"",c.toString()),n=zt(!1).state,l.showSettings=!1,l.tab="none",l.grimoireModal=null,N.returnToField(n),u(),h(i==="b"?"안 B (중앙 마도서) 적용!":"안 C (풀스크린 퀵업) 적용!");return}if(t==="grow-sub"){l.growSub=s,u();return}if(t==="open-wardrobe"){if(!E(n,"grow")){h("스테이지 3 돌파 시 장비·옷장이 해금됩니다");return}l.tab="grow",l.growSub="wardrobe",u();return}if(t==="shop-sub"){l.shopSub=s,u();return}if(t==="go-shop"){l.tab="summon",l.shopSub="summon",l.summonSub="magic",u();return}if(t==="claim-free-gem"){if(!ot()){h("오늘의 무료 보석을 이미 받았습니다");return}Ma(),n.gems+=50,M(n),u(),h("💎 일일 무료 보석 +50 수령 완료!");return}if(t==="buy-ticket"){if(n.gems<120){h("보석이 부족합니다 (120 필요)");return}n.gems-=120,n.tickets+=1,M(n),u(),h("🎫 던전 입장권 +1 구매 완료!");return}if(t==="pkg-soon"){h("현재 무과금 프로토타입 체험 버전입니다!");return}if(t==="cycle-hunt"){const i=Ae.indexOf(n.huntStyle),c=Ae[(i+1)%Ae.length];n.huntStyle=c,N.setStyle(c),M(n),u(),h(`사냥 방식 변경: ${Ce[c].name}`);return}if(t==="phase-up"){const i=D(n),c=na(n,Date.now());if(!c.ok){h(c.message??"조건이 부족합니다");return}M(n),u(),h(`✦ ${n.circle}서클 ${c.newPhase}단계(${Ue[c.newPhase-1]}) 돌파! 10초 미니 피버 · ▲+${C(D(n)-i)}`);return}if(t==="circle-sub"){l.circleSub=s,u();return}if(t==="dmode"){l.dungeonMode=s,u();return}if(t==="sum-sub"){l.summonSub=s,u();return}if(t==="go-gear-summon"){l.tab="summon",l.shopSub="summon",l.summonSub="gear",u();return}if(t==="go-weekly"){l.tab="dungeon",l.dungeonMode="weekly",u();return}if(t==="equip-staff"){if(n.circle<3){h("3서클 승급 후 지팡이를 장착할 수 있습니다");return}if(!((o=n.staffs[s])!=null&&o.owned)){h("지팡이 서고 소환으로 먼저 획득해 주세요");return}n.equippedStaffId=s,M(n),u(),h("지팡이 장착 완료!");return}if(t==="toggle-fam"){if(n.circle<5){h("5서클 승급 후 정령 사역마가 출격합니다");return}if(!((r=n.familiars[s])!=null&&r.owned)){h("지팡이·정령 서고에서 먼저 획득해 주세요");return}const i=n.equippedFamiliars.indexOf(s);if(i>=0)n.equippedFamiliars[i]=null,h("정령 사역마 출격 해제");else{const c=n.equippedFamiliars.indexOf(null);if(c<0){h("최대 4마리까지 동시 출격 가능합니다");return}n.equippedFamiliars[c]=s,h("정령 사역마 전장 출격!")}M(n),u();return}if(t==="lock-eng"){const i=Number(s);n.engravings[i]&&(n.engravings[i].locked=!n.engravings[i].locked,M(n),u());return}if(t==="reroll-eng"){const i=D(n),c=da(n,Math.random);if(!c.ok){h(c.message??"리롤 불가");return}M(n),u();const g=D(n)-i;h(`마법 각인 리롤 완료! (${g>=0?"▲ +":""}${C(g)})`);return}if(t==="run-weekly"){const i=pa(n);if(!i.ok){h(i.message??"토벌 불가");return}M(n),u(),h(`주간 레이드 클리어! 성좌 정수 +${i.essenceGain} · 인장 +${i.sealGain}`);return}if(t==="up-const"){const i=D(n),c=ga(n,s);if(!c.ok){h(c.message??"점등 불가");return}M(n),u(),h(`✦ 성좌 Lv.${c.newLv} 점등! 전투력 ▲ +${C(Math.max(100,D(n)-i))}`);return}if(t==="gear-summon"){const i=Number(s),c=ca(n,i,Math.random);if(!c.ok){h(c.message??"소환 불가");return}l.gearSummonResult=c.items,M(n),u();return}if(t==="gearres-close"){l.gearSummonResult=null,u();return}if(t==="circle-view"){l.circleView=Number(s),u();return}if(t==="retry-stage-boss"){n.farmingBossWall=!1,N.startStageBoss(n),u(),h("⚔ 스테이지 보스 재도전!");return}if(t==="start-exam"){if(!je(n).ready||n.circle>=P.length){h("대승급 조건을 먼저 모두 달성해 주세요!");return}const c=n.circle+1,g=ht(c);l.exam={targetCircle:c,bossHp:g,bossMaxHp:g,timeLeft:25,title:`${c}서클 시험관 · ${P[c-1].examinerName}`},N.enterExamBoss(n,c),u();return}if(t==="quit-exam"){l.exam=null,N.returnToField(n),u();return}if(t==="preset"){n.preset=s,M(n),u(),h(s==="boss"?"[2. 보스] 프리셋 적용":"[1. 사냥] 프리셋 적용");return}if(t==="auto-equip"){const i=A(n.circle),c=w.filter(g=>n.spells[g.id].owned).sort((g,p)=>me(p,n.spells[p.id])-me(g,n.spells[g.id]));n.decks[n.preset]=[0,1,2,3,4,5].map(g=>g<i&&c[g]?c[g].id:null),n.metrics.bookActions+=1,M(n),u(),h("자동 편성 완료!");return}if(t==="rfilter"){l.rarityFilter=s,u();return}if(t==="detail"){l.detailSpellId=s,l.detailTab="basic",u();return}if(t==="detail-close"){l.detailSpellId=null,u();return}if(t==="dtab-mode"){l.detailTab=s,u();return}if(t==="evo-one"){const i=D(n),c=St(n,s);if(!c.ok){h("진화 조각이 부족합니다");return}M(n),u(),h(`★${c.toStar} 진화 성공! 전투력 ▲ +${C(D(n)-i)}`);return}if(t==="equip-pick"){if(!((d=n.spells[s])!=null&&d.owned))return;l.slotPickerSpellId=s,u();return}if(t==="slot-close"){l.slotPickerSpellId=null,u();return}if(t==="assign-slot"){const i=Number(s),c=l.slotPickerSpellId;if(c){const g=n.decks[n.preset],p=g.indexOf(c);p>=0&&(g[p]=null),g[i]=c,n.metrics.bookActions+=1,l.slotPickerSpellId=null,l.detailSpellId=null,M(n),u(),h(`슬롯 ${i+1}에 장착 완료!`)}return}if(t==="bulk-evo"){const i=D(n),c=fa(n);if(c.evolved.length===0){h("진화 가능한 마법이 없습니다");return}l.bulkResult={evolved:c.evolved,cpGain:Math.max(100,D(n)-i)},M(n),u();return}if(t==="bulk-close"){l.bulkResult=null,u();return}if(t==="soul-open"){l.showSoulModal=!0,u();return}if(t==="soul-close"){l.showSoulModal=!1,u();return}if(t==="exchange-soul"){const i=ua(n,s);if(!i.ok){h(i.message??"영혼석 부족");return}M(n),u(),h("영혼석 확정 교환 완료!");return}if(t==="rtrack"){l.resTrack=s,u();return}if(t==="start-res"){const i=xa(n,s,Date.now());if(!i.ok){h(i.message??"연구 불가");return}M(n),u(),h("마법서 연구 시작!");return}if(t==="finish-res"){const i=D(n);Mt(n,!0,Date.now()).ok&&(M(n),u(),h(`▲ 연구 즉시 완료! 전투력 +${C(Math.max(120,D(n)-i))}`));return}if(t==="go-dungeon"){l.dungeonTab=s,l.tab="dungeon",u();return}if(t==="dtab"){l.dungeonTab=s,u();return}if(t==="sweep"){const i=va(n,l.dungeonTab);if(!i.ok){h(i.message??"입장권 부족");return}M(n),u(),h(`소탕 완료! ${i.rewardText}`);return}if(t==="toggle-skip"){l.summonSkip=!l.summonSkip,u();return}if(t==="prob-open"){l.showProbPop=!0,u();return}if(t==="prob-close"){l.showProbPop=!1,u();return}if(t==="summon"){const i=Number(s),c=ra(n,i,Math.random,Date.now());if(!c.ok){h(c.message??"보석 부족");return}l.summonResult={items:c.items,rpGain:c.rpGain},M(n),u();return}if(t==="sumres-close"){l.summonResult=null,u();return}if(t==="sumres-book"){l.summonResult=null,l.tab="book",u();return}if(t==="wtab"){l.wardTab=s,u();return}if(t==="wpick"){const i=Number(s),c=we[l.wardTab].locks[i]??1;if(!Xe(n,l.wardTab,i,c)){h(`${c}서클 승급 또는 가이드·출석 보상으로 해금됩니다!`);return}n.wardrobe[l.wardTab]=i,M(n),u(),h("외형 적용 완료!");return}if(t==="promo-close"){l.promoteSuccess=null,l.tab="none",u();return}if(t==="wall-close"){l.wallModal=null,l.tab="none",u();return}if(t==="wall-jump"){l.wallModal=null,l.tab=s,u();return}if(t==="claim-offline"){l.offlineModal&&(n.gold+=l.offlineModal.gold,n.rp+=l.offlineModal.rp,n.gems+=l.offlineModal.gems,l.offlineModal=null,M(n),u(),h("방치 보상 모두 수령 완료!"));return}if(t==="settings"){l.showSettings=!0,u();return}if(t==="settings-close"){l.showSettings=!1,u();return}if(t==="reset-save"){localStorage.removeItem(Ee());try{localStorage.removeItem(nt)}catch{}n=Me(Date.now()),l.showSettings=!1,l.tab="none",l.statPage="basic",l.critTabSeen=!1,l.mult=1,l.grimoireModal=null,l.showAttendance=!1,l.unlockModal=null,l.circleView=2,N.returnToField(n),u(),h("처음부터 시작합니다!");return}});window.__v4={getState:()=>n,setTab:e=>{l.tab=e,u()},refresh:()=>u(),getBridgeMetrics:()=>({lastRealDamage:N.lastRealDamage,critsLanded:N.critsLanded})};u();function Ea(){const e=N.getSlotCooldowns();for(let a=0;a<e.length;a++){const t=document.getElementById(`cd-cur-${a}`),s=document.getElementById(`cd-sec-${a}`),o=document.getElementById(`cd-mask-${a}`),r=e[a];t&&s&&(r.total>0&&r.remaining>.05?(t.style.display="block",t.style.height=`${Math.min(100,Math.round(r.ratio*1e3)/10)}%`,s.style.display="flex",s.textContent=r.remaining>=10?String(Math.ceil(r.remaining)):r.remaining.toFixed(1)):(t.style.display="none",s.style.display="none")),o&&(r.total>0&&r.remaining>.05?(o.style.display="flex",o.textContent=r.remaining.toFixed(1)):o.style.display="none")}}function It(e){const a=Math.min(.1,(e-pt)/1e3);pt=e;const t=Date.now();Ca(a,t),Ea(),N.render(n,it,!!l.exam,t),requestAnimationFrame(It)}requestAnimationFrame(It);
