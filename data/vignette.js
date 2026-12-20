/* ============================================================
   PicturePrompt Studio · data/vignette.js
   ⑭ VIGNETTE — 수채 미니 비네트 (큰 종이 위, 작은 이야기 하나)
   넓은 크림색 냉압지 한가운데 아주 작게 그린 수채·가는 펜
   그림책 비네트. 여백 70~85%, 차분한 흙빛 팔레트(크림·황토·
   올리브·더스티 블루·테라코타), 부드러운 물감 번짐, 그리고
   새·김이·나뭇잎이 아주 느리게 움직이는 살아 있는 그림 루프입니다.
   글자·서명·낙관·워터마크는 넣지 않습니다.
   ============================================================ */

(function () {
  const H = MPS.helpers;

  const STYLE = {
    en: "a tiny hand-painted watercolor and fine sepia ink storybook vignette, painted small and low on a large sheet of warm cream cold-press paper, with wide bare paper around it; soft transparent washes of ochre, olive, dusty blue and terracotta with gentle pigment blooms, a delicate pen line, tiny warm highlights, and the tooth and grain of the paper clearly visible",
    ko: "넓은 크림색 냉압지 위에 아주 작게 그린 수채·가는 세피아 펜 그림책 비네트 — 황토, 올리브, 더스티 블루, 테라코타의 투명한 물감이 부드럽게 번지고, 가는 펜선과 작은 따뜻한 하이라이트, 종이의 결이 그대로 보입니다"
  };

  /* ---------- 장소 ---------- */
  const PLACES = {
    balcony: {
      label: "발코니",
      en: "a tiny rooftop balcony: a small round café table with two iron chairs, a potted vine climbing a short wall, a hanging lantern, and beyond the parapet a distant lakeside town skyline with a slim tower and soft hills",
      ko: "작은 옥상 발코니 — 작은 둥근 카페 테이블과 철제 의자 둘, 짧은 벽을 타고 오르는 화분 덩굴, 매달린 등불, 그리고 난간 너머로 가느다란 탑이 선 먼 호숫가 마을과 부드러운 언덕"
    },
    cafe: {
      label: "카페 창가",
      en: "a small café window seat: a wooden counter beside a big paned window with a cup of coffee, a plate with a croissant, a slim vase holding one flower and a stack of two books",
      ko: "작은 카페 창가 자리 — 큰 격자 창 옆 나무 카운터 위에 커피 한 잔, 크루아상이 담긴 접시, 꽃 한 송이를 꽂은 가느다란 화병, 책 두 권"
    },
    room: {
      label: "서재 책상",
      en: "a tiny desk beside a window: an open book, a steaming mug, a little brass desk lamp, a sleeping cat curled on the sill and a potted plant",
      ko: "창가의 작은 책상 — 펼친 책, 김이 오르는 머그, 작은 놋쇠 책상 등잔, 창턱에 동그랗게 잠든 고양이, 화분 하나"
    },
    street: {
      label: "골목길",
      en: "a narrow old-town alley corner: a bicycle leaning against a warm stucco wall, an iron lamp post, laundry lines strung between the houses, a tabby cat on a stone step and flower boxes at the windows",
      ko: "오래된 도시의 좁은 골목 모퉁이 — 따뜻한 회벽에 기댄 자전거, 철제 가로등, 집 사이에 늘어선 빨랫줄, 돌계단 위의 줄무늬 고양이, 창가의 화분 상자"
    },
    meadow: {
      label: "들판 시냇가",
      en: "a little meadow by a brook: a checkered picnic blanket with a basket and a thermos, one spreading tree, wildflowers, and stepping stones across the water",
      ko: "시냇가의 작은 들판 — 체크무늬 소풍 돗자리와 바구니, 보온병, 넓게 퍼진 나무 한 그루, 들꽃, 물을 건너는 징검다리"
    },
    sea: {
      label: "바닷가",
      en: "a tiny seaside terrace: a cushioned wooden bench under a folded parasol, a small rowing boat pulled up on the shore and gulls over the water",
      ko: "작은 바닷가 테라스 — 접어 둔 파라솔 아래 쿠션 벤치, 해변에 끌어올린 작은 조각배, 물 위를 나는 갈매기"
    },
    hanok: {
      label: "한옥 처마",
      en: "a hanok eave: a wooden bench under a curved tiled roof, a jar of flowers on the step, a paper lantern, and a persimmon tree rising beyond the low wall",
      ko: "한옥 처마 — 굽은 기와지붕 아래 나무 벤치, 섬돌 위 꽃을 꽂은 단지, 한지 등불, 낮은 담장 너머로 솟은 감나무"
    },
    train: {
      label: "기차 창가",
      en: "a small train window seat: a table by the glass with a cup and an open book, a little suitcase on the rack, and countryside of fields and trees sliding past outside",
      ko: "작은 기차 창가 자리 — 유리창 옆 테이블 위의 컵과 펼친 책, 선반 위 작은 여행 가방, 창밖으로 지나가는 들판과 나무들"
    }
  };

  /* ---------- 계절 ---------- */
  const SEASONS = {
    spring: {
      label: "봄 · 꽃 피는",
      hex: "#F0B6C6",
      en: "spring — tender yellow-green leaves, soft pink blossoms and small wildflowers scattered around the scene",
      ko: "봄 — 연둣빛 새잎, 부드러운 분홍 꽃, 장면 둘레에 흩어진 작은 들꽃",
      airEn: "A few pale petals drift slowly across the empty paper.",
      airKo: "옅은 꽃잎 몇 장이 빈 종이 위를 천천히 지나갑니다.",
      floatEn: "soft petals",
      floatKo: "부드러운 꽃잎"
    },
    summer: {
      label: "여름 · 초록 그늘",
      hex: "#7FA86B",
      en: "summer — deep green foliage, cool shade and bright little flowers in full bloom",
      ko: "여름 — 짙은 초록 잎, 서늘한 그늘, 한창 핀 밝은 들꽃",
      airEn: "A few white seeds drift lightly through the warm air.",
      airKo: "작은 흰씨 몇 점이 따뜻한 공기를 가볍게 떠다닙니다.",
      floatEn: "white seeds and pollen",
      floatKo: "흰씨와 꽃가루"
    },
    autumn: {
      label: "가을 · 단풍",
      hex: "#C8643C",
      en: "autumn — warm rust, ochre and amber leaves on the trees and a few fallen leaves resting on the ground",
      ko: "가을 — 나무마다 따뜻한 녹슨빛, 황토, 호박색 잎, 바닥에 내려앉은 낙엽 몇 장",
      airEn: "A few amber leaves drift and turn slowly through the air.",
      airKo: "호박색 잎 몇 장이 공중을 천천히 돌며 떨어집니다.",
      floatEn: "amber leaves",
      floatKo: "호박색 낙엽"
    },
    winter: {
      label: "겨울 · 눈",
      hex: "#D5E0E8",
      en: "winter — bare fine branches touched with white, a little snow resting on the roofs and ledges, and pale frosted ground",
      ko: "겨울 — 흰 눈이 살짝 얹힌 가는 가지, 지붕과 처마에 앉은 눈, 옅게 서리 낀 바닥",
      airEn: "Fine snow dust sifts slowly through the still air.",
      airKo: "고운 눈가루가 고요한 공기 속을 천천히 내려앉습니다.",
      floatEn: "powdered snow dust",
      floatKo: "고운 눈가루"
    }
  };

  /* ---------- 시간대 · 빛 ---------- */
  const TIMES = {
    morning: {
      label: "아침",
      hex: "#F6DFA0",
      en: "early morning light — pale gold sun through thin mist, soft sleepy shadows and fresh clean colour",
      ko: "이른 아침 빛 — 옅은 안개를 뚫는 연한 금빛 햇살, 나른하고 부드러운 그림자, 싱그럽고 깨끗한 색"
    },
    day: {
      label: "한낮",
      hex: "#9AC7DD",
      en: "clear daytime light — bright gentle sun, crisp light shadows and clear true colours",
      ko: "맑은 낮 빛 — 밝고 온화한 햇살, 또렷하고 가벼운 그림자, 맑고 제 색 그대로인 색"
    },
    golden: {
      label: "오후 햇살",
      hex: "#EDA94A",
      en: "warm afternoon light — low golden sun from the side, long soft lilac shadows and glowing edges",
      ko: "오후 햇살 — 옆에서 드는 낮은 황금빛 햇살, 길고 부드러운 연보라 그림자, 빛을 머금은 가장자리"
    },
    dusk: {
      label: "해 질 녘",
      hex: "#C97F6B",
      en: "dusk light — a rose and violet sky with the first warm lamps glowing in the windows",
      ko: "해 질 녘 — 장미빛과 보랏빛 하늘, 창문마다 막 켜지는 따뜻한 등불"
    },
    night: {
      label: "밤",
      hex: "#3E4766",
      en: "night light — deep soft indigo with a pale crescent moon, a scatter of stars and warm amber lamplight",
      ko: "밤 빛 — 짙고 부드러운 남색 하늘에 옅은 초승달과 몇 점의 별, 따뜻한 호박색 등불"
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
      en: "rain — fine slanted strokes of rain fall softly and small ring ripples spread on the puddles",
      ko: "비 — 가느다란 빗살이 부드럽게 내리고, 웅덩이에 작은 동그라미가 번집니다"
    },
    snow: {
      label: "눈",
      en: "snowfall — small soft flakes drift down unhurried and settle on roofs, branches and shoulders of the scene",
      ko: "눈 — 작고 부드러운 눈송이가 천천히 내려앉아 지붕과 가지, 장면 위에 살짝 쌓입니다"
    },
    mist: {
      label: "안개",
      en: "mist — a pale wash of fog drifts between the far shapes and softens them while the nearest ink lines stay crisp",
      ko: "안개 — 옅은 물안개가 먼 형체 사이를 흐르며 부드럽게 가리고, 가까운 펜선은 또렷합니다"
    },
    afterrain: {
      label: "비 갠 뒤",
      en: "after a shower — the air is washed clean, surfaces glisten and drops slide slowly from leaves and eaves",
      ko: "비 갠 뒤 — 공기가 맑게 씻긴 듯하고, 겉면이 번들거리며, 잎과 처마에서 물방울이 천천히 떨어집니다"
    },
    windy: {
      label: "바람",
      en: "a light breeze — leaves, curtains and laundry lean gently to one side and a few loose bits of the season ride the air",
      ko: "산들바람 — 잎과 커튼, 빨랫감이 한쪽으로 살짝 기울고, 그 계절의 마른 조각들이 바람을 타고 날아갑니다"
    }
  };

  /* ---------- 영상 움직임 ---------- */
  const MOTIONS = {
    glide: {
      label: "새·잎이 건너감",
      note: "빈 종이를 가로질러",
      en: "birds glide in a loose line across the empty paper, and a single leaf or feather drifts slowly down across the sheet",
      ko: "새 몇 마리가 느슨한 줄을 이뤄 빈 종이 위를 활공하고, 나뭇잎이나 깃털 한 장이 종이 위를 천천히 가로질러 떨어집니다"
    },
    steam: {
      label: "김이 피어오름",
      note: "컵·등불·커튼",
      en: "warm steam curls up in a thin ribbon from the cup or pot, the lantern and lamp glow with a soft breathing flicker, and a curtain stirs gently",
      ko: "컵이나 주전자에서 따뜻한 김이 가는 띠로 피어오르고, 등불과 등잔이 천천히 숨 쉬듯 일렁이며, 커튼이 부드럽게 흔들립니다"
    },
    flutter: {
      label: "바람에 설레임",
      note: "덩굴·빨래·꽃잎",
      en: "a soft breeze moves the vines, curtains and laundry",
      ko: "부드러운 바람이 덩굴과 커튼, 빨랫감을 흔듭니다"
    },
    life: {
      label: "작은 생명",
      note: "고양이·새·나비",
      en: "small living details move — a cat's tail swishes and an ear twitches, birds hop and peck on the ground, a butterfly flutters from flower to flower",
      ko: "작은 생명들이 움직입니다 — 고양이의 꼬리가 살랑이고 귀가 씰룩이며, 새가 땅을 쪼며 깡충거리고, 나비가 꽃에서 꽃으로 팔랑입니다"
    },
    quiet: {
      label: "거의 멈춘 그림",
      note: "불빛만 은은히",
      en: "almost nothing moves — only a faint glowing breath of the lamp and one tiny ripple or blink somewhere in the vignette",
      ko: "거의 아무것도 움직이지 않습니다 — 등불이 은은하게 숨 쉬는 듯하고, 비네트 어딘가에서 작은 잔물결 하나나 눈 깜빡임 하나만 일어납니다"
    }
  };

  /* ---------- 카메라 무브 ---------- */
  const CAMERAS = {
    locked: {
      label: "고정",
      en: "the camera is completely still — the frame is one held page while the small illustration moves inside it",
      ko: "카메라는 완전히 고정 — 한 장의 종이를 그대로 든 듯한 프레임 안에서 작은 그림만 움직입니다"
    },
    drift: {
      label: "아주 느린 흔들림",
      en: "an almost imperceptible sideways drift — the page floats a hair to one side and back, as if held in a steady hand",
      ko: "거의 느껴지지 않는 좌우 흔들림 — 누군가 손에 든 종이처럼 페이지가 아주 조금 옆으로 갔다가 돌아옵니다"
    },
    push: {
      label: "느린 다가섬",
      en: "a very slow push-in — the camera leans gently toward the tiny vignette, bringing the painted details a little closer",
      ko: "아주 느린 다가섬 — 카메라가 작은 비네트를 향해 부드럽게 기대어, 그려진 디테일을 조금 가까이 데려옵니다"
    },
    pull: {
      label: "천천히 물러남",
      en: "a very slow pull-back — the camera eases away so the small vignette shrinks into the wide empty paper around it",
      ko: "아주 느린 물러남 — 카메라가 천천히 뒤로 물러나며, 작은 비네트가 넓은 빈 종이 한가운데로 작아집니다"
    }
  };

  /* ---------- 프리셋 ---------- */
  const PRESETS = [
    {
      id: "balcony-moon",
      emoji: "🌙",
      label: "달 뜬 발코니",
      thumb: "vignette/balcony-moon.jpg",
      thumbPos: "center 50%",
      caption: "작은 발코니 위로 달이 먼저 와 앉는다.",
      scene: {
        en: "the tiny vignette sits low and slightly left of centre, with a crescent moon, a loose flock of birds and the far town painted small in the open space above it",
        ko: "작은 비네트가 아래쪽 살짝 왼편에 앉고, 그 위로 열린 공간에 초승달과 느슨한 새 떼, 먼 마을이 작게 그려집니다"
      },
      seed: { place: "balcony", season: "summer", time: "night", weather: "clear", motion: "glide", camera: "locked", ratio: "9:16" }
    },
    {
      id: "cafe-rain",
      emoji: "☔",
      label: "비 오는 카페 창가",
      thumb: "vignette/cafe-rain.jpg",
      thumbPos: "center 50%",
      caption: "컵 위로 김이 오르고, 창에는 비가 내린다.",
      scene: {
        en: "the vignette rests in the lower middle of the sheet with the table and window small and crisp and a wide field of bare paper above",
        ko: "비네트가 종이 아래쪽 가운데에 놓이고 테이블과 창이 작고 또렷하며, 위로 넓은 빈 종이가 펼쳐집니다"
      },
      seed: { place: "cafe", season: "spring", time: "day", weather: "rain", motion: "steam", camera: "push", ratio: "9:16" }
    },
    {
      id: "brook-spring",
      emoji: "🌸",
      label: "봄 시냇가 소풍",
      thumb: "vignette/brook-spring.jpg",
      thumbPos: "center 50%",
      caption: "꽃잎이 날리고, 도시락 바구니는 아직 그대로.",
      scene: {
        en: "a small scene low in the frame, one spreading tree and a picnic blanket tiny in the centre, with a few light things drifting across the empty paper",
        ko: "화면 아래쪽의 작은 장면, 가운데에 넓게 퍼진 나무 한 그루와 작은 소풍 돗자리가 있고, 가벼운 것 몇 점이 빈 종이 위를 지나갑니다"
      },
      seed: { place: "meadow", season: "spring", time: "morning", weather: "clear", motion: "flutter", camera: "drift", ratio: "9:16" }
    },
    {
      id: "alley-dusk",
      emoji: "🏮",
      label: "골목길 저녁 산책",
      thumb: "vignette/alley-dusk.jpg",
      thumbPos: "center 50%",
      caption: "가로등이 켜지면 골목의 고양이가 먼저 움직인다.",
      scene: {
        en: "a narrow corner of the alley painted small in the lower third, the lamp post and windows glowing, with a tall stretch of empty paper above",
        ko: "골목 모퉁이가 아래쪽 3분의 1에 작게 그려지고 가로등과 창문이 빛나며, 위로 빈 종이가 길게 이어집니다"
      },
      seed: { place: "street", season: "autumn", time: "dusk", weather: "clear", motion: "life", camera: "drift", ratio: "9:16" }
    },
    {
      id: "hanok-snow",
      emoji: "❄️",
      label: "눈 내리는 한옥 처마",
      thumb: "vignette/hanok-snow.jpg",
      thumbPos: "center 50%",
      caption: "등불 아래로 눈이 소리 없이 쌓인다.",
      scene: {
        en: "a small hanok eave resting low on the sheet, the paper lantern glowing warm against the snow, and soft flakes filling the empty space above",
        ko: "한옥 처마가 종이 아래쪽에 작게 놓이고 한지 등불이 눈 속에서 따뜻하게 빛나며, 부드러운 눈송이가 위쪽 빈 공간을 채웁니다"
      },
      seed: { place: "hanok", season: "winter", time: "dusk", weather: "snow", motion: "steam", camera: "locked", ratio: "9:16" }
    },
    {
      id: "sea-evening",
      emoji: "🌅",
      label: "노을 바닷가",
      thumb: "vignette/sea-evening.jpg",
      thumbPos: "center 50%",
      caption: "작은 배 하나, 노을을 싣고 흔들린다.",
      scene: {
        en: "a small strip of shore low and to the right, the sea and sky left mostly bare with only a few fine lines and the glow of the low sun",
        ko: "해안 한 조각이 아래쪽 오른편에 작게 놓이고, 바다와 하늘은 가는 선 몇 개와 낮은 해의 빛만 남긴 채 대부분 비어 있습니다"
      },
      seed: { place: "sea", season: "summer", time: "golden", weather: "clear", motion: "glide", camera: "pull", ratio: "9:16" }
    },
    {
      id: "study-morning",
      emoji: "📖",
      label: "아침 서재 책상",
      thumb: "vignette/study-morning.jpg",
      thumbPos: "center 50%",
      caption: "한 줄 읽다 만 책 위로 아침이 앉는다.",
      scene: {
        en: "a close, quiet corner of the desk painted small and low, the lamp and mug glowing softly, surrounded by a wide margin of bare cream paper",
        ko: "책상의 가까운 모퉁이가 아래쪽에 작고 조용하게 그려지고 등잔과 머그가 은은하게 빛나며, 둘레에 크림색 빈 종이 여백이 넓게 남습니다"
      },
      seed: { place: "room", season: "autumn", time: "morning", weather: "clear", motion: "quiet", camera: "push", ratio: "4:5" }
    },
    {
      id: "train-autumn",
      emoji: "🚋",
      label: "단풍 기차 창가",
      thumb: "vignette/train-autumn.jpg",
      thumbPos: "center 50%",
      caption: "창밖으로 가을이 천천히 흘러간다.",
      scene: {
        en: "the little window seat painted low in the frame, with the countryside passing beyond the glass and a long stretch of bare paper above",
        ko: "기차 창가 자리가 화면 아래쪽에 작게 그려지고 유리 너머로 들판이 지나가며, 위로 빈 종이가 길게 이어집니다"
      },
      seed: { place: "train", season: "autumn", time: "golden", weather: "clear", motion: "glide", camera: "drift", ratio: "9:16" }
    }
  ];

  function sceneText(ctx, lang) {
    return H.stripDot(ctx.scene(lang));
  }

  function motionText(ctx, lang, season) {
    const motionId = ctx.get("motion").id;
    const motion = MOTIONS[motionId];
    if (motionId === "flutter") {
      return lang === "en"
        ? `${motion.en}, and a few ${season.floatEn} skip lightly across the page`
        : `${motion.ko}, ${season.floatKo}가 종이 위를 가볍게 뛰어갑니다`;
    }
    return lang === "en" ? motion.en : motion.ko;
  }

  function airLine(ctx, lang) {
    const season = SEASONS[ctx.get("season").id];
    const place = ctx.get("place").id;
    if (place === "cafe" || place === "room" || place === "train") {
      return lang === "en"
        ? "A few dust motes drift slowly in the warm light from the window."
        : "창에서 드는 따뜻한 빛 속으로 먼지 몇 점이 천천히 떠다닙니다.";
    }
    return lang === "en" ? season.airEn : season.airKo;
  }

  MPS.register({
    id: "vignette",
    order: 14,
    name: "VIGNETTE",
    engName: "VIGNETTE",
    tab: "수채 미니 비네트",
    tabSub: "큰 종이 위 작은 이야기",
    accent: "#a9714b",
    accentSoft: "#f5e7db",
    accentDeep: "#7a4d31",
    ink: "#2a241d",
    tagline: "큰 종이 위, 작은 이야기 하나",
    summary:
      "넓은 크림색 냉압지 한쪽 구석에 아주 작게 그린 수채·가는 펜 그림책 비네트가 살아 움직이는 영상 스타일. 화면의 70~85%는 아무것도 그리지 않은 종이 여백이고, 황토·올리브·더스티 블루·테라코타의 투명한 물감과 가는 세피아 선, 작은 등불 하이라이트가 그림의 실체입니다. 발코니·카페 창가·서재 책상·골목길·들판 시냇가·바닷가·한옥 처마·기차 창가에서 계절·시간·날씨·움직임·카메라를 골라, 새·김·나뭇잎이 아주 느리게 움직이는 이미지 프롬프트와 8초 루프 영상 프롬프트가 영문·국문으로 나옵니다.",
    facts: [
      { k: "재료", v: "수채 · 가는 펜", d: "냉압지 · 투명 물감 번짐" },
      { k: "여백", v: "70~85%", d: "작은 그림 · 넓은 빈 종이" },
      { k: "팔레트", v: "흙빛 · 등불", d: "황토 · 올리브 · 더스티 블루 · 테라코타" },
      { k: "영상", v: "느린 루프 8초", d: "24fps · 새·김·나뭇잎" }
    ],
    hero: {
      src: "vignette/balcony-moon.jpg",
      alt: "넓은 크림색 종이 아래쪽에 작게 그린 수채 발코니 비네트 — 테이블에 앉은 두 사람과 초승달, 날아가는 새들",
      pos: "center 50%"
    },
    dna: [
      {
        tag: "01 · 여백", swatch: "#EFE6D4", title: "종이의 70~85%는 비어 있다",
        body: "그림은 화면 한쪽 아래에 작게 놓이고, 위와 양옆은 아무것도 그리지 않은 넓은 크림색 종이입니다. 이 여백이 그림의 크기를 정하고, 비행하는 새와 달과 마을은 그 빈 공간에 아주 작게 떠 있습니다.",
        spec: "여백 70~85% · 작은 비네트 · 낮고 한쪽으로 치우친 구도"
      },
      {
        tag: "02 · 재료", swatch: "#C79A6B", title: "투명 수채와 가는 세피아 펜",
        body: "물감은 맑고 투명하게 한두 번만 얹고, 경계에는 물이 번진 듯한 부드러운 얼룩이 남습니다. 눈·손·창틀 같은 디테일은 가는 세피아 펜선으로만 살짝 잡고, 큰 면은 물감에 맡깁니다. 두껍게 덧칠하거나 진하게 채우지 않습니다.",
        spec: "투명 수채 1~2겹 · 가장자리 번짐 · 0.3mm 세피아 펜선"
      },
      {
        tag: "03 · 팔레트", swatch: "#8C9A78", title: "흙빛에 등불 한 점",
        body: "크림색 종이 위에 황토, 올리브, 더스티 블루, 테라코타, 따뜻한 갈색이 기본입니다. 여기에 등불·창문·달의 작은 호박색 하이라이트 한두 점만 채도 높게 빛나 장면의 온기를 만듭니다.",
        spec: "저채도 흙빛 5색 + 호박색 하이라이트 1~2점"
      },
      {
        tag: "04 · 종이", swatch: "#E8DCC6", title: "냉압지의 결이 그대로",
        body: "따뜻한 크림색의 두꺼운 냉압지(콜드프레스) 표면이 화면 전체에 고스란히 보이고, 가장자리에는 아주 옅은 종이 그늘과 결이 살아 있습니다. 사진 배경이나 디지털 그라데이션이 아니라 실제 종이 위 그림입니다.",
        spec: "크림색 냉압지 · 종이 결 · 살아 있는 섬유질"
      },
      {
        tag: "05 · 장소", swatch: "#7E8FA3", title: "여덟 가지 작은 무대",
        body: "달 뜬 발코니, 카페 창가, 서재 책상, 골목길, 들판 시냇가, 바닷가, 한옥 처마, 기차 창가. 실내와 실외, 도시와 시골, 전통과 일상을 모두 하나의 작은 그림 규칙으로 그립니다.",
        spec: "실내 3 · 실외 4 · 기차 1 · 계절 4 · 시간 5"
      },
      {
        tag: "06 · 움직임", swatch: "#D8905A", title: "새가 건너가고 김이 피어오른다",
        body: "빈 종이 위로 새 몇 마리가 느슨한 줄로 활공하고, 컵 위로 김이 가는 띠로 피어오르며, 나뭇잎 한 장이 천천히 회전해 떨어집니다. 움직임은 아주 느리고 작습니다. 화면을 채우는 사건이 아니라 그림이 숨 쉬는 정도입니다.",
        spec: "느린 루프 8초 · 빈 종이를 가로지르는 새 · 한 줄기 김"
      },
      {
        tag: "07 · 카메라", swatch: "#B7A48C", title: "종이를 손에 든 듯한 카메라",
        body: "카메라는 대부분 고정이거나 아주 조금 흔들립니다. 천천히 다가서면 그림의 디테일이 조금 커지고, 천천히 물러나면 작은 비네트가 넓은 빈 종이 속으로 작아집니다. 빠른 팬이나 흔들림은 쓰지 않습니다.",
        spec: "고정 · 아주 느린 흔들림 · 다가섬 · 물러남"
      },
      {
        tag: "08 · 금기", swatch: "#3D362E", title: "글자도 서명도 없다",
        body: "화면에는 글자·숫자·서명·낙관·로고·워터마크·@ 계정명을 넣지 않습니다. 액자나 테두리, 화면을 가득 채운 풍경, 진한 유화 붓터치, 사진, 3D 렌더도 금지입니다. 사람은 장면이 직접 요청할 때만 아주 작게 등장합니다.",
        spec: "글자 0 · 서명 0 · 테두리 0 · 사진 0 · 3D 0"
      }
    ],

    controls: [
      { key: "scene", type: "text", label: "장면 직접 입력", placeholder: "예: 달 아래 한옥 마당, 작은 접시 위에 귤 한 알",
        hint: "비우면 위에서 고른 프리셋의 구도 문장을 씁니다" },
      { key: "place", type: "chips", label: "장소 · 환경", options: Object.entries(PLACES).map(([id, v]) => ({ id, label: v.label })) },
      { key: "season", type: "swatch", label: "계절", options: Object.entries(SEASONS).map(([id, v]) => ({ id, label: v.label, hex: v.hex })) },
      { key: "time", type: "swatch", label: "시간대 · 빛", options: Object.entries(TIMES).map(([id, v]) => ({ id, label: v.label, hex: v.hex })) },
      { key: "weather", type: "chips", label: "날씨", options: Object.entries(WEATHERS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "motion", type: "chips", label: "영상 움직임", options: Object.entries(MOTIONS).map(([id, v]) => ({ id, ...v })) },
      { key: "camera", type: "chips", label: "카메라 무브", options: Object.entries(CAMERAS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "ratio", type: "chips", label: "화면 비율", options: MPS.RATIOS }
    ],

    defaults: {
      place: "balcony",
      season: "summer",
      time: "night",
      weather: "clear",
      motion: "glide",
      camera: "locked",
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
      elements: { ko: ["장소", "환경"], en: ["Setting"] },
      mood: { ko: ["빛"], en: ["Light"] },
      motionDrop: { ko: ["장소", "계절", "빛", "날씨", "장면"], en: ["Setting", "Season", "Light", "Weather", "Scene"] },
      text: {
        insert: { ko: "손글씨", en: "Hand-lettered line" },
        template: {
          ko: (v) => `손글씨: 비네트 옆 빈 종이에 "${v}"를 가는 세피아 펜으로 한 줄만 정자체로 적고, 그 밖의 글자·숫자·서명·낙관은 넣지 않습니다.`,
          en: (v) => `Hand-lettered line: one line reading "${v}" written in thin sepia ink on the bare paper beside the vignette; no other letters, numbers, signatures or stamps.`
        }
      },
      ban: {
        text: {
          ko: [["글자·숫자·서명·낙관·로고·워터마크", "지정한 손글씨 밖의 글자·숫자·서명·낙관·로고·워터마크"]],
          en: [["any text, letters, numbers, signatures, stamps, logos or watermarks", "any lettering other than the specified hand-lettered line, and no numbers, signatures, stamps, logos or watermarks"]]
        }
      },
      motionFix: {
        ko: [
          {
            when: ["subject", "elements"],
            label: "장면",
            text: "장면: 위에서 직접 지정한 내용을 그대로 따르고, 그 내용에 속한 작은 요소만 느리게 움직입니다."
          }
        ],
        en: [
          {
            when: ["subject", "elements"],
            label: "Scene",
            text: "Scene: follow the user-specified content above exactly, and move only the small elements that belong to that content."
          }
        ]
      }
    },

    /* ---------------- 프롬프트 빌더 ---------------- */
    build: {
      imageEn(ctx) {
        const place = PLACES[ctx.get("place").id];
        const season = SEASONS[ctx.get("season").id];
        const time = TIMES[ctx.get("time").id];
        const weather = WEATHERS[ctx.get("weather").id];
        const ratio = ctx.get("ratio");
        const sceneEn = sceneText(ctx, "en");

        if (ctx.brief) {
          return [
            `A tiny hand-painted watercolor and fine ink storybook vignette on a large sheet of warm cream cold-press paper, ${ratio.en}.`,
            `Scene: ${sceneEn}.`,
            `Setting: ${place.en}.`,
            `Season: ${season.en}.`,
            `Light: ${time.en}.`,
            `Weather: ${weather.en}.`,
            `The painted scene is small and low, surrounded by a wide expanse of bare paper — 70 to 85 percent of the frame is empty paper; soft transparent washes of ochre, olive, dusty blue and terracotta, delicate sepia pen line, warm lamplight highlights, visible paper grain.`,
            `No text, no letters, no signature, no stamp, no frame, no logo, no watermark; not digital, not 3D, not a full-bleed landscape.`
          ].join(" ");
        }

        return [
          `A tiny hand-painted watercolor and fine ink storybook vignette on a large sheet of warm cream cold-press paper, ${ratio.en}. ${H.cap(STYLE.en)}.`,
          `Scene: ${sceneEn}.`,
          `Setting: ${place.en}.`,
          `Season: ${season.en}.`,
          `Light: ${time.en}.`,
          `Weather: ${weather.en}.`,
          `Composition: the painted vignette stays small — only about one fifth to one third of the frame — sitting low and a little off-centre, while seventy to eighty-five percent of the picture is bare textured cream paper with nothing on it except the few tiny far details named above; the empty paper is part of the picture and the scene never fills the sheet.`,
          `Painting: soft transparent washes laid in one or two passes, edges where the water pushed pigment outward, white paper left as the light, a fine 0.3 mm sepia pen line for small details only, a warm amber highlight in the lamp, windows or moon, and the tooth of the paper clearly visible through every wash. Quiet, tender, slightly nostalgic picture-book mood.`,
          `Output: one still illustration, ${ratio.en}, high resolution, natural paper texture and subtle scanner grain.`,
          `Avoid: text, letters, numbers, signatures, red stamps, logos, watermarks or @ usernames; a picture frame or border; a full-bleed landscape that fills the page; thick opaque paint, oil brush strokes or neon colour; photographs, 3D renders or digital gradients; people unless the scene explicitly asks for tiny painted figures.`
        ].join("\n\n");
      },

      imageKo(ctx) {
        const place = PLACES[ctx.get("place").id];
        const season = SEASONS[ctx.get("season").id];
        const time = TIMES[ctx.get("time").id];
        const weather = WEATHERS[ctx.get("weather").id];
        const ratio = ctx.get("ratio");
        const sceneKo = sceneText(ctx, "ko");

        if (ctx.brief) {
          return [
            `넓은 크림색 냉압지 위에 아주 작게 그린 수채·가는 펜 그림책 비네트, ${ratio.ko}.`,
            `장면: ${sceneKo}.`,
            `장소: ${place.ko}.`,
            `계절: ${season.ko}.`,
            `빛: ${time.ko}.`,
            `날씨: ${weather.ko}.`,
            `그림은 아래쪽에 작게 놓이고 화면의 70~85퍼센트는 빈 종이 여백, 황토·올리브·더스티 블루·테라코타의 투명한 물감 번짐과 가는 세피아 펜선, 따뜻한 등불 하이라이트, 살아 있는 종이 결.`,
            `글자·서명·낙관·액자·로고·워터마크 없음, 디지털도 3D도 아니고 화면을 가득 채우는 풍경도 아님.`
          ].join(" ");
        }

        return [
          `넓은 크림색 냉압지 위에 아주 작게 그린 수채·가는 펜 그림책 비네트, ${ratio.ko}. ${STYLE.ko}.`,
          `장면: ${sceneKo}.`,
          `장소: ${place.ko}.`,
          `계절: ${season.ko}.`,
          `빛: ${time.ko}.`,
          `날씨: ${weather.ko}.`,
          `구도: 그려진 비네트는 아주 작게 — 화면의 5분의 1에서 3분의 1 정도만 차지하며 아래쪽에 살짝 한쪽으로 치우쳐 놓입니다. 화면의 70~85퍼센트는 위에 적은 먼 디테일 몇 점 말고는 아무것도 그리지 않은 크림색 종이 여백이고, 이 빈 종이가 그림의 일부입니다. 장면이 종이를 가득 채우지 않습니다.`,
          `그리기: 맑고 투명한 물감을 한두 번만 얹어 경계에 물이 번진 듯한 얼룩을 남기고, 빛은 칠하지 않은 흰 종이로 살립니다. 작은 디테일에만 0.3mm 세피아 펜선을 얹고, 등불이나 창문, 달에 따뜻한 호박색 하이라이트 한 점을 둡니다. 모든 물감 아래로 종이의 결이 또렷이 보입니다. 조용하고 다정하며 살짝 그리운 그림책 분위기입니다.`,
          `출력: 정지 일러스트 한 장, ${ratio.ko}, 고해상도, 자연스러운 종이 질감과 옅은 스캔 그레인.`,
          `금지: 글자·숫자·서명·붉은 낙관·로고·워터마크·@ 계정명, 액자·테두리, 화면을 가득 채우는 풍경, 두꺼운 불투명 물감·유화 붓터치·네온 색, 사진·3D 렌더·디지털 그라데이션, 장면이 명시적으로 요청하지 않은 사람.`
        ].join("\n\n");
      },

      motionEn(ctx) {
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
            `${ratio.en}, an 8-second seamless loop at 24 fps — the tiny watercolor vignette on its wide sheet of cream paper begins to breathe. ${H.cap(STYLE.en)}.`,
            `Scene: ${sceneEn}. Setting: ${place.en}. Season: ${season.en}. Light: ${time.en}. Weather: ${weather.en}.`,
            `Camera: ${camera.en}.`,
            `Motion: ${motionEn}. ${airLine(ctx, "en")}`,
            `The painted scene stays small with 70 to 85 percent bare paper; no text, no signature, no logo, no watermark, no cuts.`
          ].join(" ");
        }

        return [
          `Animate the tiny watercolor vignette into a seamless living-illustration loop, ${ratio.en}, 8 seconds at 24 fps — the small painted scene on its wide sheet of cream paper begins to breathe. ${H.cap(STYLE.en)}.`,
          `Scene: ${sceneEn}.`,
          `Setting: ${place.en}.`,
          `Season: ${season.en}.`,
          `Light: ${time.en}.`,
          `Weather: ${weather.en}.`,
          `Camera: ${camera.en}.`,
          `Motion: ${motionEn}. ${airLine(ctx, "en")} Everything moves very slowly and lightly, as if the paint itself were alive — nothing jumps, nothing slides in from outside the painted vignette, and the wide empty paper around the scene stays still.`,
          `Painting: the watercolor washes keep their soft bloomed edges and the paper grain stays visible; the ink lines stay fine and steady; the warm lamplight highlights flicker very gently. No morphing, no 3D turn, no camera shake.`,
          `Loop: the last frame matches the first exactly and the loop restarts invisibly; no fade, no title card, no sound and no cuts.`,
          `Text: no text, letters, numbers, signatures, stamps, logos or watermarks appear at any point, and no people are added unless the scene names tiny painted figures.`
        ].join("\n\n");
      },

      motionKo(ctx) {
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
            `${ratio.ko}, 24fps 8초 무한 반복 — 넓은 크림색 종이 위 작은 수채 비네트가 숨 쉬기 시작합니다. ${STYLE.ko}.`,
            `장면: ${sceneKo}. 장소: ${place.ko}. 계절: ${season.ko}. 빛: ${time.ko}. 날씨: ${weather.ko}.`,
            `카메라: ${camera.ko}.`,
            `움직임: ${motionKo}. ${airLine(ctx, "ko")}`,
            `그림은 작게, 종이의 70~85퍼센트는 빈 여백 그대로. 글자·서명·로고·워터마크·컷 없음.`
          ].join(" ");
        }

        return [
          `작은 수채 비네트를 ${ratio.ko} 8초 무한 반복 살아 있는 그림 루프 영상으로 만듭니다. 24fps, 넓은 크림색 종이 위에 작게 그린 장면이 조용히 숨 쉬기 시작합니다. ${STYLE.ko}.`,
          `장면: ${sceneKo}.`,
          `장소: ${place.ko}.`,
          `계절: ${season.ko}.`,
          `빛: ${time.ko}.`,
          `날씨: ${weather.ko}.`,
          `카메라: ${camera.ko}.`,
          `움직임: ${motionKo}. ${airLine(ctx, "ko")} 모든 움직임은 아주 천천히 가볍게, 마치 물감이 스스로 살아 있는 것처럼 흐릅니다. 갑자기 튀거나 그림 바깥에서 무언가 들어오지 않으며, 장면 둘레의 넓은 빈 종이는 가만히 있습니다.`,
          `그리기: 물감의 부드러운 번짐 가장자리와 종이 결이 그대로 보이고, 펜선은 가늘고 안정적이며, 따뜻한 등불 하이라이트가 아주 은은하게 일렁입니다. 형태가 변하거나 3D로 돌아가지 않으며 카메라가 흔들리지 않습니다.`,
          `루프: 마지막 프레임이 첫 프레임과 똑같고 반복이 보이지 않습니다. 페이드도, 타이틀 카드도, 소리도, 컷도 없습니다.`,
          `글자: 화면 어느 순간에도 글자·숫자·서명·낙관·로고·워터마크가 나타나지 않으며, 장면이 이름을 부르지 않은 사람은 더하지 않습니다.`
        ].join("\n\n");
      },

      randomize(ctx) {
        const p = PRESETS[Math.floor(Math.random() * PRESETS.length)];
        const pick = (obj) => Object.keys(obj)[Math.floor(Math.random() * Object.keys(obj).length)];
        return {
          preset: p.id,
          seed: Object.assign({}, p.seed, {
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
