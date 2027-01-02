document.addEventListener("DOMContentLoaded", () => {
  const { Data, BattleEngine } = window.DigimonGame;
  const container = document.getElementById("game-container");
  const engine = new BattleEngine(container);

  const keys = { w: false, a: false, s: false, d: false };

  const bannerEl = document.getElementById("overlay-banner");
  let bannerTimer = null;
  engine.onBanner = (text) => {
    bannerEl.textContent = text;
    bannerEl.classList.remove("hidden");
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => bannerEl.classList.add("hidden"), 1800);
  };

  engine.spawnPlayer("agumon");
  engine.spawnWave(1);

  window.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (k in keys) keys[k] = true;
    if (e.key === "2") engine.triggerSpecialSkill();
    if (e.code === "Space") {
      e.preventDefault();
      engine.evolvePlayer();
    }
  });

  window.addEventListener("keyup", (e) => {
    const k = e.key.toLowerCase();
    if (k in keys) keys[k] = false;
  });

  document.getElementById("btn-skill2").addEventListener("click", () => engine.triggerSpecialSkill());
  document.getElementById("btn-evolve").addEventListener("click", () => engine.evolvePlayer());

  document.querySelectorAll(".starter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".starter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      engine.player.evoGauge = 0;
      engine.spawnPlayer(btn.dataset.id);
      engine.onBanner(`파트너 체인지: ${engine.player.spec.name}`);
    });
  });

  function updateHUD() {
    const p = engine.player;
    if (!p) return;

    document.getElementById("player-name").textContent = p.spec.name;
    document.getElementById("player-stage").textContent = Data.STAGE_LABELS[p.spec.stage];
    const attrEl = document.getElementById("player-attr");
    attrEl.textContent = Data.ATTRIBUTE_LABELS[p.spec.attribute];
    attrEl.className = `badge attr-${p.spec.attribute}`;

    const hpPct = Math.max(0, (p.hp / p.maxHp) * 100);
    document.getElementById("player-hp-bar").style.width = `${hpPct}%`;
    document.getElementById("player-hp-text").textContent = `${p.hp} / ${p.maxHp}`;

    document.getElementById("player-evo-bar").style.width = `${p.evoGauge}%`;
    document.getElementById("player-evo-text").textContent = `${Math.floor(p.evoGauge)}%`;

    document.getElementById("wave-text").textContent = `WAVE ${engine.wave}`;
    document.getElementById("score-text").textContent = `SCORE: ${engine.score}`;

    document.getElementById("skill1-name").textContent = Data.SKILLS_DB[p.spec.basicSkill].name;
    const spSkill = Data.SKILLS_DB[p.spec.specialSkill];
    document.getElementById("skill2-name").textContent = spSkill.name;
    const cdPct = (p.specialCd / spSkill.cooldown) * 100;
    document.getElementById("skill2-cd").style.height = `${cdPct}%`;

    const evoBtn = document.getElementById("btn-evolve");
    const evoNameEl = document.getElementById("evolve-name");
    if (!p.spec.evolvesTo) {
      evoBtn.classList.add("disabled");
      evoNameEl.textContent = "최종 단계 도달";
    } else if (p.evoGauge >= 100) {
      evoBtn.classList.remove("disabled");
      const nextName = Data.DIGIMON_DB[p.spec.evolvesTo].name;
      evoNameEl.textContent = `${nextName} 진화 가능!`;
    } else {
      evoBtn.classList.add("disabled");
      evoNameEl.textContent = `진화 게이지 (${Math.floor(p.evoGauge)}%)`;
    }

    const t = p.target;
    if (t) {
      document.getElementById("target-name").textContent = t.spec.name;
      document.getElementById("target-stage").textContent = Data.STAGE_LABELS[t.spec.stage];
      const tAttr = document.getElementById("target-attr");
      tAttr.textContent = Data.ATTRIBUTE_LABELS[t.spec.attribute];
      tAttr.className = `badge attr-${t.spec.attribute}`;
      document.getElementById("target-hp-bar").style.width = `${Math.max(0, (t.hp / t.maxHp) * 100)}%`;
      document.getElementById("target-hp-text").textContent = `${Math.max(0, t.hp)} / ${t.maxHp}`;
    } else {
      document.getElementById("target-name").textContent = "주변 적 탐색 중...";
      document.getElementById("target-hp-bar").style.width = "0%";
      document.getElementById("target-hp-text").textContent = "- / -";
    }
  }

  let lastTime = performance.now();
  function gameLoop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const inputVec = new THREE.Vector3(
      (keys.d ? 1 : 0) - (keys.a ? 1 : 0),
      0,
      (keys.s ? 1 : 0) - (keys.w ? 1 : 0)
    );

    engine.update(dt, inputVec);
    engine.render();
    updateHUD();

    requestAnimationFrame(gameLoop);
  }

  requestAnimationFrame(gameLoop);
});
