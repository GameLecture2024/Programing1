window.GAME_DATA = {
  config: {
    gravity: -21.5,            // -16.5 -> -21.5 : 낙하 속도를 높여 묵직하고 빠른 템포 조성
    spawnInterval: 0.85,       // 1.25 -> 0.85 : 오브젝트 등장 주기를 단축해 연속 슬래시 손맛 강화
    swordMaxJuice: 120,        // 100 -> 120 : 게이지 최대치를 높여 피버/만충전 달성감 증대
    feverDuration: 4.5,        // 5.0 -> 4.5 : 피버 시간을 소폭 줄여 순간 집중도 유도
    feverTimeScale: 0.35,      // 0.45 -> 0.35 : 슬로우 모션을 더 극적으로 걸어 정밀 난도질 쾌감 극대화
    feverScoreMultiplier: 3    // 2 -> 3 : 고난도 속 피버 발동 시 폭발적인 점수 보상
  },
  entities: {
    apple: {
      id: "apple",
      name: "사과",
      type: "fruit",
      score: 15,               // 10 -> 15
      juiceAmount: 18,         // 15 -> 18
      radius: 0.58,            // 0.65 -> 0.58 : 히트박스를 소폭 줄여 정밀 베기 요구
      outerColor: "#e63946",
      innerColor: "#f8edeb",
      juiceColor: "#ff4d6d",
      spawnWeight: 32,
      geometryType: "sphere"
    },
    orange: {
      id: "orange",
      name: "오렌지",
      type: "fruit",
      score: 20,               // 15 -> 20
      juiceAmount: 24,         // 20 -> 24
      radius: 0.52,            // 0.6 -> 0.52 : 작고 날렵한 타겟으로 조준 난이도 상승
      outerColor: "#f77f00",
      innerColor: "#fcbf49",
      juiceColor: "#ff9f1c",
      spawnWeight: 28,
      geometryType: "sphere"
    },
    watermelon: {
      id: "watermelon",
      name: "수박",
      type: "fruit",
      score: 40,               // 25 -> 40 : 대형 과일 베기 보상 대폭 강화
      juiceAmount: 45,         // 35 -> 45 : 한 번에 게이지를 크게 채우는 쾌감
      radius: 0.95,            // 0.9 -> 0.95 : 시원한 절단면을 위해 크기 소폭 확대
      outerColor: "#2b9348",
      innerColor: "#ff595e",
      juiceColor: "#ff2a55",
      spawnWeight: 15,         // 20 -> 15 : 등장 빈도를 낮춰 희소 가치 상승
      geometryType: "sphere"
    },
    goldenApple: {
      id: "goldenApple",
      name: "황금 사과",
      type: "special_fruit",
      score: 60,               // 30 -> 60 : 보너스 타겟 가치 상향
      juiceAmount: 70,         // 50 -> 70
      radius: 0.54,            // 0.68 -> 0.54 : 작고 빠르게 지나가 맞혔을 때의 짜릿함 극대화
      outerColor: "#ffd700",
      innerColor: "#fff3b0",
      juiceColor: "#ffe066",
      spawnWeight: 5,          // 7 -> 5 : 희귀도 상향
      geometryType: "sphere",
      triggerFever: true
    },
    trashCan: {
      id: "trashCan",
      name: "깡통",
      type: "obstacle",
      score: -45,              // -20 -> -45 : 실수 시 뼈아픈 감점 페널티
      juiceAmount: -50,        // -30 -> -50 : 축적된 과즙 게이지 대폭 차감
      radius: 0.64,            // 0.58 -> 0.64 : 방해물 크기를 키워 회피 난이도 상승
      outerColor: "#6c757d",
      innerColor: "#343a40",
      juiceColor: "#495057",
      spawnWeight: 22,         // 15 -> 22 : 방해물 출현 확률 증가로 긴장감 유지
      geometryType: "cylinder"
    }
  }
};
