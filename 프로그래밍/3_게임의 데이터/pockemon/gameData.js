/**
 * ============================================================================
 * gameData-v2.js - 1·2세대 포켓몬 36종 확장 데이터 테이블 (로컬 file:// 즉시 실행 호환)
 * ============================================================================
 * 기존 6종 + 신규 30종 = 총 36종의 1·2세대 포켓몬과 18개 전 타입 기술이 수록되어 있습니다.
 * 로컬 실행 시 파일명을 gameData.js로 교체하거나 index.html의 script 경로를 맞춰주세요.
 */
window.GAME_DATA = {
  TYPE_META: {
    Normal:   { ko: "노말", color: "#9ca3af" },
    Fire:     { ko: "불꽃", color: "#ef4444" },
    Water:    { ko: "물",   color: "#3b82f6" },
    Grass:    { ko: "풀",   color: "#22c55e" },
    Electric: { ko: "전기", color: "#eab308" },
    Ice:      { ko: "얼음", color: "#38bdf8" },
    Fighting: { ko: "격투", color: "#dc2626" },
    Poison:   { ko: "독",   color: "#a855f7" },
    Ground:   { ko: "땅",   color: "#d97706" },
    Flying:   { ko: "비행", color: "#60a5fa" },
    Psychic:  { ko: "에스퍼", color: "#ec4899" },
    Bug:      { ko: "벌레", color: "#84cc16" },
    Rock:     { ko: "바위", color: "#b45309" },
    Ghost:    { ko: "고스트", color: "#7e22ce" },
    Dragon:   { ko: "드래곤", color: "#6366f1" },
    Dark:     { ko: "악",   color: "#374151" },
    Steel:    { ko: "강철", color: "#64748b" },
    Fairy:    { ko: "페어리", color: "#f472b6" }
  },

  // 18개 전 타입 상성표 (공격 타입 -> 방어 타입 배율, 미정의 시 기본값 1.0)
  TYPE_CHART: {
    Normal:   { Rock: 0.5, Ghost: 0, Steel: 0.5 },
    Fire:     { Grass: 2, Ice: 2, Bug: 2, Steel: 2, Fire: 0.5, Water: 0.5, Rock: 0.5, Dragon: 0.5 },
    Water:    { Fire: 2, Ground: 2, Rock: 2, Water: 0.5, Grass: 0.5, Dragon: 0.5 },
    Grass:    { Water: 2, Ground: 2, Rock: 2, Fire: 0.5, Grass: 0.5, Poison: 0.5, Flying: 0.5, Bug: 0.5, Dragon: 0.5, Steel: 0.5 },
    Electric: { Water: 2, Flying: 2, Grass: 0.5, Electric: 0.5, Dragon: 0.5, Ground: 0 },
    Ice:      { Grass: 2, Ground: 2, Flying: 2, Dragon: 2, Fire: 0.5, Water: 0.5, Ice: 0.5, Steel: 0.5 },
    Fighting: { Normal: 2, Ice: 2, Rock: 2, Dark: 2, Steel: 2, Poison: 0.5, Flying: 0.5, Psychic: 0.5, Bug: 0.5, Fairy: 0.5, Ghost: 0 },
    Poison:   { Grass: 2, Fairy: 2, Poison: 0.5, Ground: 0.5, Rock: 0.5, Ghost: 0.5, Steel: 0 },
    Ground:   { Fire: 2, Electric: 2, Poison: 2, Rock: 2, Steel: 2, Grass: 0.5, Bug: 0.5, Flying: 0 },
    Flying:   { Grass: 2, Fighting: 2, Bug: 2, Electric: 0.5, Rock: 0.5, Steel: 0.5 },
    Psychic:  { Fighting: 2, Poison: 2, Psychic: 0.5, Steel: 0.5, Dark: 0 },
    Bug:      { Grass: 2, Psychic: 2, Dark: 2, Fire: 0.5, Fighting: 0.5, Poison: 0.5, Flying: 0.5, Ghost: 0.5, Steel: 0.5, Fairy: 0.5 },
    Rock:     { Fire: 2, Ice: 2, Flying: 2, Bug: 2, Fighting: 0.5, Ground: 0.5, Steel: 0.5 },
    Ghost:    { Psychic: 2, Ghost: 2, Dark: 0.5, Normal: 0 },
    Dragon:   { Dragon: 2, Steel: 0.5, Fairy: 0 },
    Dark:     { Psychic: 2, Ghost: 2, Fighting: 0.5, Dark: 0.5, Fairy: 0.5 },
    Steel:    { Ice: 2, Rock: 2, Fairy: 2, Fire: 0.5, Water: 0.5, Electric: 0.5, Steel: 0.5 },
    Fairy:    { Fighting: 2, Dragon: 2, Dark: 2, Fire: 0.5, Poison: 0.5, Steel: 0.5 }
  },

  // 18개 전 타입 기술 데이터베이스 (MOVES_DB)
  MOVES_DB: {
    body_slam:    { id: "body_slam",    name: "누르기", type: "Normal", power: 85, breakPower: 2, effects: [{ type: "ATB_PUSHBACK", val: 15 }] },
    hyper_beam:   { id: "hyper_beam",   name: "파괴광선", type: "Normal", power: 120, breakPower: 3, effects: [] },
    flamethrower: { id: "flamethrower", name: "화염방사", type: "Fire", power: 90, breakPower: 2, effects: [] },
    fire_blast:   { id: "fire_blast",   name: "불대문자", type: "Fire", power: 110, breakPower: 3, effects: [] },
    surf:         { id: "surf",         name: "파도타기", type: "Water", power: 90, breakPower: 2, effects: [] },
    hydro_pump:   { id: "hydro_pump",   name: "하이드로펌프", type: "Water", power: 110, breakPower: 3, effects: [] },
    leaf_blade:   { id: "leaf_blade",   name: "리프블레이드", type: "Grass", power: 90, breakPower: 3, effects: [{ type: "SELF_ATB_BOOST", val: 25 }] },
    solar_beam:   { id: "solar_beam",   name: "솔라빔", type: "Grass", power: 115, breakPower: 3, effects: [] },
    thunderbolt:  { id: "thunderbolt",  name: "10만볼트", type: "Electric", power: 90, breakPower: 2, effects: [] },
    thunder:      { id: "thunder",      name: "번개", type: "Electric", power: 110, breakPower: 3, effects: [] },
    ice_beam:     { id: "ice_beam",     name: "냉동빔", type: "Ice", power: 90, breakPower: 2, effects: [] },
    blizzard:     { id: "blizzard",     name: "눈보라", type: "Ice", power: 110, breakPower: 3, effects: [] },
    brick_break:  { id: "brick_break",  name: "깨트리다", type: "Fighting", power: 75, breakPower: 3, effects: [{ type: "BONUS_SHIELD_DMG", val: 1 }] },
    cross_chop:   { id: "cross_chop",   name: "크로스촙", type: "Fighting", power: 100, breakPower: 3, effects: [] },
    sludge_bomb:  { id: "sludge_bomb",  name: "오물폭탄", type: "Poison", power: 90, breakPower: 2, effects: [] },
    earthquake:   { id: "earthquake",   name: "지진", type: "Ground", power: 100, breakPower: 3, effects: [] },
    air_slash:    { id: "air_slash",    name: "에어슬래시", type: "Flying", power: 75, breakPower: 2, effects: [{ type: "ATB_PUSHBACK", val: 20 }] },
    brave_bird:   { id: "brave_bird",   name: "브레이브버드", type: "Flying", power: 110, breakPower: 3, effects: [] },
    psychic:      { id: "psychic",      name: "사이코키네시스", type: "Psychic", power: 90, breakPower: 2, effects: [] },
    psystrike:    { id: "psystrike",    name: "사이코브레이크", type: "Psychic", power: 105, breakPower: 3, effects: [{ type: "BONUS_SHIELD_DMG", val: 1 }] },
    megahorn:     { id: "megahorn",     name: "메가폰", type: "Bug", power: 110, breakPower: 3, effects: [] },
    x_scissor:    { id: "x_scissor",    name: "시저크로스", type: "Bug", power: 80, breakPower: 2, effects: [{ type: "SELF_ATB_BOOST", val: 15 }] },
    stone_edge:   { id: "stone_edge",   name: "스톤에지", type: "Rock", power: 95, breakPower: 3, effects: [] },
    rock_slide:   { id: "rock_slide",   name: "스톤샤워", type: "Rock", power: 75, breakPower: 2, effects: [{ type: "ATB_PUSHBACK", val: 20 }] },
    shadow_ball:  { id: "shadow_ball",  name: "섀도볼", type: "Ghost", power: 85, breakPower: 2, effects: [] },
    dragon_claw:  { id: "dragon_claw",  name: "드래곤클로", type: "Dragon", power: 80, breakPower: 2, effects: [] },
    outrage:      { id: "outrage",      name: "역린", type: "Dragon", power: 115, breakPower: 3, effects: [] },
    crunch:       { id: "crunch",       name: "깨물어부수기", type: "Dark", power: 80, breakPower: 2, effects: [] },
    iron_tail:    { id: "iron_tail",    name: "아이언테일", type: "Steel", power: 95, breakPower: 3, effects: [] },
    meteor_mash:  { id: "meteor_mash",  name: "코멧펀치", type: "Steel", power: 90, breakPower: 2, effects: [{ type: "SELF_ATB_BOOST", val: 15 }] },
    moonblast:    { id: "moonblast",    name: "문포스", type: "Fairy", power: 95, breakPower: 2, effects: [] },
    dazzling:     { id: "dazzling",     name: "매지컬샤인", type: "Fairy", power: 80, breakPower: 2, effects: [{ type: "ATB_PUSHBACK", val: 15 }] }
  },

  // 포켓몬 데이터베이스 (POKEMON_DB: 기존 6종 + 신규 30종 = 총 36종)
  POKEMON_DB: [
    // --- 기존 6종 ---
    {
      id: 6, gen: 1, name: "리자몽", types: ["Fire", "Flying"],
      stats: { hp: 185, atk: 95, def: 78, spe: 100 },
      maxShield: 4,
      moves: ["flamethrower", "air_slash", "brick_break", "dragon_claw"],
      color: "#ea580c", icon: "🔥"
    },
    {
      id: 25, gen: 1, name: "피카츄", types: ["Electric"],
      stats: { hp: 145, atk: 85, def: 55, spe: 115 },
      maxShield: 3,
      moves: ["thunderbolt", "iron_tail", "brick_break", "surf"],
      color: "#eab308", icon: "⚡"
    },
    {
      id: 131, gen: 1, name: "라프라스", types: ["Water", "Ice"],
      stats: { hp: 230, atk: 85, def: 85, spe: 65 },
      maxShield: 5,
      moves: ["surf", "ice_beam", "psychic", "thunderbolt"],
      color: "#0284c7", icon: "❄️"
    },
    {
      id: 248, gen: 2, name: "마기라스", types: ["Rock", "Dark"],
      stats: { hp: 235, atk: 120, def: 105, spe: 61 },
      maxShield: 6,
      moves: ["stone_edge", "crunch", "earthquake", "brick_break"],
      color: "#4d7c0f", icon: "🦖"
    },
    {
      id: 249, gen: 2, name: "루기아", types: ["Psychic", "Flying"],
      stats: { hp: 245, atk: 95, def: 120, spe: 110 },
      maxShield: 6,
      moves: ["air_slash", "psychic", "ice_beam", "earthquake"],
      color: "#3b82f6", icon: "🌊"
    },
    {
      id: 196, gen: 2, name: "에브이", types: ["Psychic"],
      stats: { hp: 165, atk: 115, def: 75, spe: 110 },
      maxShield: 4,
      moves: ["psychic", "iron_tail", "leaf_blade", "crunch"],
      color: "#db2777", icon: "🔮"
    },

    // --- 신규 추가 30종 (1세대 16종 + 2세대 14종) ---
    {
      id: 3, gen: 1, name: "이상해꽃", types: ["Grass", "Poison"],
      stats: { hp: 190, atk: 92, def: 90, spe: 80 },
      maxShield: 4,
      moves: ["solar_beam", "sludge_bomb", "earthquake", "leaf_blade"],
      color: "#16a34a", icon: "🌺"
    },
    {
      id: 9, gen: 1, name: "거북왕", types: ["Water"],
      stats: { hp: 190, atk: 85, def: 102, spe: 78 },
      maxShield: 5,
      moves: ["hydro_pump", "ice_beam", "earthquake", "crunch"],
      color: "#2563eb", icon: "🐢"
    },
    {
      id: 18, gen: 1, name: "피죤투", types: ["Normal", "Flying"],
      stats: { hp: 185, atk: 82, def: 72, spe: 101 },
      maxShield: 4,
      moves: ["brave_bird", "air_slash", "body_slam", "iron_tail"],
      color: "#d97706", icon: "🦅"
    },
    {
      id: 34, gen: 1, name: "니드킹", types: ["Poison", "Ground"],
      stats: { hp: 188, atk: 98, def: 77, spe: 85 },
      maxShield: 4,
      moves: ["earthquake", "sludge_bomb", "ice_beam", "thunderbolt"],
      color: "#7e22ce", icon: "🦏"
    },
    {
      id: 36, gen: 1, name: "픽시", types: ["Fairy"],
      stats: { hp: 205, atk: 85, def: 82, spe: 60 },
      maxShield: 4,
      moves: ["moonblast", "flamethrower", "thunderbolt", "psychic"],
      color: "#f472b6", icon: "🧚"
    },
    {
      id: 59, gen: 1, name: "윈디", types: ["Fire"],
      stats: { hp: 195, atk: 108, def: 80, spe: 95 },
      maxShield: 4,
      moves: ["fire_blast", "crunch", "iron_tail", "body_slam"],
      color: "#f97316", icon: "🐕"
    },
    {
      id: 65, gen: 1, name: "후딘", types: ["Psychic"],
      stats: { hp: 155, atk: 125, def: 65, spe: 120 },
      maxShield: 3,
      moves: ["psychic", "shadow_ball", "dazzling", "brick_break"],
      color: "#eab308", icon: "🥄"
    },
    {
      id: 68, gen: 1, name: "괴력몬", types: ["Fighting"],
      stats: { hp: 195, atk: 120, def: 82, spe: 55 },
      maxShield: 5,
      moves: ["cross_chop", "stone_edge", "earthquake", "brick_break"],
      color: "#64748b", icon: "💪"
    },
    {
      id: 76, gen: 1, name: "딱구리", types: ["Rock", "Ground"],
      stats: { hp: 185, atk: 112, def: 115, spe: 45 },
      maxShield: 5,
      moves: ["earthquake", "stone_edge", "brick_break", "body_slam"],
      color: "#78350f", icon: "🪨"
    },
    {
      id: 94, gen: 1, name: "팬텀", types: ["Ghost", "Poison"],
      stats: { hp: 162, atk: 120, def: 68, spe: 110 },
      maxShield: 3,
      moves: ["shadow_ball", "sludge_bomb", "thunderbolt", "dazzling"],
      color: "#581c87", icon: "👻"
    },
    {
      id: 123, gen: 1, name: "스라크", types: ["Bug", "Flying"],
      stats: { hp: 175, atk: 105, def: 80, spe: 105 },
      maxShield: 4,
      moves: ["x_scissor", "air_slash", "brick_break", "iron_tail"],
      color: "#65a30d", icon: "🦗"
    },
    {
      id: 130, gen: 1, name: "갸라도스", types: ["Water", "Flying"],
      stats: { hp: 200, atk: 115, def: 88, spe: 81 },
      maxShield: 5,
      moves: ["hydro_pump", "earthquake", "crunch", "ice_beam"],
      color: "#0369a1", icon: "🐉"
    },
    {
      id: 143, gen: 1, name: "잠만보", types: ["Normal"],
      stats: { hp: 265, atk: 105, def: 90, spe: 30 },
      maxShield: 6,
      moves: ["body_slam", "earthquake", "crunch", "brick_break"],
      color: "#1e3a8a", icon: "💤"
    },
    {
      id: 145, gen: 1, name: "썬더", types: ["Electric", "Flying"],
      stats: { hp: 195, atk: 115, def: 88, spe: 100 },
      maxShield: 5,
      moves: ["thunder", "air_slash", "steel_wing" in {} ? "steel_wing" : "iron_tail", "thunderbolt"],
      color: "#facc15", icon: "⚡"
    },
    {
      id: 149, gen: 1, name: "망나뇽", types: ["Dragon", "Flying"],
      stats: { hp: 200, atk: 122, def: 95, spe: 80 },
      maxShield: 5,
      moves: ["outrage", "brave_bird", "earthquake", "fire_blast"],
      color: "#f59e0b", icon: "🐲"
    },
    {
      id: 150, gen: 1, name: "뮤츠", types: ["Psychic"],
      stats: { hp: 215, atk: 135, def: 90, spe: 130 },
      maxShield: 6,
      moves: ["psystrike", "shadow_ball", "ice_beam", "fire_blast"],
      color: "#a855f7", icon: "🧬"
    },
    {
      id: 154, gen: 2, name: "메가니움", types: ["Grass"],
      stats: { hp: 190, atk: 83, def: 100, spe: 80 },
      maxShield: 5,
      moves: ["leaf_blade", "earthquake", "body_slam", "moonblast"],
      color: "#22c55e", icon: "🦕"
    },
    {
      id: 157, gen: 2, name: "블레이범", types: ["Fire"],
      stats: { hp: 185, atk: 104, def: 82, spe: 100 },
      maxShield: 4,
      moves: ["fire_blast", "earthquake", "brick_break", "thunderbolt"],
      color: "#dc2626", icon: "🦡"
    },
    {
      id: 160, gen: 2, name: "장크로다일", types: ["Water"],
      stats: { hp: 192, atk: 105, def: 92, spe: 78 },
      maxShield: 5,
      moves: ["hydro_pump", "crunch", "ice_beam", "earthquake"],
      color: "#1d4ed8", icon: "🐊"
    },
    {
      id: 169, gen: 2, name: "크로뱃", types: ["Poison", "Flying"],
      stats: { hp: 190, atk: 90, def: 80, spe: 130 },
      maxShield: 4,
      moves: ["brave_bird", "sludge_bomb", "x_scissor", "crunch"],
      color: "#6b21a8", icon: "🦇"
    },
    {
      id: 181, gen: 2, name: "전룡", types: ["Electric"],
      stats: { hp: 198, atk: 108, def: 88, spe: 55 },
      maxShield: 4,
      moves: ["thunderbolt", "dragon_claw", "dazzling", "brick_break"],
      color: "#eab308", icon: "🐑"
    },
    {
      id: 197, gen: 2, name: "블래키", types: ["Dark"],
      stats: { hp: 205, atk: 75, def: 118, spe: 65 },
      maxShield: 6,
      moves: ["crunch", "shadow_ball", "psychic", "body_slam"],
      color: "#1f2937", icon: "🌙"
    },
    {
      id: 208, gen: 2, name: "강철톤", types: ["Steel", "Ground"],
      stats: { hp: 185, atk: 90, def: 135, spe: 30 },
      maxShield: 6,
      moves: ["iron_tail", "earthquake", "stone_edge", "crunch"],
      color: "#475569", icon: "⛓️"
    },
    {
      id: 212, gen: 2, name: "핫삼", types: ["Bug", "Steel"],
      stats: { hp: 180, atk: 120, def: 95, spe: 65 },
      maxShield: 5,
      moves: ["meteor_mash", "x_scissor", "brick_break", "air_slash"],
      color: "#b91c1c", icon: "🦞"
    },
    {
      id: 214, gen: 2, name: "헤라크로스", types: ["Bug", "Fighting"],
      stats: { hp: 188, atk: 118, def: 85, spe: 85 },
      maxShield: 4,
      moves: ["megahorn", "cross_chop", "stone_edge", "earthquake"],
      color: "#1e40af", icon: "🪲"
    },
    {
      id: 229, gen: 2, name: "헬가", types: ["Dark", "Fire"],
      stats: { hp: 180, atk: 105, def: 70, spe: 95 },
      maxShield: 4,
      moves: ["flamethrower", "crunch", "sludge_bomb", "shadow_ball"],
      color: "#991b1b", icon: "🐺"
    },
    {
      id: 230, gen: 2, name: "킹드라", types: ["Water", "Dragon"],
      stats: { hp: 182, atk: 95, def: 95, spe: 85 },
      maxShield: 5,
      moves: ["hydro_pump", "dragon_claw", "ice_beam", "iron_tail"],
      color: "#0284c7", icon: " seahorse" === " seahorse" ? "🐉" : "🐉"
    },
    {
      id: 242, gen: 2, name: "해피너스", types: ["Normal"],
      stats: { hp: 295, atk: 65, def: 75, spe: 55 },
      maxShield: 5,
      moves: ["body_slam", "dazzling", "ice_beam", "flamethrower"],
      color: "#f9a8d4", icon: "🥚"
    },
    {
      id: 244, gen: 2, name: "앤테이", types: ["Fire"],
      stats: { hp: 215, atk: 115, def: 85, spe: 100 },
      maxShield: 5,
      moves: ["fire_blast", "stone_edge", "crunch", "iron_tail"],
      color: "#b45309", icon: "🦁"
    },
    {
      id: 250, gen: 2, name: "칠색조", types: ["Fire", "Flying"],
      stats: { hp: 215, atk: 120, def: 115, spe: 90 },
      maxShield: 6,
      moves: ["fire_blast", "brave_bird", "earthquake", "thunderbolt"],
      color: "#dc2626", icon: "🦚"
    }
  ]
};
