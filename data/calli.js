/* ============================================================
   PicturePrompt Studio · data/calli.js
   ⑧ CALLI — 캘리그라피 (문구 · 작가명 낙관)
   손글씨가 놓인 바탕과 도구, 손의 결, 낙관의 자리까지 여러 갈래로
   나눠 담았습니다. 문구와 작가명만 바꾸면 같은 결의 새 작품이
   나오도록, 이미지/영상 × 영어/한국어 4종 프롬프트로 엮습니다.
   ============================================================ */

(function () {
  const H = MPS.helpers;

  /* ---------- 먹빛 ---------- */
  const INKS = {
    black: {
      label: "순흑",
      hex: "#17130F",
      en: "deep lamp-black ink — opaque through the body of each stroke, thinning to a dry grey where the brush lifts",
      ko: "진한 등유 먹 — 획의 몸통은 불투명하고 붓이 들리는 끝은 건조하게 옅어지는"
    },
    sepia: {
      label: "세피아",
      hex: "#6E4A2A",
      en: "warm sepia-brown ink, like a letter found in a drawer after many years",
      ko: "서랍에서 오래 만에 꺼낸 편지 같은 따뜻한 세피아 갈색 잉크"
    },
    indigo: {
      label: "청먹",
      hex: "#26384A",
      en: "blue-black ink with a faint indigo gathering where the stroke pools",
      ko: "획이 고이는 곳에 옅은 쪽빛이 모이는 청흑색 잉크"
    },
    grey: {
      label: "회먹",
      hex: "#5B5751",
      en: "soft grey ink, as if the brush were half dry and the paper drank most of it",
      ko: "붓이 반쯤 마른 듯 종이가 대부분을 빨아들인 부드러운 회먹"
    }
  };

  /* ---------- 곁들이는 색 ---------- */
  const ACCENTS = {
    yellow: {
      label: "노란 꽃",
      hex: "#E3B93E",
      en: "soft butter-yellow, appearing only in a few small watercolour petals",
      ko: "작은 수채 꽃잎 몇 장에만 쓰인 부드러운 버터 노랑"
    },
    peach: {
      label: "복숭아빛",
      hex: "#E1A48D",
      en: "a warm peach wash, the only colour besides the ink",
      ko: "먹빛 말고는 유일한 색인 따뜻한 복숭아빛 수채"
    },
    sage: {
      label: "세이지",
      hex: "#8FA083",
      en: "a quiet sage green, kept to one small leaf or one thin wash",
      ko: "작은 잎 하나, 얇은 수채 한 번에만 머무는 조용한 세이지 그린"
    },
    rose: {
      label: "연분홍",
      hex: "#E7B9BC",
      en: "a pale rose tint, used in a single petal or a hairline of colour",
      ko: "꽃잎 한 장 혹은 가는 색선 하나에 쓰인 옅은 분홍"
    },
    none: {
      label: "색 없이",
      hex: "#FFFFFF",
      en: "no colour at all — ink, paper and light only",
      ko: "색을 전혀 더하지 않은, 먹과 종이와 빛뿐인"
    }
  };

  /* ---------- 문구 줄나눔 ---------- */
  const LINE_MODES = [
    { id: "one", label: "한 줄로 크게", en: "set as a single line, deliberately large", ko: "한 줄로 크게" },
    { id: "two", label: "두 줄", en: "broken into two lines, the second a little shorter than the first", ko: "두 줄, 두 번째 줄이 조금 짧게" },
    { id: "block", label: "네 줄 블록", en: "stacked as a four-line block, each line shorter than the one above, the gathering held together as one mass", ko: "네 줄 블록, 위에서 아래로 조금씩 짧아지며 한 덩어리로 모이게" },
    { id: "vertical", label: "세로쓰기", en: "written vertically in a single column, read from top to bottom", ko: "위에서 아래로 읽는 세로 한 줄" },
    { id: "vcols", label: "세로 두 줄", en: "written vertically in two short columns, the right column read first and the left one closing the phrase", ko: "세로 두 줄로, 오른쪽 줄을 먼저 읽고 왼쪽 줄로 문장을 닫는" },
    { id: "block3", label: "세 줄 블록", en: "stacked as a short three-line block, the lines close together as one mass", ko: "세 줄 블록, 세 줄이 가까이 모여 한 덩어리로" },
    { id: "block5", label: "다섯 줄 블록", en: "stacked as a five-line block, the lines close together as one mass", ko: "다섯 줄 블록, 줄이 가까이 모여 한 덩어리로" },
    { id: "scatter", label: "자유 배치", en: "placed loosely by hand — lines drift, their right edges ragged, one or two characters slightly larger than the rest", ko: "손 가는 대로 놓은 자유 배치 — 줄이 조금씩 흐르고 오른쪽 끝이 들쭉날쭉하며 한두 글자가 조금 크게" },
    { id: "bigFirst", label: "첫 단어 크게", en: "the opening word set enormous, and the rest of the phrase carried small and quick beneath it in the same hand, as if the writer pressed hardest on the first word", ko: "첫 단어를 아주 크게, 이어지는 말은 그 아래에 작고 빠르게 — 첫 단어에 가장 힘을 준 같은 손으로" },
    { id: "interlock", label: "얽힌 자유 구성", en: "set free — characters of very different sizes interlock across the sheet, the largest two pushed out as solid masses and the rest threaded thin between them, with no shared baseline", ko: "크기가 크게 다른 글자들이 지면 위에서 서로 얽히고, 가장 큰 두 덩어리는 검게 밀어내며 나머지는 그 사이로 가늘게 지나가고, 공통 기준선이 없는" }
  ];

  /* ---------- 문구 자리 ---------- */
  const LAYOUTS = {
    top: { label: "위쪽", en: "in the upper third of the frame, the lower part left open", ko: "화면 위쪽 3분의 1에, 아래는 비워 둔" },
    center: { label: "가운데", en: "in the middle of the composition with a wide empty margin on all four sides", ko: "사방으로 넓은 여백을 두고 화면 가운데에" },
    left: { label: "왼쪽에 붙여", en: "hugging the left third, the right side breathing empty", ko: "왼쪽 3분의 1에 붙여, 오른쪽을 비워 둔" },
    side: { label: "세로로 한쪽", en: "running down one side of the frame, leaving the rest of the surface open", ko: "화면 한쪽을 세로로 따라 내려가며 나머지를 비워 둔" },
    bottom: { label: "아래쪽", en: "toward the lower third of the frame, the upper part left open", ko: "화면 아래쪽 3분의 1에, 위를 비워 둔" }
  };

  /* ---------- 낙관 ---------- */
  const SEALS = {
    square: {
      label: "정방 낙관",
      en: (name) =>
        `a small square cinnabar-red seal — a hand-carved stamp about 3 percent of the frame width, its edges slightly uneven, carrying the artist name "${name}" cut in Korean characters as a raised white line inside the red field`,
      ko: (name) =>
        `화면 폭의 3퍼센트 남짓한 작은 정방형 주홍 낙관 — 손으로 새겨 가장자리가 조금 삐뚤고, 붉은 바탕 안에 작가명 "${name}"${H.josa(name, "이", "가")} 하얀 양각 한글로 들어간 도장`
    },
    round: {
      label: "둥근 낙관",
      en: (name) =>
        `a small round cinnabar-red seal about 3 percent of the frame width, stamped once by hand, carrying the artist name "${name}" in Korean characters`,
      ko: (name) =>
        `화면 폭의 3퍼센트 남짓한 작은 둥근 주홍 낙관 — 손으로 한 번 찍었고, 작가명 "${name}"${H.josa(name, "이", "가")} 한글로 들어간`
    },
    none: {
      label: "낙관 없이",
      en: () => "",
      ko: () => ""
    }
  };

  const SEAL_POS = {
    end: { label: "문구 끝", en: "stamped just after the last character of the phrase", ko: "문구 마지막 글자 바로 뒤에" },
    br: { label: "오른쪽 아래", en: "set in the lower right, a little apart from the writing", ko: "오른쪽 아래, 글씨에서 조금 떨어져" },
    bl: { label: "왼쪽 아래", en: "set at the lower left, a little apart from the writing", ko: "왼쪽 아래, 글씨에서 조금 떨어져" }
  };

  /* ---------- 영상 움직임 ---------- */
  const MOTIONS = {
    brush: {
      label: "붓이 지나감",
      note: "획이 그려지는 동안",
      en: "the writing appears as if being written — each stroke drawn in from its start to its end at a natural hand speed, the brush tip wet where it lands and dry where it lifts",
      ko: "실제로 쓰는 것처럼 획이 시작점에서 끝점으로 손의 속도대로 그려지고, 붓끝이 닿은 곳은 젖고 들린 곳은 마르는"
    },
    breathe: {
      label: "종이 호흡",
      note: "아주 느린 푸시인",
      en: "the sheet itself holds still while the camera pushes in by about two percent, the paper surface shifting minutely as if breathing in daylight",
      ko: "지면은 고정된 채 카메라가 2퍼센트쯤 천천히 다가가고, 종이 표면이 낮빛에 숨 쉬듯 아주 미세하게 흔들리는"
    },
    light: {
      label: "빛 흐름",
      note: "오후 빛이 천천히",
      en: "a slow band of afternoon light travels across the paper from one side to the other, and the ink's sheen follows it while nothing in the drawing moves",
      ko: "오후 빛 한 줄기가 종이를 한쪽에서 다른 쪽으로 천천히 지나가고, 먹의 윤기가 그 빛을 따라가며 그림 자체는 움직이지 않는"
    },
    drift: {
      label: "꽃잎·눈 내림",
      note: "작은 입자만",
      en: "a few small petals or snowflakes drift down through the frame at different speeds, while the paper and the writing stay perfectly still",
      ko: "작은 꽃잎이나 눈송이 몇 개가 서로 다른 속도로 화면을 가로질러 내리고, 종이와 글씨는 완전히 멈춰 있는"
    },
    still: {
      label: "정지",
      note: "사진처럼 고정",
      en: "the frame holds completely still, like a photograph, with only the faintest grain moving",
      ko: "사진처럼 완전히 멈춰 있고 아주 미세한 입자만 흐르는"
    }
  };

  /* ---------- 프리셋 ---------- */
  const PRESETS = [
    {
      id: "postcard",
      emoji: "💌",
      label: "엽서 손글씨",
      thumb: "calli/postcard.jpg",
      thumbPos: "center 42%",
      caption: "바라건대 오늘은 조금 가벼운 하루이기를",
      captions: [
        "바라건대 오늘은 조금 가벼운 하루이기를",
        "사소한 하루에도 고마움 하나쯤은 피어난다",
        "잘 견뎌 낸 나에게 먼저 안부를 묻는다"
      ],
      paper: {
        en: "one butter-cream postcard of card stock with a faint fibre tooth, lying alone on a plain cream table, the card's edge visible",
        ko: "연한 버터빛이 도는 크림 카드지 엽서 한 장, 아무것도 없는 크림 탁자 위에 홀로 놓여 카드의 윤곽이 보이는"
      },
      medium: {
        en: "everyday brush-pen handwriting — warm and slightly rounded, the pressure light, more a person's own hand than formal calligraphy",
        ko: "붓펜으로 쓴 생활 손글씨 — 따뜻하고 조금 둥글며 힘이 가볍고, 격식 있는 서예보다 사람의 손끝에 가까운"
      },
      props: {
        en: "in the lower third, one grey onggi jar drawn in loose ink outline over a faint grey wash, with five soft petals resting on its belly",
        ko: "아래 3분의 1에, 옅은 회색 수채 위에 먹선 윤곽으로 느슨하게 그린 회색 항아리 하나, 그 배 위에 부드러운 꽃잎 다섯 장"
      },
      finish: {
        en: "a flat overhead photograph, soft daylight from the left, the shadow just a shade darker than the paper",
        ko: "위에서 내려다본 평면 사진, 왼쪽에서 드는 부드러운 낮빛, 그림자는 종이보다 한 톤만 진한"
      },
      scene: {
        en: "the writing sits calmly on the card with a wide, quiet margin around it",
        ko: "문구가 카드 위에 차분히 앉고 사방에 넓고 조용한 여백이 있습니다"
      },
      seed: { captionMode: "scatter", ink: "black", accent: "yellow", layout: "top", seal: "square", sealPos: "end", motion: "breathe", ratio: "4:5" }
    },
    {
      id: "dippen",
      emoji: "🖋️",
      label: "딥펜 필사",
      thumb: "calli/dippen.jpg",
      thumbPos: "center 45%",
      caption: "하루의 끝에서 나를 다독인다",
      captions: [
        "하루의 끝에서 나를 다독인다",
        "한 문장이 하루를 버티게 한다",
        "천천히 쓴 한 줄이 내일의 힘"
      ],
      paper: {
        en: "one sheet of cream hanji with a cool grey cast, its fibres catching the light",
        ko: "회색기가 도는 크림 한지 한 장, 섬유가 빛을 받아 보이는"
      },
      medium: {
        en: "a steel dip pen with a flexible point — hairline upstrokes against heavy downstrokes, ink pooling darkly at the end of each thick stroke and lifting the nib marks of pressure",
        ko: "촉이 유연한 강철 딥펜 — 올라가는 획은 머리카락처럼 가늘고 내려가는 획은 무겁게, 두꺼운 획 끝마다 먹이 진하게 고이며 힘을 준 자리가 남는"
      },
      props: {
        en: "no props at all; only the paper and a faint desk shadow along one edge",
        ko: "소품은 전혀 없이, 종이와 한쪽 가장자리에 옅은 책상 그림자뿐인"
      },
      finish: {
        en: "a straight high-resolution scan with the paper very slightly off-square, the ink swelling a little through the fibre",
        ko: "지면이 아주 조금 비뚤어진 고해상도 스캔, 먹이 섬유를 따라 살짝 번진"
      },
      scene: {
        en: "the lines drift slightly, one character or two set larger, the last stroke of the last line pulled out into a long thin sweep that leaves the frame",
        ko: "글줄이 조금씩 흐르고 한두 글자가 크게, 마지막 줄의 마지막 획이 길고 가는 선으로 화면 밖까지 뽑혀 나갑니다"
      },
      seed: { captionMode: "scatter", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "end", motion: "light", ratio: "4:5" }
    },
    {
      id: "muk",
      emoji: "🖌️",
      label: "먹 서예",
      thumb: "calli/muk.jpg",
      thumbPos: "center 45%",
      caption: "지나가는 것들이 오히려 오래 남는다",
      captions: [
        "지나가는 것들이 오히려 오래 남는다",
        "마음이 숨 쉬는 자리가 내 삶이다",
        "흔들려도 다시 중심을 잡는다"
      ],
      paper: {
        en: "the whole frame is ivory woven hanji or silk with a visible warp and weft, no table edge, no prop",
        ko: "화면 전체가 날실과 씨실이 보이는 아이보리 직조 한지, 탁자도 소품도 없이"
      },
      medium: {
        en: "a thick brush fully loaded with ink — strokes wide and heavy, edges splitting into paper fibres, the ends of strokes shearing dry as the ink runs out",
        ko: "먹을 흠뻑 먹인 두꺼운 붓 — 획이 넓고 무거우며 가장자리가 종이 섬유로 갈라지고, 먹이 마르는 끝은 건필로 갈라지는"
      },
      props: {
        en: "no props; the brushwork itself is the picture",
        ko: "소품 없이, 붓글씨 자체가 그림인"
      },
      finish: {
        en: "photographed straight on under soft daylight so the weave of the cloth shows through the ink",
        ko: "정면에서 부드러운 낮빛으로 촬영해 먹 아래로 천의 직조가 비치는"
      },
      scene: {
        en: "the characters gather into one dense mass, the first line smaller, the middle lines enormous, the last line settling back to a middle size",
        ko: "글자가 하나의 빽빽한 덩어리로 모이고, 첫 줄은 작게, 가운데 줄은 크게, 끝 줄은 다시 중간 크기로 내려앉습니다"
      },
      seed: { captionMode: "block", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "bl", motion: "still", ratio: "4:5" }
    },
    {
      id: "desk",
      emoji: "📎",
      label: "데스크 플랫레이",
      thumb: "calli/desk.jpg",
      thumbPos: "center 45%",
      caption: "애쓴 만큼 마음이 자란다",
      captions: [
        "애쓴 만큼 마음이 자란다",
        "어제의 나보다 한 뼘 나아지기",
        "조금 서툰 오늘을 기록해 둔다"
      ],
      paper: {
        en: "a torn rectangle of thick cream paper, its edges ripped by hand and showing long brown fibres, laid on a linen table",
        ko: "손으로 찢은 두꺼운 크림 종이 사각형, 가장자리에 갈색 섬유가 길게 드러나고 리넨 탁자 위에 놓인"
      },
      medium: {
        en: "a fine steel dip pen, black ink, small precise letters with a slow and even rhythm",
        ko: "가는 강철 딥펜에 검정 먹, 작고 정확한 글자에 느리고 고른 리듬"
      },
      props: {
        en: "one small brass binder clip and one dip-pen nib set down at the lower right of the paper, out of focus, plus a soft natural shadow under the torn edge",
        ko: "종이 오른쪽 아래에 작은 황동 클립 하나와 딥펜 촉 하나가 초점 밖으로 놓이고, 찢긴 가장자리 아래로 부드러운 자연 그림자"
      },
      finish: {
        en: "an overhead flat-lay photograph in warm afternoon light, shallow depth of field at the props, real texture and real paper shadow",
        ko: "따뜻한 오후 빛의 위에서 내려다본 플랫레이 사진, 소품 쪽은 얕은 심도, 실제 질감과 실제 종이 그림자"
      },
      scene: {
        en: "the writing fills the torn sheet in tidy rows",
        ko: "찢긴 종이 위를 단정한 줄로 채운 글씨"
      },
      seed: { captionMode: "block", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "end", motion: "still", ratio: "4:5" }
    },
    {
      id: "mono",
      emoji: "🎞️",
      label: "흑백 필기",
      thumb: "calli/mono.jpg",
      thumbPos: "center 45%",
      caption: "손 잡고 천천히",
      captions: ["손 잡고 천천히", "그래도 같이 가자", "오늘도 해냈다"],
      paper: {
        en: "a clean pure-white field with nothing else in it — no table, no prop, no texture gradient",
        ko: "아무것도 없는 깨끗한 순백 바탕 — 탁자도 소품도 질감 그라데이션도 없는"
      },
      medium: {
        en: "a wide flat brush loaded with black ink, only two or three characters and each one enormous, the stroke edges crisp against the white",
        ko: "검정 먹을 든 넓고 평평한 붓, 두세 글자만 크게, 획의 가장자리가 흰 바탕에서 또렷한"
      },
      props: {
        en: "the writer's fingertips and the black brush handle enter from the lower edge of the frame, holding the brush mid-stroke",
        ko: "화면 아래 가장자리에서 쓴 사람의 손끝과 검정 붓대가 들어와 붓을 든 채 획 중간에 있는"
      },
      finish: {
        en: "high-contrast black-and-white film photography with fine grain, the white blown to pure paper white, no grey cast",
        ko: "고대비 흑백 필름 사진, 고운 입자, 흰색은 종이처럼 순백으로 날아가고 회색 기운이 없는"
      },
      scene: {
        en: "the few characters sit large and alone in the empty white",
        ko: "큰 글자 몇 자가 빈 흰 화면에 홀로 놓여 있습니다"
      },
      seed: { captionMode: "one", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "end", motion: "brush", ratio: "9:16" }
    },
    {
      id: "aqua",
      emoji: "🌊",
      label: "수채 풍경",
      thumb: "calli/aqua.jpg",
      thumbPos: "center 45%",
      caption: "오늘은 웃는 쪽으로 걸어요",
      captions: [
        "오늘은 웃는 쪽으로 걸어요",
        "바다는 늘 같은 자리에서 기다린다",
        "멀리 있어도 마음은 같은 방향"
      ],
      paper: {
        en: "one warm cream sheet, its tone even and its margins plain, nothing else on the table",
        ko: "한 톤 고른 따뜻한 크림 종이 한 장, 여백은 아무것도 없이 단정한"
      },
      medium: {
        en: "brush calligraphy in the upper part and, below it, a loose watercolour seascape painted with a wide wet brush",
        ko: "위쪽은 붓 캘리그라피, 그 아래는 넓은 젖은 붓으로 그린 느슨한 수채 바다 풍경"
      },
      props: {
        en: "a small sailing boat on the horizon, three gulls as quick grey strokes, reeds at the left corner, a shell and a starfish on the near sand, all in soft watercolour with the paper left showing",
        ko: "수평선 위 작은 범선, 빠른 회색 획 세 줄기로 그린 갈매기, 왼쪽 모서리의 갈대, 앞쪽 모래 위 조개와 불가사리 — 모두 종이가 비치는 부드러운 수채"
      },
      finish: {
        en: "a scan of real watercolour on paper, the wash edges drying darker, the paper's warmth holding through",
        ko: "실제 수채를 종이째 스캔한 듯, 수채 가장자리가 마르며 조금 진해지고 종이의 따뜻함이 배어 있는"
      },
      scene: {
        en: "a loose painted sea lies across the surface, the horizon a little above the middle",
        ko: "느슨하게 그린 바다가 화면을 가로지르고 수평선은 가운데보다 조금 위입니다"
      },
      seed: { captionMode: "block", ink: "black", accent: "peach", layout: "top", seal: "square", sealPos: "end", motion: "light", ratio: "4:5" }
    },
    {
      id: "mood",
      emoji: "🌸",
      label: "무드 콜라주",
      thumb: "calli/mood.jpg",
      thumbPos: "center 45%",
      caption: "단단한 마음으로 겨울을 건넌다",
      captions: [
        "단단한 마음으로 겨울을 건넌다",
        "눈이 그치면 다시 걸어보자",
        "우리는 서로의 온기로 겨울을 난다"
      ],
      paper: {
        en: "no paper at all — the background is a painted dusk sky over a snowfield",
        ko: "종이가 아니라, 설원 위로 번지는 노을 하늘을 그린 배경"
      },
      medium: {
        en: "black brush script written straight over the painted background, wet and confident, the last character's final stroke pulled down long",
        ko: "그림 위에 바로 쓴 검정 붓글씨 — 젖고 자신 있게, 마지막 글자의 끝획이 길게 아래로 뽑힌"
      },
      props: {
        en: "far below the writing, a tiny vintage car parked in the snow with two small figures standing on its roof, looking away, and thin bare trees at the horizon",
        ko: "글씨에서 한참 아래, 눈밭에 세워 둔 작은 빈티지 자동차와 그 지붕 위에 올라선 두 사람의 작은 실루엣, 수평선의 앙상한 나무들"
      },
      finish: {
        en: "a soft digital painting with visible brush texture, snow falling as small bright particles, no photographic grain",
        ko: "붓 질감이 보이는 부드러운 디지털 회화, 밝은 작은 입자로 내리는 눈, 사진 입자 없이"
      },
      scene: {
        en: "a pink and lilac dusk sky fills most of the frame, with a snowfield below",
        ko: "분홍과 라일락 노을 하늘이 화면 대부분을 채우고, 아래로 설원이 이어집니다"
      },
      seed: { captionMode: "block", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "end", motion: "drift", ratio: "9:16" }
    },
    {
      id: "minim",
      emoji: "⬜",
      label: "미니멀 카드",
      thumb: "calli/minim.jpg",
      thumbPos: "center 45%",
      caption: "모르는 길이 나를 데려간다",
      captions: [
        "모르는 길이 나를 데려간다",
        "낯선 곳에서 다시 나를 만난다",
        "한 걸음씩이면 충분하다"
      ],
      paper: {
        en: "one sheet of off-white handmade cotton paper, slightly cockled, its tone shifting by a shade across the surface",
        ko: "살짝 물결진 오프화이트 수제 면지 한 장, 표면을 따라 한 톤씩 미묘하게 달라지는"
      },
      medium: {
        en: "a fine brush with ink, characters small and gathered, the strokes quiet and a little dry at the tips",
        ko: "가는 붓에 먹, 글자는 작게 모이고 획은 조용하며 끝이 조금 건조한"
      },
      props: {
        en: "nothing but the paper — no prop, no table edge, no shadow other than the paper's own cockling",
        ko: "종이 말고는 아무것도 — 소품도 탁자 윤곽도 없이, 종이가 물결진 자리의 그림자뿐인"
      },
      finish: {
        en: "a straight-on scan, the sheet filling the frame edge to edge, its fibres and low cockling visible in raking light",
        ko: "정면 스캔, 지면이 화면을 가장자리까지 채우고 비스듬한 빛에 섬유와 낮은 물결이 보이는"
      },
      scene: {
        en: "the characters gather into a small four-line block, the first line small, the middle lines large, the last settling",
        ko: "글자가 작은 네 줄 덩어리로 모이고 첫 줄은 작게, 가운데 줄은 크게, 끝 줄은 다시 내려앉습니다"
      },
      seed: { captionMode: "block", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "br", motion: "breathe", ratio: "4:5" }
    },
    {
      id: "tag",
      emoji: "🎀",
      label: "크라프트 태그",
      thumb: "calli/tag.jpg",
      thumbPos: "center 45%",
      caption: "이미 지나간 일에 마음을 쓰지 않기",
      captions: [
        "이미 지나간 일에 마음을 쓰지 않기",
        "오늘 쓸 에너지는 오늘의 일에",
        "어제는 어제로 두고 오늘을 산다"
      ],
      paper: {
        en: "a tan kraft tag with torn, deckled edges lying on a softly crumpled cream paper background",
        ko: "살짝 구겨진 크림 종이 바탕 위에 놓인, 가장자리를 손으로 뜯은 황갈색 크라프트 태그"
      },
      medium: {
        en: "sepia-brown brush ink, small and warm, the lines leaning gently as a hand naturally does",
        ko: "세피아 갈색 붓 잉크, 작고 따뜻하며 손이 자연스럽게 기우는 만큼 줄이 조금씩 기운"
      },
      props: {
        en: "a brass eyelet at the top of the tag with a twine bow threaded through it, and a dried flower sprig taped to the left with translucent tape, casting a soft shadow",
        ko: "태그 위쪽 황동 구멍에 매듭지어 단 삼베끈 리본, 왼쪽에는 반투명 테이프로 붙인 마른 꽃다발이 부드러운 그림자를 드리운"
      },
      finish: {
        en: "an overhead photograph in warm late-afternoon light, real depth of field: the tag sharp, the background falling softly away",
        ko: "따뜻한 늦은 오후 빛의 위에서 내려다본 사진, 태그는 선명하고 배경은 부드럽게 흐려지는 실제 심도"
      },
      scene: {
        en: "the tag holds a four-line block of writing",
        ko: "태그가 네 줄 글씨를 담고 있습니다"
      },
      seed: { captionMode: "block", ink: "sepia", accent: "yellow", layout: "center", seal: "square", sealPos: "end", motion: "still", ratio: "4:5" }
    },
    {
      id: "seal",
      emoji: "🔴",
      label: "낙관 붓글씨",
      thumb: "calli/seal.jpg",
      thumbPos: "center 45%",
      caption: "서로의 어둠을 비추는 사람",
      captions: [
        "서로의 어둠을 비추는 사람",
        "빛이 되어 주는 마음",
        "조용히 곁을 지키는 사람"
      ],
      paper: {
        en: "the whole frame is fine white linen cloth, its weave soft and even, wrinkles kept to one or two gentle lines",
        ko: "화면 전체가 잔 결이 고른 흰 무명천, 주름은 부드러운 한두 줄뿐인"
      },
      medium: {
        en: "a large brush in black ink writing downward, the characters confident and unequal in size, the final word set largest with a long descending stroke",
        ko: "큰 붓으로 검정 먹을 찍어 아래로 내려 쓰는 글씨, 글자 크기가 고르지 않고 자신 있게, 끝 단어를 가장 크게 길게 내려 뽑은"
      },
      props: {
        en: "no prop at all — only the cloth and one soft fold of shadow",
        ko: "소품 없이 천과 부드러운 그림자 한 겹뿐인"
      },
      finish: {
        en: "photographed from above under even daylight, the cloth weave and a faint sheen on the ink",
        ko: "고른 낮빛 아래 위에서 촬영해 천의 결과 먹의 옅은 윤기가 보이는"
      },
      scene: {
        en: "the writing forms a loose column, opening with smaller characters and closing on one large word",
        ko: "글씨가 느슨한 세로 한 줄을 이루며 처음은 작게, 끝은 큰 한 단어로 맺습니다"
      },
      seed: { captionMode: "vertical", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "br", motion: "breathe", ratio: "4:5" }
    },
    {
      id: "rose",
      emoji: "🌹",
      label: "장미 먹글씨",
      colourNote: {
        en: "Colour: the only colour is the rose's own deep-red watercolour and its two green leaves; everything else is ink and bare paper.",
        ko: "색: 색은 장미의 진홍 수채와 초록 잎 두 장뿐이고, 나머지는 먹과 빈 종이입니다."
      },
      thumb: "calli/rose.jpg",
      thumbPos: "center 45%",
      caption: "혼자서도 사랑입니다",
      captions: [
        "혼자서도 사랑입니다",
        "마음이 머문 자리에 꽃이 핀다",
        "사랑은 조용히 자란다"
      ],
      paper: {
        en: "a warm off-white sheet of hanji with its fibre and faint knots showing, a quiet margin kept all round",
        ko: "섬유와 옅은 매듭이 보이는 따뜻한 미색 한지 한 장, 사방에 조용한 여백을 둔"
      },
      medium: {
        en: "a thick brush loaded with lamp-black ink setting two short columns down the sheet — characters large and unequal, edges splitting into paper fibres, the lifted ends shearing dry",
        ko: "등유 먹을 흠뻑 먹인 두꺼운 붓으로 지면에 두 줄을 세로로 내려 쓴 글씨 — 글자가 크고 고르지 않으며 가장자리가 종이 섬유로 갈라지고 들린 끝은 건필로 갈라지는"
      },
      props: {
        en: "one loosely painted deep-red rose on a thin green stem with two leaves, standing at the left of the columns, its petals uneven and bleeding a little into the paper",
        ko: "두 줄 왼쪽에 놓인, 가는 초록 줄기와 잎 두 장을 단 진홍 장미 한 송이 — 꽃잎이 고르지 않고 종이로 살짝 번진 수채"
      },
      finish: {
        en: "a flat overhead photograph in soft daylight, the sheet filling the frame, no table edge and nothing else on the surface",
        ko: "부드러운 낮빛의 위에서 내려다본 평면 사진, 지면이 화면을 채우고 탁자 윤곽도 다른 사물도 없는"
      },
      scene: {
        en: "two short vertical columns stand side by side at the centre and the rose keeps to the left margin",
        ko: "짧은 세로 두 줄이 가운데에 나란히 서고, 장미는 왼쪽 여백에 머뭅니다"
      },
      seed: { captionMode: "vcols", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "br", motion: "breathe", ratio: "4:5" }
    },
    {
      id: "night",
      emoji: "🌌",
      label: "밤하늘 흰 글씨",
      paint: true,
      colourNote: {
        en: "Colour: the painted night carries its own colour — deep navy sky, a pale horizon and white snow — and the lettering stays white on top of it; no other colour is added.",
        ko: "색: 색은 그려진 밤이 가진 그대로 — 짙은 남색 하늘, 옅은 지평선, 흰 눈 — 이고, 글씨는 그 위에서 희게 남습니다. 다른 색은 더하지 않습니다."
      },
      thumb: "calli/night.jpg",
      thumbPos: "center 45%",
      caption: "고독도 즐길 줄 알면 행복이다",
      captions: [
        "고독도 즐길 줄 알면 행복이다",
        "혼자인 밤도 나쁘지 않다",
        "별은 늘 같은 자리에 있다"
      ],
      inkNote: {
        en: "opaque white brush ink — a bright warm white that sits on the painted night like fresh snow, solid through the body of each stroke and thinning where the brush lifts",
        ko: "눈처럼 그림 위에 앉는 불투명한 흰 붓 먹 — 획의 몸통은 불투명하고 붓이 들리는 끝에서 살짝 옅어지는"
      },
      paper: {
        en: "no paper — the ground is a painted night sky, deep navy at the top easing to a pale winter horizon, one bright star, and a snow-covered field below with a wooden swing",
        ko: "종이가 아니라, 위는 짙은 남색에서 아래로 옅어지는 겨울 저녁 하늘을 그린 바탕 — 별 하나, 그 아래 눈 덮인 들과 나무 그네"
      },
      medium: {
        en: "one line of white brush Hangul written straight across the sky, the strokes thick and confident with slightly dry lifted ends",
        ko: "하늘을 가로질러 바로 쓴 한 줄의 흰 붓글씨 — 획이 넓고 자신 있으며 들린 끝이 조금 건조한"
      },
      props: {
        en: "a single small figure sitting on the swing far below the writing, and thin bare branches with a few pale pink blossoms at the lower right",
        ko: "글씨에서 한참 아래 그네에 앉은 작은 사람 하나, 오른쪽 아래로는 연분홍 꽃 몇 송이가 앉은 앙상한 가지"
      },
      finish: {
        en: "a soft digital painting with visible brush texture, snow falling as small bright particles, no photographic grain",
        ko: "붓 질감이 보이는 부드러운 디지털 회화, 밝은 작은 입자로 내리는 눈, 사진 입자 없이"
      },
      scene: {
        en: "the sky fills the upper two thirds and the snowfield holds the bottom, the writing crossing the sky above the swing",
        ko: "하늘이 위 3분의 2를 채우고 아래는 눈밭이며, 글씨는 그네 위 하늘을 가로지릅니다"
      },
      seed: { captionMode: "one", ink: "black", accent: "none", layout: "top", seal: "none", sealPos: "end", motion: "drift", ratio: "9:16" }
    },
    {
      id: "fog",
      emoji: "🌫️",
      label: "안개 풍경 글씨",
      paint: true,
      colourNote: {
        en: "Colour: the scene keeps its own grey — mist, water and wet planks — with one warm yellow lamp light in it, and the lettering stays white; no other colour is added.",
        ko: "색: 화면은 안개와 물과 젖은 마루의 회색을 그대로 지니고 그 안에 따뜻한 노란 가로등 빛 하나, 글씨는 희게 남습니다. 다른 색은 더하지 않습니다."
      },
      thumb: "calli/fog.jpg",
      thumbPos: "center 45%",
      caption: "화가 날 때는 뒤에서 걷는 사람이 되자",
      captions: [
        "화가 날 때는 뒤에서 걷는 사람이 되자",
        "서두르지 않아도 괜찮다",
        "안개가 걷히면 길이 보인다"
      ],
      inkNote: {
        en: "opaque white brush ink, soft and slightly translucent where the mist takes it",
        ko: "안개가 살짝 먹어 가는, 부드럽고 조금 비치는 불투명한 흰 붓 먹"
      },
      paper: {
        en: "no paper — a grey winter pier over water, mist lying over everything, a thin railing and wet wooden planks",
        ko: "종이가 아니라, 물 위로 안개가 깔린 회색 겨울 부두 — 가는 난간과 젖은 나무 마루"
      },
      medium: {
        en: "two lines of white brush Hangul laid across the mist, the strokes a little translucent where the fog takes them",
        ko: "안개 위에 얹은 두 줄의 흰 붓글씨 — 안개에 닿은 자리가 조금 비치는"
      },
      props: {
        en: "one warm yellow street lamp at the right of the railing, its light pooling on the wet planks and a yellow reflection trembling on the water; two small figures in winter coats stand at the railing with their backs turned",
        ko: "난간 오른쪽에 켜진 따뜻한 노란 가로등, 젖은 마루에 고이는 빛과 물 위로 흔들리는 노란 반영; 난간에 등을 돌리고 선 겨울 코트 차림의 작은 두 사람"
      },
      finish: {
        en: "muted monochrome photography with film grain and a single warm yellow light, nothing else moving",
        ko: "필름 입자가 있는 절제된 흑백 사진에 따뜻한 노란 빛 하나, 그 밖에 움직이는 것 없는"
      },
      scene: {
        en: "the mist holds the middle of the frame, the writing sits above the two figures and the lamp glows at the right",
        ko: "안개가 화면 가운데를 채우고, 글씨는 두 사람 위에 앉으며 가로등은 오른쪽에서 빛납니다"
      },
      seed: { captionMode: "two", ink: "black", accent: "none", layout: "top", seal: "none", sealPos: "end", motion: "light", ratio: "9:16" }
    },
    {
      id: "doodle",
      emoji: "🖍️",
      label: "낙서 엽서",
      evenStroke: true,
      colourNote: {
        en: "Colour: beside the ink there is only the teal of the drawn ladder, the orange of the scribbled sun and three tiny red hearts; nothing else is coloured.",
        ko: "색: 먹 말고는 그린 사다리의 청록, 끼적인 해의 주황, 작은 빨간 하트 셋뿐이고 그 밖에는 아무것도 칠하지 않습니다."
      },
      thumb: "calli/doodle.jpg",
      thumbPos: "center 45%",
      caption: "익숙하다는 이유로 아픔에 머물지 말자",
      captions: [
        "익숙하다는 이유로 아픔에 머물지 말자",
        "내려놓는 용기가 새 출발이 된다",
        "닫힌 길 너머에 또 다른 세상"
      ],
      paper: {
        en: "a plain white card, bright and unbent, lying flat and filling the frame",
        ko: "구김 없는 밝은 흰 카드지, 납작하게 놓여 화면을 채우는"
      },
      medium: {
        en: "a felt-tip marker in a rounded, quick everyday hand — strokes evenly thick, the felt edge just visible, the lines leaning gently as they run down the card",
        ko: "둥글고 빠른 생활 손글씨의 사인펜 — 획 굵기가 고르고 펠트 끝이 살짝 보이며, 카드를 따라 내려가며 줄이 조금씩 기우는"
      },
      props: {
        en: "a thin teal-blue ladder drawn in one continuous marker line up the left edge, an orange scribbled sun at its top, and three tiny red hearts",
        ko: "왼쪽 가장자리를 따라 한 번에 그어 올린 가는 청록 사다리, 그 위에 주황색으로 끼적인 해, 그리고 작은 빨간 하트 셋"
      },
      finish: {
        en: "a straight scan of the card in bright even daylight, no shadow and no table edge",
        ko: "밝고 고른 낮빛 아래 카드를 바로 스캔한 듯, 그림자도 탁자 윤곽도 없는"
      },
      scene: {
        en: "a short heading at the top and three short lines stacked below it, each a little shorter than the one above, the ladder rising along the left edge",
        ko: "위에 짧은 제목 한 줄, 그 아래 세 줄이 위에서 아래로 조금씩 짧아지며 쌓이고, 왼쪽 가장자리로 사다리가 올라갑니다"
      },
      seed: { captionMode: "block", ink: "black", accent: "yellow", layout: "center", seal: "square", sealPos: "br", motion: "still", ratio: "4:5" }
    },
    {
      id: "character",
      emoji: "💛",
      label: "캐릭터 편지",
      evenStroke: true,
      colourNote: {
        en: "Colour: besides the marker ink, colour appears only inside the drawn girl — a mustard sweater, a small red heart, a few yellow sparkles and one green clover; nothing else is coloured.",
        ko: "색: 마커 글씨 말고 색은 그려 넣은 여자아이 안에만 — 겨자색 스웨터, 작은 빨간 하트, 노란 반짝임 몇 점, 초록 클로버 하나 — 있고 그 밖에는 칠하지 않습니다."
      },
      thumb: "calli/character.jpg",
      thumbPos: "center 45%",
      caption: "먼저 나를 사랑하기로 했다",
      captions: [
        "먼저 나를 사랑하기로 했다",
        "모든 일이 잘 될 거야",
        "그게 답이야"
      ],
      inkNote: {
        en: "marker ink in two colours on one card — a warm dark-brown body with one or two phrases picked out in coral red",
        ko: "한 장의 카드에 두 가지 마커 잉크 — 따뜻한 진갈색 본문에 한두 구절만 산호빛 빨강으로"
      },
      paper: {
        en: "a bright white card with softly rounded corners, clean and unmarked",
        ko: "모서리가 부드럽게 둥근 밝은 흰 카드지, 깨끗하고 아무 표시 없는"
      },
      medium: {
        en: "thick marker handwriting, rounded and cheerful, the letters pressed firmly so the felt edge shows, one or two lines picked out in coral red",
        ko: "굵은 마커 손글씨 — 둥글고 밝으며 힘 있게 눌러 펠트 끝이 보이고, 한두 줄은 산호빛 빨강으로"
      },
      props: {
        en: "a small flat illustration at the lower right — a girl with a short brown bob and a mustard sweater holding a small red heart, drawn in simple flat shapes — with a few small yellow sparkles and one green clover doodle beside the text",
        ko: "오른쪽 아래의 작은 평면 일러스트 — 짧은 갈색 단발에 겨자색 스웨터를 입고 작은 빨간 하트를 든 여자아이, 단순한 평면 도형으로; 글씨 옆에는 노란 반짝임 몇 점과 초록 클로버 낙서"
      },
      finish: {
        en: "a flat scan of the card in soft even light, the card's white clean and true",
        ko: "부드럽고 고른 빛으로 카드를 바로 스캔한 듯, 카드의 흰색이 깨끗한"
      },
      scene: {
        en: "four short lines stack at the upper left and the girl stands at the lower right with the seal beside her",
        ko: "왼쪽 위에 네 줄이 쌓이고 오른쪽 아래에 여자아이가 서며 그 옆에 낙관이 놓입니다"
      },
      seed: { captionMode: "block", ink: "black", accent: "none", layout: "left", seal: "square", sealPos: "br", motion: "still", ratio: "4:5" }
    },
    {
      id: "dryflower",
      emoji: "🌿",
      label: "드라이플라워 카드",
      evenStroke: true,
      thumb: "calli/dryflower.jpg",
      thumbPos: "center 45%",
      caption: "인생은 돌고 돌아도 결국 돌아온다",
      captions: [
        "인생은 돌고 돌아도 결국 돌아온다",
        "마음먹기 나름이다",
        "천천히 가도 괜찮다"
      ],
      paper: {
        en: "a cream card standing upright, propped inside a dense bunch of dried white baby's-breath stems on a pale stone table",
        ko: "옅은 돌빛 탁자 위, 하얀 안개꽃 드라이 다발 사이에 세워 꽂아 둔 크림색 카드"
      },
      medium: {
        en: "a fine black pen — small, fluid, faintly cursive Hangul, the line pressing lightly so the letters stay narrow and quick",
        ko: "가는 검정 펜 — 작고 흐르는 듯 살짝 흘려 쓴 한글, 힘을 적게 주어 글자가 가늘고 빠른"
      },
      props: {
        en: "the dried stems crowding around the card and crossing in front of its lower edge, their tiny pale flowers catching the window light",
        ko: "카드 사방을 에워싸고 아래 가장자리 앞으로 비스듬히 지나가는 드라이 줄기, 창빛을 받는 자잘한 꽃송이"
      },
      finish: {
        en: "a close photograph in soft window light with shallow depth of field — the card sharp, the stems falling softly out of focus",
        ko: "부드러운 창빛의 근접 사진, 얕은 심도 — 카드는 선명하고 줄기는 부드럽게 흐려지는"
      },
      scene: {
        en: "three short lines sit in the middle of the card and the stems cross the lower edge",
        ko: "카드 가운데에 세 줄이 앉고, 줄기가 아래 가장자리를 가로지릅니다"
      },
      seed: { captionMode: "block3", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "end", motion: "still", ratio: "4:5" }
    },
    {
      id: "notebook",
      emoji: "✒️",
      label: "색잉크 노트",
      thumb: "calli/notebook.jpg",
      colourNote: {
        en: "Colour: the only colour is the line-by-line ink on the page; the wooden pen and steel nib keep their own natural tones and nothing else is tinted.",
        ko: "색: 색은 줄마다 다른 잉크뿐이고, 나무 손잡이 펜과 강철 촉은 본래의 색 그대로이며 그 밖에는 아무것도 칠하지 않습니다."
      },
      thumbPos: "center 45%",
      caption: "뭐든 적당히가 좋다",
      captions: [
        "뭐든 적당히가 좋다",
        "사랑에도 일에도 적당히",
        "참는 것도 적당히 하자"
      ],
      inkNote: {
        en: "several dip-pen inks used a line at a time on one page — a violet first line, a soft grey-black body and one coral line, each pooling darkly at the end of thick strokes",
        ko: "한 장에 줄마다 다른 딥펜 잉크 — 첫 줄은 제비꽃빛, 본문은 부드러운 회흑색, 한 줄은 산호빛이며, 두꺼운 획 끝마다 잉크가 진하게 고이는"
      },
      paper: {
        en: "a cream unruled notebook page, its edge visible, with a soft window shadow across the upper left corner",
        ko: "줄 없는 크림색 노트 한 장, 가장자리가 보이고 왼쪽 위 모서리에 창문 그림자가 부드럽게 드리운"
      },
      medium: {
        en: "a fine steel dip pen with a flexible point — hairline upstrokes against heavy downstrokes, ink pooling at the end of every thick stroke and the nib's pressure marks left behind",
        ko: "촉이 유연한 강철 딥펜 — 올라가는 획은 머리카락처럼 가늘고 내려가는 획은 무겁게, 두꺼운 획 끝마다 잉크가 고이고 촉의 압력 자국이 남는"
      },
      props: {
        en: "a wooden-handled dip pen with a steel nib resting at the lower left, out of focus, casting a long shadow across the page",
        ko: "왼쪽 아래에 초점 밖으로 놓인 나무 손잡이 딥펜과 강철 촉, 지면을 가로질러 길게 드리운 그림자"
      },
      finish: {
        en: "an overhead photograph in cool daylight, the page filling the frame and its fine paper texture visible",
        ko: "서늘한 낮빛의 위에서 내려다본 사진, 지면이 화면을 채우고 고운 종이 결이 보이는"
      },
      scene: {
        en: "five short lines fill the upper two thirds of the page and the pen lies below them",
        ko: "지면 위 3분의 2를 다섯 줄이 채우고 그 아래에 펜이 놓입니다"
      },
      seed: { captionMode: "block5", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "br", motion: "still", ratio: "4:5" }
    },
    {
      id: "stilllife",
      emoji: "🎃",
      label: "수채 그림글씨",
      colourNote: {
        en: "Colour: the only colour is the pumpkin's watercolour — warm orange and ochre inside the painted fruit and a cool shadow beneath it; everything else is ink and bare paper.",
        ko: "색: 색은 호박의 수채뿐 — 그려진 열매 안의 따뜻한 주황과 오커, 그 아래 서늘한 그림자 — 이고 나머지는 먹과 빈 종이입니다."
      },
      thumb: "calli/stilllife.jpg",
      thumbPos: "center 45%",
      caption: "속이 달면 됐다",
      captions: [
        "속이 달면 됐다",
        "겉보다 속이 먼저 익는다",
        "단단한 마음이 오래 간다"
      ],
      paper: {
        en: "a white sheet with a thin deckled edge, mounted on a pale grey mat",
        ko: "가는 수제 가장자리가 있는 흰 종이 한 장, 옅은 회색 매트에 올린"
      },
      medium: {
        en: "a brush of black ink writing down the right side in one vertical column — characters unequal, the last set larger with a long pulled-down final stroke",
        ko: "오른쪽으로 세로 한 줄을 내려 쓴 검정 붓글씨 — 글자 크기가 고르지 않고 끝 글자를 가장 크게 길게 내려 뽑은"
      },
      props: {
        en: "a single ripe pumpkin painted in watercolour at the left of the sheet — warm orange and ochre ribs, the paper showing through the wash, a soft shadow beneath",
        ko: "지면 왼쪽에 수채로 그린 잘 익은 호박 하나 — 주황과 오커의 골이 따뜻하고 수채 아래로 종이가 비치며 아래로 부드러운 그림자"
      },
      finish: {
        en: "a straight-on photograph of the mounted sheet in warm daylight, the mat just visible at the edges",
        ko: "따뜻한 낮빛 아래 매트째 정면에서 찍은 사진, 가장자리에 매트가 조금 보이는"
      },
      scene: {
        en: "the painted pumpkin holds the left half, the vertical column stands at the right, bare paper between them",
        ko: "수채 호박이 왼쪽 절반을 차지하고 오른쪽에 세로 한 줄이 서며, 그 사이는 빈 종이입니다"
      },
      seed: { captionMode: "vertical", ink: "black", accent: "yellow", layout: "side", seal: "square", sealPos: "br", motion: "still", ratio: "4:5" }
    },
    {
      id: "street",
      emoji: "🚲",
      label: "거리 그림 위 글씨",
      colourNote: {
        en: "Colour: the painted corner keeps its own muted palette — cool grey, warm sand, sage and one rust-red accent — and the lettering stays plain dark ink; no colour is added to the bare paper.",
        ko: "색: 그린 모퉁이는 회색·모래색·세이지에 녹빛 한 점의 차분한 색을 그대로 지니고, 글씨는 먹빛 그대로입니다. 빈 종이에는 아무 색도 더하지 않습니다."
      },
      thumb: "calli/street.jpg",
      thumbPos: "center 45%",
      caption: "걷다 보면 동네가 그림이 된다",
      captions: [
        "걷다 보면 동네가 그림이 된다",
        "낯선 골목이 제일 오래 남는다",
        "여행은 천천히 걷는 것"
      ],
      paper: {
        en: "a warm white sheet whose lower two thirds carry a painted neighbourhood corner, the upper third left as bare paper",
        ko: "아래 3분의 2에 동네 모퉁이를 그린 따뜻한 흰 종이 한 장, 위 3분의 1은 아무것도 없는 빈 종이로 둔"
      },
      medium: {
        en: "a brush of dark ink writing one line of Hangul across the bare upper paper, the strokes confident with dry lifted ends",
        ko: "빈 위쪽 종이를 가로질러 한 줄을 쓴 어두운 붓글씨 — 획이 자신 있고 들린 끝이 건조한"
      },
      props: {
        en: "the painted corner below: a small shop with a canvas awning, a bicycle leaning on a plaster wall, two people standing and talking, a potted plant, a striped pavement and a thin bare tree — broad matte gouache shapes with visible brush edges in cool grey, warm sand, sage and one rust-red accent",
        ko: "아래에 그린 동네 모퉁이 — 천막을 두른 작은 가게, 회벽에 기댄 자전거, 서서 이야기하는 두 사람, 화분, 줄무늬 보도, 앙상한 나무 한 그루. 회색·모래색·세이지에 녹빛 한 점을 얹은, 붓 끝이 보이는 넓고 무딘 과슈 면"
      },
      finish: {
        en: "a scan of the sheet, the paint matte and flat with the bare paper showing around the edges, no perspective distortion",
        ko: "지면을 그대로 스캔한 듯 무광의 평평한 그림, 가장자리로 빈 종이가 보이고 원근 왜곡이 없는"
      },
      scene: {
        en: "the writing sits alone in the empty upper paper and the painted street fills the lower two thirds",
        ko: "글씨는 위쪽 빈 종이에 홀로 앉고, 그려진 거리가 아래 3분의 2를 채웁니다"
      },
      seed: { captionMode: "one", ink: "black", accent: "sage", layout: "top", seal: "square", sealPos: "br", motion: "breathe", ratio: "4:5" }
    },
    {
      id: "classic",
      emoji: "📜",
      label: "고서 두 줄",
      thumb: "calli/classic.jpg",
      thumbPos: "center 45%",
      caption: "말은 뜻을 다 담지 못한다",
      captions: [
        "말은 뜻을 다 담지 못한다",
        "들은 것만으로 사람을 다 알 수는 없다",
        "여백이 있어야 마음이 읽힌다"
      ],
      paper: {
        en: "one sheet of aged hanji the colour of old book paper — warm ochre-beige, its fibres visible and two faint water stains blooming at the edges, no table and no prop",
        ko: "옛 책 종이 빛으로 익은 한지 한 장 — 따뜻한 오커빛 바탕에 섬유가 보이고 가장자리로 옅은 물 자국 두어 개가 번진, 탁자도 소품도 없는"
      },
      medium: {
        en: "a firm brush with dense lamp-black ink writing two vertical columns of equal height, the characters square and a little heavy, each stroke closed with a thickened press where the brush halted",
        ko: "진한 등유 먹을 먹인 단단한 붓으로 같은 높이의 세로 두 줄을 내려 쓴 글씨 — 글자는 네모 반듯하고 조금 묵직하며, 붓이 멈춘 획 끝마다 힘이 눌려 굵어진"
      },
      props: {
        en: "no props at all — only the sheet, its faint stains and the thin shadow of its own curling edge",
        ko: "소품은 전혀 없이, 지면과 옅은 물 자국, 살짝 말린 가장자리의 가는 그림자뿐인"
      },
      finish: {
        en: "a straight-on photograph of the sheet in soft window light, the stains and the fibre true, the paper filling the frame",
        ko: "부드러운 창빛 아래 지면을 정면에서 찍은 사진, 물 자국과 섬유가 그대로이고 지면이 화면을 채우는"
      },
      colourNote: {
        en: "Colour: the only colour is the aged paper's own ochre and the cinnabar of the seal; the ink stays lamp-black and nothing else is tinted.",
        ko: "색: 색은 낡은 종이 본래의 오커빛과 낙관의 주홍뿐이고, 먹은 등유 검정 그대로이며 그 밖에는 아무것도 칠하지 않습니다."
      },
      scene: {
        en: "two vertical columns stand side by side at the centre, the right column read first, with wide empty margins left and right",
        ko: "세로 두 줄이 가운데에 나란히 서고 오른쪽 줄을 먼저 읽으며, 좌우로 넓은 빈 여백이 남습니다"
      },
      seed: { captionMode: "vcols", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "bl", motion: "breathe", ratio: "4:5" }
    },
    {
      id: "leafline",
      emoji: "🍁",
      label: "낙엽 줄 글씨",
      thumb: "calli/leafline.jpg",
      thumbPos: "center 45%",
      caption: "낙엽아 천천히 떨어져라",
      captions: [
        "낙엽아 천천히 떨어져라",
        "바람이 지나면 마음도 조금 놓인다",
        "지는 것도 계절이 하는 일"
      ],
      paper: {
        en: "no paper — the ground is a warm grey plaster wall, softly lit and a little uneven, with one thin taut string stretched horizontally across the middle of the frame",
        ko: "종이가 아니라, 부드러운 빛이 드는 조금 울퉁불퉁한 회색 회벽 — 화면 가운데를 팽팽한 가는 실 한 줄이 가로지르는"
      },
      medium: {
        en: "a black brush-pen hand written straight onto the wall, rounded and light, the letters of each line gathering closer as the line ends",
        ko: "벽 위에 바로 쓴 검정 붓펜 손글씨 — 둥글고 힘이 가벼우며 줄 끝으로 갈수록 글자가 조금씩 모이는"
      },
      props: {
        en: "real dried autumn leaves hung from the string on short threads — a rust maple, an ochre ginkgo and one dull red leaf — their curled edges and dry stems catching the light",
        ko: "실에 짧게 매달린 진짜 마른 가을잎 — 녹빛 단풍잎, 오커빛 은행잎, 칙칙한 붉은 잎 하나 — 말린 가장자리와 마른 잎자루가 빛을 받는"
      },
      finish: {
        en: "a straight-on photograph of the wall in soft daylight, shallow depth of field so the nearest leaves blur, real dry-leaf texture and the faint shadow of the string on the plaster",
        ko: "부드러운 낮빛 아래 벽을 정면에서 찍은 사진, 가까운 잎은 흐려지는 얕은 심도, 진짜 마른 잎의 질감과 회벽 위 실 그림자"
      },
      colourNote: {
        en: "Colour: the scene keeps the wall's warm grey and the leaves' own rust, ochre and dull red; the lettering is plain black and no other colour is added.",
        ko: "색: 화면은 회벽의 따뜻한 회색과 잎이 지닌 녹빛·오커·칙칙한 붉은색을 그대로 지니고, 글씨는 검정 그대로이며 다른 색은 더하지 않습니다."
      },
      scene: {
        en: "the phrase is written in two short lines just above the string, and the leaves hang below it at the centre of the wall",
        ko: "문구가 실 바로 위에 두 줄로 짧게 쓰이고, 실 아래 가운데로 잎이 매달립니다"
      },
      seed: { captionMode: "two", ink: "black", accent: "none", layout: "top", seal: "square", sealPos: "br", motion: "drift", ratio: "4:5" }
    },
    {
      id: "chrys",
      emoji: "🌼",
      label: "국화 곁들인 붓글씨",
      thumb: "calli/chrys.jpg",
      thumbPos: "center 45%",
      caption: "그러면 이제 시작해 볼까",
      captions: [
        "그러면 이제 시작해 볼까",
        "마음이 가는 대로 살아보자",
        "오늘의 나를 응원한다"
      ],
      paper: {
        en: "a clean white sheet, smooth and cool, filling the frame with a plain margin all round",
        ko: "결이 고르고 서늘한 흰 종이 한 장, 사방에 단정한 여백을 두고 화면을 채우는"
      },
      medium: {
        en: "a brush with black ink writing short flowing Hangul lines — characters uneven in size, two or three of them linked in a quick cursive run, the lifted ends splitting dry",
        ko: "검정 먹을 먹인 붓으로 쓴 짧고 흐르는 한글 — 글자 크기가 고르지 않고 두세 글자가 빠른 흘림으로 이어지며, 들린 획 끝이 건조하게 갈라지는"
      },
      props: {
        en: "one watercolour chrysanthemum at the lower left — coral-red petals tipped with a deeper red around a small yellow-green heart, on a thin dark stem with two narrow leaves — painted wet so the colour bleeds a little into the paper",
        ko: "왼쪽 아래에 놓인 수채 국화 한 송이 — 연한 노란빛 꽃심 둘레로 산호빛 꽃잎 끝이 더 진한 붉은색으로 번지고, 가는 짙은 줄기에 좁은 잎 두 장이 달린 — 젖은 채로 그려 색이 종이로 살짝 스며든"
      },
      finish: {
        en: "a flat overhead photograph of the sheet in soft even light, the painted petals drying a shade darker at their edges",
        ko: "부드럽고 고른 빛의 위에서 내려다본 사진, 그린 꽃잎이 마르며 가장자리가 한 톤 진해진"
      },
      colourNote: {
        en: "Colour: the only colour is the chrysanthemum's coral-red watercolour and the deep green of its stem; everything else is ink and white paper.",
        ko: "색: 색은 국화의 산호빛 수채와 줄기의 짙은 초록뿐이고, 나머지는 먹과 흰 종이입니다."
      },
      scene: {
        en: "the writing fills the upper two thirds of the sheet and the chrysanthemum rises from the lower left, its stem crossing under the last line",
        ko: "글씨가 지면 위 3분의 2를 채우고, 국화가 왼쪽 아래에서 올라와 줄기가 마지막 줄 아래를 가로지릅니다"
      },
      seed: { captionMode: "scatter", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "br", motion: "still", ratio: "4:5" }
    },
    {
      id: "bigfirst",
      emoji: "🖊️",
      label: "대자 붓글씨",
      thumb: "calli/bigfirst.jpg",
      thumbPos: "center 45%",
      caption: "꿈꾸던 어른이 되었나요",
      captions: [
        "꿈꾸던 어른이 되었나요",
        "그때의 나에게 지금을 보여주고 싶다",
        "아직 늦지 않았다고 말해준다"
      ],
      paper: {
        en: "an off-white sheet of thick calligraphy paper given entirely to the writing, its lower edge just visible with a soft curl",
        ko: "두꺼운 서예지 한 장 전체를 글씨에 내준 오프화이트 바탕, 아래 가장자리가 살짝 말려 보이는"
      },
      medium: {
        en: "one broad brush heavy with black ink — the opening word pressed out enormous, its strokes wide with a wet blot where the brush rested and dry split ends where it lifted — while the rest of the phrase runs small and quick beneath it in the same hand",
        ko: "검정 먹을 흠뻑 먹인 넓은 붓 하나 — 첫 단어를 아주 크게 밀어내 획이 넓고 붓이 머문 자리에 먹이 고이며 들린 끝은 건조하게 갈라지고, 이어지는 말은 같은 손으로 그 아래에 작고 빠르게 이어지는"
      },
      props: {
        en: "no props; the bottom third of the sheet is left empty",
        ko: "소품 없이, 지면 아래 3분의 1을 비워 둔"
      },
      finish: {
        en: "a straight photograph of the sheet in even daylight, the wet blots still slightly glossy and the dry ends pale",
        ko: "고른 낮빛 아래 지면을 정면에서 찍은 사진, 젖은 자리는 아직 조금 윤이 나고 마른 끝은 옅은"
      },
      colourNote: {
        en: "Colour: ink and the seal's cinnabar only; the paper keeps its own off-white and nothing else is tinted.",
        ko: "색: 먹과 낙관의 주홍뿐이고, 종이는 본래의 오프화이트 그대로이며 그 밖에는 아무것도 칠하지 않습니다."
      },
      scene: {
        en: "the first word fills the upper left as one broad black mass, the remainder runs small toward the right, and the lower third stays open paper",
        ko: "첫 단어가 왼쪽 위를 하나의 넓은 검정 덩어리로 채우고, 나머지 말이 오른쪽으로 작게 이어지며, 아래 3분의 1은 빈 종이로 남습니다"
      },
      seed: { captionMode: "bigFirst", ink: "black", accent: "none", layout: "left", seal: "square", sealPos: "bl", motion: "brush", ratio: "4:5" }
    },
    {
      id: "overphoto",
      emoji: "📷",
      label: "사진 위 손글씨",
      photoGround: true,
      thumb: "calli/overphoto.jpg",
      thumbPos: "center 45%",
      caption: "기분 좋은 날은 따로 있지 않다",
      captions: [
        "기분 좋은 날은 따로 있지 않다",
        "마음먹기 나름인 하루",
        "오늘을 좋은 날로 만들면 된다"
      ],
      inkNote: {
        en: "opaque black brush-pen ink, warm and a little soft at the edges, laid straight over the photograph",
        ko: "사진 위에 바로 얹은 불투명한 검정 붓펜 잉크 — 따뜻하고 가장자리가 조금 부드러운"
      },
      paper: {
        en: "no paper — the ground is a real photograph: a bright snowfield under soft overcast light, one red maple leaf lying on the snow at the lower right, the horizon melted out of focus",
        ko: "종이가 아니라, 부드러운 흐린 빛 아래 밝은 눈밭을 찍은 실제 사진 — 오른쪽 아래 눈 위에 붉은 단풍잎 한 장이 놓이고 지평선은 초점 밖으로 부드럽게 풀린"
      },
      medium: {
        en: "a black brush-pen hand written straight across the photograph, rounded and springy, the letters swelling and shrinking as the hand moves",
        ko: "사진 위를 가로질러 바로 쓴 검정 붓펜 손글씨 — 둥글고 탄력 있게, 손이 움직이는 대로 글자가 커졌다 작아지는"
      },
      props: {
        en: "the photograph's own subject only — the red maple leaf and the faint tracks pressed into the snow; nothing is added on top of the picture",
        ko: "사진이 이미 가진 것뿐 — 붉은 단풍잎과 눈 위에 남은 희미한 발자국이고, 그림 위에 다른 사물을 더하지 않는"
      },
      finish: {
        en: "a photograph with a shallow depth of field, its snow almost white and its highlight soft, the ink sitting crisply on top of it",
        ko: "얕은 심도의 사진, 눈은 거의 희고 하이라이트는 부드러우며, 그 위에 잉크가 또렷하게 앉은"
      },
      colourNote: {
        en: "Colour: the photograph keeps its own winter palette — snow white, a soft grey sky and one red leaf; the lettering stays black and no other colour is added.",
        ko: "색: 사진은 겨울의 색을 그대로 지니고 — 눈의 흰색, 부드러운 회색 하늘, 붉은 잎 한 장 — 글씨는 검정 그대로이며 다른 색은 더하지 않습니다."
      },
      scene: {
        en: "the phrase is written in two loose lines across the upper half of the photograph, the red leaf lying alone below at the lower right",
        ko: "문구가 사진 위쪽 절반을 가로질러 두 줄로 느슨하게 쓰이고, 붉은 잎이 오른쪽 아래에 홀로 놓입니다"
      },
      seed: { captionMode: "two", ink: "black", accent: "none", layout: "top", seal: "square", sealPos: "br", motion: "drift", ratio: "4:5" }
    },
    {
      id: "inksea",
      emoji: "🐙",
      label: "수묵 바다 생물",
      thumb: "calli/inksea.jpg",
      thumbPos: "center 45%",
      caption: "있으니 당연했고 없으니 소중했다",
      captions: [
        "있으니 당연했고 없으니 소중했다",
        "가진 것에 만족하는 하루",
        "잃고 나서야 알게 되는 것들"
      ],
      inkNote: {
        en: "dense lamp-black brush ink — the caption in confident downward strokes, and the same ink diluted to pale greys for the creature's wash",
        ko: "진한 등유 먹 — 캡션은 자신 있게 내려 쓴 획이고, 같은 먹을 옅게 풀어 바다 생물의 담채에 쓰는"
      },
      paper: {
        en: "a warm cream sheet of hanji, a little larger than the painting, kept plain without a mat",
        ko: "그림보다 조금 큰 따뜻한 크림색 한지 한 장, 매트 없이 단정하게 둔"
      },
      medium: {
        en: "a brush writing the phrase down one side in short vertical strokes, characters uneven and quick, the lifted ends drying out",
        ko: "한쪽으로 짧은 세로 획을 내려 쓴 붓글씨 — 글자가 고르지 않고 빠르며 들린 끝이 마르는"
      },
      props: {
        en: "one sea creature painted in ink wash at the centre — an octopus, a crab or a prawn — its shape built from a few wet grey washes, the head sharpened with black and the tentacles or claws thinning to pale grey where they trail",
        ko: "가운데에 먹으로 그린 바다 생물 하나 — 문어나 꽃게, 새우 — 젖은 회색 담채 몇 번으로 형태를 잡고, 머리는 검게 또렷하며 다리나 집게는 끝으로 갈수록 옅은 회색으로 풀리는"
      },
      finish: {
        en: "a straight-on photograph of the sheet on a plain wall, the washes showing their soft drying edges and the paper's warmth holding through",
        ko: "빈 벽에 붙은 지면을 정면에서 찍은 사진, 담채의 부드러운 마른 가장자리와 종이의 따뜻함이 그대로 보이는"
      },
      colourNote: {
        en: "Colour: the only colour is the ink itself in its greys and the cinnabar of the seal; the paper keeps its cream tone and nothing else is tinted.",
        ko: "색: 색은 먹이 내는 회색과 낙관의 주홍뿐이고, 종이는 크림색 그대로이며 그 밖에는 아무것도 칠하지 않습니다."
      },
      scene: {
        en: "the ink creature holds the left two thirds of the sheet and the short vertical caption runs down the right, bare paper between them",
        ko: "먹으로 그린 생물이 왼쪽 3분의 2를 차지하고 오른쪽으로 짧은 세로 캡션이 내려가며, 그 사이는 빈 종이입니다"
      },
      seed: { captionMode: "vertical", ink: "black", accent: "none", layout: "side", seal: "square", sealPos: "br", motion: "still", ratio: "4:5" }
    },
    {
      id: "freeform",
      emoji: "🎇",
      label: "자유 얽힘 붓글씨",
      thumb: "calli/freeform.jpg",
      thumbPos: "center 45%",
      caption: "소중한 것은 늘 곁에 있었다",
      captions: [
        "소중한 것은 늘 곁에 있었다",
        "당연한 것들이 나를 살게 한다",
        "없어서 알게 된 마음"
      ],
      paper: {
        en: "a plain white sheet of calligraphy paper, untextured, its edge nowhere drawn",
        ko: "질감 없이 깨끗한 흰 서예지 한 장, 종이의 경계는 어디에도 그리지 않은"
      },
      medium: {
        en: "one brush working at wildly different sizes — two characters pushed out huge and black, a wet blot pooling where the brush paused, the rest of the phrase threaded between them small and thin — the whole composition set free instead of lined up",
        ko: "한 붓으로 크기를 크게 달리해 쓴 글씨 — 큰 글자 둘은 검게 밀어내고 붓이 머문 자리에 먹이 고이며, 나머지 말은 그 사이로 작고 가늘게 지나가는, 줄을 맞추지 않고 풀어 놓은 구성"
      },
      props: {
        en: "no props; the composition itself is the picture",
        ko: "소품 없이, 구성 자체가 그림인"
      },
      finish: {
        en: "a flat overhead scan of the sheet in even light, the wet blots glossy and the thin strokes dry where the ink ran out",
        ko: "고른 빛으로 지면을 바로 스캔한 듯, 젖은 자리는 윤이 나고 먹이 마른 가는 획은 옅은"
      },
      colourNote: {
        en: "Colour: black ink and the seal's cinnabar only, on plain white paper.",
        ko: "색: 깨끗한 흰 종이 위 검정 먹과 낙관의 주홍뿐입니다."
      },
      scene: {
        en: "characters of very different sizes interlock across the centre, the two largest masses held low and to the left, the thin ones climbing between them",
        ko: "크기가 크게 다른 글자들이 가운데에서 서로 얽히고, 가장 큰 두 덩어리는 아래 왼쪽에, 가는 글자들은 그 사이로 올라갑니다"
      },
      seed: { captionMode: "interlock", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "end", motion: "still", ratio: "4:5" }
    },
    {
      id: "snowbench",
      emoji: "🌨️",
      label: "설경 벤치 캘리",
      paint: true,
      thumb: "calli/snowbench.jpg",
      thumbPos: "center 45%",
      caption: "눈이 그치면 다시 걸어보자",
      captions: [
        "눈이 그치면 다시 걸어보자",
        "겨울은 천천히 오고 마음도 천천히 녹는다",
        "소복이 쌓인 하루를 견뎌 낸 나에게"
      ],
      paper: {
        en: "no paper at all — the ground is a painted winter park at dusk: fresh snow lying deep and unmarked across the whole scene, the far edge of the park melting into pale grey mist",
        ko: "종이가 아니라, 해 질 무렵의 겨울 공원을 그린 바탕 — 장면 전체에 새 눈이 소복하게 쌓여 있고, 공원의 먼 가장자리는 옅은 회색 안개로 풀립니다"
      },
      medium: {
        en: "a brush with black ink writing three short lines straight onto the painting — a clean, upright, deliberately firm hand, the strokes ending square where the brush lifts, and the last line set one step smaller in soft grey ink so it reads as a quiet caption beneath the other two",
        ko: "그림 위에 바로 쓴 검정 붓글씨 세 줄 — 반듯하고 곧추선, 힘을 주어 또박또박 쓴 손이며 획 끝이 붓이 들린 자리에서 네모지게 끊깁니다. 마지막 한 줄은 한 단계 작게, 부드러운 회색 먹으로 내려앉아 조용한 캡션처럼 읽힙니다"
      },
      props: {
        en: "the painted furniture of the park only — a snow-laden wooden slat bench and a tall vintage cast-iron lamp post standing at the right side, bare thin trees behind them, and a single line of footprints leading away from the bench",
        ko: "공원이 이미 가진 것뿐 — 오른쪽에 눈을 이고 있는 나무 널 벤치와 키 큰 빈티지 주철 가로등, 그 뒤로 앙상한 나무들, 벤치에서 멀어지는 한 줄의 발자국"
      },
      finish: {
        en: "a soft winter watercolour-and-gouache painting with visible brush texture, a flat even dusk light, and no photographic grain",
        ko: "붓 질감이 보이는 부드러운 겨울 수채·과슈 그림, 고른 저녁 빛, 사진 입자 없이"
      },
      colourNote: {
        en: "Colour: snow white, cool blue-grey shadow and black ink only; the painting is left entirely in greys and nothing in the frame is tinted warmly.",
        ko: "색: 눈의 흰색, 푸른 회색 그림자, 검정 먹뿐입니다. 그림의 나머지는 회색으로 남고, 화면 어디에도 따뜻한 색을 더하지 않습니다."
      },
      scene: {
        en: "the painted park fills the right two thirds — bench and lamp post near the right edge, mist and thin trees behind — while the left third stays open white paper where the three lines of writing sit at mid height",
        ko: "그린 공원이 오른쪽 3분의 2를 채우고 — 벤치와 가로등이 오른쪽 가장자리 가까이, 그 뒤로 안개와 앙상한 나무 — 왼쪽 3분의 1은 빈 흰 종이로 남아 그 가운데 높이에 세 줄의 글씨가 앉습니다"
      },
      seed: { captionMode: "block3", ink: "black", accent: "none", layout: "left", seal: "square", sealPos: "br", motion: "breathe", ratio: "4:5" }
    },
    {
      id: "aquaflor",
      emoji: "🪷",
      label: "수채화 꽃 캘리",
      thumb: "calli/aquaflor.jpg",
      thumbPos: "center 45%",
      caption: "조금 느려도 제 계절에 핀다",
      captions: [
        "조금 느려도 제 계절에 핀다",
        "마음이 머문 자리에 꽃이 핀다",
        "서두르지 않아도 피어나는 날이 온다"
      ],
      paper: {
        en: "a clean white sheet of hanji, its fibre smooth and faint, no table edge and no shadow, filling the frame with a plain margin all round",
        ko: "결이 곱고 섬유가 희미하게 비치는 깨끗한 흰 한지 한 장, 탁자도 그림자도 없이 사방에 단정한 여백을 두고 화면을 채웁니다"
      },
      medium: {
        en: "a fine brush with black ink writing four short Hangul lines — thin crisp strokes that swell at the downstroke and taper to a dry point where the brush lifts, the spacing uneven, one or two characters set a little larger",
        ko: "검정 먹을 먹인 가는 붓으로 쓴 짧은 한글 네 줄 — 획이 가늘고 또렷하며 내려가는 자리에서 살짝 부풀고 붓이 들린 끝은 마른 점으로 잦아들며, 자간이 고르지 않고 한두 글자가 조금 큽니다"
      },
      props: {
        en: "two open blossoms at the lower left, painted in translucent sky-blue and teal watercolour, each with a fine dark pen outline around its petals and the wash bleeding a little past that line, a small ochre-yellow centre and a thin stem; the rest of the sheet is empty",
        ko: "왼쪽 아래에 피어난 꽃 두 송이 — 맑고 투명한 하늘색·청록색 수채로 그리고 꽃잎마다 가는 짙은 펜선 윤곽을 둘러 물감이 그 선 밖으로 살짝 번지게 했으며, 작은 황토색 꽃심과 가는 줄기가 있고 종이의 나머지는 비어 있는"
      },
      finish: {
        en: "a flat overhead scan of the sheet, the watercolour drying darker at its edges, the paper's white clean and untouched",
        ko: "지면을 바로 스캔한 듯한 평면, 수채가 마르며 가장자리가 조금 진해지고 종이의 흰색은 깨끗하게 남은"
      },
      colourNote: {
        en: "Colour: the only colour is the sky-blue and teal watercolour of the two blossoms and their ochre centres; the writing and the paper stand apart from it and no other tint is added.",
        ko: "색: 색은 두 송이 꽃의 하늘색·청록색 수채와 황토색 꽃심뿐이고, 글씨와 종이는 그와 따로 있으며 다른 색조는 더하지 않습니다."
      },
      scene: {
        en: "the four lines of writing hold the upper middle of the sheet and the two blossoms open at the lower left, with bare white paper between them and a wide margin all round",
        ko: "네 줄의 글씨가 지면 위쪽 가운데를 잡고 두 송이 꽃이 왼쪽 아래에서 피어나며, 그 사이는 빈 흰 종이이고 사방에 넓은 여백이 남습니다"
      },
      seed: { captionMode: "block", ink: "black", accent: "none", layout: "center", seal: "square", sealPos: "br", motion: "light", ratio: "4:5" }
    }
  ];

  /* ---------- 문구 다듬기 ---------- */
  function clean(str) {
    return String(str || "").replace(/[\n\r"]+/g, " ").replace(/\s+/g, " ").trim();
  }

  MPS.register({
    id: "calli",
    order: 8,
    name: "CALLI",
    engName: "CALLI",
    tab: "캘리그라피",
    tabSub: "손글씨 · 낙관",
    accent: "#b4342c",
    accentSoft: "#f7e3df",
    ink: "#241f19",
    tagline: "한 문장을, 손끝으로",
    summary:
      "손글씨가 놓인 자리마다 결이 다른 캘리그라피 스타일. 붓펜 엽서, 딥펜 필사, 두꺼운 먹 붓, 찢은 종이 위 데스크 사진, 흑백 필기 영상, 수채 풍경, 무드 콜라주, 미니멀 카드, 크라프트 태그, 흰 천 위 낙관, 그리고 장미를 곁들인 먹글씨·밤하늘과 안개 위 흰 글씨·사다리를 그린 낙서 엽서·캐릭터와 마커 글씨·드라이플라워 카드·여러 색 잉크 노트·수채 정물 그림글씨·그림 위 거리 글씨·낡은 한지 위 세로 두 줄·회벽에 매단 낙엽 줄·국화를 곁들인 붓글씨·첫 단어를 크게 쓴 대자 붓글씨·사진 위에 바로 쓴 손글씨·수묵 담채 바다 생물·크기가 얽힌 자유 구성·설경 벤치 캘리·수채화 꽃 캘리까지 — 문구와 작가명을 적으면 그 결에 맞는 캘리그라피 프롬프트가 이미지·영상 각 영문·국문으로 나옵니다. 작가명은 붉은 낙관에 새겨집니다.",
    hero: { src: "calli/seal.jpg", alt: "흰 무명천 위에 세로로 내려 쓴 검정 붓글씨와 붉은 정방 낙관", pos: "center 45%" },
    facts: [
      { k: "바탕", v: "종이 · 천 · 그림", d: "스타일마다 다른 지면" },
      { k: "도구", v: "붓 · 딥펜 · 붓펜 · 마커", d: "굵기 대비와 건필" },
      { k: "문구", v: "직접 입력", d: "기본 글귀도 함께 제공" },
      { k: "낙관", v: "벼리 (붉은 인주)", d: "정방 · 둥근 · 없이" }
    ],
    dna: [
      {
        tag: "01 · 바탕", swatch: "#F4E7C6", title: "작품이 놓인 자리",
        body: "캘리그라피는 글씨만으로 완성되지 않습니다. 연노랑 엽서지, 회색기 도는 한지, 옛 책처럼 익은 오커빛 한지, 물결진 수제지, 뜯은 크라프트, 흰 무명천, 회벽, 혹은 그림이나 사진이 깔린 바탕 — 카드마다 바탕이 먼저 정해지고 그 위에 글씨가 앉습니다. 그림·사진 바탕일 때는 밤하늘·안개 낀 부두·그려 넣은 동네 모통이·눈밭 사진처럼 하늘이나 빈 자리를 넓게 남겨 글씨가 숨 쉴 자리를 먼저 만들어 둡니다.",
        spec: "바탕 고정 · 그림·사진 바탕은 빈 하늘/빈 자리 확보 · 탁자·접시 등 다른 사물 배제"
      },
      {
        tag: "02 · 손", swatch: "#17130F", title: "폰트가 아닌 손",
        body: "획의 굵기는 힘에 따라 숨을 쉬고, 글자 사이 간격은 고르지 않으며, 가로선은 몇 도씩 흔들립니다. 획 끝은 붓이 들리며 마르고 갈라집니다. 완벽하게 반듯한 글리프나 활자처럼 인쇄된 느낌은 이 스타일의 반대편입니다.",
        spec: "필압 변화 · 고르지 않은 자간 · 살짝 흔들리는 기준선 · 건필 끝"
      },
      {
        tag: "03 · 도구", swatch: "#6E4A2A", title: "붓 · 딥펜 · 펜 · 마커",
        body: "붓펜은 생활 손글씨의 가벼운 힘, 딥펜은 머리카락 같은 업스트로크와 무거운 다운스트로크, 큰 붓은 넓고 무거운 획과 섬유로 갈라지는 가장자리를 만듭니다. 노트와 엽서 카드는 가는 펜이나 사인펜·마커를 써서 획 굵기가 고르고 펠트 끝이 살짝 보입니다. 카드가 정한 도구를 그대로 따릅니다.",
        spec: "붓펜 = 가벼움 · 딥펜 = 굵기 대비 · 붓 = 넓은 획과 건필 · 마커 = 고른 굵기"
      },
      {
        tag: "04 · 구도", swatch: "#8FA083", title: "덩어리와 여백",
        body: "글씨는 화면 어딘가에 한 덩어리로 모이고, 나머지는 비웁니다. 네 줄 블록은 위에서 아래로 조금씩 짧아지며 사각형에 가까운 덩어리를 만들고, 자유 배치는 줄이 흐르며 오른쪽 끝이 들쭉날쭉해집니다.",
        spec: "한 덩어리 · 사방 여백 · 줄 길이 변화 · 가운데 정렬 또는 왼쪽 붙임"
      },
      {
        tag: "05 · 먹빛", swatch: "#26384A", title: "한 가지 먹, 한 가지 온도",
        body: "기본은 먹 한 색입니다. 순흑은 대비가 세고, 세피아는 오래된 편지처럼 따뜻하고, 청먹은 고이는 자리에 쪽빛이 돌며, 회먹은 종이가 대부분을 빨아들인 듯 부드럽습니다. 색을 더할 때도 꽃잎 한 장, 수채 한 번 정도로 아낍니다. 그림이 깔린 바탕에는 그림 위에 앉는 불투명한 흰 먹을 쓰고, 사진 위에는 검정 잉크를 그대로 얹으며, 수묵 카드는 한 먹을 옅게 풀어 담채로 씁니다. 노트·엽서 카드는 줄마다 다른 색 잉크를 써도 됩니다 — 그 카드에서는 카드가 색을 정합니다.",
        spec: "기본 단색 먹 · 그림 바탕 = 흰 먹 · 사진 바탕 = 검정 잉크 · 수묵 = 담채 · 그라데이션 없음"
      },
      {
        tag: "06 · 낙관", swatch: "#B4342C", title: "벼리, 붉은 인주 한 점",
        body: "작품의 끝에는 작가명을 새긴 붉은 낙관이 놓입니다. 기본값은 '벼리', 정방형 또는 둥근 도장, 화면 폭의 3퍼센트 남짓. 문구의 마지막 글자 뒤나 오른쪽 아래에 조금 떨어져 찍히고, 낙관을 빼면 서명도 남기지 않습니다.",
        spec: "작가명 기본 '벼리' · 주홍 인주 · 폭 3% · 문구 끝 또는 아래 모서리"
      },
      {
        tag: "07 · 사진과 그림", swatch: "#E1A48D", title: "실사인지 회화인지 먼저",
        body: "데스크·태그·흑백·낙관·드라이플라워·고서·낙엽 줄·수채화 꽃 카드는 실사 사진입니다. 클립·펜촉·삼베끈·마른 꽃·마른 낙엽·카드가 실제 소품으로 놓이고 빛과 그림자가 진짜입니다. 수채·무드·밤하늘·안개·거리·국화·수묵·설경 벤치 카드는 그림이며, 수채는 종이가 비치고 디지털 회화는 붓 질감이 보이며 과슈는 붓 끝이 남고 수묵은 젖은 담채가 마르며 가장자리가 진해집니다. '사진 위 손글씨'는 바탕 자체가 사진입니다.",
        spec: "사진 카드 = 실제 소품·심도·그림자 · 그림 카드 = 수채 번짐·붓 질감 · 사진 위 카드 = 사진 + 바로 쓴 잉크"
      },
      {
        tag: "08 · 금기", swatch: "#A9483C", title: "글자와 장식을 더하지 않는다",
        body: "요청한 문구와 낙관의 작가명 말고는 글자를 넣지 않습니다. 날짜·숫자·영문 캡션·로고·워터마크·@계정명, 그리고 낙관 밖의 서명은 모두 금지입니다. 형광색, 3D, 과한 광택, 액자나 테두리도 이 스타일의 언어가 아닙니다.",
        spec: "문구 + 낙관 작가명 외 글자 0 · 날짜·로고·@ 0 · 3D·형광 0"
      }
    ],

    controls: [
      {
        key: "scene", type: "text", label: "장면 직접 입력", placeholder: "예: 창가에 놓인 엽서, 오후 네 시의 빛",
        hint: "비우면 위에서 고른 카드의 장면을 씁니다"
      },
      {
        key: "caption", type: "caption", label: "캘리그라피 문구", placeholder: "예: 오늘도 잘 견뎌 낸 나에게",
        modes: LINE_MODES
      },
      {
        key: "artist", type: "text", label: "작가명 (낙관에 새깁니다)", placeholder: "벼리",
        hint: "기본값 '벼리'. 이 이름이 붉은 낙관에 한글로 들어갑니다"
      },
      { key: "seal", type: "chips", label: "낙관", options: Object.entries(SEALS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "sealPos", type: "chips", label: "낙관 자리", options: Object.entries(SEAL_POS).map(([id, v]) => ({ id, label: v.label })) },
      /* 밤·안개·노트·편지 카드와 사진 위·수묵 카드는 먹빛을 카드가 직접 정합니다(inkNote) — 색 칩을 숨깁니다. */
      { key: "ink", type: "swatch", label: "먹빛", options: Object.entries(INKS).map(([id, v]) => ({ id, label: v.label, hex: v.hex })), hideIn: ["night", "fog", "character", "notebook", "overphoto", "inksea"] },
      /* 그림 바탕·장미·호박·낙서·사진·수묵 카드는 색을 카드가 직접 정합니다(colourNote) — 색 칩을 숨깁니다. */
      { key: "accent", type: "swatch", label: "곁들이는 색", options: Object.entries(ACCENTS).map(([id, v]) => ({ id, label: v.label, hex: v.hex })), hideIn: ["rose", "night", "fog", "doodle", "character", "dryflower", "notebook", "stilllife", "street", "classic", "leafline", "chrys", "bigfirst", "overphoto", "inksea", "freeform", "snowbench", "aquaflor"] },
      { key: "layout", type: "chips", label: "문구 자리", options: Object.entries(LAYOUTS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "motion", type: "chips", label: "영상 움직임", options: Object.entries(MOTIONS).map(([id, v]) => ({ id, ...v })) },
      { key: "ratio", type: "chips", label: "화면 비율", options: MPS.RATIOS }
    ],

    defaults: {
      captionMode: "scatter",
      artist: "벼리",
      seal: "square",
      sealPos: "end",
      ink: "black",
      accent: "yellow",
      layout: "top",
      motion: "breathe",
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

    /* 캘리그라피는 문구와 낙관의 작가명이 곧 작품이므로, 엔진의 기본 워터마크
       가드('서명 금지')를 그대로 쓰면 의도한 글씨까지 막습니다. 이 스타일만
       '문구 + 낙관 작가명'을 허용하고 그 밖의 글자를 금하는 전용 가드를 씁니다. */
    textGuard: {
      /* 낙관을 빼면 작가명도 사라지므로, 가드 문구도 낙관 유무에 맞춰 씁니다. */
      en: (ctx) =>
        ctx.get("seal").id === "none"
          ? "Text rule for this piece: the only writing in the frame is the calligraphy phrase given above. There is no seal, so add no artist name, no other words, no Latin caption, no date, no number, no logo, no watermark, no signature, and no @ username or social media handle."
          : "Text rule for this piece: the only writing in the frame is the calligraphy phrase given above and the artist name carved into the red seal. Add no other words, no Latin caption, no date, no number, no logo, no watermark, no signature outside the seal, and no @ username or social media handle.",
      ko: (ctx) =>
        ctx.get("seal").id === "none"
          ? "글자 규칙: 화면 안의 글자는 위에서 지정한 캘리그라피 문구뿐입니다. 낙관이 없으므로 작가명도 넣지 않고, 그 밖의 다른 글자·영문 캡션·날짜·숫자·로고·워터마크·서명·@ 계정명은 넣지 않습니다."
          : "글자 규칙: 화면 안의 글자는 위에서 지정한 캘리그라피 문구와, 붉은 낙관에 새긴 작가명뿐입니다. 그 밖의 다른 글자·영문 캡션·날짜·숫자·로고·워터마크·낙관 밖의 서명·@ 계정명은 넣지 않습니다."
    },

    /* 직접 변경(custom.js 엔진용) — 사용자가 적은 내용이 들어갈 본문 문단.
       바탕=지면·배경, 소품과 곁들이는 표시=소품, 색=색감. 문구는 글귀 컨트롤이
       이미 같은 값을 쓰므로 따로 바꾸지 않습니다(낙관·작가명 규칙도 그대로). */
    customSlots: {
      subject: { ko: ["바탕"], en: ["Surface"] },
      elements: { ko: ["소품과 곁들이는 표시"], en: ["Props and supporting marks"] },
      mood: { ko: ["색"], en: ["Colour"] }
    },

    /* ---------------- 프롬프트 빌더 ---------------- */
    build: {
      imageEn(ctx) {
        const p = ctx.preset;
        const ink = p.inkNote || INKS[ctx.get("ink").id];
        const accentId = ctx.get("accent").id;
        const accent = ACCENTS[accentId];
        const lines = ctx.get("captionMode");
        const layout = LAYOUTS[ctx.get("layout").id];
        const sealOpt = ctx.get("seal");
        const seal = SEALS[sealOpt.id];
        const sealPos = SEAL_POS[ctx.get("sealPos").id];
        const artist = clean(ctx.text("artist")) || "벼리";
        const phrase = clean(ctx.text("caption")) || p.caption;
        const ratio = ctx.get("ratio");
        const sceneEn = clean(ctx.scene("en"));

        const sealLine =
          sealOpt.id === "none"
            ? "Seal: none. With no seal, leave no signature, monogram or mark of the artist anywhere in the frame."
            : `Seal: ${seal.en(artist)}, ${sealPos.en}. It is the only signature in the piece.`;

        const accentLine = p.colourNote
          ? p.colourNote.en
          : accentId === "none"
            ? "Colour: none beyond the ink — no coloured prop, no tint on the paper."
            : `Colour: ${accent.en}. Keep it to that one small area; everything else is ink and the paper's own tone.`;
        const opening = p.photoGround
          ? "A photograph with Korean calligraphy written straight over it — one finished piece: the picture is a real photograph, and the writing sits on top of it like a note made on the spot. Not a graphic design, not a poster mockup and not a 3D render."
          : p.paint
          ? "A painted scene with hand-lettered Korean calligraphy laid into it — one finished artwork, not a photograph of paper, not a graphic design and not a 3D render."
          : "A hand-lettered Korean calligraphy piece — one finished work of handwriting, photographed or scanned as a real object, not a graphic design, not a poster mockup and not a 3D render.";
        const handLine = p.evenStroke
          ? "The writing is made by a trained human hand in one sitting: the line width stays even as a felt pen or a fine pen gives it, the spacing between characters is never perfectly even and the baseline drifts by a degree or two. Never a font, never mechanically identical glyphs, never a printed or typeset look."
          : "The writing is made by a trained human hand in one sitting: the stroke weight swells and thins with pressure, the spacing between characters is never perfectly even, the baseline drifts by a degree or two, the ends of strokes taper and split into dry fibres where the tool lifts. Never a font, never mechanically identical glyphs, never a printed or typeset look.";
        const moodLine = p.photoGround
          ? "The piece feels quiet and light — a photograph someone wrote on because the words belonged to that moment."
          : p.paint
          ? "The whole piece feels quiet, still and unhurried, like a page kept from a picture book."
          : "The whole piece feels quiet, warm and unhurried, made to be kept in a drawer or pinned above a desk.";
        const textureLine = p.photoGround
          ? "the photograph's own grain and depth of field, the ink lying crisply on top of the picture"
          : p.paint
          ? "the painted ground and its own texture, the opaque ink lying on top of the paint and the lettering sharp against it"
          : "the paper, cloth or painted surface, the ink's sheen and a natural soft shadow where the surface lifts";

        if (ctx.brief) {
          return [
            p.photoGround
              ? `A photograph with Korean calligraphy written over it, ${ratio.en}.`
              : `A hand-lettered Korean calligraphy piece, ${ratio.en}.`,
            `Surface: ${p.paper.en}.`,
            `Tool: ${p.medium.en}.`,
            `Write exactly this Korean text and nothing else: "${phrase}" — ${lines.en}, ${layout.en}, ${ink.en}.`,
            `A human hand, not a font: pressure varies, spacing is uneven, stroke ends dry out.`,
            p.props.en ? `Props: ${p.props.en}.` : "",
            `${accentLine}`,
            `${sealLine}`,
            `${sceneEn ? H.cap(sceneEn) + ". " : ""}${H.cap(p.finish.en)}.`
          ]
            .filter(Boolean)
            .join(" ");
        }

        return [
          opening,
          `Surface: ${p.paper.en}.`,
          `Tool and hand: ${p.medium.en}. ${handLine}`,
          `Lettering: write exactly this Korean text — Hangul, not Chinese characters — and copy it character for character with no additions, no omissions and no repetition: "${phrase}". Layout of the writing: ${lines.en}; placement on the surface: ${layout.en}. Ink: ${ink.en}.`,
          p.props.en ? `Props and supporting marks: ${p.props.en}.` : "",
          accentLine,
          sealLine,
          sceneEn ? `Composition: ${sceneEn}.` : "",
          `Light and finish: ${p.finish.en}. ${moodLine}`,
          `Output: one finished piece, ${ratio.en}, high resolution, true material texture — ${textureLine}.`,
          `Avoid: typed fonts, printed text, calligraphic computer lettering, fake or gibberish Hangul, Chinese or Japanese characters, any extra words or letters, Latin captions, dates, numbers, logos, watermarks, borders, frames, stickers, emoji, 3D rendering, neon or oversaturated colour, glossy plastic look, duplicated or mirrored text, and any @ username or social media handle.`
        ]
          .filter(Boolean)
          .join("\n\n");
      },

      imageKo(ctx) {
        const p = ctx.preset;
        const ink = p.inkNote || INKS[ctx.get("ink").id];
        const accentId = ctx.get("accent").id;
        const accent = ACCENTS[accentId];
        const lines = ctx.get("captionMode");
        const layout = LAYOUTS[ctx.get("layout").id];
        const sealOpt = ctx.get("seal");
        const seal = SEALS[sealOpt.id];
        const sealPos = SEAL_POS[ctx.get("sealPos").id];
        const artist = clean(ctx.text("artist")) || "벼리";
        const phrase = clean(ctx.text("caption")) || p.caption;
        const ratio = ctx.get("ratio");
        const sceneKo = clean(ctx.scene("ko"));

        const sealLine =
          sealOpt.id === "none"
            ? "낙관: 없음. 낙관을 빼면 작가의 서명·이니셜·표식을 화면 어디에도 남기지 않습니다."
            : `낙관: ${seal.ko(artist)}, ${sealPos.ko} 찍습니다. 이 작품의 서명은 이 낙관 하나뿐입니다.`;

        const accentLine = p.colourNote
          ? p.colourNote.ko
          : accentId === "none"
            ? "색: 먹 말고는 더하지 않습니다. 색을 띤 소품도, 종이에 깔린 색조도 없습니다."
            : `색: ${accent.ko}. 그 작은 면적 하나에만 머물고, 나머지는 먹과 종이 본래의 빛입니다.`;
        const openingKo = p.photoGround
          ? "사진 위에 한글 캘리그라피를 바로 얹은 한 점 — 그림은 실제 사진이고 글씨는 그 위에 현장에서 적은 메모처럼 앉습니다. 그래픽 디자인도 포스터 시안도 3D 렌더도 아닙니다."
          : p.paint
          ? "붓글씨를 그림 위에 얹은 완성된 작품 한 점 — 종이를 찍은 사진이 아니라 그림이고, 그래픽 디자인도 3D 렌더도 아닙니다."
          : "손으로 쓴 한글 캘리그라피 작품 한 점 — 실제로 존재하는 물건을 찍거나 스캔한 사진이며, 그래픽 디자인도 포스터 시안도 3D 렌더도 아닙니다.";
        const handLineKo = p.evenStroke
          ? "글씨는 훈련된 사람의 손이 한자리에서 한 번에 쓴 것입니다 — 사인펜이나 가는 펜이 내는 만큼 선 굵기가 고르고, 글자 사이 간격은 완벽하게 고르지 않으며, 가로 기준선은 한두 도씩 흔들립니다. 폰트도, 기계적으로 똑같은 글리프도, 활자처럼 인쇄된 느낌도 절대 아닙니다."
          : "글씨는 훈련된 사람의 손이 한자리에서 한 번에 쓴 것입니다 — 필압에 따라 획의 굵기가 부풀고 가늘어지며, 글자 사이 간격은 완벽하게 고르지 않고, 가로 기준선은 한두 도씩 흔들리며, 도구가 들리는 획 끝은 가늘어지며 건조한 섬유로 갈라집니다. 폰트도, 기계적으로 똑같은 글리프도, 활자처럼 인쇄된 느낌도 절대 아닙니다.";
        const moodLineKo = p.photoGround
          ? "전체가 조용하고 가벼운, 그 순간에 어울리는 말이라 사진 위에 적어 둔 듯한 한 점."
          : p.paint
          ? "전체가 조용하고 멈춰 있으며 서두르지 않은, 그림책의 한 장을 떼어 둔 듯한 작품."
          : "전체가 조용하고 따뜻하며 서두르지 않은, 서랍에 넣어 두거나 책상 위에 붙여 두고 싶은 작품.";
        const textureLineKo = p.photoGround
          ? "사진 본래의 입자와 심도, 그 위에 또렷하게 얹힌 잉크까지"
          : p.paint
          ? "그려진 바탕과 그 질감, 그 위에 앉은 불투명한 글씨 먹, 바탕에서 또렷하게 뜨는 글자까지"
          : "종이·천·그림 바탕의 결, 먹의 윤기, 바탕이 떠 있는 자리의 자연스러운 부드러운 그림자까지";

        if (ctx.brief) {
          return [
            p.photoGround
              ? `사진 위에 바로 얹은 한글 캘리그라피, ${ratio.ko}.`
              : `손으로 쓴 한글 캘리그라피 작품, ${ratio.ko}.`,
            `바탕: ${p.paper.ko}.`,
            `도구: ${p.medium.ko}.`,
            `이 문구를 글자 그대로, 다른 글자 없이 씁니다: "${phrase}" — ${lines.ko}, ${layout.ko}, ${ink.ko}.`,
            `폰트가 아닌 사람의 손: 필압이 변하고 자간이 고르지 않으며 획 끝이 마릅니다.`,
            p.props.ko ? `소품: ${p.props.ko}.` : "",
            accentLine,
            sealLine,
            `${sceneKo ? sceneKo + ". " : ""}${p.finish.ko}.`
          ]
            .filter(Boolean)
            .join(" ");
        }

        return [
          openingKo,
          `바탕: ${p.paper.ko}.`,
          `도구와 손: ${p.medium.ko}. ${handLineKo}`,
          `문구: 아래 한글 문장을 글자 하나까지 그대로 씁니다 — 한자나 일본어 문자가 아니라 한글입니다. 더하지도 빼지도 반복하지도 않습니다: "${phrase}". 줄 나눔은 ${lines.ko}, 지면에서의 자리는 ${layout.ko}. 먹빛은 ${ink.ko}.`,
          p.props.ko ? `소품과 곁들이는 표시: ${p.props.ko}.` : "",
          accentLine,
          sealLine,
          sceneKo ? `구도: ${sceneKo}.` : "",
          `빛과 마감: ${p.finish.ko}. ${moodLineKo}`,
          `출력: 완성된 작품 한 점, ${ratio.ko}, 고해상도, 진짜 질감 — ${textureLineKo}.`,
          `금지: 활자·인쇄된 글자·컴퓨터 캘리그라피 서체, 가짜이거나 깨진 한글, 한자·일본어 문자, 요청 밖의 추가 글자, 영문 캡션, 날짜·숫자, 로고·워터마크, 테두리·액자, 스티커·이모지, 3D 렌더, 형광·과채도, 광택 나는 플라스틱 질감, 글자의 중복·좌우 반전, @ 계정명이나 SNS 핸들.`
        ]
          .filter(Boolean)
          .join("\n\n");
      },

      motionEn(ctx) {
        const p = ctx.preset;
        const motion = ctx.get("motion");
        const ratio = ctx.get("ratio");
        const phrase = clean(ctx.text("caption")) || p.caption;
        const sealOn = ctx.get("seal").id !== "none";

        if (ctx.brief) {
          return [
            `6-second seamless loop, 24 fps, ${ratio.en}, the same calligraphy piece animated in place.`,
            `${H.cap(motion.en)}.`,
            `The paper, the ink and every character stay identical from first frame to last; nothing re-flows or re-writes. First and last frame identical, no fade, no sound.`,
            sealOn ? `Only the phrase "${phrase}" and the red seal are lettering; no other text, no watermark.` : `Only the phrase "${phrase}" is lettering; there is no seal and no other text, no watermark.`
          ].join(" ");
        }

        const brushMotion =
          motion.id === "brush"
            ? `Timing: the writing is drawn in over the first four seconds at a natural hand speed and then rests. Each stroke lands wet and lifts dry, and the finished characters are exactly the ones in the prompt.`
            : `Timing: the writing is already finished in the first frame; do not re-write it, do not reveal it stroke by stroke, do not let characters flicker between frames.`;

        return [
          `Animate the finished calligraphy piece into a 6-second seamless loop at 24 fps, ${ratio.en} — a real object filmed in place, never a 3D camera move and never a morph.`,
          `Motion: ${motion.en}.`,
          brushMotion,
          `Stability: the paper, its fibre and its shadow hold still; the ink's edges do not boil, bloom or crawl between frames, and no character shifts position or changes shape.`,
          `Colour: ink density and paper tone stay constant — no brightness pulse, no colour shift, no vignette breathing.`,
          sealOn ? `Text: the only writing in frame is the phrase "${phrase}" and the artist name inside the red seal; no other words appear at any point in the loop.` : `Text: the only writing in frame is the phrase "${phrase}"; there is no seal or artist name, and no other words appear at any point in the loop.`,
          `Loop: last frame identical to the first, restart invisible. No fade in or out, no title card, no logo, no sound, no speed ramp, no added elements.`
        ]
          .filter(Boolean)
          .join("\n\n");
      },

      motionKo(ctx) {
        const p = ctx.preset;
        const motion = ctx.get("motion");
        const ratio = ctx.get("ratio");
        const phrase = clean(ctx.text("caption")) || p.caption;
        const sealOnKo = ctx.get("seal").id !== "none";

        if (ctx.brief) {
          return [
            `${ratio.ko}, 6초 무한 반복, 24fps. 같은 캘리그라피 작품을 그 자리에서 움직입니다.`,
            `${H.cap(motion.ko)}.`,
            `종이·먹·모든 글자는 첫 프레임과 마지막 프레임이 같고, 글씨가 다시 쓰이거나 흐트러지지 않습니다. 첫 프레임과 마지막 프레임 동일, 페이드·소리 없음.`,
            sealOnKo ? `글자는 "${phrase}"와 붉은 낙관의 작가명뿐, 그 밖의 텍스트·워터마크는 없습니다.` : `글자는 "${phrase}"뿐이고, 낙관도 작가명도 없으며 그 밖의 텍스트·워터마크도 없습니다.`
          ].join(" ");
        }

        const brushMotion =
          motion.id === "brush"
            ? `타이밍: 첫 4초 동안 손의 자연스러운 속도로 글씨가 써지고 그 뒤로는 멈춰 있습니다. 획은 닿을 때 젖고 들릴 때 마르며, 완성된 글자는 프롬프트의 문구와 정확히 같습니다.`
            : `타이밍: 첫 프레임에서 글씨는 이미 완성되어 있습니다. 다시 쓰지 말고, 획 단위로 나타나게 하지 말고, 프레임 사이에 글자가 깜빡이지 않게 합니다.`;

        return [
          `완성된 캘리그라피 작품을 ${ratio.ko} 6초 무한 반복 영상으로 만듭니다. 24fps, 실제 물건을 그 자리에서 촬영한 움직임이며 3D 카메라 이동도 모핑도 아닙니다.`,
          `움직임: ${motion.ko}.`,
          brushMotion,
          `고정: 종이와 섬유, 그림자는 멈춰 있고, 먹의 가장자리가 프레임마다 끓거나 번지거나 기어가지 않습니다. 어떤 글자도 위치가 바뀌거나 형태가 변하지 않습니다.`,
          `색: 먹의 농도와 종이의 빛이 일정합니다 — 밝기가 맥동하지 않고, 색이 변하지 않으며, 비네팅이 숨 쉬지 않습니다.`,
          sealOnKo ? `글자: 화면 안의 글자는 "${phrase}"와 붉은 낙관 속 작가명뿐이며, 반복 재생 중에 다른 글자가 나타나지 않습니다.` : `글자: 화면 안의 글자는 "${phrase}"뿐이고 낙관도 작가명도 없으며, 반복 재생 중에 다른 글자가 나타나지 않습니다.`,
          `루프: 마지막 프레임이 첫 프레임과 같고 반복이 보이지 않습니다. 페이드 인·아웃, 타이틀 카드, 로고, 소리, 속도 램프, 새 요소는 없습니다.`
        ]
          .filter(Boolean)
          .join("\n\n");
      }
    },

    randomize(ctx) {
      const p = PRESETS[Math.floor(Math.random() * PRESETS.length)];
      const pick = (obj) => Object.keys(obj)[Math.floor(Math.random() * Object.keys(obj).length)];
      return {
        preset: p.id,
        seed: Object.assign({}, p.seed, {
          ink: pick(INKS),
          accent: pick(ACCENTS),
          motion: pick(MOTIONS),
          ratio: ["4:5", "4:5", "9:16", "1:1", "16:9"][Math.floor(Math.random() * 5)]
        }),
        caption: p.captions[Math.floor(Math.random() * p.captions.length)]
      };
    }
  });
})();
