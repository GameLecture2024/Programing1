// FishGame/js/gameEngine.js
// UI와 완전히 분리된 순수 게임 규칙·상태·확장 데이터 처리 엔진
class FishingEngine {
    constructor(data) {
        this.data = data;
        this.gold = 0;
        this.currentZone = 1;
        this.boatIndex = 0;
        this.rodIndex = 0;
        this.inventory = [];
        this.targetFish = null;

        // 퀘스트 상태
        this.questIndex = 0;
        this.questProgress = 0;

        // 힘겨루기(QTE) 상태
        this.struggle = {
            active: false,
            sequence: [],
            currentStep: 0,
            timeLeft: 0,
            maxTime: 0
        };

        // 방해요소(연타) 상태
        this.hazard = {
            active: false,
            data: null,
            mashes: 0,
            timeLeft: 0
        };
    }

    getCurrentBoat() { return this.data.boats[this.boatIndex]; }
    getCurrentRod() { return this.data.rods[this.rodIndex]; }
    getZoneInfo() { return this.data.zones[this.currentZone]; }
    getCurrentQuest() { return this.data.quests[this.questIndex] || null; }

    // 해역 난이도 가중치에 따른 물고기 선택
    pickFishByZone() {
        const pool = this.data.fishes.filter(f => f.zone === this.currentZone);
        const totalWeight = pool.reduce((sum, f) => sum + f.weight, 0);
        let rand = Math.random() * totalWeight;
        for (const fish of pool) {
            if (rand < fish.weight) return fish;
            rand -= fish.weight;
        }
        return pool[0];
    }

    // 1단계: 챔질 타이밍 판정
    checkHookTiming(gaugePosition) {
        const rod = this.getCurrentRod();
        const fish = this.targetFish;
        const bonusRange = (rod.stability - 1.0) * 10;
        const minHit = Math.max(10, 35 - bonusRange);
        const maxHit = Math.min(90, 65 + bonusRange);

        if (rod.power < fish.resistance * 0.7) {
            return { success: false, reason: `낚시대 파워(${rod.power}) 부족! [${fish.name}]의 힘에 줄이 끊어졌습니다!` };
        }
        if (gaugePosition >= minHit && gaugePosition <= maxHit) {
            return { success: true };
        }
        return { success: false, reason: '챔질 타이밍을 놓쳐 물고기가 도망갔습니다!' };
    }

    // 2단계: 방향키 힘겨루기(QTE) 초기화
    startStruggle() {
        const fish = this.targetFish;
        const rod = this.getCurrentRod();
        const reduction = Math.floor(rod.power / 20);
        const count = Math.max(2, fish.struggleCount - reduction);

        const seq = [];
        for (let i = 0; i < count; i++) {
            const randKey = this.data.qteKeys[Math.floor(Math.random() * this.data.qteKeys.length)];
            seq.push(randKey);
        }

        this.struggle = {
            active: true,
            sequence: seq,
            currentStep: 0,
            timeLeft: fish.struggleTime,
            maxTime: fish.struggleTime
        };
        return this.struggle;
    }

    // 힘겨루기 키 입력 처리
    inputStruggleKey(keyCode) {
        if (!this.struggle.active) return { status: 'IGNORED' };
        const expected = this.struggle.sequence[this.struggle.currentStep];
        if (!expected) return { status: 'IGNORED' };

        if (keyCode === expected.code) {
            this.struggle.currentStep++;
            if (this.struggle.currentStep >= this.struggle.sequence.length) {
                this.struggle.active = false;
                return { status: 'CLEARED' };
            }
            return { status: 'HIT' };
        } else if (this.data.qteKeys.some(k => k.code === keyCode)) {
            this.struggle.timeLeft = Math.max(0, this.struggle.timeLeft - 0.6);
            return { status: 'MISS' };
        }
        return { status: 'IGNORED' };
    }

    // 3단계: 방해요소(약탈자) 발동 여부 판정 및 시작
    tryTriggerHazard() {
        const zoneInfo = this.getZoneInfo();
        if (Math.random() > zoneInfo.hazardChance) return null;

        const candidates = this.data.hazards.filter(h => h.zone <= this.currentZone);
        if (candidates.length === 0) return null;

        const chosen = candidates[candidates.length - 1];
        this.hazard = {
            active: true,
            data: chosen,
            mashes: 0,
            timeLeft: chosen.timeLimit
        };
        return this.hazard;
    }

    // 방해요소 연타 입력 처리
    mashHazard() {
        if (!this.hazard.active) return { status: 'IGNORED' };
        this.hazard.mashes++;
        if (this.hazard.mashes >= this.hazard.data.reqMashes) {
            this.hazard.active = false;
            return { status: 'REPELLED' };
        }
        return { status: 'MASHING' };
    }

    // 최종 포획 완료 및 퀘스트 갱신
    completeCatch() {
        const fish = this.targetFish;
        this.inventory.push(fish);
        this.updateQuestProgress('CATCH_FISH', fish.id, 1);
        this.updateQuestProgress('CATCH_ZONE', fish.zone, 1);
        return fish;
    }

    // 물고기 판매 및 퀘스트 갱신
    sellAllFish() {
        const earned = this.inventory.reduce((sum, f) => sum + f.reward, 0);
        this.gold += earned;
        this.inventory = [];
        if (earned > 0) {
            this.updateQuestProgress('EARN_GOLD', null, earned);
        }
        return earned;
    }

    // 데이터 기반 범용 퀘스트 진행도 갱신
    updateQuestProgress(eventType, targetId, amount) {
        const q = this.getCurrentQuest();
        if (!q || q.type !== eventType) return;
        if (q.targetId !== null && q.targetId !== targetId) return;
        this.questProgress = Math.min(q.targetCount, this.questProgress + amount);
    }

    isQuestComplete() {
        const q = this.getCurrentQuest();
        return q !== null && this.questProgress >= q.targetCount;
    }

    claimQuestReward() {
        if (!this.isQuestComplete()) return 0;
        const reward = this.getCurrentQuest().rewardGold;
        this.gold += reward;
        this.questIndex++;
        this.questProgress = 0;
        return reward;
    }

    // 다음 업그레이드 대상 조회 (가격이 더 저렴한 다음 장비 우선 제안)
    getNextUpgradeOption() {
        const nextRod = this.data.rods[this.rodIndex + 1] || null;
        const nextBoat = this.data.boats[this.boatIndex + 1] || null;
        if (!nextRod && !nextBoat) return null;
        if (!nextRod) return { type: 'BOAT', item: nextBoat };
        if (!nextBoat) return { type: 'ROD', item: nextRod };
        return nextRod.price <= nextBoat.price
            ? { type: 'ROD', item: nextRod }
            : { type: 'BOAT', item: nextBoat };
    }

    upgradeGear() {
        const next = this.getNextUpgradeOption();
        if (!next) return '모든 선박과 낚시대가 최고 등급입니다!';

        if (this.gold < next.item.price) {
            return `골드 부족! 다음 장비 [${next.item.name}] 필요 비용: ${next.item.price}G`;
        }

        this.gold -= next.item.price;
        if (next.type === 'ROD') {
            this.rodIndex++;
            return `🎣 [${next.item.name}] 장착 완료! (파워: ${next.item.power})`;
        } else {
            this.boatIndex++;
            return `${next.item.icon} [${next.item.name}] 진수 완료! (최대 ${next.item.maxZone}해역, 어창 ${next.item.capacity}칸)`;
        }
    }
}
