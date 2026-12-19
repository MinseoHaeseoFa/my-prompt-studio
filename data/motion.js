/* ============================================================
   PicturePrompt Studio · data/motion.js
   ⑪ MOTION — 모션그래픽 영상 (빈티지 실크스크린 포스터 × 현대 모션그래픽)
   1960~70년대 빈티지 실크스크린 레코드 포스터의 평면 별색·두꺼운 검정
   외곽선·종이 질감 위에 현대 모션그래픽의 리듬을 얹은 영상 제작 스타일.
   브랜드·마스코트·규격·장면 구성·BGM 을 고르면 '이미지 프롬프트'(키 프레임
   스틸)와 '영상 모션 프롬프트'(Remotion 전체 제작 브리프)가 나옵니다.
   ============================================================ */

(function () {
  const H = MPS.helpers;

  /* ---------- 공통 문장 ---------- */
  const STYLE = {
    en: "1960s–70s vintage silkscreen record-poster art brought into modern motion graphics: flat spot colours on warm cream paper, thick soft-black hand-inked outlines, paper grain and ink-bleed texture, halftone dots and a slightly misregistered screen print, bold retro display typography with a hard offset block shadow, and hand-drawn four-point stars, music notes, arrows, sparkles and brush underlines as ornaments",
    ko: "1960~70년대 빈티지 실크스크린 레코드 포스터에 현대 모션그래픽을 얹은 화풍: 따뜻한 크림색 종이 위 평면 별색 잉크, 두꺼운 검정 손그림 외곽선, 종이 입자와 잉크 번짐, 하프톤 점과 살짝 어긋난 판 인쇄, 단단한 오프셋 블록 그림자를 두른 복고 디스플레이 활자, 그리고 손그림 네 갈래 별·음표·화살표·반짝임·붓 밑줄 장식"
  };

  const PALETTE = {
    en: "warm cream paper (#F3E7D3), burnt orange (#E4762A), cobalt blue (#2E5AA8), mustard yellow (#F2B52C) and soft black (#1C1815) — five flat spot inks only, each shape one solid colour block with a thick soft-black outline, and no gradient, glow or photographic shading anywhere",
    ko: "따뜻한 크림색 종이(#F3E7D3), 번트오렌지(#E4762A), 코발트블루(#2E5AA8), 겨자노랑(#F2B52C), 소프트블랙(#1C1815) — 다섯 가지 평면 별색 잉크만 쓰고, 모든 형태는 두꺼운 검정 외곽선을 두른 한 가지 단색 블록이며, 그라데이션·발광·사진식 음영은 어디에도 없습니다"
  };

  const COMMON_CODE = {
    en: "the mascot when a scene has one, the vinyl records and turntables, every letter of the typography, and the hand-drawn stars, music notes, arrows, sparkles, brush underlines and wipe shapes are crisp vector shapes drawn in Remotion code and animated in 2D on a flat layer",
    ko: "마스코트(장면에 있을 때), LP와 턴테이블, 모든 타이포그래피, 손그림 별·음표·화살표·반짝임·붓 밑줄과 전환 모양은 모두 Remotion 코드로 그린 또렷한 벡터 도형이며, 평면 위에서 2D로 움직입니다"
  };

  const TYPE_LINE = {
    en: "retro display lettering — heavy condensed sans or slab-serif for the Latin titles, bold rounded gothic for the Korean copy, cream or yellow fill with a thick black outline and a hard offset block shadow; each scene's copy sits as one clear line or two stacked lines and is accented with a hand-drawn underline or circle. Keep every text block and logo inside a 5% safe margin from all four frame edges, leave at least one line-height of clear space between separate text blocks, never let a word wrap into an orphan or get clipped, and make sure Korean syllables never touch a border. Each on-screen line stays fully legible for at least 12 frames before any exit",
    ko: "복고 디스플레이 활자 — 라틴 제목은 굵고 좁은 산세리프나 슬랩 세리프, 한글 문구는 굵고 둥근 고딕을 쓰고, 크림색이나 노란 채움에 두꺼운 검정 외곽선과 단단한 오프셋 블록 그림자를 둡니다. 장면 문구는 또렷한 한 줄이나 두 줄로 앉히고 손그림 밑줄이나 동그라미로 강조합니다. 모든 글자 블록과 로고는 네 변에서 5퍼센트 안전 여백 안에 두고, 따로 노는 글자 블록 사이에는 최소 한 줄 높이의 여백을 두며, 단어가 외따로 떨어지거나 잘리지 않게 하고, 한글 음절이 테두리에 닿지 않게 합니다. 화면의 모든 문구는 사라지기 전까지 최소 12프레임 동안 온전히 읽혀야 합니다"
  };

  const AVOID_LINE = {
    en: "Avoid: photographs, stock footage, 3D renders, glossy plastic gradients, neon glow, airbrushed shading, soft drop shadows on flat shapes beyond the hard offset type shadow, extra logos or watermarks, date stamps, @ usernames and any lettering that was not asked for.",
    ko: "금지: 사진, 스톡 영상, 3D 렌더, 광택 나는 플라스틱 그라데이션, 네온 발광, 에어브러시 음영, 활자의 단단한 오프셋 그림자 밖의 부드러운 그림자, 여분의 로고나 워터마크, 화면 안 날짜·시간, @ 계정명, 요청하지 않은 글자."
  };

  /* ---------- 마스코트 ---------- */
  const MASCOTS = {
    cat: {
      label: "검은 고양이",
      enName: "the black cat",
      koName: "검은 고양이",
      en: "one black cat mascot in the same flat silkscreen style — pointed ears with pink inner triangles, huge cream eyes with black pupils, a tiny orange nose, thin cream whiskers, a round black body with a cream belly patch and a curling tail; the same design in every scene, and it blinks, shifts its gaze, flicks its ears, nods its head and sways its tail",
      ko: "같은 실크스크린 화풍의 검은 고양이 마스코트 하나 — 분홍 속이 보이는 뾰족한 귀, 검은 동공이 든 커다란 크림색 눈, 작은 주황 코, 가느다란 크림색 수염, 크림색 배 무늬가 있는 둥근 검정 몸과 말린 꼬리. 전 장면에서 디자인이 같고, 눈을 깜빡이고 시선을 옮기며 귀를 씰룩거리고 고개를 끄덕이며 꼬리를 흔듭니다"
    },
    dog: {
      label: "크림 강아지",
      enName: "the cream puppy",
      koName: "크림 강아지",
      en: "one cream puppy mascot in the same flat silkscreen style — floppy caramel ears, round black eyes, a small orange nose, a black patch around one eye, a short wagging tail and an orange collar; the same design in every scene, and it blinks, tilts its head, wags its tail and hops on the spot",
      ko: "같은 실크스크린 화풍의 크림색 강아지 마스코트 하나 — 축 처진 캐러멜색 귀, 동그란 검정 눈, 작은 주황 코, 한쪽 눈을 감싼 검정 얼룩, 흔들리는 짧은 꼬리와 주황 목걸이. 전 장면에서 디자인이 같고, 눈을 깜빡이고 고개를 갸웃거리며 꼬리를 흔들고 제자리에서 깡충깡충 뜁니다"
    },
    rabbit: {
      label: "주황 토끼",
      enName: "the orange rabbit",
      koName: "주황 토끼",
      en: "one orange rabbit mascot in the same flat silkscreen style — two long upright ears with pink inner ears, round cream cheeks, black dot eyes, a tiny black nose, a white puff tail and long hind feet; the same design in every scene, and it blinks, twitches its ears, wrinkles its nose and taps one foot to the beat",
      ko: "같은 실크스크린 화풍의 주황 토끼 마스코트 하나 — 분홍 속이 든 길게 선 두 귀, 둥근 크림색 볼, 검정 점 눈, 작은 검정 코, 하얀 솜꼬리와 긴 뒷발. 전 장면에서 디자인이 같고, 눈을 깜빡이고 귀를 씰룩거리며 코를 실룩이고 박자에 맞춰 한쪽 발을 구릅니다"
    },
    none: {
      label: "마스코트 없이",
      enName: "",
      koName: "",
      none: true,
      en: "no mascot and no character at all — no animal, no person, no face and no silhouette; the props, the spinning vinyl, the typography and the hand-drawn ornaments carry the whole video",
      ko: "마스코트도 캐릭터도 전혀 없습니다 — 동물도 사람도 얼굴도 실루엣도 없고, 소품과 돌아가는 LP, 타이포그래피, 손그림 장식이 영상 전체를 이끕니다"
    }
  };

  /* ---------- 길이 · fps ---------- */
  const DURATIONS = {
    "10": { label: "10초", note: "한 줄 티저" },
    "15": { label: "15초", note: "짧은 스팟" },
    "30": { label: "30초", note: "브랜드 홍보" }
  };

  const FPSS = {
    "24": { label: "24fps", note: "시네마틱" },
    "30": { label: "30fps", note: "표준 · 부드럽게" },
    "60": { label: "60fps", note: "매우 부드럽게" }
  };

  /* ---------- BGM · 효과음 ---------- */
  const BGMS = {
    jazzfunk: {
      label: "96BPM 재즈펑크",
      bpm: 96,
      en: "an original 96 BPM jazz-funk track — warm electric piano chords, walking bass, brass stabs, a light vintage drum kit and a small organ fill at the ending, instrumental only",
      ko: "96BPM 재즈펑크 오리지널 음악 — 따뜻한 일렉트릭 피아노 코드, 워킹 베이스, 브라스 스탭, 가벼운 빈티지 드럼, 엔딩의 작은 오르간 필, 연주만 있는 음악"
    },
    citypop: {
      label: "108BPM 시티팝",
      bpm: 108,
      en: "an original 108 BPM city-pop track — bright electric piano, slap bass, a clean chorus guitar, gated snare drums and a sparkling synth lead, instrumental only",
      ko: "108BPM 시티팝 오리지널 음악 — 밝은 일렉트릭 피아노, 슬랩 베이스, 맑은 코러스 기타, 게이트 리버브 스네어 드럼, 반짝이는 신시사이저 리드, 연주만 있는 음악"
    },
    soul: {
      label: "88BPM 소울",
      bpm: 88,
      en: "an original 88 BPM vintage soul track — Hammond organ, a tight horn section, funky guitar chops, a round bass line and finger snaps, instrumental only",
      ko: "88BPM 빈티지 소울 오리지널 음악 — 해먼드 오르간, 탄탄한 호른 섹션, 펑키한 기타 커팅, 둥근 베이스 라인, 손가락 스냅, 연주만 있는 음악"
    },
    lofi: {
      label: "80BPM 로파이",
      bpm: 80,
      en: "an original 80 BPM lo-fi beat — dusty electric piano chords, a soft boom-bap drum loop, warm bass and gentle vinyl crackle, instrumental only",
      ko: "80BPM 로파이 비트 오리지널 음악 — 먼지 앉은 일렉트릭 피아노 코드, 부드러운 붐뱁 드럼 루프, 따뜻한 베이스, 은은한 LP 잡음, 연주만 있는 음악"
    },
    none: {
      label: "BGM 없이",
      bpm: 0,
      en: "no background music at all — the video runs on sound effects alone",
      ko: "배경 음악은 전혀 없습니다 — 효과음만으로 굴러갑니다"
    }
  };

  const SFXS = {
    lp: {
      label: "LP 바늘·잡음·스크래치",
      en: "the LP needle drops with a soft thump, light vinyl crackle runs under the scenes, a quick record-flip whoosh marks each cover change and a short scratch accents the ending hit",
      ko: "LP 바늘이 부드러운 쿵 소리와 함께 내려앉고, 장면 내내 은은한 판 잡음이 깔리며, 표지가 바뀔 때마다 짧은 넘김 소리, 엔딩 강조에 짧은 스크래치가 들어갑니다"
    },
    pop: {
      label: "팝·반짝임 효과음",
      en: "clean cartoon pop and sparkle sounds accent each typography hit, star and wave, with a soft whoosh on every transition",
      ko: "타이포가 박히고 별과 물결이 튀어 오를 때마다 깔끔한 팝·반짝임 효과음이 얹히고, 장면 전환마다 부드러운 휘익 소리가 납니다"
    },
    none: {
      label: "효과음 없이",
      en: "no sound effects at all — only the music",
      ko: "효과음은 전혀 넣지 않고 음악만 흐릅니다"
    }
  };

  const CAPTION_MODES = [
    { id: "show", label: "엔딩 카피 표시" },
    { id: "none", label: "브랜드명만" }
  ];

  /* 비율별 해상도 — 이미지·영상 프롬프트와 결과물 안내에 씁니다 */
  const RES = { "16:9": "1920×1080", "9:16": "1080×1920", "1:1": "1080×1080", "4:5": "1080×1350" };
  const MOBILE = { "16:9": "1280×720", "9:16": "720×1280", "1:1": "720×720", "4:5": "720×900" };
  const THUMB = { "16:9": "1280×720", "9:16": "720×1280", "1:1": "1080×1080", "4:5": "1080×1350" };

  /* ---------- 프리셋 ---------- */
  const OHOO_BRAND = { en: "OHOO RECORDS", ko: "오후레코드 (OHOO RECORDS)" };
  const OHOO_INDUSTRY = { en: "a vintage record shop", ko: "빈티지 레코드숍" };

  const PRESETS = [
    /* ① 오후레코드 — 30초 9장면 브랜드 홍보 */
    {
      id: "ohoo",
      emoji: "🎧",
      label: "오후레코드 · 30초 브랜드 홍보",
      thumb: "motion/ohoo.jpg",
      thumbPos: "center 50%",
      caption: "오늘 오후, 한 장 고르러 오세요.",
      brand: OHOO_BRAND,
      industry: OHOO_INDUSTRY,
      scene: {
        en: "the record-shop interior on an autumn afternoon — floor-to-ceiling wooden shelves packed with vinyl records, an orange turntable and album covers on a busy wooden counter, an orange hanging sign reading \"오후레코드\" with \"OHOO RECORDS\" beneath it, a large window looking out over a hillside with a tower on its top, potted plants and a small stool by the window",
        ko: "가을 오후의 레코드숍 내부 — 벽을 가득 채운 나무 LP 선반, 주황 턴테이블과 앨범 표지가 어지럽게 놓인 나무 카운터, \"오후레코드\" 아래 \"OHOO RECORDS\"가 적힌 주황색 매다는 간판, 언덕 위 타워까지 내다보이는 큰 창, 창가의 화분과 작은 의자"
      },
      props: {
        en: "the orange turntable and spinning black vinyl, the hanging orange shop sign reading \"오후레코드\" with \"OHOO RECORDS\" beneath it, illustrated album covers propped on the wooden counter, hand-drawn four-point stars, yellow and cobalt music notes, cobalt brush underlines and an orange question mark",
        ko: "주황 턴테이블과 돌아가는 검정 LP, \"오후레코드\" 아래 \"OHOO RECORDS\"가 적힌 주황색 매다는 간판, 나무 카운터에 세워 둔 일러스트 앨범 표지, 손그림 네 갈래 별, 노랑·코발트 음표, 코발트 붓 밑줄, 주황 물음표"
      },
      assets: {
        en: "the record-shop interior background with the tower view through the window, and four illustrated album covers — a saxophonist JAZZ sleeve, a flower-patterned SOUL sleeve, a pink CITY POP coast sleeve and a storefront sleeve",
        ko: "창밖 타워가 보이는 레코드숍 내부 배경, 그리고 일러스트 앨범 표지 네 장 — 색소폰 연주자 JAZZ 표지, 꽃무늬 SOUL 표지, 분홍 CITY POP 해안 표지, 가게 외관 표지"
      },
      seed: { mascot: "cat", ratio: "16:9", duration: "30", fps: "30", bgm: "jazzfunk", sfx: "lp", captionMode: "show" },
      scenes: [
        {
          share: 2.5,
          visual: {
            en: "a top-down view of an orange turntable on warm cream paper — a black vinyl record with a yellow centre label spins on the platter, the needle rests in the groove, and three small hand-drawn stars sit in the corners.",
            ko: "따뜻한 크림색 종이 위를 내려다본 주황 턴테이블 한 대 — 노란 가운데 라벨이 붙은 검정 LP가 플래터 위에서 돌고 바늘이 홈에 놓여 있으며, 네 모서리에 작은 손그림 별 세 개가 흩어져 있습니다."
          },
          act: {
            en: "{M} peeks in from the lower right corner, blinks twice and sways its tail.",
            ko: "오른쪽 아래 모서리에서 {m}가 빼꼼히 얼굴을 내밀고 두 번 깜빡이며 꼬리를 흔듭니다."
          },
          copy: { ko: "오늘은 뭘 들을까?", en: "What shall we play today?" }
        },
        {
          share: 5.0,
          visual: {
            en: "the record-shop interior on an autumn afternoon — floor-to-ceiling wooden shelves packed with vinyl records, a wooden counter crowded with an orange turntable and album covers, a large window looking out over a hillside with a tower on its top, potted plants and a small stool by the window; an orange hanging sign drops in from the top carrying the shop name in bold retro lettering.",
            ko: "가을 오후의 레코드숍 내부 — 벽을 가득 채운 나무 LP 선반, 주황 턴테이블과 앨범 표지가 어지럽게 놓인 나무 카운터, 언덕 위 타워까지 내다보이는 큰 창, 창가의 화분과 작은 의자. 위에서 주황색 매다는 간판이 굵은 복고 활자로 가게 이름을 단 채 내려옵니다."
          },
          act: {
            en: "{M} hops onto the counter, flips through the record bin and pulls out one album with both paws.",
            ko: "카운터 위로 뛰어오른 {m}가 LP 수납함을 넘기다가 앞발로 앨범 한 장을 뽑아 듭니다."
          },
          brand: true
        },
        {
          share: 2.5,
          visual: {
            en: "a cobalt-blue paper field crossed by thin wavy cream staff lines, a square album cover of a saxophonist in a yellow suit sliding in from the left with a spinning black vinyl behind it, and yellow music notes floating along the lines.",
            ko: "얇은 크림색 물결 오선이 가로지르는 코발트블루 종이 바탕, 노란 정장을 입은 색소폰 연주자의 네모난 앨범 표지가 왼쪽에서 미끄러져 들어오고 그 뒤로 검정 LP가 돌며, 노란 음표들이 오선을 따라 떠다닙니다."
          },
          act: {
            en: "{M} sits at the lower right corner, nodding its head to the beat.",
            ko: "오른쪽 아래 구석에 앉은 {m}가 박자에 맞춰 고개를 끄덕입니다."
          },
          copy: { ko: "느긋한 오후엔 JAZZ", en: "A slow afternoon, JAZZ" }
        },
        {
          share: 2.5,
          visual: {
            en: "a mustard-yellow paper field printed with large orange and pink flowers, a square album cover of a soul singer with a round afro sliding in with a spinning black vinyl behind it, and two small flowers spinning into the corners.",
            ko: "큰 주황색과 분홍색 꽃무늬를 찍어 낸 겨자노랑 종이 바탕, 둥근 아프로 머리의 소울 가수 앨범 표지가 검정 LP를 뒤에 두고 미끄러져 들어오며, 작은 꽃 두 송이가 모서리로 돌아 들어옵니다."
          },
          act: {
            en: "{M} bobs its shoulders and sways side to side at the lower right.",
            ko: "오른쪽 아래에서 {m}가 어깨를 들썩이며 좌우로 몸을 흔듭니다."
          },
          copy: { ko: "어깨가 들썩이는 SOUL", en: "Shoulders swaying, SOUL" }
        },
        {
          share: 2.5,
          visual: {
            en: "a pink sunset sky over a curving coastline — deep blue sea, a red car on the coastal road, black palm trees, a round orange sun, two small gull marks and a cobalt wave line along the bottom; the CITY POP album cover sits at the centre with a black vinyl half out of its sleeve.",
            ko: "굽이치는 해안 위 분홍 노을 하늘 — 짙은 파란 바다, 해안 도로 위 빨간 자동차, 검은 야자수, 둥근 주황 해, 작은 갈매기 두 마리, 바닥을 가로지르는 코발트 물결 선. 가운데에는 검정 LP를 소매에서 반쯤 내민 CITY POP 앨범 표지가 놓여 있습니다."
          },
          act: {
            en: "{M} peeks up from the lower right, waving one paw.",
            ko: "오른쪽 아래에서 {m}가 앞발 한쪽을 흔들며 얼굴을 내밉니다."
          },
          copy: { ko: "노을빛 드라이브엔 CITY POP", en: "Sunset drive, CITY POP" }
        },
        {
          share: 2.5,
          visual: {
            en: "a warm cream paper field where three album covers — the city-pop coast, the soul singer and the jazz saxophonist — slide across in a row and fan out like records being flipped through; the jazz cover is left alone at the centre and pushed toward the viewer.",
            ko: "따뜻한 크림색 종이 바탕 위로 시티팝 해안, 소울 가수, 재즈 색소폰 연주자 앨범 표지 세 장이 나란히 미끄러져 들어와 LP를 넘기듯 부채꼴로 펼쳐지고, 마지막에는 재즈 표지만 가운데에 남아 관객 쪽으로 밀려 나옵니다."
          },
          act: {
            en: "{M} peeks out from behind the covers and watches them pass.",
            ko: "표지들 뒤에서 {m}가 얼굴을 내밀고 지나가는 표지들을 바라봅니다."
          }
        },
        {
          share: 5.0,
          visual: {
            en: "a burnt-orange paper field with one large cream circle centred on it and hand-drawn notes and four-point stars floating around the circle.",
            ko: "화면 가운데 크림색 큰 원 하나가 놓인 번트오렌지 종이 바탕, 원 둘레로 손그림 음표와 네 갈래 별들이 떠다닙니다."
          },
          act: {
            en: "{M} wears big orange headphones at the centre of the cream circle, nodding its head and tapping its tail to the beat.",
            ko: "크림색 원 한가운데에서 {m}가 커다란 주황색 헤드폰을 쓰고 고개를 끄덕이며 꼬리로 박자를 탑니다."
          },
          copy: { ko: "한 곡 듣고 갈래요?", en: "Care for a song before you go?" }
        },
        {
          share: 2.5,
          visual: {
            en: "a cobalt-blue paper field dotted with tiny cream sparkles; a cream shopping bag with a round label on its front rises from the bottom, and a black vinyl record with a yellow label slides into the bag, bounces once and gives a quick glint.",
            ko: "작은 크림색 반짝이가 흩뿌려진 코발트블루 종이 바탕, 앞면에 둥근 라벨이 붙은 크림색 쇼핑백이 아래에서 올라오고, 노란 라벨이 붙은 검정 LP가 가방 속으로 미끄러져 들어가 한 번 튄 뒤 반짝입니다."
          },
          act: {
            en: "{M} appears on the round label of the shopping bag and winks.",
            ko: "쇼핑백의 둥근 라벨 위에 {m}가 나타나 윙크합니다."
          },
          copy: { ko: "데려가요, 오늘의 한 장", en: "Take today's record home" }
        },
        {
          share: 5.0,
          ending: true,
          visual: {
            en: "a warm cream paper field with a black vinyl record spinning slowly at the centre with a round label in the middle; small hand-drawn stars sit at the upper left and upper right, two yellow music notes flank the disc, and the brand name is set large in retro display type at the bottom.",
            ko: "따뜻한 크림색 종이 바탕, 가운데에서 검정 LP가 둥근 라벨을 보이며 천천히 돌고, 왼쪽 위와 오른쪽 위에 작은 손그림 별, 원 양옆에 노란 음표 두 개가 놓입니다. 아래쪽에는 브랜드명이 큰 복고 디스플레이 활자로 자리합니다."
          },
          act: {
            en: "{M} appears on the round label of the spinning record, blinking slowly.",
            ko: "돌아가는 LP의 둥근 라벨 위에 {m}가 나타나 천천히 눈을 깜빡입니다."
          }
        }
      ]
    },

    /* ② JAZZ — 15초 싱글 스포트라이트 */
    {
      id: "jazz",
      emoji: "🎷",
      label: "JAZZ · 싱글 스포트라이트",
      thumb: "motion/jazz.jpg",
      thumbPos: "center 50%",
      caption: "이번 오후는 이 한 장으로 정했어요.",
      brand: OHOO_BRAND,
      industry: OHOO_INDUSTRY,
      scene: {
        en: "a cobalt-blue silkscreen field crossed by thin wavy cream staff lines, a square saxophonist album cover at the centre with a spinning black vinyl behind it, the Korean copy \"느긋한 오후엔\" beside the word JAZZ in bold mustard-yellow retro display type with a thick black outline and a hard cobalt offset shadow, and yellow music notes and four-point stars scattered around",
        ko: "얇은 크림색 물결 오선이 가로지르는 코발트블루 실크스크린 바탕, 가운데에는 뒤로 검정 LP가 도는 색소폰 연주자 앨범 표지, 그 옆에 \"느긋한 오후엔\" 한글 문구와 두꺼운 검정 외곽선·단단한 코발트 그림자를 두른 커다란 겨자노랑 복고 활자의 JAZZ, 둘레에 노란 음표와 네 갈래 별"
      },
      props: {
        en: "a black vinyl record with a yellow label, the saxophonist album cover, wavy cream staff lines, yellow music notes, hand-drawn four-point stars and a cobalt brush underline",
        ko: "노란 라벨이 붙은 검정 LP, 색소폰 연주자 앨범 표지, 물결치는 크림색 오선, 노란 음표, 손그림 네 갈래 별, 코발트 붓 밑줄"
      },
      assets: {
        en: "the cobalt-blue paper-texture field and the saxophonist album cover art",
        ko: "코발트블루 종이 질감 바탕과 색소폰 연주자 앨범 표지 그림"
      },
      seed: { mascot: "cat", ratio: "16:9", duration: "15", fps: "30", bgm: "jazzfunk", sfx: "lp", captionMode: "show" },
      scenes: [
        {
          share: 1.5,
          visual: {
            en: "a cobalt-blue paper field; a black vinyl record with a yellow label spins in from the left and settles at the centre, wavy cream staff lines ripple across the lower half, and three yellow music notes pop on one by one.",
            ko: "코발트블루 종이 바탕, 노란 라벨이 붙은 검정 LP가 왼쪽에서 돌며 들어와 가운데에 자리를 잡고, 크림색 물결 오선이 아래쪽을 가로질러 퍼지며 노란 음표 세 개가 하나씩 튀어 나옵니다."
          },
          act: {
            en: "{M} peeks up from the lower right corner and blinks.",
            ko: "오른쪽 아래 모서리에서 {m}가 얼굴을 내밀고 깜빡입니다."
          }
        },
        {
          share: 4.0,
          visual: {
            en: "a square album cover of a saxophonist in a yellow suit slides in from the left and locks at the centre with a spinning black vinyl half hidden behind it; a yellow note curls up from the cover and the staff lines dance.",
            ko: "색소폰을 부는 노란 정장 차림의 연주자가 그려진 네모난 앨범 표지가 왼쪽에서 미끄러져 들어와 가운데에 멈추고, 그 뒤로 검정 LP가 반쯤 가려진 채 돕니다. 노란 음표가 표지 위로 말려 올라가고 오선이 춤춥니다."
          },
          act: {
            en: "{M} sits at the lower right, swaying its head and flicking an ear on every note.",
            ko: "오른쪽 아래에 앉은 {m}가 음표가 튀어 오를 때마다 고개를 흔들고 귀를 씰룩거립니다."
          }
        },
        {
          share: 4.5,
          visual: {
            en: "the word JAZZ springs in letter by letter in bold mustard-yellow retro display type with a thick black outline and a hard cobalt offset shadow, the Korean line settling in above it in cream letters; the staff lines scroll smoothly under the type and four notes bounce on the beat.",
            ko: "JAZZ라는 글자가 굵은 겨자노랑 복고 활자에 두꺼운 검정 외곽선과 단단한 코발트 그림자를 두른 채 한 글자씩 스프링처럼 튀어 오르고, 그 위에 크림색 한글 문구가 차분히 앉습니다. 오선은 활자 아래를 매끄럽게 흐르고 음표 네 개가 박자마다 튑니다."
          },
          act: {
            en: "{M} bobs its head and taps one paw on the beat at the lower right.",
            ko: "오른쪽 아래에서 {m}가 박자에 맞춰 고개를 끄덕이고 앞발 하나로 바닥을 탑니다."
          },
          copy: { ko: "느긋한 오후엔 JAZZ", en: "A slow afternoon, JAZZ" }
        },
        {
          share: 5.0,
          ending: true,
          visual: {
            en: "the cobalt field settles into a calm frame with the spinning vinyl drifting to the right, small stars and notes around it, and the brand name set across the lower left in retro display type.",
            ko: "코발트 바탕이 차분히 가라앉으며 돌아가는 LP가 오른쪽으로 밀려나고, 둘레에 작은 별과 음표가 흩어지며 왼쪽 아래에 브랜드명이 복고 디스플레이 활자로 자리를 잡습니다."
          },
          act: {
            en: "{M} wears orange headphones at the lower right, nodding to the beat and winking at the end.",
            ko: "오른쪽 아래에서 {m}가 주황색 헤드폰을 쓰고 박자에 맞춰 고개를 끄덕이다 마지막에 윙크합니다."
          }
        }
      ]
    },

    /* ③ SOUL — 15초 싱글 스포트라이트 */
    {
      id: "soul",
      emoji: "🌼",
      label: "SOUL · 싱글 스포트라이트",
      thumb: "motion/soul.jpg",
      thumbPos: "center 50%",
      caption: "어깨가 들썩이는 오후를 골라요.",
      brand: OHOO_BRAND,
      industry: OHOO_INDUSTRY,
      scene: {
        en: "a mustard-yellow silkscreen field printed with big orange and pink flowers, a square album cover of a soul singer with a round afro at the centre with a spinning black vinyl behind it, the Korean copy \"어깨가 들썩이는\" beside the word SOUL in bold burnt-orange retro display type with a thick black outline and a hard cream offset shadow, and small flowers and stars around",
        ko: "큰 주황색과 분홍색 꽃무늬를 찍어 낸 겨자노랑 실크스크린 바탕, 가운데에는 뒤로 검정 LP가 도는 둥근 아프로 머리의 소울 가수 앨범 표지, 그 옆에 \"어깨가 들썩이는\" 한글 문구와 두꺼운 검정 외곽선·단단한 크림색 그림자를 두른 커다란 번트오렌지 복고 활자의 SOUL, 둘레에 작은 꽃과 별"
      },
      props: {
        en: "a black vinyl record with a yellow label, the soul singer album cover, orange and pink flowers, curly orange tendrils, hand-drawn stars, music notes and a cream brush underline",
        ko: "노란 라벨이 붙은 검정 LP, 소울 가수 앨범 표지, 주황색과 분홍색 꽃, 말린 주황 덩굴, 손그림 별, 음표, 크림색 붓 밑줄"
      },
      assets: {
        en: "the mustard-yellow flower-pattern background and the soul singer album cover art",
        ko: "겨자노랑 꽃무늬 바탕과 소울 가수 앨범 표지 그림"
      },
      seed: { mascot: "cat", ratio: "16:9", duration: "15", fps: "30", bgm: "soul", sfx: "lp", captionMode: "show" },
      scenes: [
        {
          share: 1.5,
          visual: {
            en: "a mustard-yellow paper field; large orange and pink flowers pop open one after another from the corners, and a warm orange sunburst pulses gently behind the centre.",
            ko: "겨자노랑 종이 바탕, 큰 주황색과 분홍색 꽃들이 모서리에서 하나씩 피어나고 가운데 뒤로 따뜻한 주황 햇살이 은은하게 퍼집니다."
          },
          act: {
            en: "{M} peeks in from the lower right, tapping a paw to the beat.",
            ko: "오른쪽 아래에서 {m}가 얼굴을 내밀고 박자에 맞춰 앞발을 탑니다."
          }
        },
        {
          share: 4.0,
          visual: {
            en: "a square album cover of a soul singer with a round afro slides in from the left with a spinning black vinyl behind it; curly orange tendrils frame the cover and two small flowers spin into the corners.",
            ko: "둥근 아프로 머리의 소울 가수 앨범 표지가 검정 LP를 뒤에 두고 왼쪽에서 미끄러져 들어오고, 말린 주황 덩굴이 표지를 감싸며 작은 꽃 두 송이가 모서리로 돌아 들어옵니다."
          },
          act: {
            en: "{M} bobs its shoulders and sways side to side at the lower right.",
            ko: "오른쪽 아래에서 {m}가 어깨를 들썩이며 좌우로 몸을 흔듭니다."
          }
        },
        {
          share: 4.5,
          visual: {
            en: "the word SOUL springs in letter by letter in bold burnt-orange retro display type with a thick black outline and a hard cream offset shadow, the Korean line settling above it; flowers bounce once on every beat and little petals flick around the word.",
            ko: "SOUL이라는 글자가 굵은 번트오렌지 복고 활자에 두꺼운 검정 외곽선과 단단한 크림색 그림자를 두른 채 한 글자씩 스프링처럼 튀어 오르고, 그 위에 한글 문구가 차분히 앉습니다. 꽃들이 박자마다 한 번씩 튀고 작은 꽃잎이 글자 둘레로 흩날립니다."
          },
          act: {
            en: "{M} bobs its shoulders and spins once on the spot at the lower right.",
            ko: "오른쪽 아래에서 {m}가 어깨를 들썩이며 제자리에서 한 바퀴 돕니다."
          },
          copy: { ko: "어깨가 들썩이는 SOUL", en: "Shoulders swaying, SOUL" }
        },
        {
          share: 5.0,
          ending: true,
          visual: {
            en: "the mustard field calms into a soft frame with the vinyl drifting to the upper right, a few flowers and stars resting around it, and the brand name set across the lower left in retro display type.",
            ko: "겨자노랑 바탕이 차분히 가라앉으며 LP가 오른쪽 위로 밀려나고, 둘레에 꽃 몇 송이와 별이 놓이며 왼쪽 아래에 브랜드명이 복고 디스플레이 활자로 자리를 잡습니다."
          },
          act: {
            en: "{M} wears orange headphones at the lower right, swaying gently and winking at the end.",
            ko: "오른쪽 아래에서 {m}가 주황색 헤드폰을 쓰고 살랑살랑 흔들리다 마지막에 윙크합니다."
          }
        }
      ]
    },

    /* ④ CITY POP — 15초 싱글 스포트라이트 */
    {
      id: "citypop",
      emoji: "🌅",
      label: "CITY POP · 싱글 스포트라이트",
      thumb: "motion/citypop.jpg",
      thumbPos: "center 50%",
      caption: "노을 지는 길에 한 장 더 넣어요.",
      brand: OHOO_BRAND,
      industry: OHOO_INDUSTRY,
      scene: {
        en: "a pink sunset sky over a curving coastline — deep blue sea, a red car on the coastal road, black palm trees, a round orange sun, two gull marks and a cobalt wave line along the bottom — with the CITY POP album cover and a black vinyl at the centre, the Korean copy \"노을빛 드라이브엔\" beside the words CITY POP in bold cream retro display type with a thick black outline and a hard pink offset shadow",
        ko: "굽이치는 해안 위 분홍 노을 하늘 — 짙은 파란 바다, 해안 도로 위 빨간 자동차, 검은 야자수, 둥근 주황 해, 작은 갈매기 두 마리, 바닥을 가로지르는 코발트 물결 선 — 가운데에 CITY POP 앨범 표지와 검정 LP, 그 옆에 \"노을빛 드라이브엔\" 한글 문구와 두꺼운 검정 외곽선·단단한 분홍 그림자를 두른 커다란 크림색 복고 활자의 CITY POP"
      },
      props: {
        en: "a black vinyl record, the CITY POP album cover, the red car, black palm trees, the round orange sun, two gull marks, a cobalt wave line, hand-drawn stars and music notes",
        ko: "검정 LP, CITY POP 앨범 표지, 빨간 자동차, 검은 야자수, 둥근 주황 해, 갈매기 두 마리, 코발트 물결 선, 손그림 별, 음표"
      },
      assets: {
        en: "the pink sunset coastline background with the palm trees and the red car, and the CITY POP album cover art",
        ko: "야자수와 빨간 자동차가 있는 분홍 노을 해안 바탕, 그리고 CITY POP 앨범 표지 그림"
      },
      seed: { mascot: "cat", ratio: "16:9", duration: "15", fps: "30", bgm: "citypop", sfx: "lp", captionMode: "show" },
      scenes: [
        {
          share: 1.5,
          visual: {
            en: "a pink sunset sky over a curving coastline — deep blue sea, a red car driving along the coastal road, black palm trees, a round orange sun, two gull marks and a cobalt wave line along the bottom.",
            ko: "굽이치는 해안 위 분홍 노을 하늘 — 짙은 파란 바다, 해안 도로를 달리는 빨간 자동차, 검은 야자수, 둥근 주황 해, 작은 갈매기 두 마리, 바닥을 가로지르는 코발트 물결 선."
          },
          act: {
            en: "{M} peeks up from the lower right, waving one paw.",
            ko: "오른쪽 아래에서 {m}가 앞발 한쪽을 흔들며 얼굴을 내밉니다."
          }
        },
        {
          share: 4.0,
          visual: {
            en: "the CITY POP album cover slides in from the left with a spinning black vinyl half out of its sleeve, the sea and palm trees rippling softly behind it while the round sun glides down a little.",
            ko: "CITY POP 앨범 표지가 소매에서 반쯤 나온 검정 LP와 함께 왼쪽에서 미끄러져 들어오고, 뒤의 바다와 야자수가 잔물결처럼 흔들리며 둥근 해가 살짝 내려앉습니다."
          },
          act: {
            en: "{M} sits at the lower right, swaying its head with the motion of the car.",
            ko: "오른쪽 아래에 앉은 {m}가 자동차가 흔들리듯 고개를 살랑살랑 움직입니다."
          }
        },
        {
          share: 4.5,
          visual: {
            en: "the words CITY POP spring in letter by letter in bold cream retro display type with a thick black outline and a hard pink offset shadow, the Korean line settling above; the cobalt wave line rolls along the bottom and the gulls glide across the sky.",
            ko: "CITY POP이라는 글자가 굵은 크림색 복고 활자에 두꺼운 검정 외곽선과 단단한 분홍 그림자를 두른 채 한 글자씩 스프링처럼 튀어 오르고, 그 위에 한글 문구가 차분히 앉습니다. 코발트 물결 선이 바닥을 따라 굴러가고 갈매기가 하늘을 가로지릅니다."
          },
          act: {
            en: "{M} leans left and right at the lower right, dancing to the beat.",
            ko: "오른쪽 아래에서 {m}가 박자에 맞춰 좌우로 몸을 기울이며 춤을 춥니다."
          },
          copy: { ko: "노을빛 드라이브엔 CITY POP", en: "Sunset drive, CITY POP" }
        },
        {
          share: 5.0,
          ending: true,
          visual: {
            en: "the pink sky deepens a touch as the sun sinks behind the sea, the vinyl drifts to the upper right with palms and gulls resting around it, and the brand name sits across the lower left in retro display type.",
            ko: "분홍 하늘이 한 톤 깊어지며 해가 바다 뒤로 내려가고, LP가 오른쪽 위로 밀려나 둘레에 야자수와 갈매기가 머무는 가운데 왼쪽 아래에 브랜드명이 복고 디스플레이 활자로 자리합니다."
          },
          act: {
            en: "{M} sits at the lower right wearing orange sunglasses, winking at the end.",
            ko: "오른쪽 아래에서 {m}가 주황색 선글라스를 쓰고 앉아 마지막에 윙크합니다."
          }
        }
      ]
    },

    /* ⑤ 음악 감상 — 15초 한 곡 */
    {
      id: "listening",
      emoji: "🎵",
      label: "음악 감상 · 한 곡",
      thumb: "motion/listening.jpg",
      thumbPos: "center 50%",
      caption: "오늘의 한 곡을 골라 드릴게요.",
      brand: OHOO_BRAND,
      industry: OHOO_INDUSTRY,
      scene: {
        en: "a burnt-orange silkscreen field with one large cream circle in the centre surrounded by hand-drawn music notes and four-point stars, and the Korean line \"한 곡 듣고 갈래요?\" at the bottom in cream retro display type over a hand-drawn cobalt underline",
        ko: "화면 가운데 크림색 큰 원 하나가 놓인 번트오렌지 실크스크린 바탕, 원 둘레에 손그림 음표와 네 갈래 별들, 아래쪽에는 코발트색 손그림 밑줄 위로 \"한 곡 듣고 갈래요?\" 한글 문구가 크림색 복고 디스플레이 활자로 놓입니다"
      },
      props: {
        en: "the big cream circle, hand-drawn music notes, four-point stars, a cobalt brush underline and a spinning black vinyl",
        ko: "커다란 크림색 원, 손그림 음표, 네 갈래 별, 코발트 붓 밑줄, 돌아가는 검정 LP"
      },
      assets: {
        en: "a subtle cream paper-grain texture tile",
        ko: "은은한 크림색 종이 결 텍스처 타일"
      },
      seed: { mascot: "cat", ratio: "16:9", duration: "15", fps: "30", bgm: "lofi", sfx: "pop", captionMode: "show" },
      scenes: [
        {
          share: 1.5,
          visual: {
            en: "a burnt-orange paper field; a large cream circle pops in at the centre with a small bounce, and tiny stars and yellow notes fly outward from the circle.",
            ko: "번트오렌지 종이 바탕, 화면 가운데로 커다란 크림색 원이 작게 튀어 오르며 나타나고, 작은 별과 노란 음표가 원 밖으로 튀어 나갑니다."
          },
          act: {
            en: "{M} pops up inside the cream circle, blinking.",
            ko: "크림색 원 안에서 {m}가 짠 하고 나타나 깜빡입니다."
          }
        },
        {
          share: 4.0,
          visual: {
            en: "a black vinyl record slides out from the right side of the circle and starts to spin; yellow notes and a few stars circle slowly around the cream disc while the orange field stays perfectly flat.",
            ko: "검정 LP가 원의 오른쪽에서 미끄러져 나와 돌기 시작하고, 노란 음표와 몇 개의 별이 크림색 원 둘레를 천천히 돌며, 번트오렌지 바탕은 완전히 평평하게 유지됩니다."
          },
          act: {
            en: "{M} appears at the centre of the cream circle while big orange headphones settle over its ears.",
            ko: "크림색 원 한가운데에 {m}가 나타나고 커다란 주황색 헤드폰이 귀 위로 내려앉습니다."
          }
        },
        {
          share: 4.5,
          visual: {
            en: "the cream circle bounces gently on every beat while rings of notes and stars ripple outward and the orange field stays calm.",
            ko: "크림색 원이 박자마다 부드럽게 들썩이고 음표와 별 고리가 바깥으로 퍼져 나가며, 번트오렌지 바탕은 차분하게 유지됩니다."
          },
          act: {
            en: "{M} nods its head on the beat, taps its tail and flicks its ears while the cream circle bounces lightly around it.",
            ko: "{m}가 박자에 맞춰 고개를 끄덕이고 꼬리로 바닥을 탑니다. 크림색 원도 그 둘레에서 가볍게 들썩입니다."
          },
          copy: { ko: "한 곡 듣고 갈래요?", en: "Care for a song before you go?" }
        },
        {
          share: 5.0,
          ending: true,
          visual: {
            en: "the cream circle shrinks into a spinning black vinyl record at the centre, stars and notes settle around it, and the brand name sits across the bottom in retro display type.",
            ko: "크림색 원이 줄어들어 가운데에서 돌아가는 검정 LP가 되고, 둘레에 별과 음표가 내려앉으며 아래쪽에 브랜드명이 복고 디스플레이 활자로 자리합니다."
          },
          act: {
            en: "{M} waves from the lower right corner, headphones still on, and winks.",
            ko: "오른쪽 아래 모서리에서 {m}가 헤드폰을 쓴 채 앞발을 흔들다 윙크합니다."
          }
        }
      ]
    }
  ];

  /* ---------- 작은 도구 ---------- */
  function fmtSec(n) {
    const r = Math.round(n * 100) / 100;
    return r.toFixed(2).replace(/\.?0+$/, "") || "0";
  }

  function timeline(preset, durSec) {
    const total = preset.scenes.reduce((n, s) => n + s.share, 0);
    const bounds = [0];
    let acc = 0;
    preset.scenes.forEach((s) => {
      acc += s.share;
      bounds.push(Math.round((acc / total) * durSec * 100) / 100);
    });
    bounds[0] = 0;
    bounds[bounds.length - 1] = durSec;
    return bounds;
  }

  function mascotOf(ctx) {
    return MASCOTS[ctx.get("mascot").id] || MASCOTS.cat;
  }

  function brandOf(ctx) {
    const custom = String(ctx.text("brand") || "").trim();
    if (custom) return { en: custom, ko: custom };
    return ctx.preset.brand;
  }

  function industryOf(ctx) {
    const custom = String(ctx.text("industry") || "").trim();
    if (custom) return { en: custom, ko: custom };
    return ctx.preset.industry;
  }

  function capText(ctx) {
    const raw = String(ctx.text("caption") || "").trim() || ctx.preset.caption || "";
    return raw.replace(/"/g, "'");
  }

  function actText(act, m, lang) {
    if (!act || m.none) return "";
    let s = lang === "en" ? act.en : act.ko;
    s = s.replace(/\{M\}/g, lang === "en" ? H.cap(m.enName) : m.koName);
    s = s.replace(/\{m\}/g, lang === "en" ? m.enName : m.koName);
    return s;
  }

  function soundOf(ctx) {
    const bgmId = ctx.get("bgm").id;
    const sfxId = ctx.get("sfx").id;
    const bgm = BGMS[bgmId];
    const sfx = SFXS[sfxId];
    if (bgmId === "none" && sfxId === "none") {
      return {
        en: "silent — no music, no sound effects and no narration",
        ko: "무음 — 음악도, 효과음도, 내레이션도 없습니다"
      };
    }
    return {
      en: `${bgm.en}; sound effects: ${sfx.en}; no narration and no voice-over`,
      ko: `${bgm.ko}; 효과음: ${sfx.ko}; 내레이션과 음성 해설은 없습니다`
    };
  }

  /* 장면 스크립트 — 프리셋의 scenes 를 현재 길이(초)에 맞춰 시간을 다시 계산합니다.
     '장면 구성 직접 입력'(ctx.text("story")) 이 있으면 그 내용으로 통째로 바꿉니다. */
  function sceneScript(ctx, durSec) {
    const p = ctx.preset;
    const m = mascotOf(ctx);
    const brand = brandOf(ctx);
    const capOn = ctx.get("captionMode").id !== "none";
    const cap = capText(ctx);
    const capStop = /[.!?]$/.test(cap) ? "" : ".";
    const storyRaw = String(ctx.text("story") || "").trim();

    if (storyRaw) {
      const clean = storyRaw.replace(/"/g, "'");
      const stop = /[.!?]$/.test(clean) ? "" : ".";
      const en = [`Storyboard (custom, exactly as written): "${clean}"${stop}`];
      const ko = [`장면 구성(직접 지정, 적은 그대로): ${clean}${stop}`];
      if (capOn) {
        en.push(`Closing on the brand name "${brand.en}" and the closing line "${cap}"${capStop}.`);
        ko.push(`브랜드명 "${brand.ko}"와 마감 문구 "${cap}"${capStop}로 닫습니다.`);
      } else {
        en.push(`Closing on the brand name "${brand.en}" with no closing line.`);
        ko.push(`브랜드명 "${brand.ko}"만 두고 마감 문구 없이 닫습니다.`);
      }
      return { en: en.join("\n"), ko: ko.join("\n") };
    }

    const bounds = timeline(p, durSec);
    const en = [];
    const ko = [];
    p.scenes.forEach((sc, i) => {
      const a = fmtSec(bounds[i]);
      const b = fmtSec(bounds[i + 1]);
      const actEn = actText(sc.act, m, "en");
      const actKo = actText(sc.act, m, "ko");
      if (sc.ending) {
        let enTail = ` Brand on screen: "${brand.en}" in large retro display type with the small Latin line beneath it.`;
        let koTail = ` 화면 브랜드 표기: "${brand.ko}"를 큰 복고 디스플레이 활자로, 그 아래 작은 라틴 글자를 함께 둡니다.`;
        if (capOn) {
          enTail += ` Closing line, exactly as written: "${cap}"${capStop} Set in retro display type with a hand-drawn cobalt underline beneath it.`;
          koTail += ` 마감 문구(적힌 그대로): "${cap}"${capStop} 복고 디스플레이 활자에 손그림 코발트 밑줄을 받쳐 씁니다.`;
        } else {
          enTail += " No closing line — the ending shows only the brand name and its logo.";
          koTail += " 마감 문구 없이 브랜드명과 로고만 둡니다.";
        }
        en.push(`Scene ${i + 1} (${a}–${b} s): ${sc.visual.en}${actEn ? " " + actEn : ""}${enTail}`);
        ko.push(`장면 ${i + 1} (${a}~${b}초): ${sc.visual.ko}${actKo ? " " + actKo : ""}${koTail}`);
        return;
      }
      let enCopy = "";
      let koCopy = "";
      if (sc.brand) {
        enCopy = ` On-screen sign: the brand name "${brand.en}".`;
        koCopy = ` 화면 간판: 브랜드명 "${brand.ko}".`;
      } else if (sc.copy) {
        enCopy = ` On-screen copy: "${sc.copy.ko}" (meaning: "${sc.copy.en}").`;
        koCopy = ` 화면 문구: "${sc.copy.ko}".`;
      }
      en.push(`Scene ${i + 1} (${a}–${b} s): ${sc.visual.en}${actEn ? " " + actEn : ""}${enCopy}`);
      ko.push(`장면 ${i + 1} (${a}~${b}초): ${sc.visual.ko}${actKo ? " " + actKo : ""}${koCopy}`);
    });
    return { en: en.join("\n"), ko: ko.join("\n") };
  }

  /* ---------- 스타일 등록 ---------- */
  MPS.register({
    id: "motion",
    order: 11,
    name: "MOTION",
    engName: "MOTION",
    tab: "모션그래픽 영상",
    tabSub: "빈티지 실크스크린",
    accent: "#e06a1f",
    accentSoft: "#fbe6d3",
    accentDeep: "#a84a12",
    ink: "#1c1815",
    tagline: "빈티지 포스터를 리듬으로",
    summary:
      "1960~70년대 빈티지 실크스크린 포스터에 현대 모션그래픽을 얹은 영상 제작 스타일. 따뜻한 크림색 종이, 주황·코발트블루·노랑·검정 별색, 두꺼운 검정 외곽선, 종이 입자와 잉크 번짐, 복고 타이포와 손그림 별·음표·강조선 위에서 마스코트가 움직이고 LP가 돕니다. 브랜드명·업종, 마스코트, 해상도·길이·fps, 장면 구성, BGM·효과음을 고르면 이미지 프롬프트와, Remotion 전체 소스·Full HD/모바일 MP4·썸네일·전 장면 검사 지시까지 담은 완성 영상 프롬프트가 영문·국문으로 나옵니다.",
    facts: [
      { k: "화풍", v: "실크스크린 포스터", d: "1960~70년대 빈티지 + 모션그래픽" },
      { k: "팔레트", v: "주황 · 코발트 · 노랑", d: "크림 종이 · 두꺼운 검정 선" },
      { k: "규격", v: "1920×1080 · 30fps", d: "30초 = 900프레임" },
      { k: "출력", v: "Remotion · MP4", d: "소스 · 썸네일 · 모바일" }
    ],
    hero: {
      src: "motion/hero.jpg",
      alt: "주황 배경 위 크림색 원 안에서 주황 헤드폰을 쓴 검은 고양이 마스코트와 '한 곡 듣고 갈래요?' 문구가 있는 오후레코드 30초 모션그래픽 대표 장면",
      pos: "center 50%"
    },
    dna: [
      {
        tag: "01 · 화풍", swatch: "#E4762A", title: "빈티지 포스터, 움직이다",
        body: "1960~70년대 실크스크린 레코드 포스터의 평면 별색과 종이 질감 위에 현대 모션그래픽의 또렷한 도형과 빠른 전환을 얹습니다. 사진도 3D 렌더도 영상 푸티지도 아니고, 손으로 찍어 낸 포스터가 리듬을 타고 살아 움직이는 그림입니다.",
        spec: "실크스크린 평면 별색 · 종이 입자 · 잉크 번짐 · 3D 0 · 사진 0"
      },
      {
        tag: "02 · 색", swatch: "#2E5AA8", title: "다섯 가지 별색 잉크",
        body: "따뜻한 크림색 종이(#F3E7D3) 위에 번트오렌지(#E4762A), 코발트블루(#2E5AA8), 겨자노랑(#F2B52C), 소프트블랙(#1C1815)만 씁니다. 모든 면은 한 가지 평면 색 블록이고, 그라데이션·발광·에어브러시 음영은 어디에도 없습니다.",
        spec: "크림 · 주황 · 코발트 · 노랑 · 검정 · 5색 별색"
      },
      {
        tag: "03 · 선", swatch: "#1C1815", title: "두꺼운 검정 외곽선",
        body: "모든 형태를 두꺼운 소프트블랙 선이 감쌉니다. 선은 완벽하게 곧지 않고 살짝 손끝이 흔들리며, 인쇄가 살짝 어긋난 듯 별색 판이 몇 픽셀씩 밀려 있습니다. 별·음표·화살표·밑줄은 손으로 그린 장식으로 장면을 이끕니다.",
        spec: "두꺼운 검정 윤곽 · 손그림 흔들림 · 판 어긋남 1~2px"
      },
      {
        tag: "04 · 타이포", swatch: "#F2B52C", title: "복고 디스플레이 활자",
        body: "제목은 굵고 좁은 복고 디스플레이 활자로, 크림이나 노랑 채움에 두꺼운 검정 외곽선과 단단한 오프셋 그림자를 두릅니다. 한글 문구는 굵고 둥근 고딕으로 짧게, 영문 제목과 나란히 한두 줄로 앉히며, 강조할 때는 손그림 밑줄이나 동그라미를 씁니다.",
        spec: "복고 디스플레이 · 오프셋 블록 그림자 · 한글+영문 한두 줄"
      },
      {
        tag: "05 · 마스코트", swatch: "#2B2B2E", title: "전 장면 같은 마스코트",
        body: "검은 고양이(또는 고른 캐릭터)가 모든 장면에 같은 디자인으로 등장합니다. 눈 깜빡임·시선·귀 씰룩임·고개 끄덕임·꼬리 흔들기만으로 리듬을 타며, 마스코트 없이 소품과 활자만으로 굴러가는 장면도 고를 수 있습니다.",
        spec: "동일 디자인 · 깜빡임·끄덕임·꼬리 · 없이도 가능"
      },
      {
        tag: "06 · 규격", swatch: "#E4762A", title: "30초 = 900프레임",
        body: "1920×1080 16:9, 30fps, 30초면 정확히 900프레임입니다. 장면마다 초 단위 시간과 프레임 수를 나눠 주고, 길이를 10초·15초로 바꾸면 장면 시간이 비율에 맞춰 다시 계산됩니다. 화면 비율을 바꾸면 해상도와 모바일용 크기도 함께 따라갑니다.",
        spec: "1920×1080 · 30fps · 30초 900프레임 · 9:16·1:1·4:5"
      },
      {
        tag: "07 · 제작", swatch: "#3F5A78", title: "이미지 생성과 Remotion 코드 분리",
        body: "배경과 앨범 표지 같은 일러스트 배경만 이미지 도구로 만들고, 마스코트·LP·턴테이블·모든 타이포그래피·별과 음표는 Remotion 코드로 그립니다. 글자와 마스코트, 움직임은 생성 이미지에 굽지 않아 글자 잘림과 흔들림을 막습니다.",
        spec: "배경·표지만 이미지 생성 · 마스코트·활자·움직임은 코드"
      },
      {
        tag: "08 · 소리와 검수", swatch: "#C2643F", title: "BGM·효과음, 그리고 최종 점검",
        body: "오리지널 BGM(기본 96BPM 재즈펑크)에 LP 바늘·판 잡음·넘김·스크래치 효과음을 얹고 내레이션은 넣지 않습니다. 결과물은 Remotion 전체 소스·Full HD MP4·모바일용 MP4·대표 썸네일이며, 최종 렌더 전에 전 장면 미리보기로 글자 잘림·겹침·싱크를 먼저 점검합니다.",
        spec: "BGM+효과음 · 내레이션 없음 · 점검 후 최종 렌더"
      }
    ],

    controls: [
      { key: "scene", type: "text", label: "장면 직접 입력", placeholder: "예: 동네 레코드숍 '오후레코드' 30초 홍보",
        hint: "비우면 위에서 고른 프리셋의 장면을 씁니다" },
      { key: "brand", type: "text", label: "브랜드명", placeholder: "예: 오후레코드 (OHOO RECORDS)",
        hint: "비우면 프리셋의 브랜드명을 씁니다" },
      { key: "industry", type: "text", label: "업종 · 한 줄 소개", placeholder: "예: 빈티지 레코드숍",
        hint: "비우면 프리셋의 업종을 씁니다" },
      { key: "mascot", type: "chips", label: "마스코트 캐릭터", options: Object.entries(MASCOTS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "ratio", type: "chips", label: "해상도 · 화면 비율", options: MPS.RATIOS },
      { key: "duration", type: "chips", label: "길이", options: Object.entries(DURATIONS).map(([id, v]) => ({ id, ...v })) },
      { key: "fps", type: "chips", label: "프레임레이트", options: Object.entries(FPSS).map(([id, v]) => ({ id, ...v })) },
      { key: "story", type: "text", label: "장면 구성 직접 입력", placeholder: "예: 1. 오프닝 인사 → 2. 대표 상품 → 3. 엔딩 로고",
        hint: "비우면 프리셋의 장면 구성을 그대로 씁니다" },
      { key: "bgm", type: "chips", label: "BGM (BPM · 장르)", options: Object.entries(BGMS).map(([id, v]) => ({ id, ...v })) },
      { key: "sfx", type: "chips", label: "효과음", options: Object.entries(SFXS).map(([id, v]) => ({ id, ...v })) },
      { key: "caption", type: "caption", label: "엔딩 카피", placeholder: "예: 오늘 오후, 한 장 고르러 오세요.", modes: CAPTION_MODES }
    ],

    defaults: {
      mascot: "cat",
      ratio: "16:9",
      duration: "30",
      fps: "30",
      bgm: "jazzfunk",
      sfx: "lp",
      captionMode: "show"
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

    /* 글자 규칙 — 화면에 나가는 글자는 브랜드명·짧은 장면 문구·마감 문구뿐이고,
       그 밖의 글자와 날짜·워터마크·@ 계정명은 막습니다. */
    textGuard: {
      en: (ctx) =>
        ctx.get("captionMode").id === "none"
          ? "Text rule for this video: the only screen text is the brand name and the short scene copy named above, spelled exactly as written. Add no closing slogan on the ending card, no other words, no date stamp, no time stamp, no signature, no watermark, and no @ username or social media handle anywhere in the frame."
          : "Text rule for this video: the only screen text is the brand name, the short scene copy and the closing line named above, spelled exactly as written. Add no other words, no date stamp, no time stamp, no signature, no watermark, and no @ username or social media handle anywhere in the frame.",
      ko: (ctx) =>
        ctx.get("captionMode").id === "none"
          ? "글자 규칙: 화면 안의 글자는 위에서 지정한 브랜드명과 짧은 장면 문구뿐이며, 적힌 그대로 씁니다. 엔딩 카드에 마감 문구는 넣지 않고, 그 밖의 다른 글자·날짜·시간·서명·워터마크·@ 계정명은 화면 어디에도 넣지 않습니다."
          : "글자 규칙: 화면 안의 글자는 위에서 지정한 브랜드명, 짧은 장면 문구와 마감 문구뿐이며, 적힌 그대로 씁니다. 그 밖의 다른 글자·날짜·시간·서명·워터마크·@ 계정명은 화면 어디에도 넣지 않습니다."
    },

    /* 직접 변경(custom.js 엔진용) — 장면=키 프레임 장면, 인물·소품=소품 문단,
       색=별색 팔레트 문단. 문구는 글귀 컨트롤(엔딩 카피)이 그대로 맡습니다. */
    customSlots: {
      subject: { ko: ["장면"], en: ["Scene"], drop: { ko: ["장면 구성"], en: ["Scene script"] } },
      elements: { ko: ["소품과 곁들이는 표시"], en: ["Props and supporting marks"] },
      mood: { ko: ["색"], en: ["Colour"] },
      motionFix: {
        ko: [
          {
            when: ["mood"],
            label: "색",
            text: "색: 위에서 직접 지정한 색감을 그대로 따르고, 실크스크린 평면 별색과 두꺼운 검정 외곽선의 화풍은 유지하되 지정하지 않은 색은 더하지 않습니다."
          },
          {
            when: ["subject", "elements", "mood"],
            label: "장면 구성",
            text: "장면 구성: 위에서 직접 지정한 화면 내용을 따르고, 같은 수의 장면과 전체 길이는 그대로 지켜 처음부터 끝까지 채웁니다."
          },
          {
            when: ["subject", "elements", "mood"],
            label: "이미지 생성과 코드",
            text: "이미지 생성과 코드: 위에서 지정한 장면에 필요한 평면 일러스트 배경과 소품만 이미지 도구로 만들고, 마스코트(장면에 있을 때), LP와 턴테이블, 모든 타이포그래피, 손그림 별·음표·화살표·붓 밑줄은 Remotion 코드로 그립니다. 생성한 이미지에 글자·마스코트·움직임을 굽지 않습니다."
          }
        ],
        en: [
          {
            when: ["mood"],
            label: "Colour",
            text: "Colour: follow the palette the user specified above exactly, keeping the flat silkscreen spot inks and thick black outlines, and add no colour the user did not ask for."
          },
          {
            when: ["subject", "elements", "mood"],
            label: "Scene script",
            text: "Scene script: follow the user-specified frame content above, keep the same number of scenes and the same total running time, and fill the whole video from opening to ending."
          },
          {
            when: ["subject", "elements", "mood"],
            label: "Image generation",
            text: "Image generation: generate with an image tool only the flat illustrated backgrounds and props the user's scene needs; draw the mascot when one appears, the vinyl records and turntable, every letter of the typography, and the stars, notes, arrows and brush underlines in Remotion code, and never bake lettering, the mascot or motion into a generated image."
          }
        ]
      }
    },

    /* ---------------- 프롬프트 빌더 ---------------- */
    build: {
      imageEn(ctx) {
        const p = ctx.preset;
        const ratio = ctx.get("ratio");
        const m = mascotOf(ctx);
        const brand = brandOf(ctx);
        const ind = industryOf(ctx);
        const sceneEn = H.stripDot(ctx.scene("en"));
        const script = sceneScript(ctx, Number(ctx.get("duration").id));
        const capOn = ctx.get("captionMode").id !== "none";
        const cap = capText(ctx);
        const capStop = /[.!?]$/.test(cap) ? "" : ".";
        const capLine = capOn
          ? `Closing line on screen, exactly as written: "${cap}"${capStop} Set in bold retro display type with a hand-drawn cobalt brush underline.`
          : "Closing line on screen: none — the ending card shows only the brand name and its logo, with no other words.";

        const opening = `A 1960s–70s vintage silkscreen poster key frame for a modern motion-graphics video, ${ratio.en}. Flat spot-colour illustration on warm cream paper — crisp, bold, modern layout with the grain and texture of a hand-pulled screen print. Not a photograph, not a 3D render and not a film frame.`;

        if (ctx.brief) {
          return [
            opening,
            `Style: ${STYLE.en}`,
            `Colour: ${PALETTE.en}`,
            `Brand: "${brand.en}" — "${ind.en}".`,
            `Mascot: ${m.en}`,
            `Scene: ${sceneEn}.`,
            `Props and supporting marks: ${p.props.en}.`,
            `Lettering: ${capLine} Headline lettering uses heavy retro display type with a thick black outline and a hard offset shadow.`,
            `Output: one key-frame still, ${ratio.en}, high resolution, flat silkscreen colour.`
          ].join(" ");
        }

        return [
          opening,
          `Style: ${STYLE.en}`,
          `Colour: ${PALETTE.en}`,
          `Brand: "${brand.en}" — "${ind.en}".`,
          `Mascot: ${m.en}`,
          `Scene: ${sceneEn}.`,
          `Scene script: ${script.en}`,
          `Props and supporting marks: ${p.props.en}.`,
          `Lettering: ${capLine} Headline lettering uses heavy retro display type with a thick black outline and a hard offset shadow.`,
          `Image generation: ${p.assets.en} — each generated separately from the code-drawn elements and with no lettering baked in.`,
          `Code-drawn, not generated: ${COMMON_CODE.en}.`,
          `Texture: paper grain, ink bleed, slightly misregistered spot colours, halftone dots and a few speckles of print noise; the thick soft-black outlines are ever so slightly uneven, as if inked by hand.`,
          `Output: one key-frame still, ${ratio.en}, high resolution, flat silkscreen colour, suitable as the video thumbnail and as the colour and texture reference for every scene.`
        ].join("\n\n");
      },

      imageKo(ctx) {
        const p = ctx.preset;
        const ratio = ctx.get("ratio");
        const m = mascotOf(ctx);
        const brand = brandOf(ctx);
        const ind = industryOf(ctx);
        const sceneKo = H.stripDot(ctx.scene("ko"));
        const script = sceneScript(ctx, Number(ctx.get("duration").id));
        const capOn = ctx.get("captionMode").id !== "none";
        const cap = capText(ctx);
        const capStop = /[.!?]$/.test(cap) ? "" : ".";
        const capLine = capOn
          ? `화면 마감 문구(적힌 그대로): "${cap}"${capStop} 굵은 복고 디스플레이 활자에 손그림 코발트 붓 밑줄로 받쳐 쓴다.`
          : "화면 마감 문구 없음 — 엔딩 카드에는 브랜드명과 로고만 두고 다른 글자는 넣지 않는다.";

        const opening = `현대 모션그래픽 영상에 쓰는 1960~70년대 빈티지 실크스크린 포스터 키 프레임 한 장, ${ratio.ko}. 따뜻한 크림색 종이 위 평면 별색 일러스트 — 손으로 찍어 낸 실크스크린의 입자와 질감을 지녔으면서 배치와 도형은 또렷하고 현대적입니다. 사진도, 3D 렌더도, 영상의 한 프레임도 아닙니다.`;

        if (ctx.brief) {
          return [
            opening,
            `화풍: ${STYLE.ko}.`,
            `색: ${PALETTE.ko}.`,
            `브랜드: "${brand.ko}" — "${ind.ko}".`,
            `마스코트: ${m.ko}.`,
            `장면: ${sceneKo}.`,
            `소품과 곁들이는 표시: ${p.props.ko}.`,
            `글자: ${capLine} 제목 활자는 두꺼운 검정 외곽선과 단단한 오프셋 그림자를 두른 굵은 복고 디스플레이 활자를 쓴다.`,
            `출력: 키 프레임 스틸 한 장, ${ratio.ko}, 고해상도, 평면 실크스크린 색.`
          ].join(" ");
        }

        return [
          opening,
          `화풍: ${STYLE.ko}.`,
          `색: ${PALETTE.ko}.`,
          `브랜드: "${brand.ko}" — "${ind.ko}".`,
          `마스코트: ${m.ko}.`,
          `장면: ${sceneKo}.`,
          `장면 구성: ${script.ko}`,
          `소품과 곁들이는 표시: ${p.props.ko}.`,
          `글자: ${capLine} 제목 활자는 두꺼운 검정 외곽선과 단단한 오프셋 그림자를 두른 굵은 복고 디스플레이 활자를 쓴다.`,
          `이미지 생성: 이미지 도구로는 ${p.assets.ko}만 코드로 그리는 요소와 따로 생성하고, 생성한 이미지에는 글자를 굽지 않는다.`,
          `코드로 그리는 것: ${COMMON_CODE.ko}.`,
          `질감: 종이 입자, 잉크 번짐, 살짝 어긋난 별색 판, 하프톤 점과 약간의 인쇄 잡티. 두꺼운 소프트블랙 외곽선은 손으로 그은 듯 아주 미세하게 울퉁불퉁하다.`,
          `출력: 키 프레임 스틸 한 장, ${ratio.ko}, 고해상도, 평면 실크스크린 색, 영상 썸네일이자 모든 장면의 색과 질감 기준으로 쓴다.`
        ].join("\n\n");
      },

      motionEn(ctx) {
        const p = ctx.preset;
        const ratio = ctx.get("ratio");
        const dur = Number(ctx.get("duration").id);
        const fps = Number(ctx.get("fps").id);
        const frames = dur * fps;
        const res = RES[ratio.id] || "";
        const mobile = MOBILE[ratio.id] || "";
        const thumb = THUMB[ratio.id] || "";
        const m = mascotOf(ctx);
        const brand = brandOf(ctx);
        const ind = industryOf(ctx);
        const bgmId = ctx.get("bgm").id;
        const bgm = BGMS[bgmId];
        const sound = soundOf(ctx);
        const script = sceneScript(ctx, dur);
        const beatSec = bgm.bpm ? (60 / bgm.bpm).toFixed(3).replace(/0+$/, "").replace(/\.$/, "") : "";
        const charMotion = m.none ? "" : ", and the mascot's gentle blink, head nod and tail sway kept on the beat";
        const motionLine = `modern motion-graphics animation over hand-inked poster art — snappy ease-out pops with a slight overshoot, quick 2-frame wipes or hard cuts between scenes, a spinning vinyl record, kinetic retro display type that springs in letter by letter and then holds perfectly still, hand-drawn stars and notes popping on one by one with a small bounce, brush underlines drawing themselves from left to right${charMotion}; everything stays flat 2D with no 3D camera move, no parallax and no live footage`;
        const beatClause = bgm.bpm
          ? `lands on the beat (${bgm.bpm} BPM, one beat every ${beatSec} s)`
          : "lands with the animation hits and the sound effects, since there is no music track";
        const capOn = ctx.get("captionMode").id !== "none";
        const cap = capText(ctx);
        const capStop = /[.!?]$/.test(cap) ? "" : ".";
        const endingCopy = capOn
          ? `"${cap}"${capStop} Set in bold retro display type with a hand-drawn cobalt brush underline beneath it, held readable for at least 2 seconds before the last frame`
          : "none — the ending card shows only the brand name and its logo, with no closing slogan";
        const deliver = `1) the complete Remotion project source — every scene component, data file, asset, package.json and render script, ready to run; 2) the main MP4 at ${res} (${ratio.id}, H.264, with the soundtrack mixed in, ${ratio.id === "16:9" ? "Full HD" : "1080p"}); 3) a lighter mobile-share MP4 at ${mobile} (H.264, under 10 MB); 4) a hero thumbnail JPG at ${thumb}; 5) the generated images and the BGM audio file`;
        const check = `render a preview of every scene first — a contact sheet or a preview MP4 of all scenes and transitions — and inspect it for text clipped by the frame edge, words cut off, text overlapping other text, the mascot or the logo, and any typography that fails to hold still for at least 12 frames. Confirm that every scene cut and every sound effect ${beatClause}, and that the ending line stays readable for at least 2 seconds. Fix everything found, then render the final files`;

        const opening = `Remotion production brief — build a ${dur}-second brand promo motion-graphics video for "${brand.en}" — "${ind.en}". Hand this brief to a Remotion developer or a video-coding agent: write the Remotion project in code, render it, check every scene and deliver the final files.`;
        const formatLine = `Format: ${ratio.en}, ${fps} fps, ${dur} seconds = ${frames} frames, ${res} MP4 with sound. On-screen copy is Korean where quoted, set in retro display type; the brand name also appears in Latin letters.`;

        if (ctx.brief) {
          return [
            `Remotion production brief — a ${dur}-second brand promo motion-graphics video for "${brand.en}" — "${ind.en}", ${ratio.en}, ${fps} fps, ${frames} frames, ${res} MP4 with sound.`,
            `Style: ${STYLE.en}`,
            `Colour: ${PALETTE.en}`,
            `Mascot: ${m.en}`,
            `Scene script: ${script.en.replace(/\n+/g, " ")}`,
            `Sound: ${sound.en}.`,
            `Image generation: generate with an image tool only ${p.assets.en}, and draw the mascot when one appears, the vinyl records, all typography and every hand-drawn ornament in Remotion code.`,
            `Motion: snappy ease-out pops with slight overshoot, 2-frame wipes or hard cuts between scenes, a spinning vinyl, kinetic retro display type, hand-drawn stars, notes and brush underlines popping on the beat, flat 2D only.`,
            `Typography: keep all text and the logo inside a 5% safe margin, never let text overlap or get clipped, and hold every line readable for at least 12 frames.`,
            `Deliverables: the complete Remotion source, the main MP4 at ${res}, a mobile-share MP4 at ${mobile}, a hero thumbnail at ${thumb}, a preview of every scene, and a full check for clipped or overlapping text and beat sync before the final render.`
          ].join(" ");
        }

        return [
          opening,
          formatLine,
          `Style: ${STYLE.en}`,
          `Colour: ${PALETTE.en}`,
          `Brand: "${brand.en}" — "${ind.en}".`,
          `Mascot: ${m.en}`,
          `Scene script: ${script.en}`,
          `Ending copy: ${endingCopy}.`,
          `Sound: ${sound.en}.`,
          `Image generation: generate with an image tool only ${p.assets.en}, with no lettering, no mascot and no typography baked in; draw everything else in Remotion as code — the mascot when a scene has one, the vinyl records and turntable, every letter of the typography, the stars, notes, arrows, sparkles, brush underlines and wipes. Never use stock photos.`,
          `Motion: ${motionLine}.`,
          `Typography and safe area: ${TYPE_LINE.en}.`,
          `Deliverables: ${deliver}.`,
          `Check before the final render: ${check}.`,
          AVOID_LINE.en
        ].join("\n\n");
      },

      motionKo(ctx) {
        const p = ctx.preset;
        const ratio = ctx.get("ratio");
        const dur = Number(ctx.get("duration").id);
        const fps = Number(ctx.get("fps").id);
        const frames = dur * fps;
        const res = RES[ratio.id] || "";
        const mobile = MOBILE[ratio.id] || "";
        const thumb = THUMB[ratio.id] || "";
        const m = mascotOf(ctx);
        const brand = brandOf(ctx);
        const ind = industryOf(ctx);
        const bgmId = ctx.get("bgm").id;
        const bgm = BGMS[bgmId];
        const sound = soundOf(ctx);
        const script = sceneScript(ctx, dur);
        const beatSec = bgm.bpm ? (60 / bgm.bpm).toFixed(3).replace(/0+$/, "").replace(/\.$/, "") : "";
        const charMotion = m.none ? "" : ", 박자에 맞춘 마스코트의 부드러운 눈 깜빡임·고개 끄덕임·꼬리 흔들기";
        const motionLine = `손으로 찍어 낸 포스터 그림 위에 얹은 현대 모션그래픽 — 살짝 튀어 오르는 이즈아웃 팝, 장면 사이의 2프레임 와이프나 하드 컷, 돌아가는 LP, 한 글자씩 스프링처럼 들어왔다가 완전히 멈춰 읽히는 키네틱 복고 활자, 하나씩 튀어 오르는 손그림 별과 음표, 왼쪽에서 오른쪽으로 그어지는 붓 밑줄${charMotion}. 모든 것이 평면 2D이고 3D 카메라 이동과 시차, 실사 영상은 없습니다`;
        const beatClause = bgm.bpm
          ? `박자에 맞춰 떨어져야 합니다(${bgm.bpm}BPM, 한 박에 ${beatSec}초)`
          : "애니메이션 타격점과 효과음에 맞춰 떨어져야 합니다(음악 트랙이 없는 구성)";
        const capOn = ctx.get("captionMode").id !== "none";
        const cap = capText(ctx);
        const capStop = /[.!?]$/.test(cap) ? "" : ".";
        const endingCopy = capOn
          ? `"${cap}"${capStop} 굵은 복고 디스플레이 활자에 손그림 코발트 붓 밑줄을 받쳐 쓰고, 마지막 프레임 전까지 최소 2초 동안 읽히게 홀드합니다`
          : "없음 — 엔딩 카드에는 브랜드명과 로고만 두고 마감 문구는 넣지 않습니다";
        const deliver = `1) 실행 가능한 Remotion 전체 소스 코드 — 모든 장면 컴포넌트, 데이터 파일, 에셋, package.json, 렌더 스크립트; 2) 메인 MP4 ${res}(${ratio.id}, H.264, 사운드트랙 믹스 포함, ${ratio.id === "16:9" ? "Full HD" : "1080p"}); 3) 모바일 공유용 경량 MP4 ${mobile}(H.264, 10MB 미만); 4) 대표 썸네일 JPG ${thumb}; 5) 사용한 생성 이미지와 BGM 오디오 파일`;
        const check = `최종 렌더 전에 모든 장면의 미리보기를 먼저 만듭니다 — 전 장면과 전환을 담은 연락표나 미리보기 MP4. 그것을 놓고 프레임 가장자리에 잘린 글자, 잘려 나간 단어, 다른 글자나 마스코트·로고와 겹친 글자, 12프레임 이상 온전히 멈춰 있지 못한 활자가 없는지 확인합니다. 모든 장면 컷과 모든 효과음이 ${beatClause}, 마감 문구가 최소 2초 동안 읽히는지도 확인합니다. 찾은 문제를 모두 고친 뒤 최종 파일을 렌더합니다`;

        const opening = `Remotion 제작 브리프 — "${brand.ko}" — "${ind.ko}"의 ${dur}초 브랜드 홍보 모션그래픽 영상을 만듭니다. 이 브리프를 Remotion 개발자나 영상 코딩 에이전트에게 그대로 건네세요. Remotion 프로젝트를 코드로 작성하고, 렌더하고, 모든 장면을 점검한 뒤 최종 파일을 납품합니다.`;
        const formatLine = `형식: ${ratio.ko}, ${fps}fps, ${dur}초 = ${frames}프레임, 소리 포함 ${res} MP4. 화면 문구는 인용한 한글을 적힌 그대로 복고 디스플레이 활자로 앉히고, 브랜드명은 라틴 글자로도 함께 보입니다.`;

        if (ctx.brief) {
          return [
            `Remotion 제작 브리프 — "${brand.ko}" — "${ind.ko}"의 ${dur}초 브랜드 홍보 모션그래픽 영상, ${ratio.ko}, ${fps}fps, ${frames}프레임, 소리 포함 ${res} MP4.`,
            `화풍: ${STYLE.ko}.`,
            `색: ${PALETTE.ko}.`,
            `마스코트: ${m.ko}.`,
            `장면 구성: ${script.ko.replace(/\n+/g, " ")}`,
            `소리: ${sound.ko}.`,
            `이미지 생성: 이미지 도구로는 ${p.assets.ko}만 만들고, 마스코트(장면에 있을 때), LP, 모든 타이포그래피, 손그림 장식은 Remotion 코드로 그립니다.`,
            `움직임: 살짝 튀어 오르는 이즈아웃 팝, 장면 사이의 2프레임 와이프나 하드 컷, 돌아가는 LP, 키네틱 복고 활자, 박자에 맞춰 튀는 손그림 별·음표·붓 밑줄, 평면 2D만 씁니다.`,
            `타이포: 모든 글자와 로고를 5퍼센트 안전 여백 안에 두고, 글자 겹침이나 잘림이 없게 하며, 모든 줄이 최소 12프레임 동안 읽히게 합니다.`,
            `결과물: Remotion 전체 소스, 메인 MP4 ${res}, 모바일 공유용 MP4 ${mobile}, 대표 썸네일 ${thumb}, 전 장면 미리보기, 그리고 최종 렌더 전 글자 잘림·겹침과 박자 싱크 전수 점검.`
          ].join(" ");
        }

        return [
          opening,
          formatLine,
          `화풍: ${STYLE.ko}.`,
          `색: ${PALETTE.ko}.`,
          `브랜드: "${brand.ko}" — "${ind.ko}".`,
          `마스코트: ${m.ko}.`,
          `장면 구성: ${script.ko}`,
          `마감 문구: ${endingCopy}.`,
          `소리: ${sound.ko}.`,
          `이미지 생성과 코드: 이미지 도구로는 ${p.assets.ko}만 생성하고, 생성한 이미지에는 글자·마스코트·타이포그래피를 굽지 않습니다. 나머지는 모두 Remotion 코드로 그립니다 — 마스코트(장면에 있을 때), LP와 턴테이블, 모든 타이포그래피, 손그림 별·음표·화살표·반짝임·붓 밑줄과 와이프. 스톡 사진은 쓰지 않습니다.`,
          `움직임: ${motionLine}.`,
          `타이포와 안전 여백: ${TYPE_LINE.ko}.`,
          `결과물: ${deliver}.`,
          `최종 렌더 전 점검: ${check}.`,
          AVOID_LINE.ko
        ].join("\n\n");
      }
    },

    randomize(ctx) {
      const p = PRESETS[Math.floor(Math.random() * PRESETS.length)];
      const pick = (obj) => Object.keys(obj)[Math.floor(Math.random() * Object.keys(obj).length)];
      const ratio = MPS.RATIOS[Math.floor(Math.random() * MPS.RATIOS.length)].id;
      return {
        preset: p.id,
        caption: p.caption,
        seed: Object.assign({}, p.seed, {
          mascot: pick(MASCOTS),
          ratio,
          duration: pick(DURATIONS),
          fps: pick(FPSS),
          bgm: pick(BGMS),
          sfx: pick(SFXS),
          captionMode: "show"
        })
      };
    }
  });
})();
