// 그리기: state를 읽기만 한다. 값을 바꾸지 않는다
const COLORS = ['#6fb7ff', '#ffb26b', '#7fe0a8', '#e79bff', '#ffd95e', '#ff8fa3'];

function people(count) {
  return (Math.round(count) * RULE.unit).toLocaleString('ko-KR') + '명';
}

function write(ctx, text, x, y, size, color, align) {
  ctx.fillStyle = color;
  ctx.font = `700 ${size}px system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
}

function drawDay(ctx, state) {
  const sums = Array.from({ length: RULE.hours }, (_, k) => state.day.on.reduce((sum, hours) => sum + hours[k], 0));
  const top = Math.max(...sums);
  sums.forEach((sum, k) => {
    const height = (sum / top) * 56;
    ctx.fillStyle = k === hourIndex(state) ? '#4ccb8f' : '#3a5a52';
    ctx.fillRect(180 + k * 20, 70 - height, 17, height);
  });
}

function drawStop(ctx, state, i) {
  const width = 760 / state.waiting.length;
  const x = i * width + 6;
  const full = state.waiting[i] >= RULE.cap - 0.05;
  ctx.fillStyle = full ? '#55252e' : '#213044';
  ctx.fillRect(x, 92, width - 12, 268);
  const count = Math.round(state.waiting[i]);
  ctx.fillStyle = full ? '#ff6b6b' : COLORS[i];
  for (let k = 0; k < count; k += 1) {
    ctx.beginPath();
    ctx.arc(x + 20 + (k % 4) * 25, 342 - Math.floor(k / 4) * 44, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  const passed = state.time - state.sentAt[i];
  if (passed < 0.4) {                       // 방금 보낸 열차가 지나간다
    ctx.fillStyle = '#e8eef6';
    ctx.fillRect(x + (passed / 0.4) * (width - 62), 300, 50, 40);
  }
  write(ctx, full ? '가득!' : `${count}/${RULE.cap}`, x + width / 2 - 6, 112, 15, full ? '#ff6b6b' : '#9fb0c4', 'center');
  write(ctx, `${i + 1} ${GAME_DATA.stops[i].name}`, x + width / 2 - 6, 384, 16, '#e8eef6', 'center');
}

function render(ctx, state) {
  ctx.clearRect(0, 0, 760, 400);
  write(ctx, String(hourIndex(state) + 5).padStart(2, '0') + '시', 14, 42, 32, '#e8eef6', 'left');
  write(ctx, '열차 ' + '■'.repeat(state.trains) + '□'.repeat(RULE.maxTrains - state.trains), 14, 74, 18, '#9fb0c4', 'left');
  drawDay(ctx, state);
  write(ctx, '놓친 손님', 746, 30, 15, '#9fb0c4', 'right');
  write(ctx, people(state.lost), 746, 60, 24, state.lost > RULE.goal ? '#ff6b6b' : '#e8eef6', 'right');
  state.waiting.forEach((_, i) => drawStop(ctx, state, i));
}
