/**
 * ============================================================================
 * battleEngine-v2.js - 랜덤 포켓몬 편성 & 타임라인·브레이크 전투 엔진
 * ============================================================================
 * POKEMON_DB에 등록된 전체 포켓몬 풀에서 중복 없이 아군 3마리, 적군 3마리를
 * 무작위로 추첨하여 매 배틀마다 새로운 상성 조합으로 전투를 진행합니다.
 * 로컬 실행 시 파일명을 battleEngine.js로 덮어쓰거나 index.html의 script 경로를 맞춰주세요.
 */
window.BattleEngine = (function () {
  const { TYPE_CHART, MOVES_DB, POKEMON_DB } = window.GAME_DATA;

  let state = {
    playerParty: [],
    enemyParty: [],
    playerIdx: 0,
    enemyIdx: 0,
    playerATB: 0,
    enemyATB: 0,
    isPaused: false,
    isPlayerTurn: false,
    gameOver: false,
    loopId: null
  };

  let callbacks = {
    onStateChange: () => {},
    onTimelineTick: () => {},
    onPlayerTurnReady: () => {},
    onAttackVisual: () => {},
    onLog: () => {},
    onGameOver: () => {}
  };

  function bindCallbacks(cbs) {
    callbacks = { ...callbacks, ...cbs };
  }

  function createCombatant(template) {
    return {
      ...template,
      currentHp: template.stats.hp,
      maxHp: template.stats.hp,
      currentShield: template.maxShield,
      isBroken: false
    };
  }

  // Fisher-Yates 셔플로 POKEMON_DB에서 중복 없이 n마리 무작위 추출
  function pickRandomRoster(count) {
    const pool = [...POKEMON_DB];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, Math.min(count, pool.length)).map(createCombatant);
  }

  function getEffectiveness(moveType, defTypes) {
    let mult = 1.0;
    const chart = TYPE_CHART[moveType] || {};
    defTypes.forEach(dt => {
      if (chart[dt] !== undefined) mult *= chart[dt];
    });
    return mult;
  }

  function initBattle() {
    if (state.loopId) clearInterval(state.loopId);

    // 아군 3마리, 적군 3마리 랜덤 추첨 (총 6마리 중복 없이 배정)
    const picked = pickRandomRoster(6);
    const pParty = picked.slice(0, 3);
    const eParty = picked.slice(3, 6);

    state = {
      playerParty: pParty,
      enemyParty: eParty,
      playerIdx: 0,
      enemyIdx: 0,
      playerATB: 20,
      enemyATB: 15,
      isPaused: false,
      isPlayerTurn: false,
      gameOver: false,
      loopId: null
    };

    const firstEnemy = state.enemyParty[0];
    const enemyNames = state.enemyParty.map(p => p.name).join(" · ");
    callbacks.onLog(`야생의 ${firstEnemy.name} 출현! (적 엔트리: ${enemyNames})`);
    callbacks.onStateChange(state);
    startTimelineLoop();
  }

  function startTimelineLoop() {
    state.loopId = setInterval(() => {
      if (state.isPaused || state.isPlayerTurn || state.gameOver) return;

      const player = state.playerParty[state.playerIdx];
      const enemy = state.enemyParty[state.enemyIdx];

      const pRate = (player.stats.spe / 100) * 2.4;
      const eRate = (enemy.stats.spe / 100) * 2.4;

      state.playerATB = Math.min(100, state.playerATB + pRate);
      state.enemyATB = Math.min(100, state.enemyATB + eRate);

      callbacks.onTimelineTick(state);

      if (state.playerATB >= 100) {
        handlePlayerReady();
      } else if (state.enemyATB >= 100) {
        handleEnemyTurn();
      }
    }, 50);
  }

  function handlePlayerReady() {
    const player = state.playerParty[state.playerIdx];
    state.isPaused = true;

    if (player.isBroken) {
      player.isBroken = false;
      player.currentShield = player.maxShield;
      state.playerATB = 0;
      callbacks.onLog(`${player.name}의 BREAK 상태가 해제되고 실드가 복구되었다!`);
      callbacks.onStateChange(state);
      setTimeout(() => { state.isPaused = false; }, 900);
      return;
    }

    state.isPlayerTurn = true;
    callbacks.onPlayerTurnReady(state);
  }

  function executePlayerMove(moveId) {
    if (!state.isPlayerTurn || state.gameOver) return;
    const move = MOVES_DB[moveId];
    const player = state.playerParty[state.playerIdx];
    const enemy = state.enemyParty[state.enemyIdx];

    state.isPlayerTurn = false;
    performAttack(player, enemy, move, true);
  }

  function handleEnemyTurn() {
    const enemy = state.enemyParty[state.enemyIdx];
    const player = state.playerParty[state.playerIdx];
    state.isPaused = true;

    if (enemy.isBroken) {
      enemy.isBroken = false;
      enemy.currentShield = enemy.maxShield;
      state.enemyATB = 0;
      callbacks.onLog(`적 ${enemy.name}이(가) BREAK에서 회복하며 실드를 재생성했다!`);
      callbacks.onStateChange(state);
      setTimeout(() => { state.isPaused = false; }, 900);
      return;
    }

    // AI: 약점 기술이 있으면 70% 확률로 우선 선택하여 전략성 강화
    const movePool = enemy.moves.map(mid => MOVES_DB[mid]).filter(Boolean);
    const superMoves = movePool.filter(m => getEffectiveness(m.type, player.types) > 1.0);
    let chosenMove;
    if (superMoves.length > 0 && Math.random() < 0.7) {
      chosenMove = superMoves[Math.floor(Math.random() * superMoves.length)];
    } else {
      chosenMove = movePool[Math.floor(Math.random() * movePool.length)];
    }

    performAttack(enemy, player, chosenMove, false);
  }

  function performAttack(attacker, defender, move, isPlayerAttacker) {
    const mult = getEffectiveness(move.type, defender.types);
    const isBreakBonus = defender.isBroken ? 1.5 : 1.0;

    callbacks.onAttackVisual({
      phase: "lunge",
      isPlayerAttacker
    });

    setTimeout(() => {
      let rawDmg = ((move.power * (attacker.stats.atk / defender.stats.def)) * 0.45 + 10) * mult * isBreakBonus;
      let finalDmg = mult === 0 ? 0 : Math.max(1, Math.round(rawDmg));
      defender.currentHp = Math.max(0, defender.currentHp - finalDmg);

      let triggeredBreak = false;
      if (mult > 1.0 && !defender.isBroken && finalDmg > 0) {
        let shieldDmg = move.breakPower;
        (move.effects || []).forEach(eff => {
          if (eff.type === "BONUS_SHIELD_DMG") shieldDmg += eff.val;
        });
        defender.currentShield = Math.max(0, defender.currentShield - shieldDmg);
        if (defender.currentShield === 0) {
          defender.isBroken = true;
          triggeredBreak = true;
          if (isPlayerAttacker) state.enemyATB = 0;
          else state.playerATB = 0;
        }
      }

      // 부가 효과 파이프라인 실행
      (move.effects || []).forEach(eff => {
        if (eff.type === "ATB_PUSHBACK" && finalDmg > 0) {
          if (isPlayerAttacker) state.enemyATB = Math.max(0, state.enemyATB - eff.val);
          else state.playerATB = Math.max(0, state.playerATB - eff.val);
        }
        if (eff.type === "SELF_ATB_BOOST") {
          if (isPlayerAttacker) state.playerATB = Math.min(100, state.playerATB + eff.val);
        }
      });

      callbacks.onAttackVisual({
        phase: "hit",
        isPlayerAttacker,
        finalDmg,
        mult,
        triggeredBreak
      });

      let effMsg = mult > 1 ? " 효과가 굉장했다!" : (mult < 1 && mult > 0 ? " 효과가 별로인 듯하다..." : (mult === 0 ? " 효과가 없는 것 같다..." : ""));
      let breakMsg = triggeredBreak ? " [💥 BREAK! 행동 캔슬 & 1턴 기절]" : "";
      callbacks.onLog(`${attacker.name}의 ${move.name}!${effMsg}${breakMsg}`);

      if (isPlayerAttacker) {
        state.playerATB = triggeredBreak ? 35 : 0;
      } else {
        state.enemyATB = triggeredBreak ? 35 : 0;
      }

      callbacks.onStateChange(state);

      if (defender.currentHp === 0) {
        handleFaint(!isPlayerAttacker);
      } else {
        setTimeout(() => {
          state.isPaused = false;
          callbacks.onStateChange(state);
        }, 850);
      }
    }, 220);
  }

  function switchPlayerPokemon(idx) {
    if (state.gameOver || idx === state.playerIdx) return;
    const target = state.playerParty[idx];
    if (target.currentHp <= 0) return;

    if (!state.isPlayerTurn && state.playerATB < 50) {
      callbacks.onLog("긴급 태그 교체에는 타임라인 게이지 50% 이상이 필요합니다!");
      return;
    }

    state.playerIdx = idx;
    if (state.isPlayerTurn) {
      state.isPlayerTurn = false;
      state.playerATB = 40;
    } else {
      state.playerATB = Math.max(0, state.playerATB - 50);
    }

    callbacks.onLog(`가랏! ${target.name}! (태그 교체 완료)`);
    state.isPaused = false;
    callbacks.onStateChange(state);
  }

  function handleFaint(isPlayerFainted) {
    if (isPlayerFainted) {
      const nextIdx = state.playerParty.findIndex(p => p.currentHp > 0);
      if (nextIdx === -1) {
        endGame(false);
        return;
      }
      state.playerIdx = nextIdx;
      state.playerATB = 30;
      callbacks.onLog(`포켓몬이 쓰러졌다! 다음 주자 ${state.playerParty[nextIdx].name} 출전!`);
      callbacks.onStateChange(state);
      setTimeout(() => { state.isPaused = false; }, 1000);
    } else {
      const nextIdx = state.enemyParty.findIndex(p => p.currentHp > 0);
      if (nextIdx === -1) {
        endGame(true);
        return;
      }
      state.enemyIdx = nextIdx;
      state.enemyATB = 20;
      const remainCount = state.enemyParty.filter(p => p.currentHp > 0).length;
      callbacks.onLog(`상대의 다음 주자 ${state.enemyParty[nextIdx].name} 등장! (남은 적: ${remainCount}마리)`);
      callbacks.onStateChange(state);
      setTimeout(() => { state.isPaused = false; }, 1000);
    }
  }

  function endGame(isWin) {
    state.gameOver = true;
    clearInterval(state.loopId);
    callbacks.onGameOver(isWin);
  }

  function injectCustomPokemon(newPokeData, slotIdx = 1) {
    if (!POKEMON_DB.some(p => p.id === newPokeData.id)) {
      POKEMON_DB.push(newPokeData);
    }
    state.playerParty[slotIdx] = createCombatant(newPokeData);
    callbacks.onLog(`확장 테스트: ${newPokeData.name} 데이터가 엔진에 주입되어 파티에 합류했습니다!`);
    callbacks.onStateChange(state);
  }

  return {
    bindCallbacks,
    initBattle,
    executePlayerMove,
    switchPlayerPokemon,
    getEffectiveness,
    injectCustomPokemon,
    getState: () => state
  };
})();
