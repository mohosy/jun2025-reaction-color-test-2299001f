var startBtn = document.getElementById('start');
var box = document.getElementById('box');
var statusEl = document.getElementById('status');
var bestEl = document.getElementById('best');

var state = 'idle';
var timer = null;
var startedAt = 0;
var best = parseInt(localStorage.getItem('reaction-best-ms') || '', 10);
if (isNaN(best)) best = null;

showBest();

startBtn.onclick = function () {
  if (timer) clearTimeout(timer);

  state = 'waiting';
  box.style.background = '#dc2626';
  box.textContent = 'wait for green...';
  statusEl.textContent = 'Get ready...';

  var waitMs = 1000 + Math.floor(Math.random() * 3000);
  timer = setTimeout(function () {
    state = 'ready';
    startedAt = Date.now();
    box.style.background = '#16a34a';
    box.textContent = 'CLICK!';
    statusEl.textContent = 'Now!';
    timer = null;
  }, waitMs);
};

box.onclick = function () {
  if (state === 'waiting') {
    if (timer) clearTimeout(timer);
    timer = null;
    state = 'idle';
    box.style.background = '#dc2626';
    box.textContent = 'too early';
    statusEl.textContent = 'False start. Press start again.';
    return;
  }

  if (state === 'ready') {
    var ms = Date.now() - startedAt;
    state = 'idle';
    box.style.background = '#2563eb';
    box.textContent = ms + ' ms';
    statusEl.textContent = 'Reaction saved.';

    if (best === null || ms < best) {
      best = ms;
      localStorage.setItem('reaction-best-ms', String(best));
      statusEl.textContent = 'New best!';
      showBest();
    }
    return;
  }

  statusEl.textContent = 'Press start first.';
};

function showBest() {
  bestEl.textContent = best === null ? '--' : String(best);
}
