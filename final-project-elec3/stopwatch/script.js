const timeEl = document.getElementById('time');
const startStopBtn = document.getElementById('startStop');
const resetBtn = document.getElementById('reset');


let startTime = 0;
let elapsed = 0; // ms
let timerId = null;

function format(ms) {
	const totalCs = Math.floor(ms / 10); // centiseconds
	const cs = totalCs % 100;
	const totalSec = Math.floor(totalCs / 100);
	const sec = totalSec % 60;
	const totalMin = Math.floor(totalSec / 60);
	const min = totalMin % 60;
	const hr = Math.floor(totalMin / 60);
	return `${String(hr).padStart(2, '0')}:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

function render() { timeEl.textContent = format(elapsed); }

function tick() {
	const now = performance.now();
	elapsed = now - startTime;
	render();
}

function start() {
	if (timerId) return;
	startTime = performance.now() - elapsed;
	timerId = setInterval(tick, 10);
	startStopBtn.textContent = 'Stop';
	resetBtn.disabled = true;
}

function stop() {
	if (!timerId) return;
	clearInterval(timerId);
	timerId = null;
	tick();
	startStopBtn.textContent = 'Start';
	resetBtn.disabled = false;
}

function reset() {
	stop();
	elapsed = 0;
	render();
}

startStopBtn.addEventListener('click', () => (timerId ? stop() : start()));
resetBtn.addEventListener('click', reset);

render();
