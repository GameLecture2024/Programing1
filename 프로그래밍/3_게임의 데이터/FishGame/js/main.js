// FishGame/js/main.js
// 엔진 상태와 DOM 화면·키보드/마우스 입력을 연결하는 컨트롤러
const engine = new FishingEngine(GAME_DATA);

// DOM 요소
const elGold = document.getElementById('gold-display');
const elZone = document.getElementById('zone-display');
const elBag = document.getElementById('bag-display');
const elBoat = document.getElementById('boat');
const elMsg = document.getElementById('status-message');

// 퀘스트 DOM
const elQuestTitle = document.getElementById('quest-title');
const elQuestDesc = document.getElementById('quest-desc');
const btnQuestClaim = document.getElementById('btn-quest-claim');

// 미니게임 DOM
const elGaugeBox = document.getElementById('fishing-gauge-box');
const elGaugeBar = document.getElementById('gauge-bar');

const elStruggleBox = document.getElementById('struggle-box');
const elQteKey = document.getElementById('qte-key-display');
const elStruggleBar = document.getElementById('struggle-bar');
const elStruggleTimer = document.getElementById('struggle-timer');
const elStruggleCount = document.getElementById('struggle-count');

const elHazardBox = document.getElementById('hazard-box');
const elHazardTitle = document.getElementById('hazard-title');
const elHazardBar = document.getElementById('hazard-bar');
const elMashCount = document.getElementById('mash-count');
const btnMash = document.getElementById('btn-mash');

// 하단 버튼 DOM
const btnCast = document.getElementById('btn-cast');
const btnSell = document.getElementById('btn-sell');
const btnZone = document.getElementById('btn-zone');
const btnUpgrade = document.getElementById('btn-upgrade');

// 상태 머신: IDLE -> WAITING -> HOOKING -> STRUGGLING -> HAZARD -> IDLE
let state = 'IDLE';
let gaugePos = 0;
let gaugeDir = 1;
let animId = null;
let timerInterval = null;

function hideAllPanels() {
    elGaugeBox.classList.add('hidden');
    elStruggleBox.classList.add('hidden');
    elHazardBox.classList.add('hidden');
}

function resetToIdle(message) {
    cancelAnimationFrame(animId);
    clearInterval(timerInterval);
    hideAllPanels();
    state = 'IDLE';
    btnCast.disabled = false;
    btnCast.textContent = '🎣 찌 던지기 (Space)';
    if (message) elMsg.textContent = message;
    updateUI();
}

function updateUI() {
    const boat = engine.getCurrentBoat();
    const rod = engine.getCurrentRod();

    elGold.textContent = engine.gold;
    elZone.textContent = engine.getZoneInfo().name;
    elBag.textContent = `${engine.inventory.length} / ${boat.capacity}`;
    elBoat.innerHTML = `${boat.icon} <span id="boat-name">${boat.name}</span><br><small style="font-size:14px;">🎣 ${rod.name} (파워 ${rod.power})</small>`;

    // 다음 업그레이드 버튼 텍스트 안내
    const nextUp = engine.getNextUpgradeOption();
    if (nextUp) {
        btnUpgrade.textContent = `🛠️ ${nextUp.item.name.split(' ')[0]} 업그레이드 (${nextUp.item.price}G)`;
    } else {
        btnUpgrade.textContent = '🛠️ 최고 등급 달성';
    }

    // 퀘스트 UI 갱신
    const quest = engine.getCurrentQuest();
    if (quest) {
        elQuestTitle.textContent = quest.title;
        elQuestDesc.textContent = `${quest.desc} (${engine.questProgress}/${quest.targetCount})`;
        if (engine.isQuestComplete()) {
            btnQuestClaim.classList.remove('hidden');
        } else {
            btnQuestClaim.classList.add('hidden');
        }
    } else {
        elQuestTitle.textContent = '모든 의뢰 완료!';
        elQuestDesc.textContent = '전설의 항해 어부가 되었습니다!';
        btnQuestClaim.classList.add('hidden');
    }
}

// 1단계: 챔질 게이지 루프
function gaugeLoop() {
    if (state !== 'HOOKING') return;
    const speed = engine.getZoneInfo().gaugeSpeed;
    gaugePos += speed * gaugeDir;
    if (gaugePos >= 100 || gaugePos <= 0) gaugeDir *= -1;
    elGaugeBar.style.left = `${gaugePos}%`;
    animId = requestAnimationFrame(gaugeLoop);
}

// 2단계: 방향키 힘겨루기(QTE) 시작
function beginStrugglePhase() {
    state = 'STRUGGLING';
    hideAllPanels();
    elStruggleBox.classList.remove('hidden');
    btnCast.disabled = true;
    btnCast.textContent = '🔥 방향키 힘겨루기 중!';

    const st = engine.startStruggle();
    elMsg.textContent = `[${engine.targetFish.name}]이(가) 강하게 저항합니다! 방향키를 입력하세요!`;
    renderStruggleUI();

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        st.timeLeft = Math.max(0, st.timeLeft - 0.1);
        elStruggleTimer.textContent = st.timeLeft.toFixed(1);
        if (st.timeLeft <= 0) {
            resetToIdle(`💨 시간 초과! [${engine.targetFish.name}]이(가) 줄을 끊고 도망갔습니다.`);
        }
    }, 100);
}

function renderStruggleUI() {
    const st = engine.struggle;
    const currentKey = st.sequence[st.currentStep];
    elQteKey.textContent = currentKey ? currentKey.label : '✅';
    elStruggleCount.textContent = `${st.currentStep}/${st.sequence.length}`;
    elStruggleTimer.textContent = st.timeLeft.toFixed(1);
    elStruggleBar.style.width = `${(st.currentStep / st.sequence.length) * 100}%`;
}

// 3단계: 방해요소(약탈자 연타) 시작 또는 즉시 포획
function proceedAfterStruggle() {
    clearInterval(timerInterval);
    const haz = engine.tryTriggerHazard();

    if (!haz) {
        const caught = engine.completeCatch();
        resetToIdle(`🎉 월척! [${caught.name}] 포획 성공! (가치: ${caught.reward}G)`);
        return;
    }

    state = 'HAZARD';
    hideAllPanels();
    elHazardBox.classList.remove('hidden');
    elHazardTitle.textContent = `${haz.data.icon} 경고! [${haz.data.name}]이(가) 물고기를 노립니다!`;
    elMsg.textContent = `⚡ [Space] 또는 연타 버튼을 빠르게 눌러 ${haz.data.name}을(를) 쫓아내세요!`;
    renderHazardUI();

    timerInterval = setInterval(() => {
        haz.timeLeft = Math.max(0, haz.timeLeft - 0.1);
        if (haz.timeLeft <= 0) {
            resetToIdle(`😱 ${haz.data.icon} [${haz.data.name}]에게 낚던 [${engine.targetFish.name}]을(를) 빼앗겼습니다!`);
        }
    }, 100);
}

function renderHazardUI() {
    const haz = engine.hazard;
    elMashCount.textContent = `${haz.mashes}/${haz.data.reqMashes}`;
    elHazardBar.style.width = `${(haz.mashes / haz.data.reqMashes) * 100}%`;
}

function handleHazardMash() {
    if (state !== 'HAZARD') return;
    const res = engine.mashHazard();
    renderHazardUI();
    if (res.status === 'REPELLED') {
        const caught = engine.completeCatch();
        resetToIdle(`💪 방어 성공! 약탈자를 쫓아내고 [${caught.name}]을(를) 지켜냈습니다! (+${caught.reward}G)`);
    }
}

// 찌 던지기 / 챔질 실행 함수
function triggerCastOrHook() {
    if (state === 'IDLE') {
        if (engine.inventory.length >= engine.getCurrentBoat().capacity) {
            elMsg.textContent = '🧺 어창이 가득 찼습니다! 물고기를 먼저 판매하세요.';
            return;
        }
        state = 'WAITING';
        btnCast.textContent = '⏳ 입질 기다리는 중...';
        btnCast.disabled = true;
        elMsg.textContent = '물고기가 미끼를 살피고 있습니다...';

        setTimeout(() => {
            engine.targetFish = engine.pickFishByZone();
            state = 'HOOKING';
            gaugePos = 0;
            elGaugeBox.classList.remove('hidden');
            btnCast.disabled = false;
            btnCast.textContent = '⚡ 지금 챔질하기! (Space)';
            elMsg.textContent = `❗ 입질이 왔다! [${engine.targetFish.name}]의 기운이 느껴집니다!`;
            gaugeLoop();
        }, 1000);

    } else if (state === 'HOOKING') {
        cancelAnimationFrame(animId);
        const hookRes = engine.checkHookTiming(gaugePos);
        if (!hookRes.success) {
            resetToIdle(`💨 실패: ${hookRes.reason}`);
            return;
        }
        beginStrugglePhase();
    }
}

// 버튼 이벤트 연결
btnCast.addEventListener('click', triggerCastOrHook);
btnMash.addEventListener('click', handleHazardMash);

btnQuestClaim.addEventListener('click', () => {
    const reward = engine.claimQuestReward();
    if (reward > 0) {
        elMsg.textContent = `🎁 의뢰 완료 보상 ${reward}G를 획득했습니다!`;
        updateUI();
    }
});

btnSell.addEventListener('click', () => {
    if (state !== 'IDLE') return;
    const earned = engine.sellAllFish();
    elMsg.textContent = earned > 0 ? `💰 물고기를 모두 팔아 ${earned}G를 벌었습니다!` : '판매할 물고기가 없습니다.';
    updateUI();
});

btnZone.addEventListener('click', () => {
    if (state !== 'IDLE') return;
    const maxZone = engine.getCurrentBoat().maxZone;
    engine.currentZone = (engine.currentZone % maxZone) + 1;
    elMsg.textContent = `🧭 [${engine.getZoneInfo().name}] 해역으로 배를 이동했습니다.`;
    updateUI();
});

btnUpgrade.addEventListener('click', () => {
    if (state !== 'IDLE') return;
    const msg = engine.upgradeGear();
    elMsg.textContent = `🛠️ ${msg}`;
    updateUI();
});

// 키보드 통합 입력 핸들러
window.addEventListener('keydown', (e) => {
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
    }

    if (e.code === 'Space' && !e.repeat) {
        if (state === 'IDLE' || state === 'HOOKING') {
            triggerCastOrHook();
        } else if (state === 'HAZARD') {
            handleHazardMash();
        }
        return;
    }

    if (state === 'STRUGGLING' && !e.repeat) {
        const res = engine.inputStruggleKey(e.code);
        renderStruggleUI();
        if (res.status === 'CLEARED') {
            proceedAfterStruggle();
        } else if (res.status === 'MISS') {
            elMsg.textContent = '⚠️ 잘못된 방향키! 제한 시간이 감소했습니다!';
        }
    }
});

// 초기 화면 렌더링
updateUI();
