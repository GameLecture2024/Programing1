/**
 * ============================================================================
 * uiManager.js - DOM 렌더링, 애니메이션 및 사용자 입력 이벤트 계층
 * ============================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
  const { TYPE_META, MOVES_DB, POKEMON_DB } = window.GAME_DATA;
  const Engine = window.BattleEngine;

  // 버튼 이벤트 바인딩
  document.getElementById("btn-restart").addEventListener("click", () => {
    document.getElementById("result-modal").style.display = "none";
    Engine.initBattle();
  });

  document.getElementById("btn-result-restart").addEventListener("click", () => {
    document.getElementById("result-modal").style.display = "none";
    Engine.initBattle();
  });

  document.getElementById("btn-open-data").addEventListener("click", () => {
    const modal = document.getElementById("data-modal");
    modal.style.display = "flex";
    const sample = {
      POKEMON_DB_SAMPLE: POKEMON_DB.slice(0, 2),
      MOVES_DB_SAMPLE: {
        flamethrower: MOVES_DB.flamethrower,
        brick_break: MOVES_DB.brick_break
      }
    };
    document.getElementById("json-preview").innerText = JSON.stringify(sample, null, 2);
  });

  document.getElementById("btn-close-data").addEventListener("click", () => {
    document.getElementById("data-modal").style.display = "none";
  });

  document.getElementById("btn-add-gen3").addEventListener("click", () => {
    if (POKEMON_DB.some(p => p.id === 254)) {
      alert("이미 3세대 나무킹 데이터가 추가되어 있습니다!");
      return;
    }
    const sceptileData = {
      id: 254,
      gen: 3,
      name: "나무킹(3세대)",
      types: ["Grass"],
      stats: { hp: 175, atk: 105, def: 75, spe: 120 },
      maxShield: 4,
      moves: ["leaf_blade", "earthquake", "brick_break", "dragon_claw"],
      color: "#16a34a",
      icon: "🦎"
    };
    Engine.injectCustomPokemon(sceptileData, 1);
    document.getElementById("data-modal").style.display = "none";
  });

  // 전투 엔진 콜백 연결
  Engine.bindCallbacks({
    onStateChange: (state) => {
      renderAll(state);
    },
    onTimelineTick: (state) => {
      updateTimelineUI(state);
    },
    onPlayerTurnReady: (state) => {
      document.getElementById("atb-status-text").innerText = "플레이어 행동 선택!";
      const badge = document.getElementById("turn-badge");
      badge.innerText = "내 턴 (선택)";
      badge.classList.add("active");
      renderMoves(state);
    },
    onAttackVisual: ({ phase, isPlayerAttacker, finalDmg, mult, triggeredBreak }) => {
      const atkEl = document.getElementById(isPlayerAttacker ? "player-avatar" : "enemy-avatar");
      const defEl = document.getElementById(isPlayerAttacker ? "enemy-avatar" : "player-avatar");

      if (phase === "lunge") {
        atkEl.classList.remove("anim-attack");
        void atkEl.offsetWidth;
        atkEl.classList.add("anim-attack");
      } else if (phase === "hit") {
        defEl.classList.remove("anim-hit");
        void defEl.offsetWidth;
        defEl.classList.add("anim-hit");

        spawnFloatingText(defEl, finalDmg === 0 ? "효과 없음" : `-${finalDmg}`, mult > 1 ? "#fbbf24" : "#ffffff");
        if (triggeredBreak) {
          setTimeout(() => spawnFloatingText(defEl, "💥 WEAKNESS BREAK!", "#ef4444"), 200);
        }
      }
    },
    onLog: (msg) => {
      document.getElementById("log-text").innerText = msg;
    },
    onGameOver: (isWin) => {
      const modal = document.getElementById("result-modal");
      const titleEl = document.getElementById("result-title");
      titleEl.innerText = isWin ? "🏆 배틀 승리!" : "💀 패배...";
      titleEl.style.color = isWin ? "#22c55e" : "#ef4444";
      document.getElementById("result-desc").innerText = isWin
        ? "타임라인 브레이크 전략으로 2세대 보스 파티를 제압했습니다!"
        : "파티의 모든 포켓몬이 쓰러졌습니다. 상성과 실드 브레이크를 다시 노려보세요.";
      modal.style.display = "flex";
    }
  });

  function renderAll(state) {
    renderCombatant(state.enemyParty[state.enemyIdx], "enemy");
    renderCombatant(state.playerParty[state.playerIdx], "player");
    updateTimelineUI(state);
    renderMoves(state);
    renderParty(state);

    if (!state.isPlayerTurn) {
      document.getElementById("atb-status-text").innerText = "진행 중...";
      const badge = document.getElementById("turn-badge");
      badge.innerText = "대기 중";
      badge.classList.remove("active");
    }
  }

  function renderCombatant(poke, prefix) {
    document.getElementById(`${prefix}-name`).innerText = `Lv.50 ${poke.name}`;
    const hpPct = (poke.currentHp / poke.maxHp) * 100;
    const hpBar = document.getElementById(`${prefix}-hp-bar`);
    hpBar.style.width = `${hpPct}%`;
    hpBar.style.backgroundColor = hpPct > 50 ? "var(--hp-green)" : (hpPct > 20 ? "var(--hp-yellow)" : "var(--hp-red)");
    document.getElementById(`${prefix}-hp-val`).innerText = `${poke.currentHp} / ${poke.maxHp}`;
    document.getElementById(`${prefix}-spe-val`).innerText = `SPE ${poke.stats.spe}`;

    const typeBox = document.getElementById(`${prefix}-types`);
    typeBox.innerHTML = poke.types.map(t =>
      `<span class="type-pill" style="background:${TYPE_META[t].color}">${TYPE_META[t].ko}</span>`
    ).join("");

    const shieldBox = document.getElementById(`${prefix}-shields`);
    let pipsHtml = "";
    for (let i = 0; i < poke.maxShield; i++) {
      const brokenClass = i >= poke.currentShield ? "broken" : "";
      pipsHtml += `<div class="shield-pip ${brokenClass}"></div>`;
    }
    shieldBox.innerHTML = pipsHtml;

    document.getElementById(`${prefix}-break-banner`).style.display = poke.isBroken ? "block" : "none";

    const avatar = document.getElementById(`${prefix}-avatar`);
    avatar.style.background = `radial-gradient(circle at 30% 30%, ${poke.color}, #0f172a)`;
    avatar.style.border = `3px solid ${poke.isBroken ? "#ef4444" : poke.color}`;
    avatar.innerHTML = `<span style="font-size:38px;">${poke.icon}</span>`;
  }

  function updateTimelineUI(state) {
    const pMark = document.getElementById("marker-player");
    const eMark = document.getElementById("marker-enemy");
    const player = state.playerParty[state.playerIdx];
    const enemy = state.enemyParty[state.enemyIdx];

    pMark.style.left = `${8 + (state.playerATB * 0.84)}%`;
    eMark.style.left = `${8 + (state.enemyATB * 0.84)}%`;

    pMark.classList.toggle("atb-stunned", player.isBroken);
    eMark.classList.toggle("atb-stunned", enemy.isBroken);
  }

  function renderMoves(state) {
    const container = document.getElementById("moves-container");
    const player = state.playerParty[state.playerIdx];
    const enemy = state.enemyParty[state.enemyIdx];

    container.innerHTML = player.moves.map(mid => {
      const m = MOVES_DB[mid];
      const tMeta = TYPE_META[m.type];
      const mult = Engine.getEffectiveness(m.type, enemy.types);
      const isWeak = mult > 1.0;

      let effTag = "";
      if (mult > 1.0) effTag = `<span class="eff-badge eff-super">약점 ${mult}x (실드-${m.breakPower})</span>`;
      else if (mult === 0) effTag = `<span class="eff-badge eff-immune">무효 0x</span>`;
      else if (mult < 1.0) effTag = `<span class="eff-badge eff-resist">반감 ${mult}x</span>`;
      else effTag = `<span>위력 ${m.power}</span>`;

      return `
        <button class="move-btn ${isWeak ? "weakness-hit" : ""}"
                data-move-id="${mid}"
                ${!state.isPlayerTurn ? "disabled" : ""}>
          <div class="move-top">
            <span class="move-name">${m.name}</span>
            <span class="type-pill" style="background:${tMeta.color}">${tMeta.ko}</span>
          </div>
          <div class="move-meta">
            ${effTag}
          </div>
        </button>
      `;
    }).join("");

    container.querySelectorAll(".move-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        Engine.executePlayerMove(btn.getAttribute("data-move-id"));
      });
    });
  }

  function renderParty(state) {
    const container = document.getElementById("party-container");
    container.innerHTML = state.playerParty.map((p, idx) => {
      const isActive = idx === state.playerIdx;
      const isFainted = p.currentHp <= 0;
      return `
        <button class="party-slot ${isActive ? "active-slot" : ""} ${isFainted ? "fainted" : ""}"
                data-slot-idx="${idx}">
          <div class="slot-info">
            <span class="slot-name">${p.icon} ${p.name}</span>
            <span class="slot-hp">HP ${p.currentHp}/${p.maxHp}</span>
          </div>
          <span style="font-size:10px; color:#fbbf24; font-weight:800;">🛡️${p.currentShield}</span>
        </button>
      `;
    }).join("");

    container.querySelectorAll(".party-slot").forEach(btn => {
      btn.addEventListener("click", () => {
        Engine.switchPlayerPokemon(Number(btn.getAttribute("data-slot-idx")));
      });
    });
  }

  function spawnFloatingText(targetEl, text, color) {
    const el = document.createElement("div");
    el.className = "float-text";
    el.innerText = text;
    el.style.color = color;
    el.style.left = "20px";
    el.style.top = "0px";
    targetEl.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  // 게임 시작
  Engine.initBattle();
});
