window.DigimonGame = window.DigimonGame || {};

window.DigimonGame.Data = {
  ATTRIBUTE_CHART: {
    vaccine: { virus: 1.5, data: 0.75, vaccine: 1.0, free: 1.0 },
    virus:   { data: 1.5, vaccine: 0.75, virus: 1.0, free: 1.0 },
    data:    { vaccine: 1.5, virus: 0.75, data: 1.0, free: 1.0 },
    free:    { vaccine: 1.1, virus: 1.1, data: 1.1, free: 1.1 }
  },

  ATTRIBUTE_LABELS: {
    vaccine: "백신",
    data: "데이터",
    virus: "바이러스",
    free: "프리(2세대)"
  },

  STAGE_LABELS: {
    rookie: "성장기",
    champion: "성숙기",
    ultimate: "완전체",
    armor: "아머체"
  },

  SKILLS_DB: {
    pepper_breath: {
      name: "꼬마불꽃",
      damageMult: 1.0,
      cooldown: 0.65,
      speed: 22,
      color: 0xff6b00,
      radius: 0.4,
      aoe: 0
    },
    mega_flame: {
      name: "메가 플레임",
      damageMult: 2.6,
      cooldown: 3.5,
      speed: 28,
      color: 0xff2a00,
      radius: 0.9,
      aoe: 3.5
    },
    blue_blaster: {
      name: "쁘띠 파이어",
      damageMult: 1.0,
      cooldown: 0.6,
      speed: 24,
      color: 0x38bdf8,
      radius: 0.4,
      aoe: 0
    },
    fox_fire: {
      name: "여우불 (폭스 파이어)",
      damageMult: 2.5,
      cooldown: 3.2,
      speed: 30,
      color: 0x0ea5e9,
      radius: 0.85,
      aoe: 3.2
    },
    vee_headbutt: {
      name: "브이몬 헤드",
      damageMult: 1.1,
      cooldown: 0.55,
      speed: 26,
      color: 0x3b82f6,
      radius: 0.45,
      aoe: 0
    },
    fire_rocket: {
      name: "파이어 로켓 (용기의 캡슐)",
      damageMult: 2.8,
      cooldown: 3.0,
      speed: 34,
      color: 0xf97316,
      radius: 0.95,
      aoe: 4.0
    },
    sticky_net: {
      name: "끈적끈적 네트",
      damageMult: 1.0,
      cooldown: 0.6,
      speed: 23,
      color: 0x4ade80,
      radius: 0.4,
      aoe: 0
    },
    desperado_blaster: {
      name: "데스페라도 블래스터",
      damageMult: 2.7,
      cooldown: 3.4,
      speed: 30,
      color: 0xa855f7,
      radius: 0.8,
      aoe: 3.8
    },
    dark_claw: {
      name: "죽음의 손톱",
      damageMult: 1.0,
      cooldown: 1.2,
      speed: 18,
      color: 0x9333ea,
      radius: 0.45,
      aoe: 0
    }
  },

  DIGIMON_DB: {
    agumon: {
      id: "agumon",
      name: "아구몬",
      gen: 1,
      stage: "rookie",
      attribute: "vaccine",
      maxHp: 140,
      atk: 24,
      speed: 11,
      range: 14,
      scale: 1.0,
      basicSkill: "pepper_breath",
      specialSkill: "mega_flame",
      evolvesTo: "greymon",
      visualParts: [
        { type: "box", size: [1.1, 1.2, 1.1], pos: [0, 0.8, 0], color: 0xf59e0b },
        { type: "box", size: [1.0, 0.9, 1.2], pos: [0, 1.7, 0.2], color: 0xfbbf24 },
        { type: "box", size: [0.3, 0.3, 0.8], pos: [0, 0.5, -0.8], color: 0xf59e0b }
      ]
    },
    greymon: {
      id: "greymon",
      name: "그레이몬",
      gen: 1,
      stage: "champion",
      attribute: "vaccine",
      maxHp: 280,
      atk: 46,
      speed: 12.5,
      range: 17,
      scale: 1.45,
      basicSkill: "pepper_breath",
      specialSkill: "mega_flame",
      evolvesTo: "metalgreymon",
      visualParts: [
        { type: "box", size: [1.3, 1.4, 1.4], pos: [0, 0.9, 0], color: 0xea580c },
        { type: "box", size: [1.1, 1.0, 1.3], pos: [0, 1.9, 0.3], color: 0x78350f },
        { type: "cone", size: [0.2, 0.7, 8], pos: [0, 2.5, 0.5], color: 0xfef08a }
      ]
    },
    metalgreymon: {
      id: "metalgreymon",
      name: "메탈그레이몬",
      gen: 1,
      stage: "ultimate",
      attribute: "vaccine",
      maxHp: 460,
      atk: 75,
      speed: 14,
      range: 20,
      scale: 1.85,
      basicSkill: "mega_flame",
      specialSkill: "mega_flame",
      evolvesTo: null,
      visualParts: [
        { type: "box", size: [1.4, 1.5, 1.4], pos: [0, 1.0, 0], color: 0xea580c },
        { type: "box", size: [1.2, 1.0, 1.4], pos: [0, 2.0, 0.3], color: 0x94a3b8 },
        { type: "box", size: [2.6, 0.15, 0.8], pos: [0, 1.6, -0.4], color: 0x7e22ce }
      ]
    },

    gabumon: {
      id: "gabumon",
      name: "파피몬",
      gen: 1,
      stage: "rookie",
      attribute: "data",
      maxHp: 130,
      atk: 26,
      speed: 12.5,
      range: 15,
      scale: 1.0,
      basicSkill: "blue_blaster",
      specialSkill: "fox_fire",
      evolvesTo: "garurumon",
      visualParts: [
        { type: "box", size: [1.0, 1.2, 1.0], pos: [0, 0.8, 0], color: 0xfef08a },
        { type: "box", size: [1.15, 1.1, 1.15], pos: [0, 1.4, -0.05], color: 0x38bdf8 },
        { type: "cone", size: [0.2, 0.6, 8], pos: [0, 2.2, 0.2], color: 0xfacc15 }
      ]
    },
    garurumon: {
      id: "garurumon",
      name: "가루몬",
      gen: 1,
      stage: "champion",
      attribute: "data",
      maxHp: 260,
      atk: 52,
      speed: 15,
      range: 18,
      scale: 1.45,
      basicSkill: "blue_blaster",
      specialSkill: "fox_fire",
      evolvesTo: null,
      visualParts: [
        { type: "box", size: [1.1, 1.0, 1.8], pos: [0, 0.8, 0], color: 0xf8fafc },
        { type: "box", size: [0.9, 0.9, 1.1], pos: [0, 1.5, 0.7], color: 0x0284c7 },
        { type: "box", size: [0.3, 0.3, 1.1], pos: [0, 0.9, -1.2], color: 0x38bdf8 }
      ]
    },

    veemon: {
      id: "veemon",
      name: "브이몬",
      gen: 2,
      stage: "rookie",
      attribute: "free",
      maxHp: 135,
      atk: 27,
      speed: 13,
      range: 14,
      scale: 1.0,
      basicSkill: "vee_headbutt",
      specialSkill: "fire_rocket",
      evolvesTo: "flamedramon",
      visualParts: [
        { type: "box", size: [1.0, 1.2, 0.9], pos: [0, 0.8, 0], color: 0x2563eb },
        { type: "sphere", size: [0.65, 12, 12], pos: [0, 1.75, 0.1], color: 0x3b82f6 },
        { type: "box", size: [0.2, 0.5, 0.15], pos: [-0.25, 2.35, 0.1], color: 0x60a5fa },
        { type: "box", size: [0.2, 0.5, 0.15], pos: [0.25, 2.35, 0.1], color: 0x60a5fa }
      ]
    },
    flamedramon: {
      id: "flamedramon",
      name: "화염드라몬",
      gen: 2,
      stage: "armor",
      attribute: "free",
      maxHp: 300,
      atk: 58,
      speed: 15.5,
      range: 18,
      scale: 1.5,
      basicSkill: "vee_headbutt",
      specialSkill: "fire_rocket",
      evolvesTo: null,
      visualParts: [
        { type: "box", size: [1.1, 1.4, 1.0], pos: [0, 0.9, 0], color: 0x1d4ed8 },
        { type: "box", size: [1.25, 1.0, 1.15], pos: [0, 1.85, 0.1], color: 0xdc2626 },
        { type: "cone", size: [0.22, 0.8, 8], pos: [0, 2.6, 0.3], color: 0xfacc15 }
      ]
    },

    wormmon: {
      id: "wormmon",
      name: "추추몬",
      gen: 2,
      stage: "rookie",
      attribute: "free",
      maxHp: 125,
      atk: 25,
      speed: 12.5,
      range: 15,
      scale: 1.0,
      basicSkill: "sticky_net",
      specialSkill: "desperado_blaster",
      evolvesTo: "stingmon",
      visualParts: [
        { type: "sphere", size: [0.55, 12, 12], pos: [0, 0.6, -0.2], color: 0x22c55e },
        { type: "sphere", size: [0.6, 12, 12], pos: [0, 1.2, 0.1], color: 0x4ade80 }
      ]
    },
    stingmon: {
      id: "stingmon",
      name: "스팅몬",
      gen: 2,
      stage: "champion",
      attribute: "free",
      maxHp: 270,
      atk: 56,
      speed: 16,
      range: 17,
      scale: 1.45,
      basicSkill: "sticky_net",
      specialSkill: "desperado_blaster",
      evolvesTo: null,
      visualParts: [
        { type: "box", size: [0.9, 1.5, 0.8], pos: [0, 1.0, 0], color: 0x15803d },
        { type: "box", size: [0.85, 0.85, 0.9], pos: [0, 2.0, 0.1], color: 0x166534 },
        { type: "box", size: [2.2, 0.1, 0.6], pos: [0, 1.5, -0.45], color: 0xbef264 }
      ]
    },

    enemy_devimon: {
      id: "enemy_devimon",
      name: "데블몬",
      gen: 1,
      stage: "champion",
      attribute: "virus",
      maxHp: 110,
      atk: 14,
      speed: 6.5,
      range: 12,
      scale: 1.25,
      basicSkill: "dark_claw",
      visualParts: [
        { type: "box", size: [0.9, 1.6, 0.7], pos: [0, 1.1, 0], color: 0x1e1b4b },
        { type: "box", size: [2.4, 0.15, 0.7], pos: [0, 1.6, -0.4], color: 0x312e81 }
      ]
    },
    enemy_etemon: {
      id: "enemy_etemon",
      name: "에테몬",
      gen: 1,
      stage: "ultimate",
      attribute: "virus",
      maxHp: 180,
      atk: 20,
      speed: 7.5,
      range: 14,
      scale: 1.4,
      basicSkill: "dark_claw",
      visualParts: [
        { type: "box", size: [1.1, 1.4, 1.0], pos: [0, 0.9, 0], color: 0xd97706 },
        { type: "box", size: [0.9, 0.3, 0.3], pos: [0, 1.8, 0.45], color: 0x090d16 }
      ]
    },
    enemy_tyrannomon: {
      id: "enemy_tyrannomon",
      name: "티라노몬",
      gen: 1,
      stage: "champion",
      attribute: "data",
      maxHp: 140,
      atk: 16,
      speed: 6.0,
      range: 12,
      scale: 1.3,
      basicSkill: "pepper_breath",
      visualParts: [
        { type: "box", size: [1.2, 1.3, 1.3], pos: [0, 0.9, 0], color: 0xdc2626 },
        { type: "box", size: [1.0, 0.9, 1.2], pos: [0, 1.8, 0.2], color: 0xef4444 }
      ]
    }
  },

  ENEMY_POOL: ["enemy_devimon", "enemy_tyrannomon", "enemy_etemon"]
};
