/* ============================================================
   PicturePrompt Studio · data/poster.js
   ⑦ POSTER — 펜 앤 잉크 도시 포스터형 (순백 종이 · 플랫 채색)
   @ai_traveler_k 스레드 「한국 도시들을 펜 드로잉 & 채색으로」의
   화면 언어를 분석해, 이미지/영상 × 영어/한국어 4종 프롬프트로
   다시 엮은 모듈. 랜드마크 셋을 하나의 대로로 잇고, 짙은 남색
   펜선 위에 목적지에서 가져온 플랫 컬러를 아껴 얹는다.
   도시 이름 한 줄 말고는 글자를 넣지 않는다(날짜·서명·@ 금지).
   펜화·어반 스케치 변형은 같은 계정의 다른 게시물에서 종이·선·
   수채의 언어만 가져와, 도시 이름 한 줄과 순백 여백 규칙을 지킨다.
   ============================================================ */

(function () {
  const H = MPS.helpers;

  /* ---------- 계절 (잎과 색) ---------- */
  const SEASONS = {
    spring: {
      label: "봄",
      hex: "#E9A9BC",
      canopyEn: "loose clusters of pale cherry blossom along the avenue, petals drifting onto the path",
      canopyKo: "대로를 따라 느슨하게 핀 연분홍 벚꽃, 길 위로 흩날리는 꽃잎",
      toneEn: "soft cherry pink, warm white and fresh sage green",
      toneKo: "부드러운 벚꽃 분홍, 따뜻한 흰색, 싱그러운 세이지 그린",
      short: "cherry blossom in bloom",
      driftEn: "a few pale petals drift down across the white sky",
      driftKo: "옅은 꽃잎 몇 장이 흰 하늘을 가로질러 내려옵니다"
    },
    summer: {
      label: "여름",
      hex: "#6F9B6A",
      canopyEn: "dense summer canopies of zelkova and maple closing over the avenue in full leaf",
      canopyKo: "느티나무와 단풍나무의 짙은 여름 수관이 대로 위를 덮은",
      toneEn: "deep leafy green, warm sand and sea blue",
      toneKo: "짙은 초록, 따뜻한 모래색, 바다 파랑",
      short: "deep summer leaves",
      driftEn: "a few green leaves drift down across the white sky",
      driftKo: "초록 잎 몇 장이 흰 하늘을 가로질러 내려옵니다"
    },
    autumn: {
      label: "가을",
      hex: "#C9642F",
      canopyEn: "autumn foliage in persimmon red and golden ginkgo yellow, leaves gathering along the kerb",
      canopyKo: "감빛 단풍과 노란 은행잎이 섞인 가을 수관, 길가에 쌓이는 낙엽",
      toneEn: "persimmon red, golden ochre and sage green",
      toneKo: "감색, 황금빛 오커, 세이지 그린",
      short: "autumn colour",
      driftEn: "a few red and gold leaves drift down across the white sky",
      driftKo: "붉고 노란 잎 몇 장이 흰 하늘을 가로질러 내려옵니다"
    },
    winter: {
      label: "겨울",
      hex: "#8FA6B8",
      canopyEn: "bare winter branches with thin lines of snow on their upper edges, a few evergreens holding their shape",
      canopyKo: "가지 위쪽에 눈이 얇게 앉은 앙상한 겨울 가지, 형태를 지킨 몇 그루의 상록수",
      toneEn: "slate blue, deep pine green and pale cream",
      toneKo: "슬레이트 블루, 짙은 소나무 초록, 옅은 크림",
      short: "bare winter branches",
      driftEn: "a few dry flakes of snow drift down across the white sky",
      driftKo: "마른 눈송이 몇 점이 흰 하늘을 가로질러 내려옵니다"
    }
  };

  /* ---------- 팔레트 (플랫 채색) ---------- */
  const PALETTES = {
    indigo: {
      label: "인디고 · 골드",
      hex: "#3F5D93",
      en: "restrained flat indigo blue, warm gold and soft stone grey",
      ko: "절제된 플랫 인디고 블루, 따뜻한 골드, 부드러운 돌회색",
      short: "indigo and gold"
    },
    coral: {
      label: "틸 · 코랄",
      hex: "#2F7E86",
      en: "flat teal, coral and warm sand",
      ko: "플랫 틸, 코랄, 따뜻한 모래색",
      short: "teal and coral"
    },
    ochre: {
      label: "오커 · 감색",
      hex: "#B0722F",
      en: "flat ochre, persimmon red and sage green",
      ko: "플랫 오커, 감색, 세이지 그린",
      short: "ochre and persimmon"
    },
    sage: {
      label: "세이지 · 먹청",
      hex: "#5C7D74",
      en: "flat sage green, ink blue and warm cream",
      ko: "플랫 세이지 그린, 먹청색, 따뜻한 크림",
      short: "sage and ink blue"
    },
    /* 판화(white-line wood engraving) 카드 전용 — 짙은 색 잉크 한 가지 + 절제된 강조색 */
    pine: {
      label: "판화 · 소나무",
      hex: "#1F3D32",
      en: "flat pine green, warm sand and a touch of gold",
      ko: "플랫 소나무 초록, 따뜻한 모래색, 금빛 한 점",
      short: "pine green ink and gold",
      darkEn: "a deep pine-green ink (#1F3D32) that still reads clearly as green rather than black",
      darkKo: "검정이 아니라 초록으로 또렷이 읽히는 짙은 소나무 초록 잉크(#1F3D32)",
      accEn: "a restrained gold ochre (#C99B2E)",
      accKo: "절제된 금빛 오커(#C99B2E)"
    },
    inkblue: {
      label: "판화 · 먹청",
      hex: "#25304F",
      en: "flat ink blue, pale stone and a hint of coral",
      ko: "플랫 먹청색, 옅은 돌색, 산호빛 한 점",
      short: "ink-blue and coral",
      darkEn: "a deep ink-blue (#25304F) that still reads as blue rather than black",
      darkKo: "검정이 아니라 파랑으로 읽히는 짙은 먹청색 잉크(#25304F)",
      accEn: "a muted coral (#C2655A)",
      accKo: "차분한 산호빛(#C2655A)"
    }
  };

  /* ---------- 지면 ---------- */
  const GROUNDS = {
    avenue: {
      label: "가로수 대로",
      en: "one continuous civic avenue with a low stone kerb, a curved garden path leading the eye toward the focal entrance",
      ko: "낮은 돌 턱이 이어지는 하나의 가로수 대로, 시선을 중심 입구로 끌고 가는 곡선 정원길",
      short: "a leafy civic avenue",
      shortKo: "가로수 대로"
    },
    riverside: {
      label: "강변 산책로",
      en: "a riverside promenade with a thin railing and a low embankment, the water drawn with a few rhythmic horizontal strokes",
      ko: "가는 난간과 낮은 제방이 있는 강변 산책로, 물은 리듬 있는 가로획 몇 줄로",
      short: "a riverside promenade",
      shortKo: "강변 산책로"
    },
    plaza: {
      label: "광장",
      en: "a broad paved plaza of regular stone joints, planters and low bollards keeping the scale",
      ko: "규칙적인 돌 이음선이 깔린 넓은 광장, 화분과 낮은 볼라드가 규모를 잡아 주는",
      short: "a broad stone plaza",
      shortKo: "넓은 돌광장"
    },
    alley: {
      label: "골목길",
      en: "a narrow old alley whose stone paving and low walls step down between the buildings",
      ko: "건물 사이로 낮은 담장과 돌바닥이 계단처럼 이어지는 좁은 옛 골목",
      short: "a narrow old alley",
      shortKo: "좁은 옛 골목"
    },
    fortress: {
      label: "성곽길",
      en: "a curving stone fortress path with a low crenellated parapet running along one side, the paving leading around the wall to the focal gate",
      ko: "한쪽으로 낮은 여장이 이어지는 굽은 성곽 돌길, 바닥이 담장을 돌아 중심 대문으로 이어지는",
      short: "a curving fortress path",
      shortKo: "굽은 성곽 돌길"
    }
  };

  /* ---------- 인물 ---------- */
  const FIGURES = {
    four: {
      label: "행인 네 명",
      en: "four small contemporary pedestrians walking away along the path, drawn at about 8% of the frame height, in simple flat-coloured coats",
      ko: "길을 따라 걸어가는 작은 현대 행인 네 명, 화면 높이의 8% 정도, 단순한 플랫 컬러 코트",
      short: "four small pedestrians"
    },
    couple: {
      label: "나란히 두 사람",
      en: "two pedestrians walking side by side at about 9% of the frame height, one a little taller",
      ko: "나란히 걷는 두 행인, 화면 높이의 9% 정도, 한쪽이 조금 큰",
      short: "two pedestrians side by side"
    },
    family: {
      label: "아이와 어른",
      en: "an adult and a child holding hands at about 8% of the frame height, the child taking two steps to every one",
      ko: "손을 잡은 어른과 아이, 화면 높이의 8% 정도, 아이는 한 걸음마다 두 걸음",
      short: "an adult and a child"
    },
    none: {
      label: "사람 없이",
      en: "no people at all — the scene belongs to the buildings and the trees",
      ko: "사람 없이 — 장면이 건물과 나무의 것이 되는",
      short: "no people"
    }
  };

  /* ---------- 하늘 ---------- */
  const SKIES = {
    white: {
      label: "순백 하늘",
      en: "a generous pure-white sky taking at least 35% of the frame, no gradient, no clouds, no sun",
      ko: "화면의 35% 이상을 차지하는 넉넉한 순백 하늘, 그라데이션도 구름도 해도 없이",
      short: "a pure-white sky"
    },
    cream: {
      label: "옅은 크림",
      en: "a very faint warm cream sky with no cloud shapes, only the paper warmed a shade",
      ko: "구름 형태 없이 종이를 한 톤만 따뜻하게 데운 아주 옅은 크림 하늘",
      short: "a faint cream sky"
    },
    pale: {
      label: "옅은 하늘색",
      en: "a pale flat sky-blue wash behind the landmarks, still completely even and untextured",
      ko: "랜드마크 뒤로 옅게 깔린 플랫 하늘색, 끝까지 고르고 질감 없이",
      short: "a pale flat sky-blue"
    }
  };

  /* ---------- 영상 움직임 ---------- */
  const MOTIONS = {
    leaves: {
      label: "잎·눈 흔들림",
      note: "카메라 고정, 잎·눈과 연기만",
      en: "the camera holds still while the foliage stirs and a few leaves or petals drift down across the white sky",
      ko: "카메라는 고정, 수관만 흔들리고 잎·꽃잎 몇 장이 흰 하늘을 가로질러 내려옵니다"
    },
    pan: {
      label: "저속 팬",
      note: "화면이 천천히 옆으로",
      en: "the whole poster slides sideways by a few percent, like a camera gliding past a printed board, while the linework stays perfectly rigid",
      ko: "인쇄된 포스터 앞을 카메라가 지나가듯 화면 전체가 몇 퍼센트 옆으로 흐릅니다. 선화는 완전히 고정"
    },
    breathe: {
      label: "미세 호흡",
      note: "아주 느린 줌 인",
      en: "an almost imperceptible slow push-in of two percent while one pedestrian takes a single step",
      ko: "거의 느껴지지 않는 2퍼센트의 느린 푸시인, 행인 하나가 한 걸음 딛는 동안"
    },
    still: {
      label: "정지",
      note: "인쇄물처럼 고정",
      en: "the poster stays completely still, like a print on a wall, with only the faintest paper breath",
      ko: "벽에 걸린 인쇄물처럼 완전히 고정, 아주 미세한 종이의 숨결만"
    }
  };

  /* ---------- 프리셋 ---------- */
  const PRESETS = [
    {
      id: "seoul",
      emoji: "🏯",
      label: "서울 · 궁궐 대로",
      thumb: "poster/seoul.jpg",
      thumbPos: "center 40%",
      caption: "한 도시를, 한 장의 선으로.",
      captions: ["한 도시를, 한 장의 선으로.", "가을은 궁 담장에서 먼저 익는다.", "걷다 보면 도시가 포스터가 된다."],
      scene: {
        en: "the focal landmark dominates one side, two supporting landmarks stagger behind it, all joined on one shared ground and framed by a foreground post",
        ko: "중심 랜드마크가 한쪽을 크게 차지하고, 보조 랜드마크 둘이 뒤로 깊이를 달리해 놓이며, 모두 하나의 공유 지면으로 이어지고 전경 기둥이 화면을 감쌉니다"
      },
      seed: { city: "SEOUL", landmark: "Gyeongbokgung Palace main gate", season: "autumn", palette: "ochre", ground: "avenue", figures: "four", sky: "white", label: "cityTop", motion: "leaves", ratio: "4:5" }
    },
    {
      id: "busan",
      emoji: "🌉",
      label: "부산 · 바다 대로",
      thumb: "poster/busan.jpg",
      thumbPos: "center 40%",
      caption: "바다가 있는 도시는 걷는 것만으로 좋다.",
      captions: ["바다가 있는 도시는 걷는 것만으로 좋다.", "다리 하나가 도시의 등뼈가 된다.", "여름은 해안도로에서 가장 길다."],
      scene: {
        en: "the focal landmark dominates over calm water, two supporting landmarks hold the distance, all joined on one shared ground and framed by a foreground post",
        ko: "중심 랜드마크가 잔잔한 물 위로 크게 자리하고, 보조 랜드마크 둘이 먼 거리를 잡으며, 모두 하나의 공유 지면으로 이어지고 전경 기둥이 화면을 감쌉니다"
      },
      seed: { city: "BUSAN", landmark: "Gwangan Bridge", season: "summer", palette: "coral", ground: "riverside", figures: "couple", sky: "pale", label: "cityTop", motion: "breathe", ratio: "4:5" }
    },
    {
      id: "gyeongju",
      emoji: "🏛️",
      label: "경주 · 천년의 길",
      thumb: "poster/gyeongju.jpg",
      thumbPos: "center 40%",
      caption: "천 년은 아직도 길 위에 있다.",
      captions: ["천 년은 아직도 길 위에 있다.", "돌계단 하나에 시간이 앉아 있다.", "봄이 오면 절집도 들뜬다."],
      scene: {
        en: "the focal temple gate dominates, two supporting landmarks rise behind it, all joined on one shared ground and framed by a foreground post",
        ko: "중심 사찰 대문이 크게 자리하고, 보조 랜드마크 둘이 뒤로 솟으며, 모두 하나의 공유 지면으로 이어지고 전경 기둥이 화면을 감쌉니다"
      },
      seed: { city: "GYEONGJU", landmark: "Bulguksa temple gate and stone stairway", season: "spring", palette: "sage", ground: "alley", figures: "four", sky: "cream", label: "cityTop", motion: "leaves", ratio: "4:5" }
    },
    {
      id: "jeonju",
      emoji: "🏘️",
      label: "전주 · 한옥 골목",
      thumb: "poster/jeonju.jpg",
      thumbPos: "center 40%",
      caption: "기와지붕이 겹치면 골목이 깊어진다.",
      captions: ["기와지붕이 겹치면 골목이 깊어진다.", "한옥의 처마가 길을 대신 덮는다.", "돌담을 따라 걷는 오후."],
      scene: {
        en: "the focal shrine gate dominates, hanok eaves step down the alley and a pavilion sits on the hill behind, all joined on one shared ground and framed by a foreground post",
        ko: "중심 사당 대문이 크게 자리하고, 한옥 처마가 골목을 따라 이어지며 뒤 언덕에 누각이 앉습니다. 모두 하나의 공유 지면으로 이어지고 전경 기둥이 화면을 감쌉니다"
      },
      seed: { city: "JEONJU", landmark: "Gyeonggijeon shrine gate", season: "autumn", palette: "ochre", ground: "alley", figures: "couple", sky: "white", label: "cityTop", motion: "pan", ratio: "4:5" }
    },
    {
      id: "jeju",
      emoji: "🌋",
      label: "제주 · 돌담 해안길",
      thumb: "poster/jeju.jpg",
      thumbPos: "center 40%",
      caption: "돌담은 바람이 만든 글씨다.",
      captions: ["돌담은 바람이 만든 글씨다.", "섬의 길은 바다를 따라 휜다.", "노란 꽃이 돌담을 이긴다."],
      scene: {
        en: "the focal tuff cone dominates across the water, two supporting landmarks hold the foreground and distance, all joined on one shared ground and framed by a foreground post",
        ko: "중심 화산 봉우리가 바다 건너 크게 자리하고, 보조 랜드마크 둘이 앞과 먼 거리를 잡으며, 모두 하나의 공유 지면으로 이어지고 전경 기둥이 화면을 감쌉니다"
      },
      seed: { city: "JEJU", landmark: "Seongsan Ilchulbong tuff cone", season: "summer", palette: "coral", ground: "riverside", figures: "four", sky: "pale", label: "cityTop", motion: "leaves", ratio: "4:5" }
    },
    {
      id: "gangneung",
      emoji: "🌲",
      label: "강릉 · 소나무 호수길",
      thumb: "poster/gangneung.jpg",
      thumbPos: "center 40%",
      caption: "겨울 호수는 조용히 도시를 품는다.",
      captions: ["겨울 호수는 조용히 도시를 품는다.", "소나무 길은 계절을 모른다.", "눈 앉은 기와가 제일 예쁘다."],
      scene: {
        en: "the focal pavilion sits above its lake in the middle distance, two supporting landmarks hold the left and right, all joined on one shared ground and framed by a foreground post",
        ko: "중심 누각이 중간 거리 호수 위에 앉고, 보조 랜드마크 둘이 좌우를 잡으며, 모두 하나의 공유 지면으로 이어지고 전경 기둥이 화면을 감쌉니다"
      },
      seed: { city: "GANGNEUNG", landmark: "Gyeongpodae pavilion", season: "winter", palette: "indigo", ground: "avenue", figures: "family", sky: "white", label: "cityTop", motion: "still", ratio: "4:5" }
    },
    {
      /* 판화 변형 — 같은 탭 안의 white-line 목판화 카드.
         engrave: true 이면 아래 ENGR 빌더가 4종 프롬프트를 대신 씁니다. */
      id: "suwon",
      emoji: "🏯",
      label: "수원 · 성곽 판화",
      thumb: "poster/suwon.jpg",
      thumbPos: "center 45%",
      caption: "성을 돌면 도시가 한 장이 된다.",
      captions: ["성을 돌면 도시가 한 장이 된다.", "돌담 하나에 시간이 새겨져 있다.", "판화처럼 남는 오후."],
      engrave: true,
      scene: {
        en: "the focal stone gate and long fortress wall dominate, two supporting landmarks rise behind on the hill, all joined on one shared ground and framed by a foreground post",
        ko: "중심 돌 대문과 긴 성곽이 크게 자리하고, 보조 랜드마크 둘이 뒤 언덕으로 솟으며, 모두 하나의 공유 지면으로 이어지고 전경 기둥이 화면을 감쌉니다"
      },
      seed: { city: "SUWON", landmark: "Paldalmun gate and the stone fortress wall of Hwaseong", season: "autumn", palette: "pine", ground: "fortress", figures: "four", sky: "white", label: "cityTop", motion: "leaves", ratio: "4:5" }
    },
    {
      /* 펜화 변형 — 버건디 잉크 한 색의 가는 펜선과 판화식 해칭.
         pen: "line" 이면 아래 PEN 빌더가 4종 프롬프트를 대신 씁니다. */
      id: "kyoto",
      emoji: "🖋️",
      label: "교토 · 펜화 골목",
      thumb: "poster/kyoto.jpg",
      thumbPos: "center 45%",
      caption: "골목 하나에 도시의 표정이 남는다.",
      captions: ["골목 하나에 도시의 표정이 남는다.", "걷는 사람이 도시의 색이 된다.", "한 잉크로 그린 겨울 오후."],
      pen: "line",
      scene: {
        en: "a dark timber machiya shopfront with a noren curtain on the left, a small shrine gate across the middle distance, stone paving leading to the bottom edge",
        ko: "왼쪽의 검은 목조 마치야 점포와 노렌, 중간 거리 너머의 작은 도리이, 아래 가장자리까지 이어지는 돌바닥"
      },
      seed: { city: "KYOTO", landmark: "a timber machiya shopfront with a noren curtain and a shrine gate beyond", season: "winter", palette: "indigo", ground: "alley", figures: "four", sky: "white", label: "cityTop", motion: "leaves", ratio: "4:5" }
    },
    {
      /* 어반 스케치 변형 — 검은 펜선 위 투명 수채 한두 번.
         pen: "wash" 이면 아래 PEN 빌더가 4종 프롬프트를 대신 씁니다. */
      id: "tokyo",
      emoji: "🎄",
      label: "도쿄 · 어반 스케치",
      thumb: "poster/tokyo.jpg",
      thumbPos: "center 45%",
      caption: "겨울 거리는 불빛으로 길을 남긴다.",
      captions: ["겨울 거리는 불빛으로 길을 남긴다.", "걷던 길이 그림으로 남는다.", "사람 사이로 도시가 흐른다."],
      pen: "wash",
      scene: {
        en: "a shopping street in winter dusk, its bare trees wrapped in warm lights, a lit shop window at the left, a tower silhouette at the end of the street",
        ko: "겨울 저녁의 상가 거리, 따뜻한 전구를 감은 앙상한 가로수, 왼쪽의 밝은 상점 창, 거리 끝의 탑 실루엣"
      },
      seed: { city: "TOKYO", landmark: "a shopping street under winter lights with a tower silhouette at its end", season: "winter", palette: "coral", ground: "avenue", figures: "four", sky: "white", label: "cityTop", motion: "still", ratio: "4:5" }
    },
    {
      /* 사진 × 기하 변형 — 위 절반 실제 사진, 아래 절반 색면 추상.
         duo: true 이면 아래 DUO 빌더가 4종 프롬프트를 대신 씁니다. */
      id: "duo",
      emoji: "🪞",
      label: "사진 × 기하 대조",
      thumb: "poster/duo.jpg",
      thumbPos: "center 42%",
      caption: "같은 자리를 두 번 본다.",
      captions: ["같은 자리를 두 번 본다.", "풍경은 반쯤 기억으로 남는다.", "도시는 사진과 색으로 나뉜다."],
      duo: true,
      scene: {
        en: "the same city view on both halves — a real photograph above, its shapes reduced to soft colour fields below, meeting without a seam",
        ko: "위아래가 같은 도시 풍경 — 위는 실제 사진, 아래는 그 형태를 부드러운 색면으로 줄인 추상, 이음선 없이 맞닿아 있습니다"
      },
      seed: { city: "HALONG", landmark: "limestone karst hills rising from a calm bay with one small boat crossing the water", season: "summer", palette: "coral", ground: "riverside", figures: "none", sky: "pale", label: "none", motion: "still", ratio: "4:5" }
    },
    {
      /* 보태니컬 라인 변형 — 가는 잉크선 + 플랫 채색, 도시의 식물이 화면을 감쌈.
         bota: true 이면 아래 BOTA 빌더가 4종 프롬프트를 대신 씁니다. */
      id: "botanical",
      emoji: "🌱",
      label: "보태니컬 라인",
      thumb: "poster/botanical.jpg",
      thumbPos: "center 42%",
      caption: "도시의 풍경을, 한 장의 식물 도감처럼.",
      captions: ["도시의 풍경을, 한 장의 식물 도감처럼.", "가는 선 하나에 도시가 담긴다.", "잎과 건물이 같은 종이 위에."],
      bota: true,
      scene: {
        en: "the focal landmark in the middle distance, local buildings at their real proportions, and the city's own plants and flowers framing the view from the corners",
        ko: "중간 거리에 중심 랜드마크, 실제 비례 그대로의 지역 건물, 그리고 모서리에서 화면을 감싸는 그 도시의 식물과 꽃"
      },
      seed: { city: "TOKYO", landmark: "Senso-ji temple gate with its five-storey pagoda behind it", season: "spring", palette: "sage", ground: "alley", figures: "couple", sky: "white", label: "cityTop", motion: "leaves", ratio: "4:5" }
    }
  ];

  /* 도시 이름 표기: 라틴 문자는 대문자로 */
  function labelText(city) {
    const s = String(city || "").trim();
    if (!s) return "";
    return /^[\x20-\x7E]+$/.test(s) ? s.toUpperCase() : s;
  }

  /* ---------- 판화 변형 (engrave: true 프리셋 전용) ----------
     펜선 위에 플랫 채색을 얹는 기본 포스터와 달리, 판화 카드는
     짙은 잉크 덩어리를 파고든 흰 선(white-line)으로 깊이를 만듭니다.
     종이는 순백, 강조색은 한 접만. */
  const ENGR = {
    imageEn(ctx) {
      const pal = PALETTES[ctx.get("palette").id];
      const season = SEASONS[ctx.get("season").id];
      const ground = GROUNDS[ctx.get("ground").id];
      const figs = FIGURES[ctx.get("figures").id];
      const ratio = ctx.get("ratio");
      const city = labelText(ctx.text("city"));
      const landmark = ctx.text("landmark").trim() || "the city's best-known landmark";
      const showLabel = ctx.get("label").id === "cityTop" && city;
      const sceneEn = ctx.scene("en");
      const dark = pal.darkEn || "a deep chromatic ink";
      const acc = pal.accEn || "one restrained accent ink";

      if (ctx.brief) {
        return [
          `A collectible white-line wood-engraving city poster of ${city || "the city"}, ${ratio.en} on pure-white paper.`,
          `${H.cap(landmark)} dominant plus two recognisable supporting landmarks, united along ${ground.en}, close low oblique viewpoint with a timber or masonry post cropped at the foreground edge.`,
          `${H.cap(dark)} for the main masses with white incised lines and rhythmic parallel cuts carved through them; ${acc} on a few surfaces and sparse planting; unprinted white sky.`,
          `${H.cap(season.canopyEn)}. ${H.cap(figs.en)}.`,
          showLabel ? `Small uppercase "${city}" at the upper left; no other lettering, logos, signatures or watermarks.` : `No lettering, logos, signatures or watermarks.`
        ].join(" ");
      }

      return [
        `A collectible white-line wood-engraving city poster — a hand-carved relief print pulled on pure-white paper. Not a photograph, not a 3D render, not a digital collage, not a watercolour.`,
        `Subject: the city of ${city || "a city"}. Make ${landmark} dominant, and automatically choose two further landmarks this city is known for, with contrasting architectural forms — a gate, a tower, a bridge, a palace roof, a pavilion.`,
        `Composition: one large focal landmark and two subordinate ones, staggered in depth with varied scale, spacing and gentle overlaps. Unite them through believable ground, foundations and ${ground.en}. Avoid evenly spaced lineups, stacked skyline tiers and collage; keep every silhouette and proportion true to the building it comes from.`,
        `Viewpoint: close and low-oblique, as if standing just inside a locally appropriate covered passage — boldly crop one substantial timber or masonry post along a foreground edge and a small section of roof underside above, so the city is framed without hiding the landmarks. Let the floorboards or paving lead diagonally toward the focal entrance.`,
        `Ink and paper: pure white unprinted paper (#FFFFFF); the sky stays unprinted and takes at least a quarter of the frame. Two inks only — ${dark} for the main masses, and ${acc} kept to selected architectural surfaces, reflected light and sparse planting. The dark ink must remain a colour, never a neutral black, and the accent never covers more than a tenth of the sheet.`,
        `Carving: depth comes from white lines cut through the dark masses — fine white incisions for tile edges and window mullions, rhythmic parallel cuts for roofs and stone courses, and denser ornamental carving on the focal building. Balance tactile printmaking detail with clear silhouettes, quiet shadow areas and broad calm passages of solid ink. No grey mid-tones: a line is either carved white or left in ink.`,
        `Foliage: ${season.canopyEn}. Draw it as carved shapes rather than painted texture, so the accent colour reads as ink sitting on the branches.`,
        `Figures: ${figs.en}.`,
        `Lettering: ${showLabel ? `set the word "${city}" in small uppercase sans-serif at the upper left with restrained letter-spacing and ample white clearance; keep every sign, plaque and shopfront blank.` : `none at all; keep every sign and plaque blank.`}`,
        `Scene direction: ${H.cap(H.stripDot(sceneEn))}.`,
        `Mood: collected and quietly proud — the print a city would sell in its own museum shop, pulled by hand on thick white paper.`,
        `Output: one finished print, ${ratio.en}, high resolution, crisp carved linework, flat matte impression with no paper yellowing.`,
        `Avoid: photography, photorealistic rendering, 3D, yellowed or cream paper, gradients, grey mid-tones, watercolour bleed, dense all-over etching hatching, thin sketchy pen outlines without carved masses, neon or oversaturated colour, stacked skyline tiers, distorted architecture, borders, frames, logos, signatures, watermarks, and any lettering other than the single city name.`
      ].join("\n\n");
    },

    imageKo(ctx) {
      const pal = PALETTES[ctx.get("palette").id];
      const season = SEASONS[ctx.get("season").id];
      const ground = GROUNDS[ctx.get("ground").id];
      const figs = FIGURES[ctx.get("figures").id];
      const ratio = ctx.get("ratio");
      const city = labelText(ctx.text("city"));
      const landmark = ctx.text("landmark").trim() || "그 도시에서 가장 잘 알려진 랜드마크";
      const showLabel = ctx.get("label").id === "cityTop" && city;
      const sceneKo = ctx.scene("ko");
      const dark = pal.darkKo || "짙은 유채색 잉크";
      const acc = pal.accKo || "절제된 강조색 한 가지";

      if (ctx.brief) {
        return [
          `순백 종이에 찍은 화이트 라인 목판화 도시 포스터, ${city || "한 도시"}, ${ratio.ko}.`,
          `${landmark} 중심에 알아볼 만한 보조 랜드마크 둘, ${ground.ko}로 잇고, 전경 가장자리에 기둥을 과감히 잘라 넣은 근거리 낮은 사선 시점.`,
          `주요 덩어리는 ${dark}, 그 위를 파고든 흰 선과 리듬 있는 평행 커팅, ${acc}은 몇몇 면과 성긴 수목에만, 하늘은 인쇄하지 않은 흰 종이.`,
          `${season.canopyKo}. ${figs.ko}.`,
          showLabel ? `좌상단에 작은 대문자 "${city}", 그 외 글자·로고·서명·워터마크 금지.` : `글자·로고·서명·워터마크 금지.`
        ].join(" ");
      }

      return [
        `순백 종이에 손으로 새겨 찍은 화이트 라인 목판화 도시 포스터 — 사진도, 3D 렌더도, 디지털 콜라주도, 수채도 아닙니다.`,
        `주제: ${city || "한 도시"}. ${landmark}${H.josa(landmark, "을", "를")} 중심으로 크게 두고, 그 도시를 대표하는 랜드마크 두 곳을 자동으로 골라 옆에 세웁니다. 형태가 서로 대조되는 것으로 — 대문, 탑, 다리, 궁궐 지붕, 누각.`,
        `구도: 큰 중심 랜드마크 하나와 보조 둘을 깊이를 달리해 배치하고, 크기·간격·겹침을 조금씩 달리합니다. 셋은 믿을 만한 지면과 기단, 그리고 ${ground.ko}로 이어 붙입니다. 같은 간격의 줄 세우기, 층층이 쌓은 스카이라인, 콜라주는 피하고, 각 건물의 실루엣과 비례는 원래 건물 그대로 둡니다.`,
        `시점: 그 지역에 어울리는 지붕 있는 통로 안에서 본 것처럼 가깝고 낮은 사선. 전경 가장자리에 굵은 목재나 석재 기둥 하나를 과감히 잘라 넣고, 위쪽에는 지붕 아래면을 조금만 넣어 도시를 액자처럼 감싸되 랜드마크를 가리지 않습니다. 마루나 포장은 중심 입구를 향해 대각선으로 이끕니다.`,
        `잉크와 종이: 인쇄하지 않은 순백 종이(#FFFFFF). 하늘은 비워 두어 화면의 4분의 1 이상을 차지합니다. 잉크는 두 가지뿐 — 주요 덩어리에 ${dark}, 그리고 몇몇 건축 면과 반사광, 성긴 수목에만 ${acc}. 짙은 잉크는 반드시 색으로 읽혀야 하고 검정으로 죽지 않으며, 강조색은 종이의 10분의 1을 넘지 않습니다.`,
        `조각: 깊이는 짙은 덩어리를 파고든 흰 선에서 나옵니다 — 기와 끝과 창살의 가는 흰 홈, 지붕과 돌 켜의 리듬 있는 평행 커팅, 중심 건물의 촘촘한 장식 조각. 판화의 촉각적 디테일과 또렷한 실루엣, 조용한 그림자, 넓고 고요한 먹면의 균형을 잡습니다. 중간 회색은 없습니다 — 선은 흰색으로 파이거나 잉크로 남거나 둘 중 하나입니다.`,
        `수목: ${season.canopyKo}. 칠한 질감이 아니라 새긴 덩어리로 그려, 강조색이 가지 위에 앉은 잉크로 보이게 합니다.`,
        `인물: ${figs.ko}.`,
        `글자: ${showLabel ? `좌상단에 작은 대문자 "${city}"${H.josa(city, "을", "를")} 자간을 조금 벌려 넣고 주변에 넉넉한 여백을 둡니다. 모든 표지판·현판·간판은 비워 둡니다.` : `전혀 넣지 않습니다. 모든 표지판과 간판을 비워 둡니다.`}`,
        `장면 지시: ${H.stripDot(sceneKo)}.`,
        `분위기: 차분하고 은근히 자랑스러운 — 그 도시 미술관 상점에서 두꺼운 흰 종이에 손으로 찍어 팔 법한 판화.`,
        `출력: 완성된 판화 한 장, ${ratio.ko}, 고해상도, 또렷한 조각선, 누렇게 뜨지 않은 평면 무광 인쇄.`,
        `금지: 사진, 사실적 렌더링, 3D, 누렇게 뜬 종이, 그라데이션, 회색 중간톤, 수채 번짐, 화면 전체를 덮는 판화식 잔해칭, 짙은 덩어리 없이 가는 펜선만 있는 그림, 형광·과채도, 스카이라인 적층, 왜곡된 건축, 테두리·액자, 로고·서명·워터마크, 그리고 도시 이름 한 줄 외의 모든 글자.`
      ].join("\n\n");
    },

    motionEn(ctx) {
      const motion = ctx.get("motion");
      const season = SEASONS[ctx.get("season").id];
      const ratio = ctx.get("ratio");
      const city = labelText(ctx.text("city"));
      const showLabel = ctx.get("label").id === "cityTop" && city;

      if (ctx.brief) {
        return [
          `6-second seamless loop at 24 fps, ${ratio.en}: the same carved print, animated in flat 2D.`,
          motion.id === "pan"
            ? `The whole sheet slides sideways three percent like a camera passing a framed print; the carving stays rigid.`
            : motion.id === "breathe"
              ? (ctx.get("figures").id === "none"
                  ? `An almost imperceptible two percent push-in over the still print.`
                  : `An almost imperceptible two percent push-in while one pedestrian takes a single step.`)
              : motion.id === "still"
                ? `The print holds completely still.`
                : `Locked camera; ${season.driftEn} across the unprinted white sky.`,
          `Ink masses, carved white lines and the white paper never boil or shift. First and last frame identical.`,
          showLabel ? `The only lettering is the city name already printed; no other text, no watermark.` : `No text, no watermark.`
        ].join(" ");
      }

      return [
        `Animate the finished print into a 6-second seamless loop at 24 fps — flat 2D motion laid over a carved relief print, never a 3D camera move and never a morph.`,
        motion.id === "pan"
          ? `Camera: the whole sheet slides sideways by about three percent of the frame width across the loop, perfectly even, like a camera gliding past a framed print on a wall. Nothing inside the print moves except a few leaves.`
          : motion.id === "breathe"
            ? `Camera: an extremely slow push-in of about two percent over the whole loop, with no zoom snap and no drift off centre.`
            : `Camera: completely locked. No pan, no tilt, no zoom, no parallax, no focus change.`,
        motion.id === "still"
          ? `Movement: the print holds completely still, like a sheet of paper in a frame; at most the ink breathes by half a pixel.`
          : `Movement: ${season.canopyEn} — ${season.driftEn} across the unprinted white sky, each turning slowly and leaving the frame without a bounce.${motion.id === "breathe" && ctx.get("figures").id !== "none" ? " One pedestrian takes a single unhurried step." : ""}`,
        `Print behaviour: the carved white lines stay exactly where they are cut, the dark masses keep their edges, and the accent ink never spreads or brightens. No line re-cuts itself, no texture creeps across the paper.`,
        `Paper: the white stays exactly #FFFFFF in every frame, so the print never looks lit, graded or yellowed.`,
        `Loop: the drifting particles and the ground movement are timed to whole numbers inside six seconds; the last frame is identical to the first. No fade, no title card, no sound.`,
        `Guardrails: no 3D, no lighting change, no moving shadows, no speed ramps, no new elements, and no added text${showLabel ? " beyond the single city name already printed" : " of any kind"}.`
      ].filter(Boolean).join("\n\n");
    },

    motionKo(ctx) {
      const motion = ctx.get("motion");
      const season = SEASONS[ctx.get("season").id];
      const ratio = ctx.get("ratio");
      const city = labelText(ctx.text("city"));
      const showLabelKo = ctx.get("label").id === "cityTop" && city;

      if (ctx.brief) {
        return [
          `${ratio.ko}, 6초 무한 반복, 24fps: 같은 판화를 평면 2D로.`,
          motion.id === "pan"
            ? `액자에 걸린 판화 앞을 지나가는 카메라처럼 종이 전체가 3퍼센트 옆으로 흐르고, 조각은 단단히 고정됩니다.`
            : motion.id === "breathe"
              ? (ctx.get("figures").id === "none"
                  ? `거의 느껴지지 않는 2퍼센트 푸시인, 멈춰 있는 판화 위에서.`
                  : `거의 느껴지지 않는 2퍼센트 푸시인, 행인 하나가 한 걸음 딛는 동안.`)
              : motion.id === "still"
                ? `판화가 완전히 멈춰 있습니다.`
                : `카메라 고정, ${season.driftKo}이 인쇄되지 않은 흰 하늘을 가로지릅니다.`,
          `짙은 잉크 면·파인 흰 선·흰 종이는 끓거나 밀리지 않습니다. 첫 프레임과 마지막 프레임 동일.`,
          showLabelKo ? `글자는 이미 찍힌 도시 이름 하나뿐, 그 외 텍스트와 워터마크는 없습니다.` : `글자·워터마크 없음.`
        ].join(" ");
      }

      return [
        `완성된 판화를 6초 무한 반복 영상으로 만듭니다. 24fps, 새겨 찍은 판화 위에 평면 2D 움직임만 얹으며, 3D 카메라 이동도 모핑도 아닙니다.`,
        motion.id === "pan"
          ? `카메라: 루프 전체에서 종이가 화면 폭의 약 3퍼센트만큼 고르게 옆으로 흐릅니다. 벽에 걸린 판화 앞을 카메라가 지나가는 것처럼. 그림 안에서는 잎 몇 장만 따로 움직입니다.`
          : motion.id === "breathe"
            ? `카메라: 루프 전체에서 약 2퍼센트의 아주 느린 푸시인. 줌이 튀지 않고 중심에서 벗어나지도 않습니다.`
            : `카메라: 완전 고정. 팬·틸트·줌·시차 이동·포커스 변화 없음.`,
        motion.id === "still"
          ? `움직임: 액자 속 종이처럼 판화가 완전히 멈춰 있고, 기껏해야 잉크가 반 픽셀 숨 쉬는 정도입니다.`
          : `움직임: ${season.canopyKo} — ${season.driftKo}. 각각 천천히 돌며 튀지 않고 화면 밖으로 나갑니다.${motion.id === "breathe" && ctx.get("figures").id !== "none" ? " 행인 하나가 서두르지 않고 한 걸음 딛습니다." : ""}`,
        `판화의 성질: 파인 흰 선은 새겨진 자리에 그대로 있고 짙은 면은 가장자리를 지킵니다. 강조색 잉크는 번지거나 밝아지지 않습니다. 선이 다시 새겨지거나 종이 위로 질감이 기어오지 않습니다.`,
        `종이: 흰색은 모든 프레임에서 정확히 #FFFFFF — 조명이 비치거나 보정되거나 누렇게 뜬 느낌이 없습니다.`,
        `루프: 떨어지는 것들의 흐름과 지면의 움직임이 6초 안에 정수로 들어가 마지막 프레임이 첫 프레임과 같습니다. 페이드·타이틀 카드·소리는 없습니다.`,
        `가드레일: 3D·조명 변화·그림자 이동·속도 램프·새 요소·추가 글자를 금지합니다. ${showLabelKo ? "이미 찍힌 도시 이름 한 줄 외에는 아무 글자도 넣지 않습니다." : "글자는 아무것도 넣지 않습니다."}`
      ].filter(Boolean).join("\n\n");
    }
  };

  /* ---------- 펜 변형 (pen: "line" | "wash" 프리셋 전용) ----------
     판화 카드가 짙은 덩어리를 흰 선으로 파는 것과 달리, 펜 카드는
     순백 종이 위에 손으로 그린 선화입니다. line 은 버건디 잉크 한 색의
     가는 펜선과 판화식 해칭, wash 는 검은 펜선 위에 투명 수채 한두 번. */
  const PEN_FIGS = {
    four: {
      en: "four adults stand, walk and talk in the foreground with a few smaller pedestrians further down the street",
      ko: "전경에서 서고 걷고 이야기하는 네 사람, 거리 저쪽으로 작은 행인 몇 명"
    },
    couple: {
      en: "two adults walk side by side in the foreground, with a few smaller pedestrians further down the street",
      ko: "전경에서 나란히 걷는 두 사람, 거리 저쪽으로 작은 행인 몇 명"
    },
    family: {
      en: "an adult and a child walk hand in hand in the foreground, with a few smaller pedestrians further down the street",
      ko: "전경에서 손을 잡고 걷는 어른과 아이, 거리 저쪽으로 작은 행인 몇 명"
    },
    none: {
      en: "no people at all — the street belongs to the buildings, the trees and the light",
      ko: "사람 없이 — 거리가 건물과 나무와 빛의 것이 되는"
    }
  };

  const PEN = {
    imageEn(ctx) {
      const p = ctx.preset;
      const wash = p.pen === "wash";
      const season = SEASONS[ctx.get("season").id];
      const ground = GROUNDS[ctx.get("ground").id];
      const figs = PEN_FIGS[ctx.get("figures").id] || PEN_FIGS.four;
      const noPeopleEn = ctx.get("figures").id === "none";
      const ratio = ctx.get("ratio");
      const city = labelText(ctx.text("city"));
      const landmark = ctx.text("landmark").trim() || "the city's best-known landmark";
      const showLabel = ctx.get("label").id === "cityTop" && city;
      const sceneEn = ctx.scene("en");

      const inkLine = wash
        ? "Line: drawn in black fineliner pen with a loose, spontaneous contour — pressure varies, lines run a little unsteady, quick straight hatching only where a shadow is needed, and shapes are left open where the wash will speak. Nothing is ruled and nothing is perfectly parallel."
        : "Line: drawn in one single deep burgundy ink (#7B2233) with an exquisite fine pen — the contour varies in weight with each form, shadows are built from delicate engraving-like hatching and short parallel cuts, and the line stays contemporary and graceful rather than stiff.";
      const colourLine = wash
        ? "Colour: transparent watercolour in one or two quick washes per shape — flat areas that stop short of the drawn outline so white paper breathes between line and colour. Palette kept to cool grey, warm cream, one soft teal and one muted pink; pigment edges dry a shade darker; no blending, no gradients, no photographic shading."
        : "Colour: burgundy ink only. The line carries the whole drawing; solid burgundy appears on a few coats, awnings and small details to make the eye travel, and never covers more than a tenth of the sheet. No second colour, no grey wash, no tint on the paper.";
      const avoidLine = wash
        ? "photography, photorealistic rendering, 3D, dense cross-hatching, gradients, photographic shading, neon or oversaturated colour, digital gloss, identical repeated figures, anime faces, borders, frames, logos, signatures, watermarks, and any lettering other than the single city name"
        : "photography, photorealistic rendering, 3D, beige or aged paper, watercolour washes, gradients, grey mid-tones, heavy black masses, dense all-over hatching, neon colour, anime faces, borders, frames, logos, signatures, watermarks, and any lettering other than the single city name";

      if (ctx.brief) {
        return [
          `An illustrated street poster of ${city || "the city"}, ${ratio.en}, drawn by hand on pure-white paper.`,
          `${H.cap(landmark)} recognisable in the middle distance, framed by local buildings, the street running to the bottom edge.`,
          wash
            ? "Black fineliner pen line with transparent watercolour washes, limited palette, generous untouched white paper."
            : "One single burgundy pen line with fine engraving-like hatching and selective solid burgundy fills, generous untouched white paper.",
          `${H.cap(figs.en)}.`, H.cap(season.canopyEn) + ".",
          showLabel ? `Small uppercase "${city}" at the upper left; no other lettering, logos, signatures or watermarks.` : `No lettering, logos, signatures or watermarks.`
        ].join(" ");
      }

      return [
        `An illustrated street poster of ${city || "a city"} — one continuous everyday street scene drawn entirely by hand on pure-white paper. Not a photograph, not a 3D render, not a collage, not a poster mockup.`,
        `Subject: ${H.cap(landmark)} — recognisable in the middle distance, seen from the street that leads to it. Local buildings frame it on both sides with their real materials, rooflines, shutters, awnings and street furniture; the street and its paving run naturally to the bottom edge of the sheet.`,
        `Composition: eye-level and elegantly asymmetric. Clear foreground, middle ground and background, with the landmark held between buildings rather than floating in an open view. Keep the upper third as generous untouched white paper so the title sits in air, and let the scene begin just below it without a rigid header band.`,
        `${inkLine}`,
        `${colourLine}`,
        noPeopleEn
          ? `People: ${figs.en}.`
          : `People: ${figs.en}. Give each foreground person a distinct, understated contemporary outfit suited to this destination, season and weather — relaxed tailoring, everyday clothing, a few expressive accessories, varied silhouettes, hairstyles, shoes, bags and layers. Locally plausible, never costume or stereotype, no brand logos, no identical outfits. Candid actions: walking with a book, talking outside a shop, carrying a tote, pausing beside a bicycle, looking up at a facade. Natural proportions, subtle expressions, varied gazes, convincing hands — no runway poses, no exaggerated smiles, no anime faces.`,
        `Season: ${season.canopyEn}.`,
        `Ground: ${ground.en}.`,
        `Lettering: ${showLabel ? `set the word "${city}" in small uppercase sans-serif at the upper left, Regular or Medium weight, restrained letter-spacing and ample clearance; the city name stays discreet and subordinate to the drawing. Keep every sign, menu, book cover and package blank.` : `none at all; keep every sign, menu and package blank.`}`,
        `Scene direction: ${H.cap(H.stripDot(sceneEn))}.`,
        `Paper: pure white #FFFFFF edge to edge — no beige, no parchment texture, no artificial aging, no border, no frame, no vignette.`,
        `Mood: understated, observant and quietly stylish — a collectible art print that rewards close looking: a recognisable place, distinctive personal style and small human moments, all held together by luminous white space.`,
        `Output: one finished illustration, ${ratio.en}, high resolution, crisp hand-drawn linework, matte paper finish.`,
        `Avoid: ${avoidLine}.`
      ].filter(Boolean).join("\n\n");
    },

    imageKo(ctx) {
      const p = ctx.preset;
      const wash = p.pen === "wash";
      const season = SEASONS[ctx.get("season").id];
      const ground = GROUNDS[ctx.get("ground").id];
      const figs = PEN_FIGS[ctx.get("figures").id] || PEN_FIGS.four;
      const noPeopleKo = ctx.get("figures").id === "none";
      const ratio = ctx.get("ratio");
      const city = labelText(ctx.text("city"));
      const landmark = ctx.text("landmark").trim() || "그 도시에서 가장 잘 알려진 랜드마크";
      const showLabel = ctx.get("label").id === "cityTop" && city;
      const sceneKo = ctx.scene("ko");

      const inkLine = wash
        ? "선: 검정 피그먼트 펜(피넬라이너)으로 손 가는 대로 그은 선 — 힘이 들쭉날쭉하고 선이 조금 비뚜로 흐르며, 그림자가 필요한 곳에만 짧고 곧은 해칭을 몇 줄, 수채가 채울 자리는 선을 닫지 않고 열어 둡니다. 자로 굿은 선도, 완벽하게 나란한 선도 없습니다."
        : "선: 짙은 버건디 잉크(#7B2233) 한 색의 섬세한 펜선 — 형태마다 선 굵기가 달라지고, 그림자는 판화를 닮은 고운 해칭과 짧은 평행 커팅으로 쌓으며, 선은 경직되지 않고 지금의 것이어야 합니다.";
      const colourLine = wash
        ? "색: 투명 수채를 형태마다 한두 번 빠르게 — 선 안쪽에 머물러 선과 색 사이로 흰 종이가 숨 쉬는 평평한 색면. 팔레트는 차가운 회색, 따뜻한 크림, 부드러운 틸 하나, 은은한 분홍 하나로 줄이고, 물감 가장자리는 마르며 한 톤 진해집니다. 번짐도 그라데이션도 사진식 명암도 없습니다."
        : "색: 버건디 잉크 한 색뿐. 그림 전체를 선이 끌고 가고, 짙은 버건디 면은 코트 몇 벌과 차양·작은 디테일에만 얹어 시선을 움직이며 종이의 10분의 1을 넘지 않습니다. 두 번째 색도, 회색 수채도, 종이에 깔린 색조도 없습니다.";
      const avoidLine = wash
        ? "사진, 사실적 렌더링, 3D, 촘촘한 교차 해칭, 그라데이션, 사진식 명암, 형광·과채도, 디지털 광택, 똑같이 반복된 인물, 아니메 얼굴, 테두리·액자, 로고·서명·워터마크, 그리고 도시 이름 한 줄 외의 모든 글자"
        : "사진, 사실적 렌더링, 3D, 누렇게 뜬 종이, 수채 번짐, 그라데이션, 회색 중간톤, 무거운 검정 덩어리, 화면 전체를 덮는 해칭, 형광색, 아니메 얼굴, 테두리·액자, 로고·서명·워터마크, 그리고 도시 이름 한 줄 외의 모든 글자";

      if (ctx.brief) {
        return [
          `순백 종이 위에 손으로 그린 ${city || "한 도시"}의 거리 그림 포스터, ${ratio.ko}.`,
          `${H.cap(landmark)}${H.josa(landmark, "을", "를")} 중간 거리에 알아볼 수 있게, 양옆 지역 건물이 감싸고 거리가 아래 가장자리까지 이어집니다.`,
          wash
            ? "검정 피그먼트 펜선에 투명 수채를 한두 번, 색 수는 적게, 흰 종이는 넉넉히."
            : "버건디 펜선 한 색에 고운 판화식 해칭, 몇 군데 짙은 버건디 면, 흰 종이는 넉넉히.",
          `${H.cap(figs.ko)}. ${season.canopyKo}.`,
          showLabel ? `좌상단에 작은 대문자 "${city}", 그 외 글자·로고·서명·워터마크 금지.` : `글자·로고·서명·워터마크 금지.`
        ].join(" ");
      }

      return [
        `${city || "어떤 도시"}의 거리 그림 포스터 — 하나로 이어진 한 장면을 순백 종이 위에 처음부터 끝까지 손으로 그린 그림입니다. 사진도, 3D 렌더도, 콜라주도, 포스터 시안도 아닙니다.`,
        `주제: ${H.cap(landmark)}${H.josa(landmark, "을", "를")} 거리 너머 중간 거리에 알아볼 수 있게 둘니다. 양옆의 지역 건물이 실제 재료와 지붕선, 덧문, 차양, 거리 시설로 그것을 감싸고, 길과 포장은 아래 가장자리까지 자연스럽게 이어집니다.`,
        `구도: 사람의 눈높이, 그리고 좌우가 비대칭인 자세 — 전경·중간·배경이 분명하고, 랜드마크는 탁 트인 화면에 띄우지 않고 건물 사이에 끼어 있어야 합니다. 위 3분의 1은 넉넉한 빈 흰 종이로 두어 제목이 공기 속에 앉게 하고, 장면은 그 아래에서 시작해 단단한 머리띠처럼 되는 않은 구성입니다.`,
        inkLine,
        colourLine,
        noPeopleKo
          ? `사람: ${figs.ko}.`
          : `사람: ${figs.ko}. 전경의 각 사람에게 이 도시·계절·날씨에 맞는 절제된 현대 복장을 따로따로 입합니다 — 편안한 테일러링, 일상복, 몇 가지만 눈에 띄는 소품, 다양한 실루엣과 머리·신발·가방·겹침. 지역에 자연스럽게 보이게 하되 콧스춤·삶도 아니고, 브랜드 로고도, 똑같은 옷도 없습니다. 행동은 자연스럽게: 책을 든 채 걷기, 가게 앞에서 이야기하기, 장바구니 메고 가기, 자전거 옆에 잠시 서기, 건물을 올려다보기. 비례는 사실적으로, 표정은 은은하게, 손은 제대로 그리고, 패션쇼 포즈·과장된 웃음·아니메 얼굴은 넣지 않습니다.`,
        `계절: ${season.canopyKo}.`,
        `지면: ${ground.ko}.`,
        `글자: ${showLabel ? `좌상단에 도시 이름 "${city}"${H.josa(city, "을", "를")} 작은 대문자 산세리프, Regular 또는 Medium, 자간을 조금 벌리고 주변을 비웁니다. 도시 이름은 조용하고 그림보다 낮은 목소리로, 표지판·메뉴·책표지·포장은 모두 비워 둡니다.` : `글자를 전혀 넣지 않고, 모든 표지판·메뉴·포장을 비워 둡니다.`}`,
        `장면 지시: ${H.stripDot(sceneKo)}.`,
        `종이: 가장자리까지 순백 #FFFFFF — 크림지도, 양피지 질감도, 인위적인 세월도, 테두리·액자·비네팅도 없습니다.`,
        `분위기: 은근하고 관찰자적이며 조용히 멋스러운 — 가까이 보면 볼수록 좋아지는 소장용 아트 프린트. 알아볼 수 있는 장소, 각자의 스타일, 작은 인간의 순간이 밝은 여백으로 하나가 됩니다.`,
        `출력: 완성된 일러스트 한 장, ${ratio.ko}, 고해상도, 또렷한 손그림 선, 무광 종이 마감.`,
        `금지: ${avoidLine}.`
      ].filter(Boolean).join("\n\n");
    },

    motionEn(ctx) {
      const p = ctx.preset;
      const motion = ctx.get("motion");
      const season = SEASONS[ctx.get("season").id];
      const ratio = ctx.get("ratio");
      const city = labelText(ctx.text("city"));
      const showLabel = ctx.get("label").id === "cityTop" && city;
      const wash = p.pen === "wash";

      if (ctx.brief) {
        return [
          `6-second seamless loop, 24 fps, ${ratio.en}: the same hand-drawn street poster animated in flat 2D.`,
          motion.id === "pan"
            ? `The whole sheet slides sideways three percent like a camera passing a framed print; the drawing stays rigid.`
            : motion.id === "breathe"
              ? (ctx.get("figures").id === "none"
                  ? `An almost imperceptible two percent push-in over the still street.`
                  : `An almost imperceptible two percent push-in while one pedestrian takes a single step.`)
              : motion.id === "still"
                ? `The drawing holds completely still.`
                : `Locked camera; ${season.driftEn} across the white sky.`,
          `Line and colour ${wash ? "wash" : "ink"} never boil or shift; first and last frame identical.`,
          showLabel ? `The only lettering is the city name already drawn; no other text, no watermark.` : `No text, no watermark.`
        ].join(" ");
      }

      return [
        `Animate the finished street poster into a 6-second seamless loop at 24 fps — flat 2D motion over a still drawing, never a 3D camera move and never a morph.`,
        motion.id === "pan"
          ? `Camera: the whole sheet slides sideways by about three percent of the frame width across the loop, perfectly even, like a camera gliding past a framed print. Nothing inside the drawing moves except a few leaves.`
          : motion.id === "breathe"
            ? `Camera: an extremely slow push-in of about two percent over the whole loop, with no zoom snap and no drift off centre.`
            : `Camera: completely locked. No pan, no tilt, no zoom, no parallax, no focus change.`,
        motion.id === "still"
          ? `Movement: the drawing holds completely still, like a print in a frame; at most the line breathes by half a pixel.`
          : `Movement: ${season.canopyEn} — ${season.driftEn} across the white sky, each turning slowly and leaving the frame without a bounce.`,
        `Stability: the pen line stays exactly where it was drawn, the ${wash ? "watercolour washes keep their edges and dry darker in the same places" : "burgundy fills keep their edges and their density"}, and the paper stays pure #FFFFFF in every frame.`,
        `Loop: the particle drift is timed to whole numbers inside six seconds; the last frame is identical to the first. No fade, no title card, no sound, no speed ramp, no new elements.`,
        `Guardrails: no 3D, no lighting change, no moving shadows, and no added text${showLabel ? " beyond the single city name already drawn" : " of any kind"}.`
      ].filter(Boolean).join("\n\n");
    },

    motionKo(ctx) {
      const p = ctx.preset;
      const motion = ctx.get("motion");
      const season = SEASONS[ctx.get("season").id];
      const ratio = ctx.get("ratio");
      const city = labelText(ctx.text("city"));
      const showLabel = ctx.get("label").id === "cityTop" && city;
      const wash = p.pen === "wash";

      if (ctx.brief) {
        return [
          `${ratio.ko}, 6초 무한 반복, 24fps: 같은 손그림 거리 포스터를 평면 2D로.`,
          motion.id === "pan"
            ? `액자에 걸린 그림 앞을 지나가는 카메라처럼 종이 전체가 3퍼센트 옆으로 흐르고, 그림은 단단히 고정됩니다.`
            : motion.id === "breathe"
              ? (ctx.get("figures").id === "none"
                  ? `거의 느껴지지 않는 2퍼센트 푸시인, 멈춰 있는 거리 위에서.`
                  : `거의 느껴지지 않는 2퍼센트 푸시인, 행인 하나가 한 걸음 딛는 동안.`)
              : motion.id === "still"
                ? `그림이 완전히 멈춰 있습니다.`
                : `카메라 고정, ${season.driftKo}이 흰 하늘을 가로지릅니다.`,
          `선과 ${wash ? "수채" : "잉크"}는 끓거나 밀리지 않습니다. 첫 프레임과 마지막 프레임 동일.`,
          showLabel ? `글자는 이미 그린 도시 이름 하나뿐, 그 외 텍스트와 워터마크는 없습니다.` : `글자·워터마크 없음.`
        ].join(" ");
      }

      return [
        `완성된 거리 포스터를 6초 무한 반복 영상으로 만듭니다. 24fps, 멈춰 있는 그림 위에 평면 2D 움직임만 얹으며 3D 카메라 이동도 모핑도 아닙니다.`,
        motion.id === "pan"
          ? `카메라: 루프 전체에서 종이가 화면 폭의 약 3퍼센트만큼 고르게 옆으로 흐릅니다. 액자에 걸린 그림 앞을 지나가는 카메라처럼. 그림 안에서는 잎 몇 장만 따로 움직입니다.`
          : motion.id === "breathe"
            ? `카메라: 루프 전체에서 약 2퍼센트의 아주 느린 푸시인. 줌이 튀지 않고 중심에서 벗어나지도 않습니다.`
            : `카메라: 완전 고정. 팬·틸트·줌·시차 이동·포커스 변화 없음.`,
        motion.id === "still"
          ? `움직임: 액자 속 그림처럼 완전히 멈춰 있고, 기껏해야 선이 반 픽셀 숨 쉬는 정도입니다.`
          : `움직임: ${season.canopyKo} — ${season.driftKo}. 각각 천천히 돌며 튀지 않고 화면 밖으로 나갑니다.`,
        `고정: 펜선은 그은 자리에 그대로 있고, ${wash ? "수채 색면은 가장자리를 지키고 마르며 진해진 자리가 변하지 않으며" : "버건디 색면은 가장자리와 농도를 지키며"}, 종이는 모든 프레임에서 정확히 #FFFFFF입니다.`,
        `루프: 입자의 흐름이 6초 안에 정수로 들어가 마지막 프레임이 첫 프레임과 같습니다. 페이드·타이틀 카드·소리·속도 램프·새 요소는 없습니다.`,
        `가드레일: 3D·조명 변화·그림자 이동 금지, ${showLabel ? "이미 그린 도시 이름 한 줄 외에는 아무 글자도 넣지 않습니다." : "글자는 아무것도 넣지 않습니다."}`
      ].filter(Boolean).join("\n\n");
    }
  };

  /* ---------- 사진 × 기하 변형 (duo: true 프리셋 전용) ----------
     위 절반은 실제 사진, 아래 절반은 같은 장면을 부드러운 색면과 단순한
     기하 형태로 줄인 추상. 이음선도 구분선도 없이 한 장으로 붙고 글자는 없다. */
  const DUO = {
    imageEn(ctx) {
      const season = SEASONS[ctx.get("season").id];
      const ground = GROUNDS[ctx.get("ground").id];
      const figs = PEN_FIGS[ctx.get("figures") ? ctx.get("figures").id : "none"] || PEN_FIGS.none;
      const ratio = ctx.get("ratio");
      const landmark = ctx.text("landmark").trim() || "the city's best-known view";
      const sceneEn = ctx.scene("en");

      if (ctx.brief) {
        return [
          `A two-part city diptych, ${ratio.en}: a real photograph above and the same view reduced to soft flat colour below, one sheet with no seam and no lettering.`,
          `Subject: ${landmark}, reached along ${ground.short}.`,
          `Upper half: a true photograph — natural light, real lens, steady depth of field.`,
          `Lower half: the same silhouettes as broad soft-edged colour fields and simple bands, no outline, no texture, unpainted areas left pure white.`,
          `Season: ${season.short}, carried in the photograph's own light. ${H.cap(figs.en)}.`,
          `No text, no border, no frame.`
        ].join(" ");
      }

      return [
        `A two-part city diptych on one sheet — the upper half a real photograph, the lower half the same view rebuilt as soft flat colour and simple geometry, the halves meeting edge to edge with no gap, no divider and no frame.`,
        `Subject: ${landmark} — the view a visitor would stop for, seen from ${ground.short}.`,
        `Upper half, photograph: a real photographic image, natural light, true perspective, believable depth of field and fine grain, the season's own colour and the real texture of every surface. It is a photograph, not a drawing.`,
        `Lower half, abstraction: the same composition reduced to a few broad, soft-edged colour fields and simple bands — the curve of the skyline, the line of the water or road, one upright mass, one small shape where a boat rested on the water. Edges are airbrushed soft, each field holds a slight internal gradient, and there is no outline, no hatching, no texture and no detail. Where the abstraction has nothing to say, the area stays pure white #FFFFFF.`,
        `Palette: ${season.toneEn}, carried from the photograph into the lower half and kept muted — no colour that is not already in the picture.`,
        `Join: the photograph's main horizontal continues into the abstraction at the same height, so the two halves read as one view rather than two pictures glued together.`,
        `Season: ${season.short} — its light, its colours and its foliage kept exactly as the photograph has them.`,
        `Figures: ${figs.en}.`,
        `Lettering: none at all — no city name, no caption, no date, no logo, no signature and no watermark.`,
        `Scene direction: ${H.cap(H.stripDot(sceneEn))}.`,
        `Mood: quiet and slightly nostalgic — a travel note where an image and its memory sit side by side.`,
        `Output: one finished diptych, ${ratio.en}, high resolution, true photographic grain above and a matte printed flatness below.`,
        `Avoid: any text or lettering, borders, frames, divider lines, drop shadows, torn-paper collage, two unrelated pictures, 3D render, neon or oversaturated colour, painted detail in the lower half, logos, signatures and watermarks.`
      ].join("\n\n");
    },

    imageKo(ctx) {
      const season = SEASONS[ctx.get("season").id];
      const ground = GROUNDS[ctx.get("ground").id];
      const figs = PEN_FIGS[ctx.get("figures") ? ctx.get("figures").id : "none"] || PEN_FIGS.none;
      const ratio = ctx.get("ratio");
      const landmark = ctx.text("landmark").trim() || "그 도시에서 가장 많이 찾는 풍경";
      const sceneKo = ctx.scene("ko");

      if (ctx.brief) {
        return [
          `위아래 두 칸으로 나뉜 도시 대조 그림, ${ratio.ko}. 위는 실제 사진, 아래는 같은 풍경을 부드러운 플랫 색면으로 줄인 추상, 한 장에 이음선도 글자도 없이.`,
          `주제: ${landmark}, ${ground.shortKo}에서 바라본.`,
          `윗절반: 자연광·실제 렌즈·고른 심도의 진짜 사진.`,
          `아랫절반: 같은 실루엣을 넓고 부드러운 가장자리의 색면과 단순한 띠로, 윤곽선도 질감도 없이, 빈 자리는 순백.`,
          `계절: ${season.label}, 사진의 빛에 그대로. ${figs.ko}.`,
          `글자·테두리·액자 없음.`
        ].join(" ");
      }

      return [
        `한 장 위에 위아래로 나뉜 도시 대조 그림 — 위 절반은 실제 사진, 아래 절반은 같은 풍경을 부드러운 플랫 색면과 단순한 기하 형태로 다시 지은 추상, 두 절반은 틈이나 구분선 없이 가장자리를 맞대어 붙습니다.`,
        `주제: ${landmark} — 여행자가 멈춰 서서 보는 그 풍경, ${ground.shortKo}에서 바라본.`,
        `위 절반, 사진: 자연광의 실제 사진입니다. 실제 렌즈의 원근과 믿을 만한 심도, 고운 입자, 계절 본래의 색과 각 표면의 진짜 질감. 그림이 아니라 사진입니다.`,
        `아래 절반, 추상: 같은 구도를 넓고 부드러운 색면 몇 개와 단순한 띠로 줄입니다 — 스카이라인의 곡선, 물이나 길의 선, 세로로 선 덩어리 하나, 배가 머물던 자리의 작은 모양 하나. 가장자리는 에어브러시처럼 부드럽고 색면마다 옅은 그라데이션이 도는 대신 윤곽선도 해칭도 질감도 세부도 없습니다. 추상이 할 말이 없는 자리는 순백 #FFFFFF로 비워 둡니다.`,
        `색: ${season.toneKo}. 사진에서 그대로 옮겨 아래 절반에 절제되게 쓰고, 사진에 없는 색은 넣지 않습니다.`,
        `이음: 사진의 주된 수평선이 같은 높이로 추상까지 이어져, 두 장을 붙인 것이 아니라 한 풍경으로 읽힙니다.`,
        `계절: ${season.label} — 사진이 가진 빛과 색, 나뭇잎을 그대로 두고, 일부러 다른 계절처럼 바꾸지 않습니다.`,
        `인물: ${figs.ko}.`,
        `글자: 전혀 넣지 않습니다 — 도시 이름도, 캡션도, 날짜도, 로고·서명·워터마크도 없습니다.`,
        `장면 지시: ${H.stripDot(sceneKo)}.`,
        `분위기: 조용하고 조금은 그리운 — 이미지와 그 이미지의 기억이 나란히 놓인 여행 노트.`,
        `출력: 완성된 대조 그림 한 장, ${ratio.ko}, 고해상도, 위는 진짜 사진 입자, 아래는 무광 인쇄처럼 평평하게.`,
        `금지: 글자와 레터링 전부, 테두리·액자·구분선·그림자, 찢은 종이 콜라주, 서로 다른 두 장면, 3D 렌더, 형광·과채도, 아래 절반의 그림 같은 묘사, 로고·서명·워터마크.`
      ].join("\n\n");
    },

    motionEn(ctx) {
      const motion = ctx.get("motion");
      const ratio = ctx.get("ratio");
      const line = motion.id === "pan"
        ? "The whole sheet slides sideways by three percent like a camera passing a framed print; both halves stay rigid."
        : motion.id === "breathe"
          ? "An extremely slow push-in of two percent, with nothing inside either half changing shape."
          : motion.id === "still"
            ? "The diptych holds completely still, like a sheet on a wall."
            : "Locked camera; a few leaves drift down through the photograph's air while the abstraction below stays perfectly still.";

      if (ctx.brief) {
        return [
          `6-second seamless loop at 24 fps, ${ratio.en}: the same photo-and-colour diptych held still.`,
          line,
          `Both halves keep their shapes and colours; first and last frame identical. No text, no watermark.`
        ].join(" ");
      }

      return [
        `Animate the diptych into a 6-second seamless loop at 24 fps — flat 2D life over a still picture, never a 3D camera move and never a morph.`,
        `Camera and motion: ${line}`,
        `Stability: the photograph's subjects and the abstraction's colour fields keep their exact edges; nothing re-flows, nothing melts from one half into the other, and the join line never shifts.`,
        `Colour: the photograph's light and the flat fields stay constant — no brightness pulse, no hue shift, no new gradient.`,
        `Loop: last frame identical to the first, restart invisible. No fade, no title card, no logo, no sound, no added text of any kind.`
      ].join("\n\n");
    },

    motionKo(ctx) {
      const motion = ctx.get("motion");
      const ratio = ctx.get("ratio");
      const line = motion.id === "pan"
        ? "액자에 건 그림 앞을 지나가는 카메라처럼 종이 전체가 3퍼센트 옆으로 흐르고, 두 절반의 형태는 단단히 고정됩니다."
        : motion.id === "breathe"
          ? "거의 느껴지지 않는 2퍼센트 푸시인, 두 절반 안에서 형태가 변하는 것은 없습니다."
          : motion.id === "still"
            ? "벽에 걸린 종이처럼 대조 그림이 완전히 멈춰 있습니다."
            : "카메라 고정, 사진 쪽 허공으로 잎 몇 장이 내려오고 아래 추상은 완전히 멈춰 있습니다.";

      if (ctx.brief) {
        return [
          `${ratio.ko}, 6초 무한 반복, 24fps: 같은 사진·색면 대조 그림을 그대로 둔 채.`,
          line,
          `두 절반의 형태와 색이 그대로이고 첫 프레임과 마지막 프레임이 같습니다. 글자·워터마크 없음.`
        ].join(" ");
      }

      return [
        `대조 그림을 6초 무한 반복 영상으로 만듭니다. 24fps, 멈춰 있는 그림 위에 평면 2D 움직임만 얹으며 3D 카메라 이동도 모핑도 아닙니다.`,
        `카메라와 움직임: ${line}`,
        `고정: 사진의 피사체와 추상의 색면은 가장자리를 그대로 지키고, 무엇도 다시 흐르거나 한쪽에서 다른 쪽으로 녹아들지 않으며, 두 절반이 만나는 선이 움직이지 않습니다.`,
        `색: 사진의 빛과 플랫 색면이 일정합니다 — 밝기 맥동도, 색 변화도, 새 그라데이션도 없습니다.`,
        `루프: 마지막 프레임이 첫 프레임과 같고 반복이 보이지 않습니다. 페이드·타이틀 카드·로고·소리·추가 글자는 없습니다.`
      ].join("\n\n");
    }
  };

  /* ---------- 보태니컬 라인 변형 (bota: true 프리셋 전용) ----------
     가는 잉크선 하나에 플랫한 채색을 얹고, 도시의 식물을 앞뒤로
     끌어들인 보태니컬 그림 포스터. 순백 여백과 도시명 한 줄은 그대로. */
  const BOTA = {
    imageEn(ctx) {
      const pal = PALETTES[ctx.get("palette").id];
      const season = SEASONS[ctx.get("season").id];
      const ground = GROUNDS[ctx.get("ground").id];
      const figs = PEN_FIGS[ctx.get("figures") ? ctx.get("figures").id : "four"] || PEN_FIGS.four;
      const ratio = ctx.get("ratio");
      const city = labelText(ctx.text("city"));
      const landmark = ctx.text("landmark").trim() || "the city's best-known view";
      const showLabel = ctx.get("label").id === "cityTop" && city;
      const sceneEn = ctx.scene("en");

      if (ctx.brief) {
        return [
          `A botanical travel illustration of ${city || "the city"}, ${ratio.en}, drawn by hand in fine line and flat colour on pure-white paper.`,
          `${H.cap(landmark)} in the middle distance, the buildings around it true to proportion, local plants and flowers framing the view.`,
          `One fine dark ink contour about 0.4 mm, flat chalky colour inside the shapes, generous untouched white paper.`,
          `${H.cap(season.canopyEn)}, drawn leaf by leaf. ${H.cap(figs.en)}.`,
          showLabel ? `Small uppercase "${city}" at the upper left; no other lettering, logos, signatures or watermarks.` : `No lettering, logos, signatures or watermarks.`
        ].join(" ");
      }

      return [
        `A botanical travel illustration of ${city || "a city"} — one city view drawn entirely by hand in fine line and flat colour on pure-white paper. Not a photograph, not a 3D render, not a collage, not a poster mockup.`,
        `Subject: ${landmark}, seen from ${ground.short}, with the buildings around it kept true to their real proportions, rooflines and materials. Local plants and flowers belong to the picture: stems and leaves enter from the lower corners and one branch reaches down from the top edge, so the view is framed the way a botanical plate frames its subject.`,
        `Line: one fine dark ink contour of even weight, about 0.4 mm, drawn by hand and kept continuous. Small architectural detail — window mullions, roof tiles, railings, stone joints — is drawn as neat ticks and short curves, and shadow is suggested only by a few close parallel lines. Never a thick or sketchy outline.`,
        `Colour: flat, slightly chalky colour laid inside the contours and stopped a hair short of the line, so a thread of white paper shows between line and fill — ${pal.en}. About a third of the drawing is coloured; no gradients, no washes, no shading, no highlight.`,
        `Foliage: ${season.canopyEn}. Draw it leaf by leaf, each leaf a clean outline filled flat with its own shade of green, and let a few leaves overrun the frame edge.`,
        `Composition: eye level and gently asymmetric, the landmark held in the middle distance, foreground planting low across the bottom, the upper third left as bare white paper.`,
        `Figures: ${figs.en}.`,
        `Lettering: ${showLabel ? `only the word "${city}" in small uppercase sans-serif at the upper left, Regular or Medium weight, restrained letter-spacing and ample clearance — discreet, below the drawing's voice. Keep every sign, menu and package blank.` : `none at all; keep every sign, menu and package blank.`}`,
        `Scene direction: ${H.cap(H.stripDot(sceneEn))}.`,
        `Paper: pure white #FFFFFF edge to edge — no cream, no parchment texture, no vignette, no border and no frame.`,
        `Mood: fresh, calm and quietly charming — a hand-drawn botanical guide page about a city, the kind you would frame and keep.`,
        `Output: one finished illustration, ${ratio.en}, high resolution, crisp fine linework, flat matte colour.`,
        `Avoid: photography, photorealistic rendering, 3D, thick or wobbly outlines, watercolour bleed, soft gradients, heavy cross-hatching, dark solid masses, neon or oversaturated colour, crowded composition, distorted architecture, borders, frames, logos, signatures, watermarks, and any lettering other than the single city name.`
      ].join("\n\n");
    },

    imageKo(ctx) {
      const pal = PALETTES[ctx.get("palette").id];
      const season = SEASONS[ctx.get("season").id];
      const ground = GROUNDS[ctx.get("ground").id] || GROUNDS.avenue;
      const figs = PEN_FIGS[ctx.get("figures") ? ctx.get("figures").id : "four"] || PEN_FIGS.four;
      const ratio = ctx.get("ratio");
      const city = labelText(ctx.text("city"));
      const landmark = ctx.text("landmark").trim() || "그 도시에서 가장 많이 찾는 풍경";
      const showLabel = ctx.get("label").id === "cityTop" && city;
      const sceneKo = ctx.scene("ko");

      if (ctx.brief) {
        return [
          `순백 종이 위에 가는 선과 플랫 채색으로 손으로 그린 ${city || "한 도시"}의 보태니컬 그림 포스터, ${ratio.ko}.`,
          `${H.cap(landmark)}${H.josa(landmark, "을", "를")} 중간 거리에, 주변 건물은 실제 비례로, 지역의 식물과 꽃이 화면을 감싸며.`,
          `약 0.4mm의 가는 먹선 하나, 형태 안쪽에 플랫하고 조금 분필 같은 색, 흰 종이는 넉넉히.`,
          `${season.canopyKo}, 잎 하나하나 그대로. ${figs.ko}.`,
          showLabel ? `좌상단에 작은 대문자 "${city}", 그 외 글자·로고·서명·워터마크 금지.` : `글자·로고·서명·워터마크 금지.`
        ].join(" ");
      }

      return [
        `${city || "어떤 도시"}의 보태니컬 그림 포스터 — 순백 종이 위에 가는 선과 플랫 채색으로 처음부터 끝까지 손으로 그린 그림입니다. 사진도, 3D 렌더도, 콜라주도, 포스터 시안도 아닙니다.`,
        `주제: ${landmark}${H.josa(landmark, "을", "를")} ${ground.shortKo}에서 바라본 구도로, 주변 건물은 실제 비례와 지붕선, 재료를 지킵니다. 지역의 식물과 꽃이 그림의 일부가 됩니다 — 아래 두 모서리에서 줄기와 잎이 들어오고 위 가장자리에서 가지 하나가 내려와, 식물 도감이 주제를 감싸듯 풍경을 감쌉니다.`,
        `선: 굵기가 거의 변하지 않는 약 0.4mm의 가는 먹선 하나를 손으로 이어 그립니다. 창살·기와·난간·돌 이음선 같은 작은 건축 디테일은 가지런한 짧은 선과 작은 곡선으로, 그림자는 가까운 평행선 몇 줄로만 냅니다. 두껍거나 스케치처럼 거친 외곽선은 없습니다.`,
        `색: 형태 안쪽에 플랫하고 조금 분필 같은 색을 채우되 선에 닿기 직전에서 멈춰, 선과 색 사이로 흰 종이가 실오라기처럼 비칩니다 — ${pal.ko}. 그림의 3분의 1 정도만 칠하고, 그라데이션도 수채 번짐도 명암도 하이라이트도 없습니다.`,
        `식물: ${season.canopyKo}. 잎 하나하나를 깨끗한 윤곽과 제 색의 플랫 채색으로 그리고, 잎 몇 장은 화면 가장자리를 넘어가게 둡니다.`,
        `구도: 눈높이의 완만한 비대칭, 랜드마크는 중간 거리에, 전경의 식물은 아래쪽에 낮게, 위 3분의 1은 빈 흰 종이로.`,
        `인물: ${figs.ko}.`,
        `글자: ${showLabel ? `좌상단에 도시 이름 "${city}"${H.josa(city, "을", "를")} 작은 대문자 산세리프, Regular 또는 Medium, 자간을 조금 벌려 주변을 비우고 넣습니다. 그림보다 낮은 목소리로, 표지판·메뉴·포장은 모두 비워 둡니다.` : `글자를 전혀 넣지 않고, 모든 표지판·메뉴·포장을 비워 둡니다.`}`,
        `장면 지시: ${H.stripDot(sceneKo)}.`,
        `종이: 가장자리까지 순백 #FFFFFF — 크림지도, 양피지 질감도, 비네팅도, 테두리·액자도 없습니다.`,
        `분위기: 산뜻하고 차분하며 은근히 매력적인 — 도시를 다룬 보태니컬 도감 한 장, 액자에 넣어 두고 싶은 그림.`,
        `출력: 완성된 일러스트 한 장, ${ratio.ko}, 고해상도, 또렷한 가는 선, 플랫 무광 채색.`,
        `금지: 사진, 사실적 렌더링, 3D, 두껍거나 흔들리는 외곽선, 수채 번짐, 부드러운 그라데이션, 진한 교차 해칭, 검은 덩어리, 형광·과채도, 빽빽한 구성, 왜곡된 건축, 테두리·액자, 로고·서명·워터마크, 그리고 도시 이름 한 줄 외의 모든 글자.`
      ].join("\n\n");
    },

    motionEn(ctx) {
      const motion = ctx.get("motion");
      const season = SEASONS[ctx.get("season").id];
      const ratio = ctx.get("ratio");
      const city = labelText(ctx.text("city"));
      const showLabel = ctx.get("label").id === "cityTop" && city;
      const line = motion.id === "pan"
        ? "The whole sheet glides sideways by three percent, like a camera passing a framed botanical plate; the drawing stays rigid."
        : motion.id === "breathe"
          ? "An almost imperceptible push-in of two percent over the still illustration."
          : motion.id === "still"
            ? "The illustration holds completely still."
            : `Locked camera; the drawn leaves stir as one slow wave and ${season.driftEn}.`;

      if (ctx.brief) {
        return [
          `6-second seamless loop at 24 fps, ${ratio.en}: the same botanical line illustration animated in flat 2D.`,
          line,
          `Line and flat colour never boil or shift; the white paper stays pure. First and last frame identical.`,
          showLabel ? `The only lettering is the city name already drawn; no other text, no watermark.` : `No text, no watermark.`
        ].join(" ");
      }

      return [
        `Animate the finished illustration into a 6-second seamless loop at 24 fps — flat 2D motion over a still drawing, never a 3D camera move and never a morph.`,
        `Camera and motion: ${line}`,
        `Stability: the fine contour and the flat colour fields keep their exact edges; no line redraws itself, no colour creeps past its outline, and the white paper stays exactly #FFFFFF in every frame.`,
        `Loop: last frame identical to the first, restart invisible. No fade, no title card, no logo, no sound, no added elements.`,
        `Guardrails: no 3D, no lighting change, no moving shadows and no added text${showLabel ? " beyond the single city name already drawn" : " of any kind"}.`
      ].join("\n\n");
    },

    motionKo(ctx) {
      const motion = ctx.get("motion");
      const season = SEASONS[ctx.get("season").id];
      const ratio = ctx.get("ratio");
      const city = labelText(ctx.text("city"));
      const showLabel = ctx.get("label").id === "cityTop" && city;
      const line = motion.id === "pan"
        ? "액자에 건 식물 도감 앞을 지나가는 카메라처럼 종이 전체가 3퍼센트 옆으로 흐르고, 그림은 단단히 고정됩니다."
        : motion.id === "breathe"
          ? "멈춰 있는 그림 위로 거의 느껴지지 않는 2퍼센트 푸시인."
          : motion.id === "still"
            ? "그림이 완전히 멈춰 있습니다."
            : `카메라 고정, 그린 잎들이 한 번의 느린 파동으로 흔들리고 ${season.driftKo}.`;

      if (ctx.brief) {
        return [
          `${ratio.ko}, 6초 무한 반복, 24fps: 같은 보태니컬 라인 그림을 평면 2D로.`,
          line,
          `가는 선과 플랫 채색은 끓거나 밀리지 않고 흰 종이는 순백 그대로. 첫 프레임과 마지막 프레임 동일.`,
          showLabel ? `글자는 이미 그린 도시 이름 하나뿐, 그 외 텍스트와 워터마크는 없습니다.` : `글자·워터마크 없음.`
        ].join(" ");
      }

      return [
        `완성된 그림을 6초 무한 반복 영상으로 만듭니다. 24fps, 멈춰 있는 그림 위에 평면 2D 움직임만 얹으며 3D 카메라 이동도 모핑도 아닙니다.`,
        `카메라와 움직임: ${line}`,
        `고정: 가는 윤곽선과 플랫 색면은 가장자리를 그대로 지킵니다. 선이 다시 그려지거나 색이 윤곽 밖으로 기어나오지 않고, 흰 종이는 모든 프레임에서 정확히 #FFFFFF입니다.`,
        `루프: 마지막 프레임이 첫 프레임과 같고 반복이 보이지 않습니다. 페이드·타이틀 카드·로고·소리·새 요소는 없습니다.`,
        `가드레일: 3D·조명 변화·그림자 이동 금지, ${showLabel ? "이미 그린 도시 이름 한 줄 외에는 아무 글자도 넣지 않습니다." : "글자는 아무것도 넣지 않습니다."}`
      ].join("\n\n");
    }
  };

  MPS.register({
    id: "poster",
    order: 7,
    name: "POSTER",
    engName: "POSTER",
    tab: "도시 포스터",
    tabSub: "펜 선화 · 플랫 채색",
    accent: "#3f5d93",
    accentSoft: "#e6eaf4",
    ink: "#241f19",
    tagline: "한 도시를, 한 장의 선으로",
    summary:
      "순백 종이 위에 짙은 남색 펜선으로 그린 도시 포스터. 랜드마크 셋을 하나의 가로수 대로로 이어 붙이고, 그 도시에서 가져온 플랫 컬러를 아껴 얹습니다. 하늘은 종이 그대로 비우고, 도시 이름만 좌상단에 작은 대문자로. 영상은 잎이 흔들리는 6초 루프. 변형 카드까지 함께 — '수원 · 성곽 판화'는 화이트 라인 목판화로, '교토 · 펜화 골목'은 버건디 잉크 한 색의 가는 펜선과 판화식 해칭으로, '도쿄 · 어반 스케치'는 검은 펜선 위에 투명 수채를 한두 번 얹어 순백 여백과 함께 그립니다. 그리고 '사진 × 기하 대조'는 위 절반이 실제 사진, 아래 절반이 같은 장면을 부드러운 색면으로 줄인 추상이고(글자 없음), '보태니컬 라인'은 가는 먹선 하나에 플랫 채색을 얹고 도시의 식물이 화면을 감싸는 그림 포스터입니다.",
    hero: { src: "poster/seoul.jpg", alt: "경복궁과 남산서울타워를 한 대로로 이은 서울 펜 드로잉 포스터", pos: "center 40%" },
    facts: [
      { k: "종이", v: "순백 #FFFFFF", d: "하늘 여백 35% 이상" },
      { k: "선", v: "남색 펜 0.4~0.8px", d: "판화 · 펜화 · 수채 · 보태니컬 변형" },
      { k: "색", v: "플랫 2~3색", d: "면적 25~35% · 번짐 없음" },
      { k: "글자", v: "도시명 1줄", d: "좌상단 · 대문자 산세리프" }
    ],
    dna: [
      { tag: "01 · 종이", title: "순백, 그림자 없이", swatch: "#FFFFFF",
        body: "바탕은 크림이 섞이지 않은 순백입니다. 하늘은 화면의 3분의 1 이상을 아무것도 없이 비우고, 어디에도 종이 질감이나 비네팅, 바닥 그림자를 넣지 않습니다. 이 여백이 선화를 포스터처럼 만듭니다. 예외는 '사진 × 기하 대조' 카드 하나뿐 — 위 절반은 실제 사진이 차지하고, 아래 절반의 빈 자리와 나머지 모든 카드는 순백 그대로입니다.",
        spec: "배경 #FFFFFF · 하늘 여백 35% 이상 · 질감 0 · 그림자 0 · 사진은 '사진 × 기하' 위 절반만" },
      { tag: "02 · 선", title: "펜선 하나, 세 가지 결", swatch: "#334C7A",
        body: "기본 카드의 모든 형태는 0.4~0.8px의 짙은 남색 펜선 하나로 그립니다. 선 굵기는 거의 변하지 않고, 기와의 물결·창살·난간·돌 이음선은 같은 치수로 반복해 그립니다. 넓은 면의 해칭은 피하고, 명암은 선의 밀도로만 냅니다. 변형 카드는 선의 결이 다릅니다 — '성곽 판화'는 짙은 잉크 덩어리를 파고든 흰 선, '펜화 골목'은 버건디 한 색의 가는 펜선과 고운 판화식 해칭, '어반 스케치'는 검정 피그먼트 펜의 느슨한 외곽선, '보태니컬 라인'은 약 0.4mm의 가는 먹선 하나로 잎 하나까지 또렷한 윤곽을 긋습니다.",
        spec: "기본 남색 #334C7A · 변형 = 판화(흰 선) / 펜화(버건디) / 스케치(검정 펜) / 보태니컬(가는 먹선)" },
      { tag: "03 · 구도", title: "랜드마크 셋, 한 줄 대로", swatch: "#5C7D74",
        body: "중심 랜드마크 하나를 크게 두고, 도시에서 알아볼 만한 두 곳을 자동으로 골라 옆에 세웁니다. 셋은 하나의 대로와 공유 지면으로 이어지고, 높이·간격·겹침을 조금씩 달리해 리듬을 만듭니다. 하늘에 스카이라인을 층층이 쌓지 않습니다.",
        spec: "중심 1 + 보조 2 · 공유 지면 1 · 스카이라인 적층 금지" },
      { tag: "04 · 시점", title: "눈높이의 비대칭", swatch: "#B0722F",
        body: "시점은 사람의 눈높이, 구도는 좌우 비대칭입니다. 중심 랜드마크는 한쪽으로 치우쳐 크게 앉고, 곡선 정원길 하나가 시선을 중심 입구로 끌고 갑니다. 원근은 살짝 눌러 평면에 가깝게 하되, 건물은 믿을 만하게 남깁니다.",
        spec: "눈높이 · 좌우 비대칭 · 곡선 유도선 1개 · 원근 완만하게" },
      { tag: "05 · 채색", title: "목적지에서 온 플랫 컬러", swatch: "#C9642F",
        body: "색은 물감이 아니라 인쇄 잉크처럼 플랫합니다. 그 도시에서 연상되는 두세 색만, 면적의 4분의 1에서 3분의 1 정도에 얹습니다. 그라데이션도 번짐도 없고, 색과 색 사이는 선으로 끊니다. 변형 카드는 색의 방식이 다릅니다 — '성곽 판화'는 짙은 잉크 하나에 강조색 한 접, '펜화 골목'은 버건디 한 색(면적 10분의 1 이하), '어반 스케치'는 투명 수채를 형태마다 한두 번 얇게 펴서 선과 색 사이로 흰 종이가 숨 쉬게 하고, '보태니컬 라인'은 선 안쪽에 분필 같은 플랫 색을 선에 닿기 직전에서 멈춰 칠합니다. '사진 × 기하'는 색을 새로 고르지 않고 사진에서 옮겨 온 색만 씁니다.",
        spec: "기본 플랫 2~3색 · 변형 = 판화 2잉크 / 펜화 1잉크 / 스케치 수채 3~4색 / 보태니컬 플랫 / 사진×기하 = 사진의 색" },
      { tag: "06 · 식생", title: "장식적인 보태니컬", swatch: "#6F9B6A",
        body: "나무는 사실적 묘사가 아니라 장식적인 도형입니다. 잎은 동그라미·타원·작은 다발의 반복으로, 관목은 물결 모양 덩어리로 그립니다. 계절에 따라 벚꽃·여름잎·단풍·눈 앉은 가지만 바뀝니다.",
        spec: "잎 = 도형 반복 · 관목 = 덩어리 · 계절색 1색" },
      { tag: "07 · 글자", title: "도시명 한 줄, 그뿐", swatch: "#3F5D93",
        body: "글자는 오직 도시 이름 하나. 좌상단에 작게, 대문자 산세리프, 자간을 조금 벌리고 주변에 넉넉한 여백을 둡니다. 그 밖의 표지판·간판·설명 글자는 비워 두고, 로고·테두리·서명·날짜·@계정명은 넣지 않습니다.",
        spec: "도시명 1줄 좌상단 · 작은 대문자 산세리프 · 그 외 글자 0" },
      { tag: "08 · 금기", title: "사진도, 스카이라인 적층도 없다", swatch: "#A9483C",
        body: "사진, 3D, 두꺼운 외곽선, 과한 해칭, 형광색, 지나치게 선명한 디지털 광택은 금지입니다. 사진이 허용되는 자리는 '사진 × 기하 대조' 카드의 위 절반 하나뿐이고, 그 아래 추상은 윤곽선도 질감도 없이 색면만 남깁니다. 수채 번짐은 '어반 스케치' 카드에서만 한두 번의 색면으로 허용하고, 다른 카드에서는 금지입니다. 랜드마크를 위로 층층이 쌓아 올리는 스카이라인 구성도 이 포스터의 언어가 아닙니다.",
        spec: "사진 = 사진×기하 위 절반만 · 3D·두꺼운 선 0 · 스카이라인 적층 0 · 수채 = 스케치 카드만" }
    ],

    controls: [
      { key: "scene", type: "text", label: "장면 직접 입력", placeholder: "예: 비 갠 오후, 대로 끝에서 시청사가 보인다",
        hint: "비우면 위에서 고른 프리셋의 장면을 씁니다" },
      { key: "city", type: "text", label: "도시 이름 (그림에 들어갑니다)", placeholder: "예: SEOUL",
        hint: "영문 대문자를 권합니다. 비우면 글자를 넣지 않습니다" },
      { key: "landmark", type: "text", label: "중심 랜드마크", placeholder: "예: Gyeongbokgung Palace main gate",
        hint: "영문 표기를 권합니다. 나머지 두 곳은 도시에 맞춰 자동으로 고릅니다" },
      { key: "season", type: "chips", label: "계절", options: Object.entries(SEASONS).map(([id, v]) => ({ id, label: v.label, hex: v.hex })) },
      { key: "palette", type: "swatch", label: "플랫 팔레트", options: Object.entries(PALETTES).map(([id, v]) => ({ id, label: v.label, hex: v.hex })), hideIn: ["kyoto", "tokyo", "duo"] },
      { key: "ground", type: "chips", label: "지면", options: Object.entries(GROUNDS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "figures", type: "chips", label: "행인", options: Object.entries(FIGURES).map(([id, v]) => ({ id, label: v.label })) },
      { key: "sky", type: "chips", label: "하늘", options: Object.entries(SKIES).map(([id, v]) => ({ id, label: v.label })), hideIn: ["kyoto", "tokyo", "duo", "botanical"] },
      { key: "label", type: "chips", label: "글자",
        hideIn: ["duo"],
        options: [
          { id: "cityTop", label: "도시명 좌상단" },
          { id: "none", label: "글자 없이" }
        ] },
      { key: "motion", type: "chips", label: "영상 움직임", options: Object.entries(MOTIONS).map(([id, v]) => ({ id, ...v })) },
      { key: "ratio", type: "chips", label: "화면 비율", options: MPS.RATIOS }
    ],

    defaults: {
      city: "SEOUL",
      landmark: "Gyeongbokgung Palace main gate",
      season: "autumn",
      palette: "ochre",
      ground: "avenue",
      figures: "four",
      sky: "white",
      label: "cityTop",
      motion: "leaves",
      ratio: "4:5"
    },

    presets: PRESETS,

    samples: [
      { file: "poster/seoul.jpg", title: "서울 · 궁궐 대로", caption: "한 도시를, 한 장의 선으로.", pos: "center 40%",
        preset: "seoul", seed: { city: "SEOUL", landmark: "Gyeongbokgung Palace main gate", season: "autumn", palette: "ochre", ground: "avenue", figures: "four", sky: "white", label: "cityTop", motion: "leaves", ratio: "4:5" } },
      { file: "poster/busan.jpg", title: "부산 · 바다 대로", caption: "바다가 있는 도시는 걷는 것만으로 좋다.", pos: "center 40%",
        preset: "busan", seed: { city: "BUSAN", landmark: "Gwangan Bridge", season: "summer", palette: "coral", ground: "riverside", figures: "couple", sky: "pale", label: "cityTop", motion: "breathe", ratio: "4:5" } },
      { file: "poster/gyeongju.jpg", title: "경주 · 천년의 길", caption: "천 년은 아직도 길 위에 있다.", pos: "center 40%",
        preset: "gyeongju", seed: { city: "GYEONGJU", landmark: "Bulguksa temple gate and stone stairway", season: "spring", palette: "sage", ground: "alley", figures: "four", sky: "cream", label: "cityTop", motion: "leaves", ratio: "4:5" } },
      { file: "poster/jeonju.jpg", title: "전주 · 한옥 골목", caption: "기와지붕이 겹치면 골목이 깊어진다.", pos: "center 40%",
        preset: "jeonju", seed: { city: "JEONJU", landmark: "Gyeonggijeon shrine gate", season: "autumn", palette: "ochre", ground: "alley", figures: "couple", sky: "white", label: "cityTop", motion: "pan", ratio: "4:5" } },
      { file: "poster/jeju.jpg", title: "제주 · 돌담 해안길", caption: "돌담은 바람이 만든 글씨다.", pos: "center 40%",
        preset: "jeju", seed: { city: "JEJU", landmark: "Seongsan Ilchulbong tuff cone", season: "summer", palette: "coral", ground: "riverside", figures: "four", sky: "pale", label: "cityTop", motion: "leaves", ratio: "4:5" } },
      { file: "poster/gangneung.jpg", title: "강릉 · 소나무 호수길", caption: "겨울 호수는 조용히 도시를 품는다.", pos: "center 40%",
        preset: "gangneung", seed: { city: "GANGNEUNG", landmark: "Gyeongpodae pavilion", season: "winter", palette: "indigo", ground: "avenue", figures: "family", sky: "white", label: "cityTop", motion: "still", ratio: "4:5" } },
      { file: "poster/suwon.jpg", title: "수원 · 성곽 판화", caption: "성을 돌면 도시가 한 장이 된다.", pos: "center 45%",
        preset: "suwon", seed: { city: "SUWON", landmark: "Paldalmun gate and the stone fortress wall of Hwaseong", season: "autumn", palette: "pine", ground: "fortress", figures: "four", sky: "white", label: "cityTop", motion: "leaves", ratio: "4:5" } },
      { file: "poster/kyoto.jpg", title: "교토 · 펜화 골목", caption: "골목 하나에 도시의 표정이 남는다.", pos: "center 45%",
        preset: "kyoto", seed: { city: "KYOTO", landmark: "a timber machiya shopfront with a noren curtain and a shrine gate beyond", season: "winter", palette: "indigo", ground: "alley", figures: "four", sky: "white", label: "cityTop", motion: "leaves", ratio: "4:5" } },
      { file: "poster/tokyo.jpg", title: "도쿄 · 어반 스케치", caption: "겨울 거리는 불빛으로 길을 남긴다.", pos: "center 45%",
        preset: "tokyo", seed: { city: "TOKYO", landmark: "a shopping street under winter lights with a tower silhouette at its end", season: "winter", palette: "coral", ground: "avenue", figures: "four", sky: "white", label: "cityTop", motion: "still", ratio: "4:5" } },
      { file: "poster/duo.jpg", title: "사진 × 기하 대조", caption: "같은 자리를 두 번 본다.", pos: "center 42%",
        preset: "duo", seed: { city: "HALONG", landmark: "limestone karst hills rising from a calm bay with one small boat crossing the water", season: "summer", palette: "coral", ground: "riverside", figures: "none", sky: "pale", label: "none", motion: "still", ratio: "4:5" } },
      { file: "poster/botanical.jpg", title: "보태니컬 라인", caption: "도시의 풍경을, 한 장의 식물 도감처럼.", pos: "center 42%",
        preset: "botanical", seed: { city: "TOKYO", landmark: "Senso-ji temple gate with its five-storey pagoda behind it", season: "spring", palette: "sage", ground: "alley", figures: "couple", sky: "white", label: "cityTop", motion: "leaves", ratio: "4:5" } }
    ],

    /* ---------------- 프롬프트 빌더 ---------------- */
    /* 직접 변경(custom.js 엔진용) — 주제=도시와 랜드마크, 인물=행인, 색=플랫 팔레트,
       글자=좌상단 도시명 자리. 주제를 바꾸고 표시 문구를 적지 않으면 예전 도시명이
       남아 어긋나므로 그때는 글자 문단을 함께 던집니다(dropUnless). */
    customSlots: {
      subject: {
        ko: ["주제"],
        en: ["Subject"],
        drop: { ko: ["글자"], en: ["Lettering"] },
        dropUnless: "text",
        dropAlways: { ko: ["장면 지시"], en: ["Scene direction"] }
      },
      elements: { ko: ["인물", "사람"], en: ["Figures", "People"] },
      mood: { ko: ["색", "잉크와 종이"], en: ["Colour", "Ink and paper"] },
      text: {
        ko: ["글자"],
        en: ["Lettering"],
        template: {
          ko: (v) => `글자(직접 지정): "${v}"를 포스터의 유일한 글자로 넣습니다 — 좌상단에 작게, 자간을 조금 벌리고 주변에 넉넉한 여백을 두고. 모든 표지판·현판·간판은 비워 둡니다.`,
          en: (v) => `Lettering (user-specified): set "${v}" as the poster's only lettering — small at the upper left, a little letter-spaced, with ample clearance; every sign and plaque stays blank.`
        }
      }
    },

    build: {
      imageEn(ctx) {
        if (ctx.preset.duo) return DUO.imageEn(ctx);
        if (ctx.preset.bota) return BOTA.imageEn(ctx);
        if (ctx.preset.pen) return PEN.imageEn(ctx);
        if (ctx.preset.engrave) return ENGR.imageEn(ctx);
        const season = SEASONS[ctx.get("season").id];
        const pal = PALETTES[ctx.get("palette").id];
        const ground = GROUNDS[ctx.get("ground").id];
        const figs = FIGURES[ctx.get("figures").id];
        const sky = SKIES[ctx.get("sky").id];
        const ratio = ctx.get("ratio");
        const sceneEn = ctx.scene("en");
        const city = labelText(ctx.text("city"));
        const landmark = ctx.text("landmark").trim() || "the city's best-known landmark";
        const showLabel = ctx.get("label").id === "cityTop" && city;

        const labelLine = showLabel
          ? `Lettering: set the word "${city}" in small uppercase sans-serif at the upper left, Regular or Medium weight, with restrained letter-spacing and generous clear space around it. That one word is the only lettering on the whole sheet — every other inscription, sign, plaque and shopfront stays blank.`
          : `Lettering: none at all. Keep every sign, plaque and shopfront blank; the sheet carries no words.`;

        if (ctx.brief) {
          return [
            `A decorative contemporary pen-and-ink city poster of ${city || "the city"}, ${ratio.en}, pure-white paper.`,
            `${H.cap(landmark)} dominant, plus two recognizable supporting landmarks automatically chosen for the city, united along ${ground.en}.`,
            H.cap(season.canopyEn) + ".",
            `Supple dark-blue pen contours, rhythmic architectural linework, gentle flattening of perspective, generous white sky. ${H.cap(pal.en)} as flat colour on 25–35% of the area, stylized botanical shapes.`,
            `${H.cap(figs.en)}.`,
            `${H.cap(sceneEn)}.`,
            showLabel ? `Small uppercase "${city}" at the upper left, and no other lettering, logos, borders, signatures or watermarks.` : `No lettering, logos, borders, signatures or watermarks.`
          ].join(" ");
        }

        return [
          `A decorative contemporary pen-and-ink city poster — a printed travel poster, drawn entirely by hand in ink on pure-white paper, not a photograph and not a 3D render.`,
          `Subject: ${city ? `the city of ${city}` : "a city"}. Make ${landmark} dominant, and automatically choose two further landmarks this city is known for, placing them as distinct supporting shapes rather than a dense skyline.`,
          `Composition: unite the three along ${ground.en}. Use an asymmetric eye-level approach, let one curved path guide the eye toward the focal entrance, and connect all buildings through one shared ground plane and a single horizontal flow. Vary height, spacing and gentle overlaps; keep each supporting silhouette clearly readable; avoid stacked skyline tiers.`,
          `Line: every form is drawn with the same supple dark-blue pen (#334C7A), a contour of 0.4–0.8 px whose weight barely changes. Draw architectural rhythm — roof tiles, window mullions, railings, stone joints — as evenly repeated linework at the same measurement. Add selective decorative patterning: dots for stone, short parallel strokes for shadow, water drawn as a few rhythmic horizontals. No wide-area cross-hatching.`,
          `Foliage: ${season.canopyEn}. Draw the trees as decorative shapes — leaf clusters wherever there are leaves, shrubs as soft scalloped masses, trunks and branches as clean tapering lines.`,
          `Colour: ${pal.en}. The colour is flat printing ink, laid only on 25 to 35 percent of the area — roofs, foliage, ground pattern${ctx.get("figures").id === "none" ? "" : ", a few coat sleeves"}. No gradients, no watercolour bleed, no rendering, no highlight; colour fields are separated from one another by the ink line.`,
          `Sky and paper: ${sky.en}. The paper's edge is nowhere drawn: no border, no frame, no vignette, no paper texture.`,
          ctx.get("figures").id === "none"
            ? `Figures: ${figs.en}.`
            : `Figures: ${figs.en}. Faces are left blank — posture and coat colour carry them. Four or fewer, small in the composition, walking along the path.`,
          `Lettering: ${showLabel ? `set the word "${city}" in small uppercase sans-serif at the upper left, Regular or Medium weight, restrained letter-spacing, ample clearance; keep every other inscription blank.` : `none at all; keep every sign and plaque blank.`}`,
          `Scene direction: ${H.cap(H.stripDot(sceneEn))}.`,
          `Mood: calm, optimistic, a little nostalgic — the poster you would buy at the city's own museum shop, printed in two or three inks.`,
          `Output: one finished poster, ${ratio.en}, high resolution, crisp ink linework, flat matte print finish.`,
          `Avoid: photography, photorealistic rendering, 3D, thick or variable outlines, large-area hatching, painterly texture, watercolour bleed, gradients, neon or oversaturated colour, stacked skyline tiers, crowded composition, distorted architecture, floating UI elements, borders, frames, logos, signatures, watermarks, and any lettering other than the single city name.`
        ].join("\n\n");
      },

      imageKo(ctx) {
        if (ctx.preset.duo) return DUO.imageKo(ctx);
        if (ctx.preset.bota) return BOTA.imageKo(ctx);
        if (ctx.preset.pen) return PEN.imageKo(ctx);
        if (ctx.preset.engrave) return ENGR.imageKo(ctx);
        const season = SEASONS[ctx.get("season").id];
        const pal = PALETTES[ctx.get("palette").id];
        const ground = GROUNDS[ctx.get("ground").id];
        const figs = FIGURES[ctx.get("figures").id];
        const sky = SKIES[ctx.get("sky").id];
        const ratio = ctx.get("ratio");
        const sceneKo = ctx.scene("ko");
        const city = labelText(ctx.text("city"));
        const landmark = ctx.text("landmark").trim() || "그 도시에서 가장 잘 알려진 랜드마크";
        const showLabel = ctx.get("label").id === "cityTop" && city;

        const labelLine = showLabel
          ? `글자: "${city}"${H.josa(city, "을", "를")} 좌상단에 작은 대문자 산세리프, Regular 또는 Medium 굵기로, 자간을 조금 벌리고 주변에 넉넉한 여백을 두고 넣습니다. 이 한 단어 말고 다른 글자는 넣지 않습니다 — 모든 표지판·현판·간판은 비워 둡니다.`
          : `글자: 전혀 넣지 않습니다. 모든 표지판·현판·간판을 비워 두고, 종이 위에는 아무 글자도 없습니다.`;

        if (ctx.brief) {
          return [
            `순백 종이 위에 짙은 남색 펜으로 그린 현대적 장식 도시 포스터, ${city || "한 도시"}, ${ratio.ko}.`,
            `${landmark} 중심, 도시에 맞춰 자동으로 고른 보조 랜드마크 두 곳, ${ground.ko}.`,
            `${season.canopyKo}.`,
            `유연한 남색 펜선, 리듬 있는 건축 선화, 완만하게 눌러 평면화한 원근, 넉넉한 흰 하늘. ${pal.ko}을 면적의 25~35%에 플랫하게, 장식적인 보태니컬 도형.`,
            `${figs.ko}.`,
            `${sceneKo}.`,
            showLabel ? `좌상단에 작은 대문자 "${city}", 그 외 글자·로고·테두리·서명·워터마크 금지.` : `글자·로고·테두리·서명·워터마크 금지.`
          ].join(" ");
        }

        return [
          `순백 종이 위에 펜으로 그린 현대적 장식 도시 포스터 — 사진도 3D도 아닌, 손으로 그린 인쇄용 여행 포스터입니다.`,
          `주제: ${city || "그 도시"}. ${landmark}${H.josa(landmark, "을", "를")} 중심으로 크게 두고, 그 도시를 대표하는 랜드마크 두 곳을 자동으로 골라 옆에 배치합니다. 빽빽한 스카이라인 대신 각각 또렷한 형태로 세웁니다.`,
          `구도: 셋을 ${ground.ko}로 이어 붙입니다. 눈높이의 비대칭 구도를 쓰고, 곡선길 하나가 시선을 중심 입구로 끌고 가게 합니다. 모든 건물은 하나의 공유 지면과 하나의 수평 흐름으로 연결합니다. 높이·간격·겹침을 조금씩 달리하고, 보조 실루엣은 서로 구분되게 두며, 스카이라인을 층층이 쌓지 않습니다.`,
          `선: 모든 형태를 같은 짙은 남색 펜(#334C7A) 하나로, 굵기가 거의 변하지 않는 0.4~0.8px 윤곽선으로 그립니다. 기와·창살·난간·돌 이음선 같은 건축의 리듬은 같은 치수로 반복해 그립니다. 장식적인 패턴을 절제해 더합니다 — 돌에는 점, 그림자에는 짧은 평행획, 물에는 리듬 있는 가로획 몇 줄. 넓은 면의 해칭은 넣지 않습니다.`,
          `식생: ${season.canopyKo}. 나무는 장식 도형으로 그립니다 — 잎이 있는 곳은 작은 무리의 잎으로, 관목은 부드러운 물결 덩어리로, 줄기와 가지는 깔끔하게 가늘어지는 선으로.`,
          `색: ${pal.ko}. 색은 물감이 아니라 플랫한 인쇄 잉크이며, 면적의 25~35%에만 — 지붕, 잎, 바닥 패턴${ctx.get("figures").id === "none" ? "" : ", 몇 벌의 코트 소매"} — 얹습니다. 그라데이션도 수채 번짐도 명암 묘사도 하이라이트도 없고, 색면은 펜선으로 서로 끊깁니다.`,
          `하늘과 종이: ${sky.ko}. 종이의 경계는 어디에도 그리지 않습니다 — 테두리도 액자도 비네팅도 종이 질감도 없습니다.`,
          ctx.get("figures").id === "none"
            ? `인물: ${figs.ko}.`
            : `인물: ${figs.ko}. 얼굴은 비워 두고 자세와 코트 색으로만 표현합니다. 네 명 이하로 작게, 길을 따라 걷게 합니다.`,
          labelLine,
          `장면 지시: ${H.stripDot(sceneKo)}.`,
          `분위기: 차분하고 밝으며 조금은 그리운 — 그 도시 미술관 상점에서 두세 가지 잉크로 찍어 팔 법한 포스터.`,
          `출력: 완성된 포스터 한 장, ${ratio.ko}, 고해상도, 또렷한 펜선, 플랫 무광 인쇄 마감.`,
          `금지: 사진, 사실적 렌더링, 3D, 두껍거나 굵기가 변하는 외곽선, 넓은 면의 해칭, 회화적 질감, 수채 번짐, 그라데이션, 형광·과채도, 스카이라인 적층, 빽빽한 구성, 왜곡된 건축, 떠 있는 UI 요소, 테두리·액자, 로고·서명·워터마크, 그리고 도시 이름 한 줄 외의 모든 글자.`
        ].join("\n\n");
      },

      motionEn(ctx) {
        if (ctx.preset.duo) return DUO.motionEn(ctx);
        if (ctx.preset.bota) return BOTA.motionEn(ctx);
        if (ctx.preset.pen) return PEN.motionEn(ctx);
        if (ctx.preset.engrave) return ENGR.motionEn(ctx);
        const season = SEASONS[ctx.get("season").id];
        const motion = ctx.get("motion");
        const ratio = ctx.get("ratio");
        const city = labelText(ctx.text("city"));
        const showLabel = ctx.get("label").id === "cityTop" && city;
        const noPeople = ctx.get("figures").id === "none";

        if (ctx.brief) {
          return [
            `6-second seamless loop at 24 fps, ${ratio.en}, the same pen-and-ink city poster animated in flat 2D on white paper.`,
            motion.id === "pan"
              ? `The whole poster slides sideways a few percent like a camera passing a printed board; the linework stays rigid.`
              : motion.id === "breathe"
                ? `An almost imperceptible 2% push-in${noPeople ? "" : " while one pedestrian takes a single step"}.`
                : motion.id === "still"
                  ? `The poster stays completely still, like a print on a wall.`
                  : `Locked camera; only the foliage stirs and ${season.driftEn}.`,
            `Ink lines, flat fills and the white paper never shift or flicker. First and last frame identical.`,
            showLabel ? `The only lettering is the city name already in the artwork; no other text, no watermark.` : `No text, no watermark.`
          ].join(" ");
        }

        return [
          `Animate the still poster into a 6-second seamless loop at 24 fps — flat 2D motion applied to a printed ink drawing on white paper, never a 3D camera move and never a morph.`,
          motion.id === "pan"
            ? `Camera: the whole sheet slides sideways by about 4 percent of the frame width across the loop, perfectly even, as if a camera were gliding past a poster fixed to a wall. Nothing inside the drawing moves independently except a few leaves.`
            : motion.id === "breathe"
              ? `Camera: an extremely slow push-in of about two percent over the whole loop, with no zoom snap and no drift off centre.`
              : `Camera: completely locked. No pan, no tilt, no zoom, no parallax, no focus change.`,
          motion.id === "still"
            ? `Movement: the drawing holds still like a print on a wall — at most a pressure shift of half a pixel in the ink, like paper breathing in a frame.`
            : `Movement: ${season.canopyEn} — the foliage stirs by one or two pixels in a slow wave, and ${season.driftEn}, each turning slowly and landing or leaving the frame without a bounce.${motion.id === "breathe" && !noPeople ? " One pedestrian takes a single unhurried step." : ""}`,
          noPeople
            ? `Architecture: the buildings, railings and paths stay rigid — no line boil beyond half a pixel, no flicker in the ink.`
            : `Figures and architecture: the buildings, railings, paths and people stay rigid — no line boil beyond half a pixel, no flicker in the ink.`,
          `Colour: the flat fills do not brighten, shift hue or bleed, and the white paper stays exactly #FFFFFF in every frame so the poster never looks lit.`,
          `Loop: the drifting particles and the ground movement are timed to whole numbers inside six seconds; the last frame is identical to the first and the loop restarts invisibly. No fade, no title card, no logo, no sound.`,
          `Guardrails: no 3D, no lighting change, no shadows moving, no camera shake, no speed ramps, no new elements, and no added text${showLabel ? " beyond the single city name already drawn" : " of any kind"}.`
        ].join("\n\n");
      },

      motionKo(ctx) {
        if (ctx.preset.duo) return DUO.motionKo(ctx);
        if (ctx.preset.bota) return BOTA.motionKo(ctx);
        if (ctx.preset.pen) return PEN.motionKo(ctx);
        if (ctx.preset.engrave) return ENGR.motionKo(ctx);
        const season = SEASONS[ctx.get("season").id];
        const motion = ctx.get("motion");
        const ratio = ctx.get("ratio");
        const city = labelText(ctx.text("city"));
        const showLabelKo = ctx.get("label").id === "cityTop" && city;
        const noPeopleKo = ctx.get("figures").id === "none";

        if (ctx.brief) {
          return [
            `${ratio.ko}, 6초 무한 반복, 24fps. 같은 펜 선화 도시 포스터를 흰 종이 위 평면 2D로.`,
            motion.id === "pan"
              ? `포스터 전체가 인쇄판 앞을 지나가는 카메라처럼 몇 퍼센트 옆으로 흐르고, 선화는 단단히 고정됩니다.`
              : motion.id === "breathe"
                ? `거의 느껴지지 않는 2퍼센트 푸시인${noPeopleKo ? "" : ", 행인 하나가 한 걸음 딛는 동안"}.`
                : motion.id === "still"
                  ? `벽에 걸린 인쇄물처럼 완전히 고정됩니다.`
                  : `카메라 고정, 수관만 흔들리고 ${season.driftKo}.`,
            `펜선·플랫 채색·흰 종이는 흔들리거나 깜빡이지 않습니다. 첫 프레임과 마지막 프레임 동일.`,
            showLabelKo ? `글자는 그림 안의 도시 이름 하나뿐, 그 외 텍스트와 워터마크는 없습니다.` : `글자·워터마크 없음.`
          ].join(" ");
        }

        return [
          `정지 포스터를 6초 무한 반복 영상으로 만듭니다. 24fps, 흰 종이 위 펜 인쇄물에 평면 2D 움직임만 얹으며, 3D 카메라 이동도 모핑도 아닙니다.`,
          motion.id === "pan"
            ? `카메라: 루프 전체에서 종이가 화면 폭의 약 4퍼센트만큼 고르게 옆으로 흐릅니다. 벽에 붙은 포스터 앞을 카메라가 지나가는 것처럼 완전히 일정하게. 그림 안에서는 잎 몇 장만 따로 움직입니다.`
            : motion.id === "breathe"
              ? `카메라: 루프 전체에서 약 2퍼센트의 아주 느린 푸시인. 줌이 튀지 않고 중심에서 벗어나지도 않습니다.`
              : `카메라: 완전 고정. 팬·틸트·줌·시차 이동·포커스 변화 없음.`,
          motion.id === "still"
            ? `움직임: 벽에 걸린 인쇄물처럼 그림이 멈춰 있습니다. 액자 속 종이가 숨 쉬듯 잉크가 반 픽셀 이내로 아주 미세하게 흔들리는 정도.`
            : `움직임: ${season.canopyKo} — 수관이 1~2px의 느린 파동으로 흔들리고, ${season.driftKo}. 각각 천천히 돌며 튀지 않고 바닥에 닿거나 화면 밖으로 나갑니다.${motion.id === "breathe" && !noPeopleKo ? " 행인 하나가 서두르지 않고 한 걸음 딛습니다." : ""}`,
          noPeopleKo
            ? `건축: 건물·난간·길은 단단히 고정됩니다. 선이 반 픽셀 넘게 끓거나 잉크가 깜빡이지 않습니다.`
            : `인물과 건축: 건물·난간·길·사람은 단단히 고정됩니다. 선이 반 픽셀 넘게 끓거나 잉크가 깜빡이지 않습니다.`,
          `색: 플랫 채색은 밝아지거나 색상이 변하거나 번지지 않고, 흰 종이는 모든 프레임에서 정확히 #FFFFFF — 포스터에 조명이 비치는 느낌이 없습니다.`,
          `루프: 떨어지는 것들의 흐름과 지면의 움직임이 6초 안에 정수로 들어가 마지막 프레임이 첫 프레임과 같고, 반복이 보이지 않습니다. 페이드·타이틀 카드·로고·소리는 없습니다.`,
          `가드레일: 3D·조명 변화·그림자 이동·카메라 흔들림·속도 램프·새 요소·추가 글자를 금지합니다. ${showLabelKo ? "이미 그려진 도시 이름 한 줄 외에는 아무 글자도 넣지 않습니다." : "글자는 아무것도 넣지 않습니다."}`
        ].join("\n\n");
      }
    },

    randomize(ctx) {
      const p = PRESETS[Math.floor(Math.random() * PRESETS.length)];
      const pick = (obj) => Object.keys(obj)[Math.floor(Math.random() * Object.keys(obj).length)];
      return {
        preset: p.id,
        seed: Object.assign({}, p.seed, {
          palette: pick(PALETTES),
          figures: pick(FIGURES),
          sky: pick(SKIES),
          ratio: ["4:5", "4:5", "9:16", "16:9", "1:1"][Math.floor(Math.random() * 5)]
        }),
        caption: p.captions ? p.captions[Math.floor(Math.random() * p.captions.length)] : p.caption
      };
    }
  });
})();
