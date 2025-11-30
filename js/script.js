const radiusEl = document.getElementById('radius');
const heightEl = document.getElementById('height');
const btn = document.getElementById('calcBtn');
const resultEl = document.getElementById('result');
const errorEl = document.getElementById('error');

function showError(msg){
  errorEl.textContent = msg;
  errorEl.style.display = 'block';
  resultEl.style.display = 'none';
}

function showResult(text){
  resultEl.textContent = text;
  resultEl.style.display = 'block';
  errorEl.style.display = 'none';
}

function calcVolume(){
  const r = parseFloat(radiusEl.value);
  const h = parseFloat(heightEl.value);

  if(!isFinite(r) || r <= 0) return showError('Некорректный радиус — введите положительное число.');
  if(!isFinite(h) || h <= 0) return showError('Некорректная высота — введите положительное число.');

  const volume = Math.PI * r * r * h;
  const formatted = volume.toLocaleString('ru-RU', {maximumFractionDigits:6});
  showResult(`Объём: ${formatted} м³`);
}

btn.addEventListener('click', calcVolume);

[radiusEl, heightEl].forEach(el => el.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') calcVolume();
}));
