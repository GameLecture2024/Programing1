// FishGame/js/gameData.js
// 레퍼런스 이미지(배의 역사, FST 낚시대, 담수/해수어 도감) 기반 데이터 확장
const GAME_DATA = {
    // 1. 배 데이터 (첫 번째 이미지: 배의 역사 1~7번 선박 반영)
    boats: [
        { id: 'boat_1', name: '이집트 범선 (4,500년 전)', icon: '⛵', maxZone: 1, capacity: 5, price: 0 },
        { id: 'boat_2', name: '그리스 삼단 노선 (2,400년 전)', icon: '🚣', maxZone: 1, capacity: 8, price: 200 },
        { id: 'boat_3', name: '중국 정크선 (2,200년 전)', icon: '⛵', maxZone: 2, capacity: 12, price: 500 },
        { id: 'boat_4', name: '로마 상선 (1,800년 전)', icon: '🚢', maxZone: 2, capacity: 16, price: 950 },
        { id: 'boat_5', name: '바이킹 롱십 (1,200년 전)', icon: '🛶', maxZone: 3, capacity: 22, price: 1600 },
        { id: 'boat_6', name: '포르투갈 카라벨선 (500년 전)', icon: '⛵', maxZone: 3, capacity: 28, price: 2500 },
        { id: 'boat_7', name: '스페인 갈레온선 (400년 전)', icon: '🏴‍☠️', maxZone: 4, capacity: 40, price: 4000 }
    ],

    // 2. 낚시대 데이터 (두 번째 이미지: FST 낚시대 및 릴 부품 특성 반영)
    rods: [
        { id: 'rod_1', name: '대나무 황색 휠릴 낚시대', power: 10, stability: 1.0, price: 0 },
        { id: 'rod_2', name: '코르크 그립 빙어/경질 낚시대', power: 16, stability: 1.15, price: 150 },
        { id: 'rod_3', name: '우드 커스텀 숏그립 로드', power: 24, stability: 1.3, price: 380 },
        { id: 'rod_4', name: '오렌지 팁 실버 베이트 로드', power: 35, stability: 1.5, price: 750 },
        { id: 'rod_5', name: '블랙 FST 베이트캐스팅 핸들 로드', power: 50, stability: 1.75, price: 1400 },
        { id: 'rod_6', name: 'FST 프리미엄 레드코어 풀세팅 로드', power: 75, stability: 2.1, price: 2600 }
    ],

    // 3. 입력(힘겨루기 QTE) 허용 키 매핑 데이터
    qteKeys: [
        { code: 'ArrowLeft', label: '⬅️' },
        { code: 'ArrowRight', label: '➡️' },
        { code: 'ArrowUp', label: '⬆️' },
        { code: 'ArrowDown', label: '⬇️' }
    ],

    // 4. 물고기 데이터 (세 번째 이미지: Freshwater and saltwater fish 18종 전체 반영)
    fishes: [
        // 1해역: 연안 및 기수역 (소형 어종)
        { id: 'fish_anchovy', name: '멸치 (Anchovy)', zone: 1, resistance: 6, reward: 45, weight: 30, struggleCount: 2, struggleTime: 5.0 },
        { id: 'fish_cisco', name: '시스코 (Cisco)', zone: 1, resistance: 8, reward: 60, weight: 25, struggleCount: 3, struggleTime: 5.2 },
        { id: 'fish_vendace', name: '벤다스 (Vendace)', zone: 1, resistance: 9, reward: 70, weight: 20, struggleCount: 3, struggleTime: 5.2 },
        { id: 'fish_nelma', name: '넬마 (Nelma)', zone: 1, resistance: 11, reward: 85, weight: 15, struggleCount: 3, struggleTime: 5.5 },
        { id: 'fish_whitefish', name: '시베리아 흰살생선 (Siberian whitefish)', zone: 1, resistance: 12, reward: 95, weight: 10, struggleCount: 4, struggleTime: 5.5 },

        // 2해역: 근해 및 하구 (중형 어종)
        { id: 'fish_pollock', name: '명태 (Pollock)', zone: 2, resistance: 18, reward: 160, weight: 25, struggleCount: 4, struggleTime: 6.0 },
        { id: 'fish_nasus', name: '나수스 (Nasus)', zone: 2, resistance: 20, reward: 185, weight: 20, struggleCount: 4, struggleTime: 6.0 },
        { id: 'fish_burbot', name: '모오케 (Burbot)', zone: 2, resistance: 23, reward: 210, weight: 20, struggleCount: 5, struggleTime: 6.2 },
        { id: 'fish_halibut', name: '넙치 (Halibut)', zone: 2, resistance: 26, reward: 260, weight: 20, struggleCount: 5, struggleTime: 6.5 },
        { id: 'fish_pikeperch', name: '파이크퍼치 (Pikeperch)', zone: 2, resistance: 30, reward: 310, weight: 15, struggleCount: 6, struggleTime: 6.5 },

        // 3해역: 외해 및 대양 회유성 (연어·메기·강꼬치고기류)
        { id: 'fish_pink_salmon', name: '곱사연어 (Pink salmon)', zone: 3, resistance: 36, reward: 450, weight: 25, struggleCount: 6, struggleTime: 7.0 },
        { id: 'fish_chum_salmon', name: '연어 (Chum salmon)', zone: 3, resistance: 40, reward: 520, weight: 25, struggleCount: 7, struggleTime: 7.0 },
        { id: 'fish_coho_salmon', name: '은연어 (Coho salmon)', zone: 3, resistance: 44, reward: 600, weight: 20, struggleCount: 7, struggleTime: 7.2 },
        { id: 'fish_catfish', name: '메기 (Catfish)', zone: 3, resistance: 48, reward: 680, weight: 15, struggleCount: 8, struggleTime: 7.5 },
        { id: 'fish_pike', name: '강꼬치고기 (Pike)', zone: 3, resistance: 52, reward: 780, weight: 15, struggleCount: 8, struggleTime: 7.5 },

        // 4해역: 원양 심해 (초대형 희귀 어종)
        { id: 'fish_red_salmon', name: '홍연어 (Red salmon)', zone: 4, resistance: 60, reward: 1100, weight: 40, struggleCount: 9, struggleTime: 8.0 },
        { id: 'fish_tuna', name: '참치 (Tuna)', zone: 4, resistance: 68, reward: 1550, weight: 35, struggleCount: 10, struggleTime: 8.5 },
        { id: 'fish_sturgeon', name: '철갑상어 (Sturgeon)', zone: 4, resistance: 78, reward: 2400, weight: 25, struggleCount: 11, struggleTime: 9.0 }
    ],

    // 5. 해역(난이도) 연관 데이터 (1~4단계 확장)
    zones: {
        1: { name: '1해역: 고대 연안 (쉬움)', gaugeSpeed: 1.2, hazardChance: 0.25 },
        2: { name: '2해역: 무역 근해 (보통)', gaugeSpeed: 1.8, hazardChance: 0.35 },
        3: { name: '3해역: 대양 항로 (어려움)', gaugeSpeed: 2.4, hazardChance: 0.45 },
        4: { name: '4해역: 대항해 심해 (전설)', gaugeSpeed: 3.0, hazardChance: 0.55 }
    },

    // 6. 방해 요소(약탈자 연타 이벤트) 데이터
    hazards: [
        { id: 'haz_seagull', name: '도둑 갈매기', icon: '🦅', zone: 1, reqMashes: 8, timeLimit: 3.5 },
        { id: 'haz_seal', name: '장난꾸러기 물개', icon: '🦭', zone: 2, reqMashes: 12, timeLimit: 4.0 },
        { id: 'haz_pirate', name: '해적선 갈고리', icon: '🪝', zone: 3, reqMashes: 15, timeLimit: 4.2 },
        { id: 'haz_shark', name: '심해 백상아리', icon: '🦈', zone: 4, reqMashes: 18, timeLimit: 4.5 }
    ],

    // 7. 게임 목표(단계별 퀘스트) 데이터
    quests: [
        { id: 'q_1', title: '고대 항해의 시작', type: 'CATCH_FISH', targetId: 'fish_anchovy', targetCount: 2, rewardGold: 150, desc: '멸치(Anchovy) 2마리 낚기' },
        { id: 'q_2', title: '상인의 첫 거래', type: 'EARN_GOLD', targetId: null, targetCount: 300, rewardGold: 300, desc: '물고기 판매로 누적 300G 달성' },
        { id: 'q_3', title: '정크선 무역 항로', type: 'CATCH_FISH', targetId: 'fish_halibut', targetCount: 2, rewardGold: 650, desc: '중국 정크선 건조 후 2해역에서 넙치(Halibut) 2마리 낚기' },
        { id: 'q_4', title: '바이킹의 연어 사냥', type: 'CATCH_ZONE', targetId: 3, targetCount: 3, rewardGold: 1400, desc: '바이킹 롱십 건조 후 3해역 어종 3마리 낚기' },
        { id: 'q_5', title: '갈레온선의 전설', type: 'CATCH_FISH', targetId: 'fish_sturgeon', targetCount: 1, rewardGold: 5000, desc: '스페인 갈레온선으로 4해역에서 철갑상어(Sturgeon) 1마리 낚기' }
    ]
};
