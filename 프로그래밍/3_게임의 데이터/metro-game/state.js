// 상태와 갱신: 바뀌는 값은 모두 state 안에 있고, 값을 바꾸는 함수는 이 파일에만 있다
const RULE = {
  unit: 100,        // 그림의 손님 1 = 실제 100명
  cap: 20,          // 승강장에 설 수 있는 손님
  take: 14,         // 열차 한 대가 태우는 손님
  every: 1.4,       // 열차가 한 대 생기는 시간(초)
  maxTrains: 3,     // 모아 둘 수 있는 열차
  hourSeconds: 4,   // 게임의 한 시간(초)
  hours: 20,        // 05시부터 24시까지
  step: 1 / 60,     // 한 번 갱신할 때 흐르는 시간(초)
  goal: 20,         // 놓친 손님이 이 값 이하면 성공
};

function newState(dayKey) {
  return {
    day: GAME_DATA.days[dayKey],
    time: 0,
    left: 0,                                   // 아직 갱신에 쓰지 않은 시간
    waiting: GAME_DATA.stops.map(() => 0),
    sentAt: GAME_DATA.stops.map(() => -9),
    trains: RULE.maxTrains,
    charge: 0,
    lost: 0,
    over: false,
  };
}

function hourIndex(state) {
  return Math.min(RULE.hours - 1, Math.floor(state.time / RULE.hourSeconds));
}

// 한 걸음(1/60초): 손님이 쌓이고, 열차가 생기고, 시계가 간다
function tick(state) {
  const hour = hourIndex(state);
  for (let i = 0; i < state.waiting.length; i += 1) {
    const perSecond = state.day.on[i][hour] / RULE.unit / RULE.hourSeconds;
    state.waiting[i] += perSecond * RULE.step;
    if (state.waiting[i] > RULE.cap) {
      state.lost += state.waiting[i] - RULE.cap;
      state.waiting[i] = RULE.cap;
    }
  }
  state.charge += RULE.step;
  if (state.charge >= RULE.every) {
    state.charge = 0;
    if (state.trains < RULE.maxTrains) state.trains += 1;
  }
  state.time += RULE.step;
  if (state.time >= RULE.hourSeconds * RULE.hours - 1e-9) state.over = true;
}

// 화면이 1초에 몇 번 그려지든, 지난 시간만큼만 걸음을 옮긴다
function update(state, seconds) {
  state.left += seconds;
  while (state.left >= RULE.step - 1e-9 && !state.over) {
    state.left -= RULE.step;
    tick(state);
  }
}

function sendTrain(state, i) {
  if (state.over || state.trains <= 0) return;
  state.waiting[i] -= Math.min(RULE.take, state.waiting[i]);
  state.trains -= 1;
  state.sentAt[i] = state.time;
}
