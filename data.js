// ManuBTI data — original cultural-education content by Qinging_267.
// Content: CC BY 4.0 (CONTENT_LICENSE.md). Code: MIT (LICENSE).

// 3 dimensions, each with 3 types => 27 combined personalities.
const DIMENSIONS = [
  { id: 'rhythm', name: '内在节奏', types: [
    { key: 'wind',     name: '风行者', name_en: 'Wind Walker',     emoji: '🌬️', label: '藏医 rlung 之气，飘荡不停息——你像高原上永不停息的风' },
    { key: 'mountain', name: '山守者', name_en: 'Mountain Keeper', emoji: '🏔️', label: '藏医的稳观，像山一样久远存在——你像万年伫立的山峦，沉默地见证一切' },
    { key: 'steppe',   name: '草原者', name_en: 'Steppe Roamer',   emoji: '🐎', label: '蒙医 Hei 之气，跟随草原律动——你像辽阔草原上的骏马，追风而行' }
  ]},
  { id: 'temperature', name: '内在温度', types: [
    { key: 'desertFlame', name: '漠中火',   name_en: 'Desert Flame', emoji: '🔥', label: '维医干热气质，沙漠之焰——你像沙漠正午的烈日，炽热而直接' },
    { key: 'glacierSage', name: '冰原思者', name_en: 'Glacier Sage', emoji: '🧊', label: '维医寒沉气质，极地清澈——你像天山雪水，冷静而透彻' },
    { key: 'riverBreeze', name: '江上风',   name_en: 'River Breeze', emoji: '🌊', label: '傣医元素平衡，水之清风——你像雨林中的河风，温和而流动' }
  ]},
  { id: 'connection', name: '联结方式', types: [
    { key: 'bridgeBuilder', name: '桥接者', name_en: 'Bridge Builder', emoji: '🌉', label: '壮医三道两路，气血沟通者——你像一座桥，把两端的世界连成一片' },
    { key: 'riverWeaver',   name: '织水者', name_en: 'River Weaver',   emoji: '🪡', label: '傣医水元素，编织柔性连接——你像河流在平原织出的水网，柔韧而广布' },
    { key: 'loneWalker',    name: '独行客', name_en: 'Lone Walker',    emoji: '🦌', label: '苗医山林个体的独行姿态——你像深山中的麋鹿，自在而遥远' }
  ]}
];

// 12 questions, 4 per dimension.
// Q1–Q4 -> rhythm, Q5–Q8 -> temperature, Q9–Q12 -> connection.
const QUESTIONS = [
  { dim: 'rhythm',
    q: '周末早上醒来，你更倾向于？',
    q_en: 'On a weekend morning, you tend to…',
    opts: [
      '跟着当下的感觉走，没有固定计划',
      '安安静静泡杯茶，享受深度独处时光',
      '出门走走，感受天地的开阔与自由'
    ],
    opts_en: [
      'Go with the flow — no fixed plans, just follow the feeling',
      'Brew a quiet cup of tea and sink into deep solitude',
      'Step outside — feel the openness of earth and sky'
    ]},
  { dim: 'rhythm',
    q: '面对一个复杂的新问题，你的第一反应是？',
    q_en: 'Faced with a complex new problem, your first instinct is to…',
    opts: [
      '跳进去尝试，边做边想，不怕犯错',
      '先退一步观察全局，再慢慢深入核心',
      '凭直觉独立摸索，不急着求助他人'
    ],
    opts_en: [
      'Dive in and figure it out as you go — not afraid to stumble',
      'Step back, take in the whole picture, then go deep slowly',
      'Follow your own intuition alone — no rush to ask for help'
    ]},
  { dim: 'rhythm',
    q: '哪种自然环境让你感觉最像"回家"？',
    q_en: 'Which natural environment feels most like "coming home"?',
    opts: [
      '高原的风吹过经幡——灵动而飘忽',
      '雾气缭绕的深山老林——沉静而神秘',
      '一眼望不到边的草原和天空——辽阔而自由'
    ],
    opts_en: [
      'Highland wind through prayer flags — spirited and untethered',
      'Mist-wrapped old-growth forest — silent and mysterious',
      'Endless steppe touching the sky — vast and boundless'
    ]},
  { dim: 'rhythm',
    q: '朋友会怎么描述你的气质？',
    q_en: 'How would friends describe your temperament?',
    opts: [
      '"抓不住的风一样的人，永远有新点子"',
      '"像山一样让人安心的存在，深不可测"',
      '"有距离感但让人忍不住想靠近的引力场"'
    ],
    opts_en: [
      '"Like the wind — impossible to catch, always a new idea"',
      '"Like a mountain — a calming presence, depths you can\'t fathom"',
      '"A gravitational pull — distant yet impossible to resist"'
    ]},

  { dim: 'temperature',
    q: '有人当众反驳你的观点，你会？',
    q_en: 'When someone publicly challenges your opinion, you…',
    opts: [
      '当场回应，情绪和立场都写在脸上',
      '表面不动声色，事后在心里仔细拆解',
      '先听听对方的道理，再温和地找到共同点'
    ],
    opts_en: [
      'Respond on the spot — your heart and stance are written on your face',
      'Stay composed on the surface, carefully deconstruct it in private',
      'Hear them out first, then gently find common ground'
    ]},
  { dim: 'temperature',
    q: '做重要决定时，你更信任什么？',
    q_en: 'When making an important decision, what do you trust more?',
    opts: [
      '当下的直觉和身体的冲动——gut feeling',
      '冷静的逻辑和充分的信息——深思熟虑',
      '既有理性判断，也认真听周围人的建议'
    ],
    opts_en: [
      'Raw intuition and bodily impulse — gut feeling',
      'Cool logic and thorough information — deep deliberation',
      'Rational judgment, but also genuinely listening to those around you'
    ]},
  { dim: 'temperature',
    q: '如果把自己比作一种饮品，你是？',
    q_en: 'If you were a drink, what would you be?',
    opts: [
      '滚烫的沙漠红茶——浓烈，入口就记住',
      '冰镇天山雪水——清冽，需要慢慢去品',
      '温热的竹筒香茶——不烫不凉，刚好入口'
    ],
    opts_en: [
      'Piping-hot desert black tea — bold, unforgettable from the first sip',
      'Ice-cold Tianshan snowmelt — crisp, meant to be savored slowly',
      'Warm bamboo-tube tea — neither too hot nor too cold, just right'
    ]},
  { dim: 'temperature',
    q: '面对一场人际冲突，你更像什么？',
    q_en: 'In the face of interpersonal conflict, you resemble…',
    opts: [
      '暴风雨——来得快去得也快，不记仇',
      '冰川——表面平静，深处却有强大的力量',
      '河流——绕过障碍，不正面硬碰硬'
    ],
    opts_en: [
      'A storm — arrives fierce and leaves fast, no grudges held',
      'A glacier — calm on the surface, immense strength beneath',
      'A river — flows around obstacles rather than crashing through'
    ]},

  { dim: 'connection',
    q: '小组合作中，你天然会做什么？',
    q_en: 'In group work, what do you naturally do?',
    opts: [
      '主动串联每个人的想法，让团队顺畅运转',
      '根据团队需要灵活切换角色，不固定自己',
      '领走自己擅长的部分，独立安静地完成'
    ],
    opts_en: [
      'Weave everyone\'s ideas together — keep the team flowing smoothly',
      'Shift roles flexibly as the team needs — never lock yourself in',
      'Take the part you\'re best at and complete it quietly, on your own'
    ]},
  { dim: 'connection',
    q: '在一个完全陌生的地方，你会？',
    q_en: 'In a completely unfamiliar place, you would…',
    opts: [
      '快速和当地人聊天，了解这里的故事与人情',
      '没有固定计划，看心情随意探索每个角落',
      '一个人慢慢走，用自己的节奏感受这个地方'
    ],
    opts_en: [
      'Strike up conversations with locals — learn the stories and the soul of the place',
      'No fixed plan — wander wherever your mood takes you',
      'Walk slowly alone, feel the place at your own rhythm'
    ]},
  { dim: 'connection',
    q: '你的社交圈长什么样？',
    q_en: 'What does your social circle look like?',
    opts: [
      '一张密密麻麻的连接网，各行各业都有朋友',
      '不同阶段有不同圈子，你也在不断变化',
      '只有几个深交的人，但可以走一辈子'
    ],
    opts_en: [
      'A dense web — friends across every walk of life',
      'Different circles for different chapters — you\'re always evolving too',
      'Just a few deep connections — but ones that last a lifetime'
    ]},
  { dim: 'connection',
    q: '你内心深处最看重什么？',
    q_en: 'Deep down, what do you value most?',
    opts: [
      '人与人之间的理解、连接与和谐',
      '不断成长、变化、成为新版本的自己',
      '自由——不被任何东西束缚的权利'
    ],
    opts_en: [
      'Understanding, connection, and harmony between people',
      'Constant growth and transformation — becoming a new version of yourself',
      'Freedom — the right to be bound by nothing'
    ]}
];

// 27 combined personalities.
// Key format: <rhythm>-<temperature>-<connection>
const PERSONALITIES = {
  'wind-desertFlame-bridgeBuilder': {
    name: '草原之火', eng: 'Prairie Fire Wind', emoji: '🔥',
    desc: '藏医 rlung 之风飘荡不息，维医干热气质如燃烧的篝火，壮医三道两路将之串成你的心。 你是人群中的火种与风之舞者——燃得热烈，飘得自由。你的天赋是把藏医的风、维医的火、壮医的气血贯通，串起来的力量——无可阻挡。',
    desc_en: 'You arrive like a spark carried on highland wind: bright, restless, impossible to keep in one place. Tibetan rlung lends you motion, Uyghur fire gives you heat, and the Zhuang pathways teach that energy how to travel from heart to heart. Your gift is ignition—not merely shining alone, but waking the whole room into flame.'
  },
  'wind-desertFlame-riverWeaver': {
    name: '千面之焰', eng: 'Shapeshifting Flame', emoji: '🔥',
    desc: '藏医 rlung 之风赋予你流动的形态，维医干热气质则让你从来不变形，傣医水元素的流动哲学，让你不认为需要定义自己的形状。 你是火焰之躯，不停地变换姿态。你享受不被预测，但永远在新形态中保持内在的火焰。',
    desc_en: 'You have never mistaken a fixed shape for a true self. Wind gives you movement, desert heat gives you appetite, and Dai water wisdom lets you change course without apology. Like flame, you are different in every instant yet unmistakably yourself. People may fail to predict you; they rarely fail to feel your warmth.'
  },
  'wind-desertFlame-loneWalker': {
    name: '独行野火', eng: 'Lone Fire Wind', emoji: '🔥',
    desc: '你身上同时住着藏医 rlung 那股不停息的风，以及维医干热气质燃烧的火焰。苗医林中的独行姿态深深契合你。 你不需要归属，因为火焰本身已经足够。独行中，火焰反而最暖。',
    desc_en: 'There is weather in you: the ceaseless pull of rlung and a dry, clean fire that asks no permission to burn. The Miao forest walker in you prefers an untrodden path to the comfort of a crowd. You do not wander because you are lost. Alone, your flame draws closer—and becomes warm enough to call home.'
  },
  'wind-glacierSage-bridgeBuilder': {
    name: '寒山之云', eng: 'Cloud-Piercing Wind', emoji: '🧊',
    desc: '藏医 rlung 之风的灵动，维医寒沉气质的冷静如细水般平衡——你是一朵思考着的云，飘得很高、很有方向。 壮医三道两路将你串起来的心，穿过云层的风，既有高度，又有方向。',
    desc_en: 'You are a thinking cloud: light enough to roam, lucid enough to know where you are going. The quicksilver motion of rlung is tempered by glacial calm, while the Zhuang pathways give your far-reaching thoughts a way back to other people. Your mind lives at altitude, but your wisdom does not stay there; it descends as weather everyone can feel.'
  },
  'wind-glacierSage-riverWeaver': {
    name: '霜风织梦者', eng: 'Frost-Wind Dreamweaver', emoji: '🧊',
    desc: '藏医 rlung 之风让你飘向远方，维医寒沉气质让极地之光在你心中，傣医水元素的流动编织，让你在任何环境里重新编织自己的梦。 你是织梦者，在清醒与梦之间，你建造一座独属于你的城。',
    desc_en: 'A northern light burns quietly behind your eyes. Rlung carries you beyond the familiar; glacial stillness keeps your vision clear; Dai water teaches you to weave again wherever life sets you down. You build at the border of waking and dream—not castles of escape, but inner cities with their own lamps, rivers, and secret names.'
  },
  'wind-glacierSage-loneWalker': {
    name: '北风行者', eng: 'North Wind Walker', emoji: '🧊',
    desc: '藏医 rlung 之气让你永远飘着，维医寒沉气质将你送上最高的内核，苗医独行者的姿态让你不需要任何同行者。 你是北风——来自极地最冷最清，世人皆知：你是自己最好的同伴。',
    desc_en: 'You move like the north wind—spare, lucid, beholden to no road. Rlung keeps your spirit in motion, glacial temperament sharpens it to a clean edge, and the Miao lone walker makes solitude feel native rather than empty. You can cross great distances without company because you have learned the rarest companionship: how to remain fully beside yourself.'
  },
  'wind-riverBreeze-bridgeBuilder': {
    name: '春风雨露', eng: 'Spring Breeze Rain', emoji: '🌊',
    desc: '藏医 rlung 之风给你飘的节奏，傣医元素平衡之温，融合壮医三道两路的沟通天赋，铸成你的存在。 你是那种很轻很润的存在，人们愿意靠近你，因为你让人感到舒服、安全。',
    desc_en: 'You carry the gentleness of rain arriving on a spring wind. Rlung keeps you light, Dai balance gives you warmth without weight, and the Zhuang pathways make connection feel effortless in your hands. People lean toward you almost without noticing. Around you, conversation loosens, guarded hearts unclench, and the world feels—if only for a while—like a safer place to rest.'
  },
  'wind-riverBreeze-riverWeaver': {
    name: '流水行云', eng: 'Flowing Cloud', emoji: '☁️',
    desc: '藏医 rlung 的灵动、傣医四元素平衡的柔和、水元素的流动——你像天上的云和水里的影，毫不费力地适应一切，却从不迷失自己。你的柔软不是软弱，而是一种至高的智慧。在变化中保持完整，这只有你能做到。',
    desc_en: 'You are cloud above and reflection below—never still, never truly displaced. Rlung gives you grace in motion; Dai elemental balance lets you yield without surrendering your center. Your softness is not fragility but a sophisticated kind of strength: the art of changing with the world while remaining whole. Where others brace against transformation, you make a home inside it.'
  },
  'wind-riverBreeze-loneWalker': {
    name: '风中独醒', eng: 'Solitary Breeze', emoji: '🌊',
    desc: '藏医 rlung 之风赋予你独舞的自由，傣医平衡让你不打扰他人，苗医独行者的姿态让你融入万物。 你是那一阵风——既不想要归属，也不想要同伴，只是轻盈地掠过万物。一人就是一支舞队。',
    desc_en: 'You are the breeze that passes through the reeds without asking them to follow. Rlung gives you the freedom of a solo dance; Dai balance makes your presence light on the world; the Miao forest path teaches you to belong without being possessed. Solitude is not a silence you endure. It is music spacious enough for one body to become an entire dance.'
  },
  'mountain-desertFlame-bridgeBuilder': {
    name: '火山之心', eng: 'Volcanic Heart', emoji: '🔥',
    desc: '藏医山岳学的沉默之下，维医干热气质燃烧的火焰，壮医三道两路沟通之火——你是一面沉默的火山，外面冷却，内核却滚烫。 你的热度不需要被看见，但自然有人会靠近你取暖。',
    desc_en: 'Your stillness is geological. Beneath the mountain’s silence, Uyghur fire keeps a molten heart alive, while the Zhuang pathways carry its warmth toward others. You seldom advertise what you feel; you do not need to. People sense the heat under your composure and gather near it, as travelers gather at dark stone still warm from the sun.'
  },
  'mountain-desertFlame-riverWeaver': {
    name: '岩浆之脉', eng: 'Lava Vein', emoji: '🔥',
    desc: '藏医稳观的你守在深处，维医干热气质给你喷涌的内核，傣医水元素的流动令你缓缓流动。 你是岩浆——火山下喷涌的流动，遇冷成型后，闪耀着奇异的光。',
    desc_en: 'You keep your deepest forces underground. Mountain steadiness contains them, desert heat gives them power, and Dai water lends even your fire a patient current. Like lava, you do not hurry—yet landscapes change in your wake. What begins as pressure and flame becomes, in time, a strange dark stone that catches the light: proof that intensity can create form.'
  },
  'mountain-desertFlame-loneWalker': {
    name: '火山之独行', eng: 'Solitary Peak Fire', emoji: '🔥',
    desc: '藏医山岳学的稳与维医干热气质的燃烧，苗医独行者的姿态——三位一体化作一座火山上的火焰。 你的火焰是独燃的，但不需要观众，因为你知道自己就够了。山的沉默是你的温度，火的独燃是你的选择。',
    desc_en: 'You are a flame keeping vigil on a solitary peak. The mountain gives you endurance, dry heat gives you an unwavering blaze, and the Miao lone walker frees you from the need for witnesses. You burn because burning is your nature, not a performance. The mountain’s silence is your measure; the fire’s self-sufficiency, your chosen way of being.'
  },
  'mountain-glacierSage-bridgeBuilder': {
    name: '极地之桥', eng: 'Glacier Bridge', emoji: '🧊',
    desc: '藏医山的厚重，维医寒沉气质的冷静，壮医三道两路沟通之能——你是极地之门，看似冷硬，跨越时空的智慧。 你不善言辞，但每句话都有分量；你不喜解释，但每一个决定都周全。',
    desc_en: 'You stand like a bridge cut from ancient ice: austere at first glance, built to bear enormous weight. Mountain gravity, glacial judgment, and the Zhuang art of connection meet in you. You spend words carefully, so each one lands like a stone set exactly in place. You rarely explain yourself twice; your decisions have already crossed the distance before others begin.'
  },
  'mountain-glacierSage-riverWeaver': {
    name: '幽谷冰泉', eng: 'Deep Valley Spring', emoji: '🧊',
    desc: '藏医山的深远，维医寒沉气质的清澈见底，傣医水元素的流动让你安静地存在。 你是幽谷中一眼冰泉，冰冷如镜，却悄悄影响着周围的一切。你不是缺陷，是深藏的泉眼。',
    desc_en: 'You are a hidden spring in a mountain ravine—clear enough to mirror the sky, cold enough to wake the hand that touches it. Glacial depth and Dai water move through your quiet presence. Your influence is subtle but continuous: roots find you, moss brightens, the valley changes shade. What others mistake for distance is not absence. It is a source running deep underground.'
  },
  'mountain-glacierSage-loneWalker': {
    name: '雪山独隐', eng: 'Silent Mountain Snow', emoji: '🧊',
    desc: '藏医看山思考，维医寒沉气质的清冷，苗医独行者的姿态——你是万山之巅的积雪，纯净、不动、永恒。 你不需要证明自己，也不需要解释。山的沉默就是你的答案，雪的恒久就是你的存在。',
    desc_en: 'You resemble snow held high above the tree line: quiet, exact, untouched by the noise below. Mountain thought gives you depth, glacial temperament gives you clarity, and the Miao solitary path makes self-possession feel effortless. You have little interest in proving what endures. The mountain does not defend its silence; the snow does not argue with time.'
  },
  'mountain-riverBreeze-bridgeBuilder': {
    name: '山间暖溪', eng: 'Mountain Warm Stream', emoji: '🌊',
    desc: '藏医山岳的稳重，傣医元素平衡之温，壮医三道两路沟通的能——你是山间最暖的那条溪。 你不善言辞，却能让人聚在你身边。你的温度不是滚烫，是恰好。',
    desc_en: 'You are the warm stream people discover after a long mountain road. Steadiness holds your banks, Dai balance keeps your waters gentle, and the Zhuang pathways guide others toward you. You may never be the loudest voice at the fire, yet somehow everyone settles nearby. Your warmth does not overwhelm. It meets each person at exactly the temperature they need.'
  },
  'mountain-riverBreeze-riverWeaver': {
    name: '大地织手', eng: 'Earth Weaver', emoji: '🌊',
    desc: '藏医山岳的稳重，傣医水元素的流动，编织着。 你是大地上的织女，温柔却坚定地编织着你的网。你不追求速度，因为你深知慢不是错。山一样稳定，溪水一样呼吸。',
    desc_en: 'You work at the patient speed of roots. Mountain steadiness anchors you; Dai water teaches your hands when to hold and when to yield. Thread by thread, you weave a life sturdy enough to shelter others and supple enough to breathe. You do not confuse haste with progress. The earth takes its time, and still the forest appears.'
  },
  'mountain-riverBreeze-loneWalker': {
    name: '深山隐者', eng: 'Deep Mountain Hermit', emoji: '🌊',
    desc: '藏医看山的学问，傣医平衡之温，苗医独行者之态——你是深山隐者，不问世事，只和大山讲。 你不爱热闹，只喜欢一个人的圆融。在你这里，热闹反而是多余。',
    desc_en: 'Your inner life is a house deep in the mountains, with no signpost and no need of one. Mountain wisdom, Dai harmony, and the Miao solitary path have taught you the fullness of an uncluttered world. You prefer the old conversation between stone, rain, and pine to the noise of a crowd. In your silence, nothing essential is missing.'
  },
  'steppe-desertFlame-bridgeBuilder': {
    name: '烈日长风', eng: 'Blazing Sun Wind', emoji: '🔥',
    desc: '藏医的草原气场，维医干热气质的燃烧，壮医三道两路的沟通——你让所有人都沐浴在阳光下。 你的热情无法不传染。你追求的不是终点，是以为终点在前方的路上。',
    desc_en: 'You bring the weather of an open plain at noon: expansive, sunlit, impossible to ignore. Steppe spirit gives you horizon, desert heat gives you radiance, and the Zhuang pathways let that radiance reach everyone nearby. Your enthusiasm travels faster than explanation. What drives you is not the finish line, but the bright road that keeps pretending the horizon is almost within reach.'
  },
  'steppe-desertFlame-riverWeaver': {
    name: '野火追风', eng: 'Wildfire Chasing Wind', emoji: '🔥',
    desc: '藏医随草原，维医的燃烧，傣医元素流动——你是草原上追风的野火。 你的节拍是追野火一样，无规则、无设计，去一方向，把沿途都点燃。',
    desc_en: 'You are wildfire racing the wind across the steppe—instinctive, incandescent, drawing your map as you go. Uyghur heat supplies the spark; Dai fluidity lets you turn without losing momentum. Your rhythm refuses neat choreography. You choose a direction, and the world along it wakes in color. Even your detours have the force of arrival.'
  },
  'steppe-desertFlame-loneWalker': {
    name: '孤狼之火', eng: 'Lone Wolf Flame', emoji: '🔥',
    desc: '藏医草原的辽阔，赐予你独燃的火焰；维医的干热气质，稳定而野性；草原上的孤狼。 你不需要群也能燃烧，你是孤燃不灭的火焰。独行不是孤独，是选择最纯的燃烧方式。',
    desc_en: 'The steppe has given you distance; dry heat, a fierce and faithful flame. You move like a lone wolf beneath a sky too large for fences, needing no pack to confirm your direction. Your fire does not diminish in solitude—it burns cleaner. To walk alone, for you, is not to be abandoned. It is to keep the signal free of smoke.'
  },
  'steppe-glacierSage-bridgeBuilder': {
    name: '天际智者', eng: 'Horizon Sage', emoji: '🧊',
    desc: '藏医让你站在草原最高的天际，维医寒沉气质赋予你冷静的智慧，壮医三道两路将这些智慧传给别人。 你是智者——永远站得高远，却从不吝啬自己的光。',
    desc_en: 'You think from the horizon, where distance turns confusion into pattern. The steppe widens your vision, glacial calm refines your judgment, and the Zhuang pathways make wisdom something to circulate rather than hoard. You stand far enough away to see clearly, yet never so far that your light cannot reach others. Perspective, in your hands, becomes generosity.'
  },
  'steppe-glacierSage-riverWeaver': {
    name: '长空织者', eng: 'Sky Weaver', emoji: '🧊',
    desc: '藏医广袤之胸怀，维医寒沉气质之冷，傣医水元素之流动——你是天上的织女，织的不是云，是思想之网。 你的缜密，如冷月照彻，却永远不失柔。别人织地，你织空。',
    desc_en: 'You weave in open air. The breadth of the steppe gives your mind room, glacial clarity gives it precision, and Dai water lets one thought flow elegantly into the next. Your designs are intricate but never cramped, illuminated by a cool moon and softened at the edges. Others make patterns from what can be held. You make constellations from distance itself.'
  },
  'steppe-glacierSage-loneWalker': {
    name: '星空独旅者', eng: 'Starlight Wanderer', emoji: '🌟',
    desc: '藏医广阔的草原，维医寒沉气质的清冷，独行者的姿态——你是星空下的独旅者。 你属于星空，不需要同行者，因为星辰已经是你最深的伴侣。独自不是孤寂，是与星空的对话。',
    desc_en: 'You travel beneath a sky so vast that solitude becomes a form of belonging. Steppe breadth opens the road, glacial calm clears your sight, and the lone walker in you keeps company with distant stars. You are not waiting to be rescued from aloneness. Each quiet mile is a conversation with the cosmos—and the silence always answers.'
  },
  'steppe-riverBreeze-bridgeBuilder': {
    name: '草原微风', eng: 'Steppe Breeze', emoji: '🌊',
    desc: '藏医草原的广袤，傣医元素平衡之温，壮医三道两路沟通之能——你是草原上最温柔的风。 你的温柔不冷也不热，恰到好处。人们总追着你，不是怕走散，是觉得在你身边也是温柔的。',
    desc_en: 'You are the mild wind moving through summer grass—wide-ranging, balanced, and quietly connective. The steppe gives you room for everyone; Dai harmony keeps your warmth beautifully measured; the Zhuang pathways help it find its way between people. Others follow not because they fear losing the path, but because the world feels kinder while you are passing through it.'
  },
  'steppe-riverBreeze-riverWeaver': {
    name: '游牧诗人', eng: 'Nomadic Poet', emoji: '🌊',
    desc: '藏医草原的随性，傣医水元素的流动，顺势而为——你是草原上的游牧诗人。 走一路，诗一路。你不喜欢追求终点，因为你知道诗在永远的路上。',
    desc_en: 'You travel as a poem travels: by rhythm, image, and the next necessary line. The steppe loosens your attachment to destination; Dai water teaches you to follow the living contour of the day. Every mile leaves a verse behind. You do not hurry toward an ending, because you know the truest poem is the road continuing beyond the page.'
  },
  'steppe-riverBreeze-loneWalker': {
    name: '天地独行', eng: 'Sky & Earth Solitaire', emoji: '🌊',
    desc: '藏医广阔的草原、雄鹰的天际、傣医的平衡，让你不需要从别人那里来定义自己。 你是天地间的独行——天与地，一个人就够了。孤独不是消解，孤独是存在。',
    desc_en: 'Between the grasslands and the eagle’s sky, you have all the compass you require. Steppe vastness and Dai balance release you from the borrowed definitions of others. You walk alone, but never as half of something missing: earth below, heaven above, one whole self between them. Solitude does not erase you. It gives your existence its clearest outline.'
  }
};

// Expose to the browser global.
window.MANU_DATA = { DIMENSIONS, QUESTIONS, PERSONALITIES };
