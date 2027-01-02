// 반복과 입력: 시간을 재서 update에, 누른 승강장을 sendTrain에 넘긴다
const canvas = document.getElementById('screen');
const ctx = canvas.getContext('2d');
const result = document.getElementById('result');
let dayKey = 'work';
let state = newState(dayKey);
let playing = false;
let before = 0;

function start(key) {
  dayKey = key;
  state = newState(dayKey);
  playing = true;
  result.textContent = `${state.day.title} 운행 중`;
  for (const button of document.querySelectorAll('#days button')) {
    button.classList.toggle('on', button.dataset.day === dayKey);
  }
}

function finish() {
  playing = false;
  const success = state.lost <= RULE.goal;
  result.textContent = `${state.day.title} 끝. 놓친 손님 ${people(state.lost)}, ${success ? '성공!' : '다시 해 보세요.'}`;
}

// 데이터에 있는 날만큼 단추가 생긴다
for (const [key, day] of Object.entries(GAME_DATA.days)) {
  const button = document.createElement('button');
  button.textContent = day.title;
  button.dataset.day = key;
  button.addEventListener('click', () => { start(key); button.blur(); });
  document.getElementById('days').append(button);
}

canvas.addEventListener('pointerdown', (event) => {
  const box = canvas.getBoundingClientRect();
  const i = Math.floor((event.clientX - box.left) / (box.width / GAME_DATA.stops.length));
  if (playing) sendTrain(state, Math.min(i, GAME_DATA.stops.length - 1));
});

window.addEventListener('keydown', (event) => {
  const i = Number(event.key) - 1;
  if (playing && i >= 0 && i < GAME_DATA.stops.length) sendTrain(state, i);
});

function frame(now) {
  const seconds = Math.min(0.1, (now - before) / 1000);   // 탭을 떠났다 와도 한꺼번에 흐르지 않게
  before = now;
  if (playing) {
    update(state, seconds);
    if (state.over) finish();
  }
  render(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
