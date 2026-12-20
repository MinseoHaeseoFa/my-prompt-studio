/* ============================================================
   PicturePrompt Studio · data/minidiorama.js
   ⑬ MINIDIORAMA — 3D 미니어처 디오라마 (손끝만 한 세상, 매크로로 숨 쉬다)
   점토·레진·이끼·나무·석고로 빚은 초소형 세상을 매크로 렌즈 f/2.8로
   찍은 사진 같은 입체 미니어처. 벽 부조·원형 플로팅·선반 미니어처
   세 가지 형태로, 철도역·정원·마을·설산·해안·숲·물레방아·한옥·
   카페·서재·야경 도심까지 넓게 고릅니다. 글자·로고·워터마크는 금지.
   ============================================================ */

(function () {
  const H = MPS.helpers;

  const STYLE = {
    en: "a photoreal 3D miniature diorama — a handcrafted micro-world of sculpted clay, painted resin, model moss, real wood, plaster and fine metal, hyper-detailed at model scale, photographed with a macro lens on a clean warm-white plaster surface, soft natural daylight and shallow depth of field",
    ko: "손으로 빚은 3D 미니어처 디오라마 — 점토와 채색 레진, 모형 이끼, 진짜 나무, 석고, 얇은 금속으로 만든 초소형 세상에 모형 스케일의 정밀한 질감을 살리고, 깨끗한 크림빛 흰 벽면을 배경으로 매크로 렌즈로 촬영한 사진 같은 입체 미니어처. 부드러운 자연광과 얕은 심도"
  };

  /* ---------- 형태 ---------- */
  const FORMS = {
    wall: {
      label: "벽 부조",
      en: "a 3D relief growing straight out of a plain white plaster wall — every miniature object bulges forward from the wall surface with real depth and soft shadows, as if the wall itself had pushed a little piece of the world forward; the plaster around it stays smooth and bare",
      ko: "평평한 흰 석고 벽에서 곧바로 솟아난 3D 부조 — 미니어처의 모든 사물이 벽면에서 실제 깊이와 부드러운 그림자를 만들며 튀어나와 있고, 마치 벽이 세상 한 조각을 밀어낸 듯하며, 그 둘레의 석고 벽은 매끈하고 비어 있습니다"
    },
    round: {
      label: "원형 플로팅",
      en: "a round floating diorama — a circular slab of miniature ground on a shallow wooden base, held up against a clean warm-white background like a tabletop collectible seen at eye level; around the rim the cut earth, roots and pebbles are visible",
      ko: "원형 플로팅 디오라마 — 얕은 나무 받침 위에 올려진 원형 땅 조각이 깨끗한 크림빛 배경 앞에서 눈높이의 테이블 장식처럼 떠 있습니다. 가장자리에는 잘린 흙과 뿌리, 자갈이 그대로 보입니다"
    },
    shelf: {
      label: "선반 미니어처",
      en: "a tabletop miniature standing on a pale wooden shelf against a plain light wall — the little base, a few scattered model details and the shelf edge visible at the front",
      ko: "밝은 나무 선반 위에 올라선 탁상 미니어처 — 작은 바닥과 흩어진 모형 소품 몇 점, 앞쪽의 선반 모서리가 보이고 뒤로는 밝은 벽이 있습니다"
    }
  };

  /* ---------- 환경 (장소) ---------- */
  const PLACES = {
    station: {
      label: "가을 철도역",
      en: "a stretch of miniature railway: two steel rails on wooden sleepers bedded in mossy ballast, a small platform with an iron canopy, a signal post, a vintage steam locomotive with a brass dome and red wheels, and autumn trees in red and amber behind it",
      ko: "미니어처 철길 — 이끼 낀 자갈 위 나무 침목에 놓인 두 줄기 철로, 철제 지붕을 얹은 작은 승강장, 신호기둥, 놋쇠 돔과 빨간 바퀴가 달린 옛 증기기관차, 그 뒤로 진홍과 호박색 단풍나무들"
    },
    garden: {
      label: "정원 담장",
      en: "a garden corner against a brick and plaster wall: tall hollyhocks, daisies, poppies and forget-me-nots growing out of a flowerbed, ferns, a strip of wet flagstone path with a shallow puddle, a terracotta pot and a tiny trowel",
      ko: "벽돌과 회벽이 만나는 정원 모퉁이 — 키 큰 접시꽃과 데이지, 양귀비, 물망초가 꽃밭에서 자라고, 고사리, 물이 고인 젖은 판석길, 테라코타 화분과 작은 호미가 놓입니다"
    },
    village: {
      label: "골목 마을",
      en: "a cluster of tiny stone cottages with slate roofs along a cobbled lane, warmly lit windows, a small stone bridge over a ribbon of water, iron street lamps and puddles between the cobbles",
      ko: "조약돌 골목을 따라 늘어선 작은 돌집들 — 슬레이트 지붕, 따뜻하게 불 켜진 창문, 물줄기를 건너는 작은 돌다리, 철제 가로등, 조약돌 사이에 고인 웅덩이"
    },
    snow: {
      label: "눈 내리는 산장",
      en: "a small alpine cabin with a snow-laden roof among snow-covered firs, a lantern glowing by the door, a frozen stream and a neat woodpile",
      ko: "눈을 이고 있는 소나무들 사이에 선 작은 산장 — 눈이 소복한 지붕, 문가에 켜진 등불, 얼어붙은 개울과 가지런히 쌓인 장작"
    },
    sea: {
      label: "해안 절벽",
      en: "a rugged miniature sea cliff of layered rock topped with grass, a tiny lighthouse, a small fishing boat on a glossy resin sea with white-capped waves breaking over a beach of model sand and pebbles",
      ko: "층층이 쌓인 바위로 된 작은 해안 절벽 — 풀이 얹힌 위쪽, 작은 등대, 광택 나는 레진 바다 위의 작은 어선, 모래와 조약돌 해변에 부서지는 흰 파도"
    },
    forest: {
      label: "숲 오솔길",
      en: "a mossy forest floor with ferns, tiny mushrooms, a fallen log, a little wooden bridge across a stream, and tall trunks rising behind it",
      ko: "이끼 낀 숲 바닥 — 고사리, 작은 버섯, 쓰러진 나무둥치, 시내를 건너는 작은 나무다리, 그 뒤로 높이 솟은 나무줄기들"
    },
    river: {
      label: "물레방아 시냇가",
      en: "a wooden water mill on a stream with a turning wheel, a stone bank, a small footbridge and reeds by the water",
      ko: "시냇가의 나무 물레방아 — 돌아가는 물레바퀴, 돌 둑, 작은 인도교, 물가의 갈대"
    },
    hanok: {
      label: "한옥 처마",
      en: "a Korean hanok eave with grey curved roof tiles and an upturned corner, a wooden lattice door, a low stone wall, a courtyard tree and a row of onggi jars",
      ko: "회색 기와와 들린 처마 끝이 있는 한옥 처마 — 나무 창살문, 낮은 돌담, 마당의 나무 한 그루와 장독대"
    },
    cafe: {
      label: "카페 창가",
      en: "a tiny café window table: a porcelain cup with saucer, a croissant on a small plate, a glass vase with a single flower, a folded paper without letters, and droplets on the glass behind",
      ko: "작은 카페 창가 테이블 — 받침 접시 위의 도자기 컵, 작은 접시에 담긴 크루아상, 꽃 한 송이를 꽂은 유리 화병, 글자 없는 접힌 종이, 그 뒤 유리창에 맺힌 물방울"
    },
    study: {
      label: "등불 서재",
      en: "a miniature reading corner: a leather armchair, a wooden side table with a brass lamp and a tiny open book, a low bookshelf of model books, a woven rug and a sleeping cat",
      ko: "작은 독서 모퉁이 — 가죽 안락의자, 놋쇠 등잔과 작은 펼친 책이 놓인 나무 곁탁자, 모형 책을 꽂은 낮은 책장, 짠 양탄자, 잠든 고양이"
    },
    nightcity: {
      label: "야경 도심",
      en: "a small city block at night: miniature apartment and shop fronts with lit windows, a little tram on rails, a glowing street lamp, model trees and a wet pavement",
      ko: "밤의 작은 도심 블록 — 창문에 불이 켜진 미니 아파트와 상점, 선로 위 작은 트램, 빛나는 가로등, 모형 가로수, 젖은 보도"
    }
  };

  /* ---------- 계절 ---------- */
  const SEASONS = {
    spring: {
      label: "봄 · 꽃 피는",
      hex: "#F0B6C6",
      en: "spring — fresh yellow-green leaves, small blossoms in soft pink and white, and young flower buds opening through the scene",
      ko: "봄 — 연둣빛 새잎, 분홍과 흰색의 작은 꽃, 장면 곳곳에 막 피어나는 꽃봉오리",
      airEn: "A few pale petals drift and turn slowly through the air.",
      airKo: "옅은 꽃잎 몇 장이 공중을 천천히 흩날리며 돕니다.",
      floatEn: "pale petals and dandelion fluff",
      floatKo: "옅은 꽃잎과 민들레 홀씨"
    },
    summer: {
      label: "여름 · 짙은 초록",
      hex: "#3E9B5F",
      en: "summer — thick moss, deep green foliage, tall grasses and bright garden flowers in full bloom",
      ko: "여름 — 도톰한 이끼, 짙은 초록 잎, 키 큰 풀과 한창 핀 밝은 정원 꽃",
      airEn: "A couple of small white seeds and pollen motes drift through the warm air.",
      airKo: "작은 흰씨와 꽃가루 몇 점이 따뜻한 공기를 떠다닙니다.",
      floatEn: "grass seeds and dandelion fluff",
      floatKo: "풀씨와 민들레 홀씨"
    },
    autumn: {
      label: "가을 · 단풍",
      hex: "#D4582E",
      en: "autumn — red, rust and amber leaves on the trees, fallen leaves scattered over the paths and a warm low tone on every surface",
      ko: "가을 — 나무마다 붉고 녹슨빛, 호박색으로 물든 잎, 길 위에 흩어진 낙엽, 모든 겉면에 감도는 따뜻한 저색",
      airEn: "A few red and amber leaves tumble down and rock sideways through the air.",
      airKo: "붉고 호박색인 잎 몇 장이 공중을 천천히 회전하며 떨어집니다.",
      floatEn: "red and amber leaves",
      floatKo: "붉고 호박색인 낙엽"
    },
    winter: {
      label: "겨울 · 눈",
      hex: "#CFE0EA",
      en: "winter — bare dark twigs dusted with white, snow resting on roofs, ledges and branches, and pale frosted ground",
      ko: "겨울 — 흰 눈이 얹힌 앙상한 검은 잔가지, 지붕과 처마, 가지마다 앉은 눈, 옅게 서리 낀 바닥",
      airEn: "Fine snow dust sifts slowly through the cold air.",
      airKo: "고운 눈가루가 차가운 공기 속을 천천히 내려앉습니다.",
      floatEn: "powdered snow dust",
      floatKo: "고운 눈가루"
    }
  };

  /* ---------- 시간대 · 빛 ---------- */
  const TIMES = {
    morning: {
      label: "아침",
      hex: "#F7D98B",
      en: "fresh morning light — cool clean sunlight from one side, crisp small shadows and bright clear colours",
      ko: "상쾌한 아침 빛 — 한쪽에서 드는 서늘하고 깨끗한 햇살, 또렷한 작은 그림자, 밝고 맑은 색"
    },
    day: {
      label: "한낮",
      hex: "#8FC9E8",
      en: "soft overcast daylight — even, gentle light with soft shadows and true colours",
      ko: "부드러운 흐린 낮빛 — 고르고 온화한 빛, 부드러운 그림자, 제 색 그대로의 색"
    },
    golden: {
      label: "오후 햇살",
      hex: "#F2A93B",
      en: "warm golden-hour light — low amber sun from the side, long soft shadows and glowing edges on every tiny detail",
      ko: "골든아워 — 옆에서 드는 낮은 호박색 햇살, 길고 부드러운 그림자, 작은 디테일마다 번지는 빛"
    },
    dusk: {
      label: "해 질 녘",
      hex: "#D97B5A",
      en: "blue-hour dusk — a cool violet-blue haze with warm lamplight just beginning to glow in windows and on doorsteps",
      ko: "해 질 녘 — 서늘한 보랏빛 남색 공기 속에 창문과 문가의 따뜻한 등불이 막 켜지기 시작합니다"
    },
    night: {
      label: "밤",
      hex: "#2E3A5C",
      en: "night — deep indigo darkness broken by warm golden lamps, glowing windows and tiny pools of light on the ground",
      ko: "밤 — 짙은 남색 어둠 속에 따뜻한 노란 등잔, 불 켜진 창문, 바닥에 고인 작은 빛 웅덩이"
    }
  };

  /* ---------- 날씨 ---------- */
  const WEATHERS = {
    clear: {
      label: "맑음",
      en: "clear air, clean and transparent, no precipitation",
      ko: "맑고 투명한 공기, 내리는 것 없음"
    },
    rain: {
      label: "비",
      en: "rain — fine threads of rain fall steadily, tiny drops bead on leaves, roofs and ledges, and wet stones gleam",
      ko: "비 — 가는 빗줄기가 꾸준히 내리고, 잎과 지붕, 처마에 작은 물방울이 맺히며, 젖은 돌이 번들거립니다"
    },
    snow: {
      label: "눈",
      en: "snowfall — soft flakes drift slowly down and settle on roofs, branches, hair and ledges",
      ko: "눈 — 부드러운 눈송이가 천천히 내려앉아 지붕과 가지, 처마에 쌓입니다"
    },
    mist: {
      label: "안개",
      en: "mist — thin veils of pale fog drift low between the layers and soften the far distance while the front stays crisp",
      ko: "안개 — 옅은 물안개 장막이 층 사이 낮게 흐르며 먼 곳을 부드럽게 가리고, 앞쪽은 선명합니다"
    },
    afterrain: {
      label: "비 갠 뒤",
      en: "after a shower — surfaces are wet and glinting, puddles hold tiny ripples and drops slide slowly off leaves and eaves",
      ko: "비 갠 뒤 — 겉면마다 젖어 반짝이고, 웅덩이에 잔물결이 남아 있으며, 잎끝과 처마에서 물방울이 천천히 떨어집니다"
    },
    windy: {
      label: "바람",
      en: "brisk wind — grasses, branches and curtains sway and lean, and loose bits of the season skip across the ground",
      ko: "바람 — 풀과 가지, 커튼이 한쪽으로 기울며 흔들리고, 그 계절의 마른 조각들이 바닥을 가로질러 뒹굽니다"
    }
  };

  /* ---------- 영상 움직임 ---------- */
  const MOTIONS = {
    micro: {
      label: "미세 생동",
      note: "작은 생명·물방울",
      en: "tiny living details carry the motion — ladybirds crawl along leaves and stones, bees and butterflies hover from flower to flower, a cat's ears and tail twitch, birds hop and peck, and single drops fall and ring in puddles",
      ko: "작은 생명이 움직임을 이끕니다 — 무당벌레가 잎과 돌 위를 기어가고, 벌과 나비가 꽃송이 사이를 오가며, 고양이의 귀와 꼬리가 씰룩이고, 새가 깡충거리며 쪼고, 물방울이 하나씩 떨어져 웅덩이에 동그라미를 그립니다"
    },
    journey: {
      label: "움직이는 것",
      note: "기차·배·트램·물레바퀴",
      en: "the moving pieces of the scene travel — a miniature train rolls in with turning wheels and puffs of white steam, a little boat bobs, a tram glides along its rails or a water wheel turns, and whatever travels leaves a small trail of steam, wake or dust",
      ko: "장면 속 움직이는 것들이 제 길을 갑니다 — 작은 기차가 바퀴를 굴리며 흰 증기를 뿜고 들어오고, 작은 배가 까딱이며, 트램이 선로를 따라 미끄러지거나 물레바퀴가 돌아가며, 움직이는 것마다 증기나 물결, 먼지 자국을 남깁니다"
    },
    water: {
      label: "물 중심",
      note: "시냇물·파도·낙수",
      en: "water leads the motion — the stream runs and tumbles over stones, falls break into white foam, puddles ripple in rings and droplets slide and drip from every leaf and ledge",
      ko: "물이 움직임을 이끕니다 — 시냇물이 돌 위를 굴러 흐르고, 작은 폭포가 흰 거품으로 부서지며, 웅덩이에 잔물결이 번지고, 잎과 처마마다 물방울이 흘러 떨어집니다"
    },
    breeze: {
      label: "산들바람",
      note: "풀·꽃·커튼 흔들림",
      en: "a soft breeze moves the scene — grasses, flower heads and tree tips sway together and a curtain stirs",
      ko: "산들바람이 장면을 흔듭니다 — 풀과 꽃송이, 나무 끝이 함께 기울며 흔들리고, 커튼이 살랑입니다"
    },
    quiet: {
      label: "거의 정지",
      note: "연기·불빛만",
      en: "almost nothing moves — only a thin thread of steam curls up, a lamp flame shivers and one small drop falls every few seconds",
      ko: "거의 아무것도 움직이지 않습니다 — 가는 증기 한 줄기만 피어오르고, 등잔 불꽃이 살짝 흔들리며, 몇 초에 한 번 작은 물방울 하나가 떨어집니다"
    }
  };

  /* ---------- 카메라 무브 ---------- */
  const CAMERAS = {
    locked: {
      label: "고정",
      en: "the camera is locked off on a macro rig — no pan, no tilt, no zoom and no push-in; the frame stays perfectly still while the miniature moves",
      ko: "매크로 리그에 고정된 카메라 — 팬도 틸트도 줌도 없이 프레임은 꼼짝 않고, 미니어처만 움직입니다"
    },
    push: {
      label: "느린 푸시인",
      en: "a very slow macro push-in — the camera glides toward the smallest detail at the heart of the scene, about 8 percent closer by the last frame, the foreground softening into bokeh as it goes",
      ko: "아주 느린 매크로 푸시인 — 카메라가 장면 중심의 가장 작은 디테일을 향해 다가가고, 마지막 프레임에서 약 8퍼센트 가까워지며, 가까운 부분이 점점 보케 속으로 부드러워집니다"
    },
    pull: {
      label: "느린 풀아웃",
      en: "a very slow macro pull-back — the camera eases back from a close detail to reveal the whole miniature and the clean pale wall around it",
      ko: "아주 느린 매크로 풀아웃 — 클로즈업 디테일에서 시작해 카메라가 천천히 물러나 미니어처 전체와 그 둘레의 깨끗하고 밝은 벽을 드러냅니다"
    },
    pan: {
      label: "좌우 패럴랙스",
      en: "a slow sideways macro slide — the camera trucks horizontally across the miniature while near details slide past much faster than the far ones, giving strong parallax depth",
      ko: "느린 좌우 매크로 슬라이드 — 카메라가 미니어처를 가로질러 옆으로 미끄러지고, 가까운 디테일이 먼 것보다 훨씬 빠르게 지나가 또렷한 시차 깊이를 만듭니다"
    },
    rack: {
      label: "포커스 풀",
      en: "a slow focus pull — the sharp plane glides from the nearest miniature details to the back of the scene and softly back again, the foreground melting into bokeh and returning sharp",
      ko: "느린 포커스 풀 — 초점면이 가장 가까운 미니어처 디테일에서 장면 뒤쪽으로 미끄러졌다가 다시 부드럽게 돌아오고, 앞쪽은 보케 속으로 녹았다가 다시 선명해집니다"
    },
    orbit: {
      label: "원호 궤도",
      en: "a gentle arc orbit — the camera sweeps a few degrees around the miniature, revealing the rounded edge and thickness of its base with strong depth parallax",
      ko: "부드러운 원호 궤도 — 카메라가 미니어처 주위를 몇 도쯤 돌며 둥근 가장자리와 받침의 두께를 드러내고, 깊은 시차를 만듭니다"
    }
  };

  /* ---------- 프리셋 ---------- */
  const PRESETS = [
    {
      id: "rainy-relief",
      emoji: "🚂",
      label: "비 내리는 기차 부조",
      thumb: "minidiorama/rainy-relief.jpg",
      thumbPos: "center 50%",
      caption: "젖은 레일 위로 작은 기차가 들어온다.",
      scene: {
        en: "a side-on view of the miniature, the front edge sharp and the back melting into soft bokeh, with generous bare plaster above the scene",
        ko: "미니어처를 옆에서 본 구도로, 앞쪽 가장자리는 선명하고 뒤쪽은 부드러운 보케 속으로 녹으며, 장면 위로 빈 석고 벽이 넉넉히 남습니다"
      },
      seed: { form: "wall", place: "station", season: "autumn", time: "day", weather: "rain", motion: "journey", camera: "push", ratio: "9:16" }
    },
    {
      id: "garden-visitors",
      emoji: "🐞",
      label: "정원의 작은 손님",
      thumb: "minidiorama/garden-visitors.jpg",
      thumbPos: "center 50%",
      caption: "비 갠 담장 아래, 작은 손님이 먼저 깨어난다.",
      scene: {
        en: "a low macro view looking slightly up at the relief, the nearest flowers large and soft in the foreground and the wall corner rising behind them",
        ko: "부조를 살짝 올려다보는 낮은 매크로 구도로, 가장 가까운 꽃들이 앞쪽에서 크고 부드럽게 놓이고 뒤로 벽 모퉁이가 솟습니다"
      },
      seed: { form: "wall", place: "garden", season: "summer", time: "morning", weather: "afterrain", motion: "micro", camera: "rack", ratio: "9:16" }
    },
    {
      id: "autumn-station",
      emoji: "🍂",
      label: "가을 철도역 플랫폼",
      thumb: "minidiorama/autumn-station.jpg",
      thumbPos: "center 50%",
      caption: "노을의 플랫폼에 증기기차가 서서히 들어온다.",
      scene: {
        en: "a three-quarter view of the round diorama, its circular base filling the lower two thirds and the small station standing toward the right",
        ko: "원형 디오라마를 비스듬히 내려다보는 구도로, 둥근 바닥이 아래쪽 3분의 2를 채우고 오른쪽에 작은 역이 서 있습니다"
      },
      seed: { form: "round", place: "station", season: "autumn", time: "golden", weather: "clear", motion: "journey", camera: "orbit", ratio: "9:16" }
    },
    {
      id: "snow-cabin",
      emoji: "❄️",
      label: "눈 내리는 산장",
      thumb: "minidiorama/snow-cabin.jpg",
      thumbPos: "center 50%",
      caption: "등불 켜진 창 하나가 겨울을 따뜻하게 한다.",
      scene: {
        en: "a centred view of the little scene on its round base, the cabin in the middle with the snow-laden firs closing both sides",
        ko: "둥근 받침 위 작은 장면을 가운데에 둔 구도로, 눈을 인 소나무들이 양옆을 닫고 가운데 산장이 자리합니다"
      },
      seed: { form: "round", place: "snow", season: "winter", time: "dusk", weather: "snow", motion: "quiet", camera: "push", ratio: "9:16" }
    },
    {
      id: "sea-cliff",
      emoji: "🌊",
      label: "미니 해안 절벽",
      thumb: "minidiorama/sea-cliff.jpg",
      thumbPos: "center 50%",
      caption: "레진 바다 위로 파도가 흰 이삭을 인다.",
      scene: {
        en: "a wide view of the round diorama with the lighthouse on the left and the open resin sea on the right",
        ko: "왼쪽에 등대가 서고 오른쪽으로 레진 바다가 열린, 원형 디오라마를 넓게 본 구도입니다"
      },
      seed: { form: "round", place: "sea", season: "summer", time: "golden", weather: "clear", motion: "water", camera: "pan", ratio: "9:16" }
    },
    {
      id: "hanok-eave",
      emoji: "🏯",
      label: "한옥 처마 부조",
      thumb: "minidiorama/hanok-eave.jpg",
      thumbPos: "center 50%",
      caption: "기와 끝에서 가을이 한 방울 떨어진다.",
      scene: {
        en: "a slightly low view along the eave, the tiled roof cutting diagonally across the upper half and the courtyard opening below it",
        ko: "처마를 따라 낮게 올려다보는 구도로, 기와지붕이 위쪽 절반을 비스듬히 가로지르고 그 아래로 마당이 열립니다"
      },
      seed: { form: "wall", place: "hanok", season: "autumn", time: "golden", weather: "clear", motion: "breeze", camera: "rack", ratio: "9:16" }
    },
    {
      id: "cafe-window",
      emoji: "☕",
      label: "비 오는 카페 창",
      thumb: "minidiorama/cafe-window.jpg",
      thumbPos: "center 50%",
      caption: "창가의 작은 컵에서 김이 한 줄기 오른다.",
      scene: {
        en: "an intimate view across the little table, the cup in the lower third and the misted window with its drops filling the back",
        ko: "작은 테이블을 가로질러 본 가까운 구도로, 아래쪽 3분의 1에 컵이 놓이고 물방울 맺힌 창이 뒤를 채웁니다"
      },
      seed: { form: "shelf", place: "cafe", season: "autumn", time: "day", weather: "rain", motion: "quiet", camera: "pull", ratio: "9:16" }
    },
    {
      id: "night-tram",
      emoji: "🌃",
      label: "야경 도심 트램",
      thumb: "minidiorama/night-tram.jpg",
      thumbPos: "center 50%",
      caption: "작은 창마다 불이 켜지면 도시가 깨어난다.",
      scene: {
        en: "a slightly high three-quarter view of the round diorama, the lit windows stacked in the upper half and the tram crossing the lower third",
        ko: "원형 디오라마를 살짝 위에서 비스듬히 본 구도로, 불 켜진 창문들이 위쪽 절반에 쌓이고 트램이 아래쪽 3분의 1을 가로지릅니다"
      },
      seed: { form: "round", place: "nightcity", season: "winter", time: "night", weather: "snow", motion: "journey", camera: "orbit", ratio: "9:16" }
    },
    {
      id: "forest-brook",
      emoji: "🌿",
      label: "안개 낀 숲 오솔길",
      thumb: "minidiorama/forest-brook.jpg",
      thumbPos: "center 50%",
      caption: "이끼 냄새가 날 것 같은 작은 숲.",
      scene: {
        en: "a low view along the stream, the little bridge leading the eye from the lower right into the misty far trees",
        ko: "시내를 따라 낮게 본 구도로, 작은 나무다리가 오른쪽 아래에서 안개 낀 먼 나무들로 눈을 이끕니다"
      },
      seed: { form: "wall", place: "forest", season: "spring", time: "morning", weather: "mist", motion: "water", camera: "push", ratio: "9:16" }
    },
    {
      id: "study-lamp",
      emoji: "📖",
      label: "등불 켜진 서재",
      thumb: "minidiorama/study-lamp.jpg",
      thumbPos: "center 50%",
      caption: "등잔 하나만 켜 둔 밤의 독서 모퉁이.",
      scene: {
        en: "a cosy close view of the miniature corner, the armchair and lamp in the lower right and the shelves rising at the left",
        ko: "미니어처 모퉁이를 가까이 들여다보는 구도로, 오른쪽 아래에 안락의자와 등잔이 있고 왼쪽으로 책장이 솟습니다"
      },
      seed: { form: "shelf", place: "study", season: "winter", time: "night", weather: "snow", motion: "quiet", camera: "locked", ratio: "9:16" }
    }
  ];

  /* ---------- 도우미 ---------- */
  function sceneText(ctx, lang) {
    return H.stripDot(ctx.scene(lang));
  }

  function motionText(ctx, lang, season) {
    const motionId = ctx.get("motion").id;
    const motion = MOTIONS[motionId];
    if (motionId === "breeze") {
      return lang === "en"
        ? `${motion.en}, and a few ${season.floatEn} skip a short way across the ground`
        : `${motion.ko}, ${season.floatKo}가 바닥을 짧게 굴러 갑니다`;
    }
    return lang === "en" ? motion.en : motion.ko;
  }

  function airLine(ctx, lang) {
    const season = SEASONS[ctx.get("season").id];
    const place = ctx.get("place").id;
    if (place === "cafe" || place === "study") {
      return lang === "en"
        ? "A few dust motes drift slowly through the lamp and window light."
        : "등잔과 창문 빛 속으로 먼지 몇 점이 천천히 떠다닙니다.";
    }
    return lang === "en" ? season.airEn : season.airKo;
  }

  function weatherMotion(ctx, lang) {
    const w = ctx.get("weather").id;
    const m = MOTIONS[ctx.get("motion").id];
    const season = SEASONS[ctx.get("season").id];
    if (lang === "en") {
      switch (w) {
        case "rain":
          return "Thin rain keeps falling, drops bead on every leaf and roof and small splash rings open on the puddles.";
        case "snow":
          return "Soft flakes keep drifting down and slowly settling on roofs, branches and ledges.";
        case "mist":
          return "Low veils of mist keep sliding slowly across the middle distance.";
        case "afterrain":
          return "Drops keep sliding from leaves and eaves and ring quietly in the puddles.";
        case "windy":
          return `Gusts keep pushing through, and ${season.floatEn} keep skipping across the ground.`;
        default:
          return "The air stays clear and still.";
      }
    }
    switch (w) {
      case "rain":
        return "가는 빗줄기가 계속 내리고, 잎과 지붕마다 물방울이 맺히며, 웅덩이에 작은 물보라 동그라미가 번집니다.";
      case "snow":
        return "부드러운 눈송이가 계속 내려앉아 지붕과 가지, 처마에 천천히 쌓입니다.";
      case "mist":
        return "옅은 안개 장막이 중간 거리를 천천히 지나갑니다.";
      case "afterrain":
        return "잎끝과 처마에서 물방울이 계속 미끄러져 떨어지며 웅덩이에 조용히 동그라미를 그립니다.";
      case "windy":
        return `돌풍이 계속 불어오고, ${season.floatKo}가 바닥을 가로질러 뒹굽니다.`;
      default:
        return "공기는 맑고 고요합니다.";
    }
  }

  MPS.register({
    id: "minidiorama",
    order: 13,
    name: "MINIDIORAMA",
    engName: "MINIDIORAMA",
    tab: "미니어처 디오라마",
    tabSub: "3D 릴리프 미니 세상",
    accent: "#5f7f4e",
    accentSoft: "#e9f0e2",
    accentDeep: "#3f5a33",
    ink: "#1d221a",
    tagline: "손끝만 한 세상, 매크로로 숨 쉬다",
    summary:
      "점토와 레진, 이끼, 나무, 석고로 빚은 초소형 세상을 매크로 렌즈로 찍은 사진 같은 3D 미니어처 디오라마 영상 스타일. 흰 석고 벽에서 솟아난 벽 부조, 얕은 받침 위에 떠 있는 원형 플로팅, 밝은 선반 위 탁상 미니어처 — 세 가지 형태로 철도역·정원·골목 마을·설산 산장·해안 절벽·숲 오솔길·물레방아·한옥 처마·카페 창가·등불 서재·야경 도심까지 넓게 고릅니다. 비·눈·안개, 계절과 시간대, 작은 생명과 증기기차의 움직임, 포커스 풀과 원호 궤도 카메라까지 얹으면 이미지 프롬프트와 8초 매크로 루프 영상 프롬프트가 영문·국문으로 나옵니다.",
    facts: [
      { k: "재료", v: "점토 · 레진 · 이끼", d: "모형 스케일 수작업 질감" },
      { k: "형태", v: "벽 부조 · 원형 · 선반", d: "흰 벽 · 크림 배경 · 얕은 심도" },
      { k: "환경", v: "11가지 환경", d: "계절 4 · 시간 5 · 날씨 6" },
      { k: "영상", v: "매크로 루프 8초", d: "24fps · 포커스 풀 · 원호 궤도" }
    ],
    hero: {
      src: "minidiorama/rainy-relief.jpg",
      alt: "비 내리는 흰 벽 위 3D 미니어처 철도역 부조 — 젖은 레일 위로 작은 증기기차가 들어오는 장면",
      pos: "center 50%"
    },
    dna: [
      {
        tag: "01 · 재료", swatch: "#7A8B5A", title: "점토·레진·이끼·나무",
        body: "흙은 점토로 빚고 나무는 진짜 나무 결을 살리며, 물은 광택 나는 레진, 이끼는 모형 플록, 돌은 실제 자갈과 석고입니다. 모든 표면에 손끝 자국, 붓질, 접착 흔적 같은 수작업의 흔적이 조금씩 남아 있어야 진짜 미니어처로 보입니다.",
        spec: "점토 · 레진 · 모형 이끼 · 진짜 나무 · 금속 · 수작업 흔적"
      },
      {
        tag: "02 · 형태", swatch: "#E9E4D8", title: "벽 부조, 원형, 선반",
        body: "가장 많이 쓰는 형태는 평평한 흰 석고 벽에서 사물이 도드라져 나온 벽 부조입니다. 둥근 나무 받침 위에 땅 조각을 얹은 원형 플로팅, 밝은 나무 선반 위 탁상 미니어처도 형태 칩으로 고를 수 있습니다. 어느 형태든 둘레에는 빈 벽이나 배경이 넉넉합니다.",
        spec: "벽 부조 · 원형 플로팅 · 선반 · 빈 배경"
      },
      {
        tag: "03 · 스케일", swatch: "#B7895B", title: "매크로 렌즈와 얕은 심도",
        body: "f/2.8 매크로로 아주 가까이서 찍은 것처럼 앞쪽 디테일만 또렷하고 뒤쪽은 부드럽게 풀립니다. 풀잎이 손가락만 하고, 컵이 손톱만 하며, 기차 바퀴에 이끼가 끼어 있는 식의 모형 스케일 비율이 일관됩니다.",
        spec: "매크로 f/2.8 · 얕은 심도 · 보케 · 약 1:35 스케일"
      },
      {
        tag: "04 · 빛", swatch: "#F2C46B", title: "부드러운 자연광, 따뜻한 등불",
        body: "창가에서 드는 부드러운 자연광이 기본이고, 해 질 녘과 밤에는 창문·등잔·가로등의 따뜻한 노란 빛이 작은 빛 웅덩이를 만듭니다. 강한 플래시나 뻣뻣한 스튜디오 조명은 쓰지 않습니다.",
        spec: "창가 자연광 · 골든아워 · 밤 등불 · 그림자 부드러움"
      },
      {
        tag: "05 · 날씨", swatch: "#8FA8B8", title: "비·눈·안개가 질감을 살린다",
        body: "젖은 돌의 번들거림, 처마에 맺힌 물방울, 웅덩이의 동심원, 지붕에 앉은 눈, 층 사이로 흐르는 옅은 안개가 미니어처를 살아 있게 합니다. 비 갠 뒤의 물방울도 날씨 칩으로 따로 고릅니다.",
        spec: "맑음 · 비 · 눈 · 안개 · 비 갠 뒤 · 바람"
      },
      {
        tag: "06 · 환경", swatch: "#C8653C", title: "다양한 풍경과 실내까지",
        body: "가을 철도역, 정원 담장, 골목 마을, 눈 내리는 산장, 해안 절벽, 숲 오솔길, 물레방아 시냇가, 한옥 처마, 카페 창가, 등불 서재, 야경 도심까지 열한 환경. 장소가 바뀌어도 매크로·수작업 질감·얕은 심도 규칙은 그대로입니다.",
        spec: "실외 9 · 실내 2 · 계절 4 · 시간 5 · 날씨 6"
      },
      {
        tag: "07 · 움직임", swatch: "#E08A3C", title: "작은 생명과 증기기차의 루프",
        body: "무당벌레와 나비 같은 작은 생명, 바퀴를 굴리며 증기를 뿜는 기차, 흐르는 시냇물과 웅덩이의 동심원, 흔들리는 꽃과 풀이 각자의 속도로 움직입니다. 카메라의 포커스 풀과 원호 궤도가 작은 세상의 깊이를 한층 더 살립니다.",
        spec: "매크로 루프 8초 · 24fps · 미세 생동 · 포커스 풀"
      },
      {
        tag: "08 · 금기", swatch: "#3A3A3A", title: "사람 크기의 사물도, 글자도 없다",
        body: "실제 크기 물체나 사람 크기의 배경, 평면 일러스트, 종이 겹 그림, 만화풍 캐릭터는 금지입니다. 화면에는 글자·숫자·간판·로고·워터마크·@ 계정명을 넣지 않습니다. 사람은 장면이 직접 요청할 때만 아주 작은 모형으로 등장합니다.",
        spec: "글자 0 · 평면 그림 0 · 실물 크기 0 · 워터마크 0"
      }
    ],

    controls: [
      { key: "scene", type: "text", label: "장면 직접 입력", placeholder: "예: 비 내리는 한옥 처마 아래 작은 연못과 잉어",
        hint: "비우면 위에서 고른 프리셋의 구도 문장을 씁니다" },
      { key: "form", type: "chips", label: "형태", options: Object.entries(FORMS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "place", type: "chips", label: "환경 · 배경", options: Object.entries(PLACES).map(([id, v]) => ({ id, label: v.label })) },
      { key: "season", type: "swatch", label: "계절", options: Object.entries(SEASONS).map(([id, v]) => ({ id, label: v.label, hex: v.hex })) },
      { key: "time", type: "swatch", label: "시간대 · 빛", options: Object.entries(TIMES).map(([id, v]) => ({ id, label: v.label, hex: v.hex })) },
      { key: "weather", type: "chips", label: "날씨", options: Object.entries(WEATHERS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "motion", type: "chips", label: "영상 움직임", options: Object.entries(MOTIONS).map(([id, v]) => ({ id, ...v })) },
      { key: "camera", type: "chips", label: "카메라 무브", options: Object.entries(CAMERAS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "ratio", type: "chips", label: "화면 비율", options: MPS.RATIOS }
    ],

    defaults: {
      form: "wall",
      place: "station",
      season: "autumn",
      time: "golden",
      weather: "clear",
      motion: "journey",
      camera: "push",
      ratio: "9:16"
    },

    presets: PRESETS,

    samples: PRESETS.map((p) => ({
      file: p.thumb,
      title: p.label,
      caption: p.caption,
      pos: p.thumbPos,
      preset: p.id,
      seed: Object.assign({}, p.seed)
    })),

    /* 직접 변경(custom.js 엔진용) */
    customSlots: {
      subject: { ko: ["장면"], en: ["Scene"] },
      elements: { ko: ["환경", "배경"], en: ["Setting"] },
      mood: { ko: ["빛"], en: ["Light"] },
      motionDrop: { ko: ["형태", "배경", "계절", "빛", "날씨", "장면"], en: ["Form", "Setting", "Season", "Light", "Weather", "Scene"] },
      text: {
        insert: { ko: "미니 글자", en: "Miniature letters" },
        template: {
          ko: (v) => `미니 글자: "${v}"를 아주 작은 나무 글자로 한쪽 모서리에 세워 두고, 그 밖의 글자·숫자·간판·깃발은 넣지 않습니다.`,
          en: (v) => `Miniature letters: one line reading "${v}" modeled as tiny painted wooden letters standing at one corner of the diorama; no other letters, numbers, signs or flags.`
        }
      },
      ban: {
        text: {
          ko: [["글자·숫자·간판·로고·워터마크", "지정한 미니 글자 밖의 글자·숫자·간판·로고·워터마크"]],
          en: [["any text, letters, numbers, signs, logos or flags", "any text other than the specified miniature letters, and no numbers, signs, logos or flags"]]
        }
      },
      motionFix: {
        ko: [
          {
            when: ["subject", "elements"],
            label: "장면",
            text: "장면: 위에서 직접 지정한 내용을 그대로 따르고, 그 내용에 속한 미니어처 요소만 움직입니다."
          }
        ],
        en: [
          {
            when: ["subject", "elements"],
            label: "Scene",
            text: "Scene: follow the user-specified content above exactly, and move only the miniature elements that belong to that content."
          }
        ]
      }
    },

    /* ---------------- 프롬프트 빌더 ---------------- */
    build: {
      imageEn(ctx) {
        const form = FORMS[ctx.get("form").id];
        const place = PLACES[ctx.get("place").id];
        const season = SEASONS[ctx.get("season").id];
        const time = TIMES[ctx.get("time").id];
        const weather = WEATHERS[ctx.get("weather").id];
        const ratio = ctx.get("ratio");
        const sceneEn = sceneText(ctx, "en");

        if (ctx.brief) {
          return [
            `A photoreal 3D miniature diorama, ${ratio.en}, macro photography. ${H.cap(STYLE.en)}.`,
            `Form: ${form.en}.`,
            `Scene: ${sceneEn}.`,
            `Setting: ${place.en}.`,
            `Season: ${season.en}.`,
            `Light: ${time.en}.`,
            `Weather: ${weather.en}.`,
            `Handmade model-scale textures, about 1:35 scale, macro lens at f/2.8 with a sharp front plane and soft bokeh behind, clean warm-white background.`,
            `No text, no letters, no logo, no watermark; no flat illustration or paper-cut layers; no full-size real-world objects.`
          ].join(" ");
        }

        return [
          `A photoreal 3D miniature diorama, ${ratio.en} — a handcrafted micro-world photographed with a macro lens. ${H.cap(STYLE.en)}.`,
          `Form: ${form.en}.`,
          `Scene: ${sceneEn}.`,
          `Setting: ${place.en}.`,
          `Season: ${season.en}.`,
          `Light: ${time.en}.`,
          `Weather: ${weather.en}.`,
          `Miniature detail: everything sits at model scale — clay and plaster hold tiny fingerprints and brush marks, moss is flocked in soft clumps, stones are real grit and pebbles, water is glossy clear resin, roofs are painted wood and card, leaves and flower heads are fine model material, metal parts are thin real metal; the underside and rim of the form show clean hand-built edges.`,
          `Scale and lens: about 1:35 scale, macro lens at f/2.8, the nearest details razor-sharp and the back of the scene melting into soft bokeh with gentle highlight circles, a tilt-shift miniature feel and natural lens vignetting.`,
          `Background: a clean plain warm-white plaster wall or seamless backdrop around the form, generously empty, no props and no clutter.`,
          `Output: one still image, ${ratio.en}, high resolution, natural photographic grain.`,
          `Avoid: flat illustrations, paper-cut layers, cartoon or toy-plastic CG look, oversaturated HDR, hard flash lighting, full-size real-world objects or human-scale surroundings, text, letters, numbers, signs, logos, flags, watermarks or @ usernames; people unless the scene explicitly asks for a tiny model figure.`
        ].join("\n\n");
      },

      imageKo(ctx) {
        const form = FORMS[ctx.get("form").id];
        const place = PLACES[ctx.get("place").id];
        const season = SEASONS[ctx.get("season").id];
        const time = TIMES[ctx.get("time").id];
        const weather = WEATHERS[ctx.get("weather").id];
        const ratio = ctx.get("ratio");
        const sceneKo = sceneText(ctx, "ko");

        if (ctx.brief) {
          return [
            `사진 같은 3D 미니어처 디오라마, ${ratio.ko}, 매크로 촬영. ${STYLE.ko}.`,
            `형태: ${form.ko}.`,
            `장면: ${sceneKo}.`,
            `배경: ${place.ko}.`,
            `계절: ${season.ko}.`,
            `빛: ${time.ko}.`,
            `날씨: ${weather.ko}.`,
            `약 1:35 모형 스케일의 수작업 질감, 매크로 렌즈 f/2.8로 앞쪽만 선명하고 뒤는 부드러운 보케, 깨끗한 크림빛 흰 배경.`,
            `글자·로고·워터마크 없음, 평면 일러스트나 종이 겹 그림 없음, 실물 크기 사물 없음.`
          ].join(" ");
        }

        return [
          `사진 같은 3D 미니어처 디오라마, ${ratio.ko} — 손으로 빚은 초소형 세상을 매크로 렌즈로 찍은 사진입니다. ${STYLE.ko}.`,
          `형태: ${form.ko}.`,
          `장면: ${sceneKo}.`,
          `배경: ${place.ko}.`,
          `계절: ${season.ko}.`,
          `빛: ${time.ko}.`,
          `날씨: ${weather.ko}.`,
          `미니어처 디테일: 모든 것이 모형 스케일입니다 — 점토와 석고에는 작은 지문과 붓 자국이 남고, 이끼는 부드러운 솜털 뭉치로 붙어 있고, 돌은 진짜 모래와 자갈이며, 물은 광택 나는 투명 레진, 지붕은 칠한 나무와 카드, 잎과 꽃은 고운 모형 재료, 금속 부품은 얇은 진짜 금속입니다. 형태의 밑면과 가장자리에는 손으로 만든 깔끔한 마감선이 보입니다.`,
          `스케일과 렌즈: 약 1:35 스케일, 매크로 렌즈 f/2.8, 가장 가까운 디테일은 날카롭게 선명하고 장면 뒤쪽은 부드러운 보케와 둥근 하이라이트로 녹아내리며, 틸트시프트 미니어처 느낌과 자연스러운 렌즈 비네팅이 있습니다.`,
          `여백: 형태 둘레에는 깨끗하고 밋밋한 크림빛 흰 석고 벽 또는 이음새 없는 배경이 넉넉히 비어 있고, 여분의 소품이나 어수선함이 없습니다.`,
          `출력: 정지 이미지 한 장, ${ratio.ko}, 고해상도, 자연스러운 사진 그레인.`,
          `금지: 평면 일러스트, 종이 겹 그림, 만화풍이나 장난감 플라스틱 같은 CG 느낌, 과도한 HDR 채도, 강한 플래시, 실물 크기 물체나 사람 크기의 배경, 글자·숫자·간판·로고·깃발·워터마크·@ 계정명, 장면이 명시적으로 요청하지 않은 사람.`
        ].join("\n\n");
      },

      motionEn(ctx) {
        const form = FORMS[ctx.get("form").id];
        const place = PLACES[ctx.get("place").id];
        const season = SEASONS[ctx.get("season").id];
        const time = TIMES[ctx.get("time").id];
        const weather = WEATHERS[ctx.get("weather").id];
        const motionEn = motionText(ctx, "en", season);
        const camera = CAMERAS[ctx.get("camera").id];
        const ratio = ctx.get("ratio");
        const sceneEn = sceneText(ctx, "en");

        if (ctx.brief) {
          return [
            `${ratio.en}, an 8-second seamless macro loop at 24 fps — the handcrafted 3D miniature diorama comes alive. ${H.cap(STYLE.en)}.`,
            `Form: ${form.en}. Scene: ${sceneEn}. Setting: ${place.en}. Season: ${season.en}. Light: ${time.en}. Weather: ${weather.en}.`,
            `Camera: ${camera.en}.`,
            `Motion: ${motionEn}. ${weatherMotion(ctx, "en")} ${airLine(ctx, "en")}`,
            `Loop: first and last frames identical, no cuts, no text, no letters, no logo, no watermark.`
          ].join(" ");
        }

        return [
          `Animate the handcrafted 3D miniature diorama into a seamless macro loop, ${ratio.en}, 8 seconds at 24 fps — a close-up video of the real miniature scene filmed on a macro rig. ${H.cap(STYLE.en)}.`,
          `Form: ${form.en}.`,
          `Scene: ${sceneEn}.`,
          `Setting: ${place.en}.`,
          `Season: ${season.en}.`,
          `Light: ${time.en}.`,
          `Weather: ${weather.en}.`,
          `Camera: ${camera.en}.`,
          `Motion: ${motionEn}. ${weatherMotion(ctx, "en")} ${airLine(ctx, "en")}`,
          `Physical detail: the miniature keeps its real materials and scale — resin water ripples and holds its gloss, steam thins and curls away, raindrops bead and splash, clay and moss never turn into anything else; every moving piece moves only a thumb-width or less, the way a real tabletop model would.`,
          `Light stability: the light stays as set — ${time.en} — with no flicker, no exposure jumps and no colour shift; any emphasis stays gentle and natural.`,
          `Loop: the last frame matches the first exactly and the loop restarts invisibly; no fade, no title card, no sound and no cuts.`,
          `Text: no text, letters, numbers, signs, logos, flags or watermarks appear at any point, and no people are added unless the scene names a tiny model figure.`
        ].join("\n\n");
      },

      motionKo(ctx) {
        const form = FORMS[ctx.get("form").id];
        const place = PLACES[ctx.get("place").id];
        const season = SEASONS[ctx.get("season").id];
        const time = TIMES[ctx.get("time").id];
        const weather = WEATHERS[ctx.get("weather").id];
        const motionKo = motionText(ctx, "ko", season);
        const camera = CAMERAS[ctx.get("camera").id];
        const ratio = ctx.get("ratio");
        const sceneKo = sceneText(ctx, "ko");

        if (ctx.brief) {
          return [
            `${ratio.ko}, 24fps 8초 무한 반복 매크로 루프 — 손으로 빚은 3D 미니어처 디오라마가 살아 움직입니다. ${STYLE.ko}.`,
            `형태: ${form.ko}. 장면: ${sceneKo}. 배경: ${place.ko}. 계절: ${season.ko}. 빛: ${time.ko}. 날씨: ${weather.ko}.`,
            `카메라: ${camera.ko}.`,
            `움직임: ${motionKo}. ${weatherMotion(ctx, "ko")} ${airLine(ctx, "ko")}`,
            `루프: 첫 프레임과 마지막 프레임 동일, 컷·글자·로고·워터마크 없음.`
          ].join(" ");
        }

        return [
          `손으로 빚은 3D 미니어처 디오라마를 ${ratio.ko} 8초 무한 반복 매크로 루프 영상으로 만듭니다. 24fps, 매크로 리그에 올린 진짜 미니어처 장면을 아주 가까이서 촬영한 영상입니다. ${STYLE.ko}.`,
          `형태: ${form.ko}.`,
          `장면: ${sceneKo}.`,
          `배경: ${place.ko}.`,
          `계절: ${season.ko}.`,
          `빛: ${time.ko}.`,
          `날씨: ${weather.ko}.`,
          `카메라: ${camera.ko}.`,
          `움직임: ${motionKo}. ${weatherMotion(ctx, "ko")} ${airLine(ctx, "ko")}`,
          `물리 디테일: 미니어처는 진짜 재료와 스케일을 그대로 지킵니다 — 레진 물은 일렁이며 광택을 유지하고, 증기는 옅어지며 말려 올라가고, 빗방울은 맺히고 튀며, 점토와 이끼는 다른 재질로 변하지 않습니다. 모든 움직이는 요소는 실제 탁상 모형처럼 엄지 한 마디 이내만 움직입니다.`,
          `빛 일정: 빛은 설정된 그대로 — ${time.ko} — 일정하게 유지되고 깜빡임도, 노출 점프도, 색 변이도 없습니다.`,
          `루프: 마지막 프레임이 첫 프레임과 똑같고 반복이 보이지 않습니다. 페이드도, 타이틀 카드도, 소리도, 컷도 없습니다.`,
          `글자: 화면 어느 순간에도 글자·숫자·간판·로고·깃발·워터마크가 나타나지 않으며, 장면이 이름을 부르지 않은 사람은 더하지 않습니다.`
        ].join("\n\n");
      },

      randomize(ctx) {
        const p = PRESETS[Math.floor(Math.random() * PRESETS.length)];
        const pick = (obj) => Object.keys(obj)[Math.floor(Math.random() * Object.keys(obj).length)];
        return {
          preset: p.id,
          seed: Object.assign({}, p.seed, {
            form: pick(FORMS),
            place: pick(PLACES),
            season: pick(SEASONS),
            time: pick(TIMES),
            weather: pick(WEATHERS),
            motion: pick(MOTIONS),
            camera: pick(CAMERAS),
            ratio: ["9:16", "9:16", "4:5", "1:1", "16:9"][Math.floor(Math.random() * 5)]
          })
        };
      }
    }
  });
})();
