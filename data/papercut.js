/* ============================================================
   PicturePrompt Studio · data/papercut.js
   ⑩ PAPERCUT — 레이어드 페이퍼컷 (겹겹이 쌓은 종이 공예)
   오려 낸 색지를 뒤에서 앞으로 한 겹씩 띄워 붙여 만든 풍경.
   종이의 두께·겹 사이의 그림자·찢은 구름의 흰 섬유 가장자리가
   이 그림의 실체이고, 영상은 그 겹이 아래에서부터 스톱모션으로
   하나씩 튀어나오는 적층 한 장면입니다. 글자·깃발은 넣지 않습니다.
   ============================================================ */

(function () {
  const H = MPS.helpers;

  /* ---------- 하늘 ---------- */
  const SKIES = {
    sunset: {
      label: "노을",
      hex: "#E0704F",
      en: "a dusk sky built from four graded paper bands — deep indigo at the top, through violet and rose, to warm amber at the horizon — with three torn handmade paper clouds whose rough white fibrous edges catch the light, and a round paper sun sitting low with a thin cut ring left around it",
      ko: "네 겹의 색지로 만든 저녁 하늘 — 맨 위는 짙은 남색, 그 아래 보라와 장미색을 거쳐 수평선에서는 따뜻한 호박색으로 내려옵니다. 찢은 수제 종이 구름 세 장의 거친 흰 섬유 가장자리가 빛을 받고, 낮게 걸린 둥근 종이 해 둘레에는 가는 오림선이 남습니다"
    },
    day: {
      label: "맑은 낮",
      hex: "#8FB3C8",
      en: "a clear day sky of two pale blue-grey paper bands with four torn handmade paper clouds, their edges fuzzy white, and a small round paper sun set high and to one side",
      ko: "옅은 청회색 색지 두 겹으로 만든 맑은 낮 하늘, 가장자리가 보송하게 흰 찢은 수제 종이 구름 네 장, 한쪽 높은 곳에 놓인 작은 둥근 종이 해"
    },
    dawn: {
      label: "새벽",
      hex: "#F0B49A",
      en: "a dawn sky of pale peach and rose paper bands above a thin strip of mauve, with long torn handmade paper clouds and a small paper sun just lifting off the horizon line",
      ko: "옅은 복숭아색과 장미색 색지를 겹친 새벽 하늘, 그 아래 얇은 자주색 띠, 길게 찢은 수제 종이 구름과 수평선을 막 떠오르는 작은 종이 해"
    },
    night: {
      label: "밤",
      hex: "#28304A",
      en: "a night sky of deep ink-blue paper, three torn handmade paper clouds lying dark against it, a crescent of paper moon and a scatter of small round paper stars punched from cream paper",
      ko: "짙은 먹청색 색지의 밤 하늘, 그 위로 어둡게 붙은 찢은 수제 종이 구름 세 장, 종이로 오린 초승달과 크림색 종이를 뚫어 만든 작은 별들"
    }
  };

  /* ---------- 여행자 ---------- */
  const TRAVELERS = {
    one: {
      label: "배낭 하나",
      en: "one small traveler seen from behind, a backpack on both shoulders, standing perfectly still at about one tenth of the frame height, low in the frame",
      ko: "뒷모습의 작은 여행자 하나가 두 어깨에 배낭을 메고 화면 높이의 10분의 1쯤 크기로 화면 아래쪽에 꼼짝없이 서 있습니다",
      short: "one traveler",
      shortKo: "여행자 하나"
    },
    two: {
      label: "단둘",
      en: "two small travelers seen from behind, standing side by side half a head apart in height, neither touching the other, at about one tenth of the frame height and low in the frame",
      ko: "뒷모습의 작은 여행자 둘이 나란히 서 있고, 머리 반 개만큼 키가 다르며 서로 닿지 않습니다. 화면 높이의 10분의 1쯤 크기로 화면 아래쪽에 서 있습니다",
      short: "two travelers",
      shortKo: "여행자 둘"
    },
    child: {
      label: "아이 하나",
      en: "one small child seen from behind in a padded coat with the hood up, hands at the sides, standing perfectly still low in the frame",
      ko: "뒷모습의 작은아이 하나가 두툼한 외투에 모자를 눌러쓰고 두 손을 옆에 내린 채 화면 아래쪽에 꼼짝없이 서 있습니다",
      short: "one child",
      shortKo: "아이 하나"
    },
    none: {
      label: "사람 없이",
      en: "no figure at all — no person, no silhouette, no animal; the lowest layers stay empty and quiet",
      ko: "사람은 전혀 없습니다 — 인물도 실루엣도 동물도 없고, 앞쪽 겹은 비어 조용합니다",
      short: "no traveler",
      shortKo: "사람"
    }
  };

  /* ---------- 영상 움직임 ---------- */
  const MOTIONS = {
    build: {
      label: "스톱모션 적층",
      note: "아래부터 한 겹씩",
      en: "the layers build up from below in stop-motion, one sheet at a time, each popping up with a small bounce and a soft paper shadow",
      ko: "아래에서부터 종이 레이어가 스톱모션처럼 한 겹씩 튀어나오며, 각 겹이 작은 반동과 부드러운 종이 그림자를 남기는"
    },
    drift: {
      label: "구름·잎만",
      note: "레이어는 고정",
      en: "every paper layer stays locked while only the torn clouds drift slowly across the sky and the leaves of the nearest trees sway by a few millimetres",
      ko: "모든 종이 레이어는 고정된 채, 찢은 구름만 하늘을 천천히 흐르고 가장 가까운 나무의 잎만 몇 밀리미터 흔들리는"
    },
    still: {
      label: "정지",
      note: "사진처럼",
      en: "the whole construction holds perfectly still, as if photographed, with only the faintest shift of daylight across the paper",
      ko: "전체가 사진처럼 완전히 멈춰 있고, 종이 위로 낮빛만 아주 미세하게 기우는"
    }
  };

  /* ---------- 프리셋 ---------- */
  const PRESETS = [
    {
      id: "bulguksa",
      emoji: "🍁",
      label: "경주 불국사 단풍 노을",
      thumb: "papercut/bulguksa.jpg",
      thumbPos: "center 45%",
      caption: "단풍이 지는 저녁, 절집은 조용하다",
      scene: {
        en: "a Korean mountain temple in late autumn, seen from the stone stair below the gate: a low stone bridge on two arched supports leads up to a broad flight of stone steps, a multi-tiered stone pagoda stands to the left of the courtyard, and a long two-storey hall with a deep tiled roof closes the view, maples crowding the slopes on both sides",
        ko: "늦가을 산사의 저녁, 문 아래 돌계단에서 올려다본 풍경 — 두 개의 아치로 받친 낮은 돌다리와 넓은 돌계단이 이어지고, 마당 왼쪽에 여러 층의 석탑이 서며, 깊은 기와지붕을 얹은 두 층 전각이 시야를 닫습니다. 양옆 비탈은 단풍나무로 가득합니다"
      },
      layers: {
        en: "from back to front — the rear ridge as a soft mauve band; the mountains in four stepped layers from deep indigo through slate blue to pale lilac; the main hall's roof in charcoal paper with clipped tile ridges and upturned eaves; pillars and window lattice in oxblood and moss paper; the courtyard balustrade in warm grey paper; the stone stair in three stacked risers; the maples as coral, rust and amber paper masses at both edges; the near ground as a torn strip of dark earth paper",
        ko: "뒤에서 앞으로 — 절 뒤 능선을 옅은 자주색 띠로, 산을 짙은 남색에서 청회색, 옅은 라일락까지 네 겹으로, 전각 지붕을 숯빛 색지에 기와 골과 처마 곡선을 오려 만든 겹으로, 기둥과 창살을 암적색과 이끼색 색지로, 마당 난간을 따뜻한 회색 색지로, 돌계단을 세 단으로, 단풍나무를 양쪽 가장자리의 산호빛·녹슨빛·호박색 색지 덩어리로, 가까운 땅을 어두운 흙빛 종이를 찢어 붙인 띠로"
      },
      order: {
        en: "the torn earth strip, then the maples at both edges, then the stone stair, then the courtyard balustrade, then the hall, then the pagoda, and last the traveler",
        ko: "찢은 흙빛 띠, 양쪽의 단풍나무, 돌계단, 마당 난간, 전각, 석탑, 마지막으로 여행자"
      },
      colourNote: {
        en: "Colour: the sunset's indigo, violet and amber, the maples' coral and rust, the hall's charcoal, oxblood and moss, and the courtyard's warm grey. Each colour is a single sheet of paper, and nothing is painted, blended or gradient-filled.",
        ko: "색: 노을의 남색·보라·호박색, 단풍의 산호빛과 녹슨빛, 전각의 숯빛·암적색·이끼색, 마당의 따뜻한 회색입니다. 모든 색이 각각 한 장의 색지이고, 칠하거나 섞거나 그라데이션으로 채운 곳은 없습니다."
      },
      seed: { sky: "sunset", traveler: "one", motion: "build", ratio: "4:5" }
    },
    {
      id: "gyeongbok",
      emoji: "❄️",
      label: "경복궁 설경",
      thumb: "papercut/gyeongbok.jpg",
      thumbPos: "center 45%",
      caption: "눈이 앉은 기와, 그 아래 겨울이 길다",
      scene: {
        en: "the main hall of a Korean royal palace on a snowy afternoon, seen from the courtyard: a long two-storey hall with a deep dark tiled roof sits on a raised stone terrace behind two rows of balustrades, snow resting on every ridge, and snow-laden pines crowd both sides",
        ko: "눈 내린 오후의 궁궐 정전, 마당에서 올려다본 풍경 — 깊고 어두운 기와지붕을 얹은 긴 두 층 전각이 두 줄의 돌난간을 두른 높은 월대 위에 앉아 있고, 기와 골마다 눈이 쌓였으며, 눈을 이고 있는 소나무가 양옆을 채웁니다"
      },
      layers: {
        en: "from back to front — a pale grey hillside band; snowy pines in two stepped layers of deep green paper with white dusted onto every branch; the hall's roof in charcoal paper with snow cut into each ridge; red pillars and green window lattice; the stone terrace and its balustrades in warm grey; the courtyard snow as three torn white sheets with rough fibrous edges; the near snow bank as a torn strip with a few paper footprints",
        ko: "뒤에서 앞으로 — 옅은 회색 산자락 띠, 눈을 인 소나무를 짙은 초록 색지 두 겹으로(가지마다 흰 눈을 얹어), 전각 지붕을 숯빛 색지에 기와 골마다 눈을 오려 넣어, 붉은 기둥과 초록 창살, 돌 월대와 난간을 따뜻한 회색으로, 마당의 눈을 거친 섬유 가장자리가 살아 있는 흰 종이 세 겹으로, 가까운 눈둑을 발자국 몇 개를 오린 찢은 띠로"
      },
      order: {
        en: "the near snow bank, then the courtyard snow, then the snowy pines, then the stone terrace and its balustrades, then the hall, and last the traveler",
        ko: "가까운 눈둑, 마당의 눈, 눈을 인 소나무, 돌 월대와 난간, 전각, 마지막으로 여행자"
      },
      colourNote: {
        en: "Colour: the winter palette only — snow white, pale blue-grey sky, deep green pines, the hall's charcoal roof and red pillars. Each sheet keeps its own flat colour and none is blended into another.",
        ko: "색: 겨울의 색만 씁니다 — 눈의 흰색, 옅은 청회색 하늘, 짙은 초록 소나무, 전각의 숯빛 지붕과 붉은 기둥입니다. 색지는 제 색을 그대로 지니고, 어느 겹도 다른 색과 섞이지 않습니다."
      },
      seed: { sky: "day", traveler: "one", motion: "build", ratio: "4:5" }
    },
    {
      id: "seongsan",
      emoji: "🌼",
      label: "제주 성산일출봉 유채꽃",
      thumb: "papercut/seongsan.jpg",
      thumbPos: "center 45%",
      caption: "노란 꽃밭 끝에서 아침이 열린다",
      scene: {
        en: "a volcanic tuff cone with a flat crater rim rising out of a calm sea at dawn, fields of yellow canola filling the foreground, and a narrow path threaded between them",
        ko: "새벽의 잔잔한 바다에서 솟은, 평평한 분화구 턱을 가진 화산 응회구, 앞쪽을 가득 채운 노란 유채꽃밭, 그 사이로 난 좁은 길"
      },
      layers: {
        en: "from back to front — three bands of dawn sky paper; the sea as five horizontal strips of teal paper, each torn along its top edge; the tuff cone built of cut slopes in olive and moss paper with a flat crater rim; two paper gulls pinned just above the water; the canola field as hundreds of small punched yellow pieces standing on green stems; the path in three stepped strips of pale sand paper",
        ko: "뒤에서 앞으로 — 새벽 하늘 색지 세 겹, 바다를 청록색 색지 다섯 줄로(윗면을 찢어), 응회구를 올리브색·이끼색 색지를 오려 만든 비탈과 평평한 분화구 턱으로, 물 위에 붙인 종이 갈매기 둘, 유채꽃밭을 초록 줄기 위에 뚫어 낸 노란 작은 조각 수백 개로, 길을 옅은 모래색 색지 세 줄로"
      },
      order: {
        en: "the path strips, then the canola field, then the sea strips, then the tuff cone, then the gulls, and last the traveler",
        ko: "길 색지, 유채꽃밭, 바다 줄, 응회구, 갈매기, 마지막으로 여행자"
      },
      colourNote: {
        en: "Colour: dawn peach and rose in the sky, teal water, olive and moss greens, and one bold canola yellow. Five or six flat sheets in all, and nothing is blended.",
        ko: "색: 하늘의 복숭아빛과 장미색, 청록색 물, 올리브색과 이끼색 초록, 그리고 유채의 선명한 노랑입니다. 모두 다섯에서 여섯 장의 평평한 색지이고, 섞인 곳은 없습니다."
      },
      seed: { sky: "dawn", traveler: "one", motion: "build", ratio: "9:16" }
    },
    {
      id: "gamcheon",
      emoji: "🏘️",
      label: "부산 감천문화마을",
      thumb: "papercut/gamcheon.jpg",
      thumbPos: "center 45%",
      caption: "골목 끝에서 바다가 반짝인다",
      scene: {
        en: "a hillside village of pastel houses stepping down toward a blue harbour, narrow stairways threading between the roofs and potted plants set on the landings",
        ko: "푸른 항구를 향해 계단처럼 내려앉은 파스텔 빛 집들, 지붕 사이로 난 좁은 골목 계단, 계단참에 놓인 화분"
      },
      layers: {
        en: "from back to front — a sky paper ground; the upper hill as torn olive-green strips; five stepped rows of pastel paper houses in mint, cream, sky blue and peach, each with a small dark roof and two punched windows; winding stairways of pale sand paper between the rows; terracotta potted plants on the landings; the harbour as deep blue torn strips with three small paper boats; the stone quay as the nearest grey layer",
        ko: "뒤에서 앞으로 — 하늘 색지 바탕, 윗 비탈을 찢은 올리브색 띠로, 민트·크림·하늘색·복숭아색 파스텔 색지로 만든 다섯 줄의 집(집마다 작은 어두운 지붕과 뚫린 창 두 개), 그 사이를 잇는 옅은 모래색 골목 계단, 계단참의 테라코타 화분, 항구를 짙은 남색 찢은 띠와 작은 종이 배 셋으로, 가장 앞의 돌 부두를 회색 겹으로"
      },
      order: {
        en: "the quay, then the harbour water and boats, then the lowest row of houses, then each stepped row above it with its stairways and plants, and last the traveler",
        ko: "부두, 항구의 물과 배, 맨 아래 집 줄, 그 위의 집 줄과 골목 계단·화분, 마지막으로 여행자"
      },
      colourNote: {
        en: "Colour: mint, cream, sky blue and peach walls, charcoal roofs, deep blue water and muted olive greens. Flat paper colour throughout, with no paint and no gradient.",
        ko: "색: 민트·크림·하늘색·복숭아색 벽, 숯빛 지붕, 짙은 남색 물, 차분한 올리브색입니다. 처음부터 끝까지 평평한 색지의 색이고, 물감도 그라데이션도 없습니다."
      },
      seed: { sky: "day", traveler: "one", motion: "build", ratio: "4:5" }
    },
    {
      id: "eiffel",
      emoji: "🗼",
      label: "파리 에펠탑 노을",
      thumb: "papercut/eiffel.jpg",
      thumbPos: "center 45%",
      caption: "노을이 강 위에 천천히 내려앉는다",
      scene: {
        en: "the iron tower of Paris rising above slate rooftops at dusk, a stone bridge in the foreground and plane trees along the river",
        ko: "해 질 무렵 슬레이트 지붕 위로 솟은 파리의 철탑, 앞쪽의 돌다리, 강을 따라 늘어선 플라타너스"
      },
      layers: {
        en: "from back to front — the dusk sky bands; the tower cut from charcoal paper as an open lattice with fine bridge struts, mounted on its own layer between the sky and the rooftops; the rooftops in slate blue-grey and cream paper with rows of chimneys; the river in teal strips; the bridge in pale stone paper with cut arches; a line of plane trees in muted green paper; the bridge parapet with cut balusters as the nearest layer",
        ko: "뒤에서 앞으로 — 노을 하늘 띠, 철탑을 숯빛 색지로 가는 격자와 다리 구조까지 오려 하늘과 지붕 사이의 제 겹에 세워, 지붕을 슬레이트 청회색과 크림색 색지에 굴뚝 줄을 얹어, 강을 청록색 띠로, 다리를 옅은 돌색 색지에 아치를 뚫어, 플라타너스 줄을 차분한 초록 색지로, 가장 앞에 난간 기둥을 오린 다리 난간을"
      },
      order: {
        en: "the bridge parapet, then the river, then the plane trees, then the rooftops, then the tower, and last the traveler",
        ko: "다리 난간, 강, 플라타너스, 지붕들, 철탑, 마지막으로 여행자"
      },
      colourNote: {
        en: "Colour: mauve, lavender and coral in the sky, slate and cream rooftops, charcoal ironwork, teal water and muted green trees. Every tone is one flat sheet of paper, and nothing glows or blends.",
        ko: "색: 하늘의 자주색·라벤더색·산호색, 슬레이트색과 크림색 지붕, 숯빛 철 구조, 청록색 물, 차분한 초록 나무입니다. 모든 색조가 한 장의 평평한 색지이고, 빛나거나 섞인 곳은 없습니다."
      },
      seed: { sky: "sunset", traveler: "one", motion: "build", ratio: "4:5" }
    }
  ];

  MPS.register({
    id: "papercut",
    order: 10,
    name: "PAPERCUT",
    engName: "PAPERCUT",
    tab: "페이퍼컷",
    tabSub: "종이 공예",
    accent: "#c2643f",
    accentSoft: "#f8e5dc",
    ink: "#241f19",
    tagline: "종이를 한 겹씩, 풍경을 쌓다",
    summary:
      "오려 낸 색지를 뒤에서 앞으로 한 겹씩 띄워 붙여 만든 종이 공예 풍경. 찢은 수제 종이 구름과 종이 해, 겹겹이 쌓인 산과 도시, 앞쪽의 건물과 나무, 그리고 그 앞에 선 작은 여행자의 뒷모습까지 — 종이의 두께와 겹 사이 그림자가 그림의 실체입니다. 명소 다섯 곳의 프리셋을 고르고 장면을 적으면 이미지 프롬프트와, 아래에서부터 한 겹씩 튀어나오는 스톱모션 적층 영상 프롬프트가 영문·국문으로 나옵니다.",
    facts: [
      { k: "재료", v: "색지 · 한지", d: "오린 단면과 흰 속" },
      { k: "겹", v: "7~10겹", d: "2~4mm 띄운 두께" },
      { k: "하늘", v: "찢은 구름 · 종이 해", d: "거친 흰 섬유 가장자리" },
      { k: "영상", v: "스톱모션 적층", d: "아래부터 한 겹씩" }
    ],
    hero: { src: "papercut/bulguksa.jpg", alt: "노을 하늘 아래 겹겹이 쌓은 종이 공예의 불국사와 앞에 선 작은 여행자", pos: "center 45%" },
    dna: [
      {
        tag: "01 · 재료", swatch: "#E0704F", title: "모든 것이 종이",
        body: "하늘도 물도 산도 사람도 전부 색지를 오려 만듭니다. 붓으로 칠한 곳도, 공기 원근으로 흐려진 곳도 없습니다. 형태마다 오린 단면이 또렷하고, 단면에는 색지의 흰 속이 드러납니다.",
        spec: "전부 색지 · 오린 단면 · 흰 속 노출 · 그라데이션 없음"
      },
      {
        tag: "02 · 두께", swatch: "#8A6A55", title: "겹과 그림자",
        body: "겹과 겹 사이는 2~4mm 폼 테이프로 띄웁니다. 그래서 각 겹이 뒤 겹 위에 부드러운 회색 그림자를 지고, 비스듬히 보면 종이의 두께가 보입니다. 이 그림자가 없으면 납작한 벡터 그림이 됩니다.",
        spec: "겹 간격 2~4mm · 부드러운 그림자 · 종이 두께 가시"
      },
      {
        tag: "03 · 하늘", swatch: "#F0B49A", title: "찢은 구름, 종이 해",
        body: "구름은 가위가 아니라 손으로 찢은 수제 종이입니다. 가장자리가 거칠고 흰 섬유가 삐죽삐죽 나와 빛을 받습니다. 해와 달은 동그랗게 오린 색지 한 장으로, 주변에 가는 오림선이 남습니다.",
        spec: "찢은 수제 종이 · 거친 흰 가장자리 · 동그란 해 한 겹"
      },
      {
        tag: "04 · 쌓기", swatch: "#3F5A78", title: "뒤에서 앞으로",
        body: "가장 먼 하늘에서 시작해 산, 둘레의 나무, 중심의 건물, 마지막으로 앞쪽 지면과 여행자 순서로 겹이 쌓입니다. 영상에서는 이 순서가 그대로 적층 동작이 됩니다.",
        spec: "하늘 → 배경 → 둘레 → 중심 → 앞쪽 → 여행자"
      },
      {
        tag: "05 · 인물", swatch: "#2B2B2E", title: "뒷모습 하나",
        body: "사람은 화면 높이의 10분의 1쯤 되는 작은 뒷모습 하나입니다. 얼굴을 그리지 않고, 두 사람일 때도 서로 닿지 않습니다. 인물은 풍경의 크기를 재는 자이고, 그림의 주인공은 종이 풍경입니다.",
        spec: "뒷모습 · 화면 높이 10% · 얼굴 없음 · 최대 둘"
      },
      {
        tag: "06 · 색", swatch: "#C2643F", title: "한 겹에 한 색",
        body: "색은 색지가 정합니다. 한 겹은 한 가지 색이고, 그 색은 다른 겹과 섞이지 않습니다. 그래서 화면 전체의 색 수는 겹 수와 같고, 색이 많아도 어수선하지 않습니다. 광택 없이 무광인 종이의 색입니다.",
        spec: "겹당 한 색 · 혼색 없음 · 무광 · 형광 없음"
      },
      {
        tag: "07 · 빛과 카메라", swatch: "#D8D2C4", title: "정면, 고른 낮빛",
        body: "빛은 앞쪽 왼편에서 드는 부드럽고 고른 낮빛입니다. 겹 그림자가 한쪽으로만 지고, 종이 표면의 결이 살아납니다. 카메라는 작품 중심 높이에서 정면으로, 해부터 맨 앞 겹까지 모두 초점입니다. 비스듬한 각도나 얕은 심도는 이 그림의 언어가 아닙니다.",
        spec: "정면 · 50mm · 전체 초점 · 확산광 · 그림자 한 방향"
      },
      {
        tag: "08 · 금기", swatch: "#A9483C", title: "글자도 깃발도 없다",
        body: "화면에는 글자·숫자·간판·깃발·로고·워터마크·@계정명을 넣지 않습니다. 3D 렌더, 플라스틱 질감, 디지털 벡터처럼 납작한 그림, 사진 배경 합성도 금지입니다. 글자를 요청하면 오려 낸 종이 글자 한 줄만 허용합니다.",
        spec: "글자·깃발 0 · 3D 0 · 벡터 0 · 사진 합성 0"
      }
    ],

    controls: [
      { key: "scene", type: "text", label: "장면 직접 입력", placeholder: "예: 눈 덮인 절 마당에 홀로 선 여행자",
        hint: "비우면 위에서 고른 명소의 장면을 씁니다" },
      { key: "sky", type: "swatch", label: "하늘", options: Object.entries(SKIES).map(([id, v]) => ({ id, label: v.label, hex: v.hex })) },
      { key: "traveler", type: "chips", label: "여행자", options: Object.entries(TRAVELERS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "motion", type: "chips", label: "영상 움직임", options: Object.entries(MOTIONS).map(([id, v]) => ({ id, ...v })) },
      { key: "ratio", type: "chips", label: "화면 비율", options: MPS.RATIOS }
    ],

    defaults: {
      sky: "sunset",
      traveler: "one",
      motion: "build",
      ratio: "4:5"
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

    /* 직접 변경(custom.js 엔진용) — 장면=풍경, 인물·소품=겹, 색=색지.
       글자는 원래 없는 스타일이라, 요청이 있으면 오려 낸 종이 글자 한 줄만
       허용하고 그 밖의 글자·간판·깃발은 그대로 금지합니다. */
    customSlots: {
      subject: { ko: ["장면"], en: ["Scene"] },
      elements: { ko: ["레이어"], en: ["Layers"] },
      mood: { ko: ["색"], en: ["Colour"] },
      text: {
        insert: { ko: "종이 글자", en: "Paper letters" },
        template: {
          ko: (v) => `종이 글자: "${v}"를 색지를 오려 만든 글자 한 줄로 한 겹에만 넣고, 그 밖의 글자·숫자·간판·깃발은 넣지 않습니다.`,
          en: (v) => `Paper letters: one line reading "${v}" cut from coloured paper and mounted on a single layer; no other letters, numbers, signs or flags.`
        }
      },
      motionFix: {
        ko: [
          {
            when: ["subject", "elements"],
            label: "레이어 순서",
            text:
              "레이어 순서: 아래에서부터 앞쪽 지면, 둘레의 나무와 지형, 중심의 건물까지 올라오고, 여행자가 있는 장면이면 마지막으로 여행자가 올라옵니다. 지시한 장면에 없는 대상은 올리지 않습니다."
          }
        ],
        en: [
          {
            when: ["subject", "elements"],
            label: "Layer order",
            text:
              "Layer order: the near ground rises first, then the trees and terrain around it, then the central building, and the traveler last when the scene has one. No element that is not in the described scene is ever raised."
          }
        ]
      },
      ban: {
        text: {
          ko: [
            ["글자·숫자·간판·깃발", "지정한 종이 글자 밖의 글자·숫자·간판·깃발"]
          ],
          en: [
            ["any text, letters, numbers, signs or flags", "any text other than the specified paper letters, and no numbers, signs or flags"]
          ]
        }
      }
    },

    /* ---------------- 프롬프트 빌더 ---------------- */
    build: {
      imageEn(ctx) {
        const p = ctx.preset;
        const sky = SKIES[ctx.get("sky").id];
        const trav = TRAVELERS[ctx.get("traveler").id];
        const ratio = ctx.get("ratio");
        const sceneEn = ctx.scene("en");

        if (ctx.brief) {
          return [
            `A layered paper-cut craft illustration, ${ratio.en}.`,
            `Scene: ${H.stripDot(sceneEn)}.`,
            `Sky: ${sky.en}.`,
            `Layers: ${p.layers.en}.`,
            `${H.cap(trav.en)}.`,
            `${p.colourNote.en}`,
            `Visible paper thickness, a 2–4 mm gap between layers and soft shadows between them, tactile paper texture. Straight-on view, no text, no letters, no flags, no watermark.`
          ].join(" ");
        }

        return [
          "A layered paper-cut craft illustration — one finished artwork built from cut coloured paper and card and photographed straight on. Visible paper thickness, soft shadows between the layers and a tactile paper texture are what make it real; it is not a digital illustration, not a flat vector drawing, not a 3D render and not a diorama in a box.",
          `Scene: ${H.stripDot(sceneEn)}.`,
          `Sky: ${sky.en}.`,
          `Layers: ${p.layers.en}. Every shape is a separate sheet of coloured paper cut with scissors and a blade.`,
          `Traveler: ${trav.en}.`,
          p.colourNote.en,
          "Depth: the sheets are separated by 2 to 4 mm of foam tape, the gaps widening toward the front, so each layer casts a soft grey shadow on the one behind it and the cut edges show their pale core where the light catches them.",
          "Light: soft, even daylight from the front left, one gentle shadow direction, the grain of the paper legible on every flat area, no glossy reflection anywhere.",
          `Camera: straight on and level with the centre of the artwork, a 50 mm equivalent, everything from the paper sun to the front layer in focus, no tilt, no shallow depth of field.`,
          `Output: one still artwork, ${ratio.en}, high resolution, true paper texture, flat paper colour.`,
          "Avoid: any text, letters, numbers, signs or flags; shiny or plastic surfaces; painted gradients, airbrushed shading or digital glow; a photo or sky photograph behind the paper; a frame, border, drop shadow around the whole picture; extra props that are not paper; 3D rendering; watermark, logo or @ username."
        ]
          .filter(Boolean)
          .join("\n\n");
      },

      imageKo(ctx) {
        const p = ctx.preset;
        const sky = SKIES[ctx.get("sky").id];
        const trav = TRAVELERS[ctx.get("traveler").id];
        const ratio = ctx.get("ratio");
        const sceneKo = ctx.scene("ko");

        if (ctx.brief) {
          return [
            `겹겹이 쌓은 종이 공예 일러스트 한 점, ${ratio.ko}.`,
            `장면: ${H.stripDot(sceneKo)}.`,
            `하늘: ${sky.ko}.`,
            `레이어: ${p.layers.ko}.`,
            `${trav.ko}.`,
            `${p.colourNote.ko}`,
            `종이의 두께가 보이고 겹 사이가 2~4mm 떠 있으며 겹마다 부드러운 그림자가 지는 실제 종이 질감. 정면에서 본 화면, 글자·깃발·워터마크 없음.`
          ].join(" ");
        }

        return [
          "겹겹이 쌓아 만든 종이 공예 일러스트 한 점 — 오려 낸 색지와 두꺼운 종이를 여러 겹 붙여 완성한 작품을 정면에서 찍은 사진입니다. 종이의 두께가 보이고 겹 사이에 부드러운 그림자가 지며 표면의 결이 살아 있는 것이 이 그림의 실체이고, 디지털 일러스트도 평면 벡터도 3D 렌더도 상자 속 디오라마도 아닙니다.",
          `장면: ${H.stripDot(sceneKo)}.`,
          `하늘: ${sky.ko}.`,
          `레이어: ${p.layers.ko}. 모든 형태는 각각 한 장의 색지를 가위와 칼로 오려 만든 별개의 겹입니다.`,
          `여행자: ${trav.ko}.`,
          p.colourNote.ko,
          "깊이: 겹과 겹 사이는 2~4mm 두께의 폼 테이프로 띄우고 앞쪽으로 갈수록 간격이 넓어집니다. 그래서 각 겹이 뒤 겹 위에 부드러운 회색 그림자를 지고, 오린 단면의 옅은 속이 빛을 받아 드러납니다.",
          "빛: 앞쪽 왼편에서 드는 부드럽고 고른 낮빛, 한 방향으로만 지는 그림자, 평평한 면마다 종이 결이 읽히고 광택은 어디에도 없습니다.",
          `카메라: 작품 중심 높이에서 정면으로, 50mm 상당, 종이 해부터 맨 앞 겹까지 모두 초점, 기울임도 얕은 심도도 없습니다.`,
          `출력: 정지 작품 한 점, ${ratio.ko}, 고해상도, 실제 종이 질감, 평평한 종이의 색.`,
          "금지: 글자·숫자·간판·깃발, 광택 나는 플라스틱 표면, 칠한 그라데이션·에어브러시 음영·디지털 발광, 종이 뒤에 깔린 사진이나 하늘 사진, 액자·테두리·전체 그림자, 종이가 아닌 여분 소품, 3D 렌더, 워터마크·로고·@ 계정명."
        ]
          .filter(Boolean)
          .join("\n\n");
      },

      motionEn(ctx) {
        const p = ctx.preset;
        const sky = SKIES[ctx.get("sky").id];
        const travId = ctx.get("traveler").id;
        const trav = TRAVELERS[travId];
        const motion = ctx.get("motion");
        const ratio = ctx.get("ratio");
        const build = motion.id === "build";
        const orderEn = travId === "none" ? p.order.en.replace(", and last the traveler", "") : p.order.en;

        if (ctx.brief) {
          return build
            ? [
                `${ratio.en}, one continuous stop-motion build-up shot, camera locked off.`,
                `Start: only the sky, the torn paper clouds and the paper sun.`,
                `Build-up: the paper layers pop up from below one at a time — ${orderEn} — each with a small bounce and a soft paper shadow, about one layer every 0.6 seconds.`,
                `Ending: leaves sway slightly, the clouds drift slowly, the final frame holds for two seconds. ${travId === "none" ? "The lowest layer stays empty and still." : H.cap(trav.short) + " stays still."}`,
                `No camera movement, no cuts, no text, no flags, no watermark.`
              ].join(" ")
            : [
                `${ratio.en}, six-second seamless loop, camera locked off.`,
                `${H.cap(motion.en)}.`,
                `${travId === "none" ? "Every paper layer" : H.cap(trav.short) + " and every paper layer"} keeps its exact position and shadow.`,
                `First and last frame identical, no cuts, no text, no flags, no watermark.`
              ].join(" ");
        }

        if (!build) {
          return [
            `Animate the finished paper-cut artwork into a six-second seamless loop at 24 fps, ${ratio.en} — a real paper construction filmed in place, never a morph and never a 3D camera move.`,
            `Camera: completely locked off, no pan, no tilt, no zoom, no push-in, no parallax, no handheld shake and no cuts.`,
            `Motion: ${motion.en}. Nothing else in the frame moves: the layers keep their exact positions, and their shadows stay where they are.`,
            `Light: the daylight stays constant; no flicker, no colour shift and no shadow creeping across the paper.`,
            `Loop: the last frame is identical to the first and the loop restarts invisibly. No fade, no title card, no sound.`,
            `Text: no text, letters, numbers, signs or flags appear at any point, and no watermark or logo is added.`
          ].filter(Boolean).join("\n\n");
        }

        return [
          `Animate the finished paper-cut artwork into one continuous stop-motion build-up, ${ratio.en}, eight seconds at 24 fps — a real paper construction assembled in front of the camera, never a morph and never a 3D camera move.`,
          `Camera: completely locked off on a tripod. No movement at all — no pan, no tilt, no zoom, no push-in, no parallax, no handheld shake, no cuts, one continuous shot.`,
          `Layer order: ${orderEn}.`,
          `Start (0.0–1.0 s): only the sky bands, the torn paper clouds and the paper sun are on the board; every other layer is absent.`,
          `Build-up (1.0–6.0 s): the sheets arrive from below the frame one at a time, each only after the one before has settled — every sheet pops up with a small bounce, overshoots by about three percent of the frame height, then settles, and a soft paper shadow spreads underneath it. The rhythm is stop-motion: about one layer every 0.6 seconds, no sliding, no cross-fade, no growing or scaling, and no hand or tool ever enters the frame.`,
          `Ending (6.0–8.0 s): the nearest leaves sway by two or three millimetres once, the torn clouds drift slowly across the sky, ${travId === "none" ? "the lowest layer stays empty" : trav.short + " stays completely still"}, and the last frame holds for the final two seconds.`,
          `Light: the daylight stays constant; no flicker, no colour shift and no shadow creeping across the finished build.`,
          `Text: no text, letters, numbers, signs or flags appear at any point, and no watermark or logo is added. Nothing is added beyond the paper layers.`
        ].filter(Boolean).join("\n\n");
      },

      motionKo(ctx) {
        const p = ctx.preset;
        const travId = ctx.get("traveler").id;
        const trav = TRAVELERS[travId];
        const motion = ctx.get("motion");
        const ratio = ctx.get("ratio");
        const build = motion.id === "build";
        const orderKo = travId === "none" ? p.order.ko.replace(", 마지막으로 여행자", "") : p.order.ko;

        if (ctx.brief) {
          return build
            ? [
                `${ratio.ko}, 한 번에 이어지는 스톱모션 적층 장면, 카메라 완전 고정.`,
                `시작: 하늘과 찢은 종이 구름, 종이 해만 보입니다.`,
                `적층: 아래에서부터 종이 레이어가 한 겹씩 튀어나옵니다 — ${orderKo} — 겹마다 작은 반동과 부드러운 종이 그림자, 0.6초에 한 겹.`,
                `마무리: 나뭇잎이 살짝 흔들리고 구름이 천천히 흐르며 마지막 프레임을 2초 홀드. ${travId === "none" ? "가장 앞 겹은 비어 있고 움직이지 않습니다." : trav.shortKo + H.josa(trav.shortKo, "은", "는") + " 멈춰 있습니다."}`,
                `카메라 이동·컷·글자·깃발·워터마크 없음.`
              ].join(" ")
            : [
                `${ratio.ko}, 6초 무한 반복, 카메라 완전 고정.`,
                `${H.cap(motion.ko)}.`,
                `${travId === "none" ? "모든 종이 겹은" : trav.shortKo + H.josa(trav.shortKo, "과", "와") + " 모든 종이 겹은"} 위치와 그림자를 그대로 지킵니다.`,
                `첫 프레임과 마지막 프레임 동일, 컷·글자·깃발·워터마크 없음.`
              ].join(" ");
        }

        if (!build) {
          return [
            `완성된 종이 공예 작품을 ${ratio.ko} 6초 무한 반복 영상으로 만듭니다. 24fps, 실제 종이 작품을 그 자리에서 촬영한 움직임이며 모핑도 3D 카메라 이동도 아닙니다.`,
            `카메라: 완전 고정. 팬·틸트·줌·푸시인·시차·핸드헬드 흔들림·컷 없음.`,
            `움직임: ${motion.ko}. 그 밖의 것은 움직이지 않습니다 — 겹은 제 위치를 지키고 그림자도 그대로입니다.`,
            `빛: 낮빛은 일정합니다. 깜빡임도, 색 변이도, 그림자가 종이 위를 기어가는 것도 없습니다.`,
            `루프: 마지막 프레임이 첫 프레임과 같고 반복이 보이지 않습니다. 페이드·타이틀 카드·소리는 없습니다.`,
            `글자: 화면 어디에도 글자·숫자·간판·깃발이 나타나지 않고, 워터마크나 로고도 더하지 않습니다.`
          ].filter(Boolean).join("\n\n");
        }

        return [
          `완성된 종이 공예 작품을 ${ratio.ko} 8초 적층 영상으로 만듭니다. 24fps, 실제 종이 작품을 카메라 앞에서 조립하는 한 번의 연속 장면이며, 모핑도 3D 카메라 이동도 아닙니다.`,
          `카메라: 삼각대에 완전 고정. 팬·틸트·줌·푸시인·시차·핸드헬드 흔들림·컷 없이 한 번에 이어지는 한 장면입니다.`,
          `레이어 순서: ${orderKo}.`,
          `시작 (0.0~1.0초): 하늘 색지 띠와 찢은 종이 구름, 종이 해만 판 위에 있고 다른 겹은 아직 없습니다.`,
          `적층 (1.0~6.0초): 종이 겹이 화면 아래에서부터 한 겹씩 올라오고, 앞 겹이 자리를 잡은 뒤에야 다음 겹이 옵니다. 겹마다 화면 높이의 3퍼센트쯤 튀어올랐다 내려앉는 작은 반동이 있고, 그 아래로 부드러운 종이 그림자가 퍼집니다. 리듬은 스톱모션입니다 — 0.6초에 한 겹, 미끄러지지 않고, 크로스페이드도, 커지거나 작아지는 것도 없으며, 손이나 도구가 화면에 들어오지 않습니다.`,
          `마무리 (6.0~8.0초): 가장 가까운 잎이 두세 밀리미터 한 번 흔들리고, 찢은 구름이 하늘을 천천히 흐르며, ${travId === "none" ? "가장 앞 겹은 비어 있고 그대로입니다" : trav.shortKo + H.josa(trav.shortKo, "은", "는") + " 완전히 멈춰 있습니다"}. 마지막 두 초는 마지막 프레임을 그대로 홀드합니다.`,
          `빛: 낮빛은 일정합니다. 깜빡임도, 색 변이도, 완성된 적층 위로 그림자가 기어가는 것도 없습니다.`,
          `글자: 화면 어느 순간에도 글자·숫자·간판·깃발이 나타나지 않고, 워터마크나 로고도 더하지 않습니다. 종이 겹 밖의 다른 요소는 더하지 않습니다.`
        ].filter(Boolean).join("\n\n");
      }
    },

    randomize(ctx) {
      const p = PRESETS[Math.floor(Math.random() * PRESETS.length)];
      const pick = (obj) => Object.keys(obj)[Math.floor(Math.random() * Object.keys(obj).length)];
      return {
        preset: p.id,
        seed: Object.assign({}, p.seed, {
          sky: pick(SKIES),
          traveler: pick(TRAVELERS),
          motion: pick(MOTIONS),
          ratio: ["4:5", "4:5", "9:16", "1:1", "16:9"][Math.floor(Math.random() * 5)]
        })
      };
    }
  });
})();
