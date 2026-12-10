/**
 * Default Duet Setlist Data
 *
 * Each line item supports:
 * - type: 'cue' | 'solo' | 'split'
 * - time: start time in seconds (can be live-recorded using Tap-to-Sync!)
 * - section: optional section label for quick-jump pills & dividers
 * - part: (for 'solo') 'A' | 'B' | 'both'
 * - text / sub: (for 'cue' and 'solo')
 * - left / right: (for 'split') { text, sub } -> Part A on left, Part B on right
 */
export const DEFAULT_SONGS = [
  {
    id: 'night-of-silence',
    title: 'Night of Silence',
    subtitle: 'Daniel Kantor · 90 BPM 음원 정밀 싱크 (4:11 · 1절 Bekah · 2절 Don · 3~4절 스플릿)',
    youtubeId: '9mahJfv6dN4',
    duration: 251,
    parts: {
      A: 'Bekah',
      B: 'Don',
      both: '함께 (Bekah & Don)'
    },
    lines: [
      {
        type: 'cue',
        section: '전주',
        time: 0,
        text: '전주 (Intro · 4마디) — Bekah 준비',
        sub: '0:01.2 피아노 시작 → 0:09.2 첫 소절 진입'
      },
      // ==================== VERSE 1 — Bekah (24 bars: +0, +8, +16, +24, +32, +42s) ====================
      {
        type: 'solo',
        section: '1절 (Bekah)',
        part: 'A',
        time: 8.9,
        text: 'Cold are the people, winter of life',
        sub: ''
      },
      {
        type: 'solo',
        part: 'A',
        time: 16.9,
        text: 'We tremble in shadows this cold endless night',
        sub: ''
      },
      {
        type: 'solo',
        part: 'A',
        time: 24.9,
        text: 'Frozen in the snow lie roses sleeping',
        sub: ''
      },
      {
        type: 'solo',
        part: 'A',
        time: 32.9,
        text: 'Flowers that will echo the sunrise',
        sub: ''
      },
      {
        type: 'solo',
        part: 'A',
        time: 40.9,
        text: 'Fire of hope is our only warmth',
        sub: ''
      },
      {
        type: 'solo',
        part: 'A',
        time: 50.9,
        text: 'Weary, its flame will be dying soon',
        sub: ''
      },
      {
        type: 'cue',
        time: 56.9,
        text: '간주 (4마디) — Don 준비 (1:05 진입)',
        sub: ''
      },
      // ==================== VERSE 2 — Don (Downbeat 1:05.2, +56.0s exact) ====================
      {
        type: 'solo',
        section: '2절 (Don)',
        part: 'B',
        time: 64.9,
        text: 'Voice in the distance, call in the night',
        sub: ''
      },
      {
        type: 'solo',
        part: 'B',
        time: 72.9,
        text: 'On wind you enfold us, you speak of the light',
        sub: ''
      },
      {
        type: 'solo',
        part: 'B',
        time: 80.9,
        text: 'Gentle on the ear you whisper softly',
        sub: ''
      },
      {
        type: 'solo',
        part: 'B',
        time: 88.9,
        text: 'Rumors of a dawn so embracing',
        sub: ''
      },
      {
        type: 'solo',
        part: 'B',
        time: 96.9,
        text: 'Breathless love awaits darkened souls',
        sub: ''
      },
      {
        type: 'solo',
        part: 'B',
        time: 106.9,
        text: 'Soon will we know of the morning',
        sub: ''
      },
      {
        type: 'cue',
        time: 112.9,
        text: '간주 (4마디) — 3절 스플릿 준비 (2:01 진입)',
        sub: ''
      },
      // ==================== VERSE 3 — Split Duet (Downbeat 2:01.2, +112.0s exact) ====================
      {
        type: 'split',
        section: '3절 (스플릿)',
        time: 120.9,
        left: {
          text: 'Spirit among us, shine like the star',
          sub: ''
        },
        right: {
          text: 'Silent night, holy night',
          sub: ''
        }
      },
      {
        type: 'split',
        time: 128.9,
        left: {
          text: 'Your light that guides shepherds and kings from afar',
          sub: ''
        },
        right: {
          text: 'All is calm, all is bright',
          sub: ''
        }
      },
      {
        type: 'split',
        time: 136.9,
        left: {
          text: 'Shimmer in the sky so empty, lonely',
          sub: ''
        },
        right: {
          text: 'Round yon Virgin Mother and Child',
          sub: ''
        }
      },
      {
        type: 'split',
        time: 144.9,
        left: {
          text: 'Rising in the warmth of your Son\'s love',
          sub: ''
        },
        right: {
          text: 'Holy Infant so tender and mild',
          sub: ''
        }
      },
      {
        type: 'split',
        time: 152.9,
        left: {
          text: 'Star unknowing of night and day',
          sub: ''
        },
        right: {
          text: 'Sleep in heavenly peace,',
          sub: ''
        }
      },
      {
        type: 'split',
        time: 162.9,
        left: {
          text: 'Spirit we wait for your loving Son',
          sub: ''
        },
        right: {
          text: 'Sleep in heavenly peace.',
          sub: ''
        }
      },
      {
        type: 'cue',
        time: 168.9,
        text: '간주 (4마디) — 4절 스플릿 준비 (2:57 진입)',
        sub: ''
      },
      // ==================== VERSE 4 — Split Duet (Downbeat 2:57.2, +168.0s exact) ====================
      {
        type: 'split',
        section: '4절 (스플릿)',
        time: 176.9,
        left: {
          text: 'Spirit among us, shine like the star',
          sub: ''
        },
        right: {
          text: 'Silent night, holy night',
          sub: ''
        }
      },
      {
        type: 'split',
        time: 184.9,
        left: {
          text: 'Your light that guides shepherds and kings from afar',
          sub: ''
        },
        right: {
          text: 'Shepherds quake at the sight',
          sub: ''
        }
      },
      {
        type: 'split',
        time: 192.9,
        left: {
          text: 'Shimmer in the sky so empty, lonely',
          sub: ''
        },
        right: {
          text: 'Glories stream from heaven afar',
          sub: ''
        }
      },
      {
        type: 'split',
        time: 200.9,
        left: {
          text: 'Rising in the warmth of your Son\'s love',
          sub: ''
        },
        right: {
          text: 'Heavenly hosts sing Alleluia',
          sub: ''
        }
      },
      {
        type: 'split',
        time: 208.9,
        left: {
          text: 'Star unknowing of night and day',
          sub: ''
        },
        right: {
          text: 'Christ the Savior is born,',
          sub: ''
        }
      },
      {
        type: 'split',
        time: 218.9,
        left: {
          text: 'Spirit we wait for your loving Son',
          sub: ''
        },
        right: {
          text: 'Christ the Savior is born.',
          sub: ''
        }
      },
      {
        type: 'cue',
        section: '후주',
        time: 224.9,
        text: '후주 (Outro) — 천천히 마무리',
        sub: '3:54.5 마지막 화음'
      }
    ]
  },
  {
    id: 'o-holy-night',
    title: 'O Holy Night',
    subtitle: 'Josh Groban (Karaoke 4:54 · 단독 가창 기준 정밀 싱크)',
    youtubeId: 'tNoV4HJQ1ZM',
    duration: 294,
    parts: {
      A: 'Bekah',
      B: 'Don',
      both: 'Vocal'
    },
    lines: [
      {
        type: 'cue',
        section: '전주',
        time: 0,
        text: '전주 (Intro) — 0:16 첫 소절 진입',
        sub: '0:12부터 4박 카운트다운'
      },
      // ==================== VERSE 1 (0:15.7 ~ 1:16.5) ====================
      {
        type: 'solo',
        section: '1절',
        part: 'both',
        time: 15.7,
        text: 'O holy night, the stars are brightly shining,',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 25.7,
        text: 'It is the night of our dear Savior\'s birth.',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 36.5,
        text: 'Long lay the world in sin and error pining,',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 45.2,
        text: '\'Til He appeared and the soul felt its worth.',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 57.2,
        text: 'A thrill of hope, the weary world rejoices,',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 66.2,
        text: 'For yonder breaks a new and glorious morn!',
        sub: ''
      },
      // ==================== CHORUS 1 (1:16.5 ~ 2:11.5) ====================
      {
        type: 'solo',
        section: '후렴 1',
        part: 'both',
        time: 76.5,
        text: 'Fall on your knees!',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 84.5,
        text: 'O hear the angel voices!',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 93.5,
        text: 'O night divine!',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 102.5,
        text: 'O night when Christ was born!',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 111.5,
        text: 'O night divine,',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 120.5,
        text: 'O night, O night divine!',
        sub: ''
      },
      // ==================== INTERLUDE (2:11.5 ~ 2:27.5) ====================
      {
        type: 'cue',
        section: '간주',
        time: 131.5,
        text: '간주 (4 Bar Break) — 2:28 진입 준비',
        sub: '2:24부터 4박 카운트다운'
      },
      // ==================== VERSE 2 (2:27.5 ~ 3:07.5) ====================
      {
        type: 'solo',
        section: '2절',
        part: 'both',
        time: 147.5,
        text: 'Chains shall He break, for the slave is our brother,',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 158.5,
        text: 'And in His name all oppression shall cease.',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 168.5,
        text: 'Sweet hymns of joy in grateful chorus raise we,',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 177.5,
        text: 'Let all within us praise His holy name.',
        sub: ''
      },
      // ==================== CLIMAX (3:07.5 ~ 4:35.0) ====================
      {
        type: 'solo',
        section: '클라이맥스',
        part: 'both',
        time: 187.5,
        text: 'Christ is the Lord!',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 195.5,
        text: 'That ever, ever praise we!',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 205.5,
        text: 'Noel, Noel,',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 214.5,
        text: 'O night, O night divine!',
        sub: ''
      },
      {
        type: 'solo',
        section: '피날레',
        part: 'both',
        time: 224.5,
        text: 'Noel, Noel,',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 232.5,
        text: 'O night, O night divine!',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 242.5,
        text: 'Noel, Noel,',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 258.5,
        text: 'O night, O night divine!',
        sub: ''
      },
      {
        type: 'cue',
        section: '후주',
        time: 275.0,
        text: '후주 (Outro) — 오케스트라 마무리',
        sub: ''
      }
    ]
  },
  {
    id: 'the-prayer',
    title: 'The Prayer',
    subtitle: 'Josh Groban & Charlotte Church (Karaoke 4:25 · Bekah EN / Don IT)',
    youtubeId: 'AR_YZmInRDI',
    duration: 265,
    parts: {
      A: 'Bekah (English)',
      B: 'Don (Italian)',
      both: '함께 (Bekah & Don)'
    },
    lines: [
      {
        type: 'cue',
        section: '전주',
        time: 0,
        text: '전주 (Intro) — Bekah 준비',
        sub: '0:21.5 첫 소절 진입 (Josh Groban & Charlotte Church)'
      },
      // ==================== VERSE 1 — Bekah Solo (0:21.5 ~ 1:19.0) ====================
      {
        type: 'solo',
        section: '1절 (Bekah)',
        part: 'A',
        time: 21.5,
        text: 'I pray you\'ll be our eyes, and watch us where we go',
        sub: ''
      },
      {
        type: 'solo',
        part: 'A',
        time: 34.5,
        text: 'And help us to be wise in times when we don\'t know',
        sub: ''
      },
      {
        type: 'solo',
        part: 'A',
        time: 48.0,
        text: 'Let this be our prayer, as we go our way',
        sub: ''
      },
      {
        type: 'solo',
        part: 'A',
        time: 63.5,
        text: 'Lead us to a place, guide us with your grace',
        sub: ''
      },
      {
        type: 'solo',
        part: 'A',
        time: 71.8,
        text: 'To a place where we\'ll be safe',
        sub: ''
      },
      // ==================== VERSE 2 — Don (IT) & Bekah (EN) (1:19.8 ~ 2:15.5) ====================
      {
        type: 'split',
        section: '2절 (듀엣)',
        time: 79.8,
        left: {
          text: 'I pray we\'ll find your light',
          sub: '(1:23 응답)'
        },
        right: {
          text: 'La luce che tu dai',
          sub: '(1:20 먼저)'
        }
      },
      {
        type: 'split',
        time: 86.0,
        left: {
          text: 'And hold it in our hearts',
          sub: '(1:29 응답)'
        },
        right: {
          text: 'Nel cuore resterà',
          sub: '(1:26 먼저)'
        }
      },
      {
        type: 'split',
        time: 92.2,
        left: {
          text: 'When stars go out each night',
          sub: '(1:35 응답)'
        },
        right: {
          text: 'A ricordarci che',
          sub: '(1:32 먼저)'
        }
      },
      {
        type: 'split',
        time: 98.5,
        left: {
          text: 'Oh',
          sub: '(1:43 응답)'
        },
        right: {
          text: 'L\'eterna stella sei',
          sub: '(1:38.5 먼저)'
        }
      },
      {
        type: 'split',
        time: 105.0,
        left: {
          text: 'Let this be our prayer',
          sub: '(1:48 응답)'
        },
        right: {
          text: 'Nella mia preghiera',
          sub: '(1:45 먼저)'
        }
      },
      {
        type: 'split',
        time: 111.0,
        left: {
          text: 'When shadows fill our day',
          sub: '(1:53.5 응답)'
        },
        right: {
          text: 'Quanta fede c\'è',
          sub: '(1:51 먼저)'
        }
      },
      {
        type: 'split',
        time: 119.0,
        left: {
          text: 'Guide us with your grace',
          sub: '(2:03 응답)'
        },
        right: {
          text: 'Lead us to a place',
          sub: '(1:59 먼저)'
        }
      },
      {
        type: 'solo',
        part: 'both',
        time: 127.0,
        text: 'Give us faith so we\'ll be safe',
        sub: ''
      },
      // ==================== BRIDGE — Italian Together (2:16.0 ~ 2:50.5) ====================
      {
        type: 'solo',
        section: '브릿지 (함께)',
        part: 'both',
        time: 136.0,
        text: 'Sogniamo un mondo senza più violenza',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 144.0,
        text: 'Un mondo di giustizia e di speranza',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 151.0,
        text: 'Ognuno dia la mano al suo vicino',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 160.0,
        text: 'Simbolo di pace e di fraternità',
        sub: ''
      },
      // ==================== VERSE 3 — Interwoven Duet (2:51.0 ~ 3:16.8) ====================
      {
        type: 'split',
        section: '3절 (스플릿)',
        time: 171.0,
        left: {
          text: 'We ask that life be kind',
          sub: '(2:54 응답)'
        },
        right: {
          text: 'La forza che ci dai',
          sub: '(2:51 먼저)'
        }
      },
      {
        type: 'split',
        time: 177.0,
        left: {
          text: 'And watch us from above',
          sub: '(3:00 응답)'
        },
        right: {
          text: 'È il desiderio che',
          sub: '(2:57 먼저)'
        }
      },
      {
        type: 'split',
        time: 184.0,
        left: {
          text: 'We hope each soul will find',
          sub: '(3:07 응답)'
        },
        right: {
          text: 'Ognuno trovi amore',
          sub: '(3:04 먼저)'
        }
      },
      {
        type: 'split',
        time: 190.2,
        left: {
          text: 'Another soul to love',
          sub: '(3:13 응답)'
        },
        right: {
          text: 'Intorno e dentro a sé',
          sub: '(3:10 먼저)'
        }
      },
      // ==================== CLIMAX — Key Change Up (3:17.2 ~ 3:47.5) ====================
      {
        type: 'solo',
        section: '클라이맥스 (전조)',
        part: 'both',
        time: 197.2,
        text: 'Let this be our prayer',
        sub: '3:17 함께 진입 (3:21 Bekah 에코)'
      },
      {
        type: 'split',
        time: 202.5,
        left: {
          text: 'Just like every child',
          sub: '(3:27.5 응답)'
        },
        right: {
          text: 'Just like every child',
          sub: '(3:22.5 먼저)'
        }
      },
      {
        type: 'solo',
        part: 'both',
        time: 212.0,
        text: 'Needs to find a place',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 216.0,
        text: 'Guide us with your grace',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 220.0,
        text: 'Give us faith so we\'ll be safe',
        sub: ''
      },
      // ==================== FINALE — Italian Together (3:48.0 ~ 4:25) ====================
      {
        type: 'solo',
        section: '피날레',
        part: 'both',
        time: 228.0,
        text: 'È la fede che',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 231.8,
        text: 'Hai acceso in noi',
        sub: ''
      },
      {
        type: 'solo',
        part: 'both',
        time: 240.0,
        text: 'Sento che ci salverà',
        sub: '4:21 마무리'
      },
      {
        type: 'cue',
        section: '후주',
        time: 261.0,
        text: '후주 (Outro) — 천천히 마무리',
        sub: ''
      }
    ]
  }
];
