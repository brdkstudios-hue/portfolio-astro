(function () {
  const pl = document.getElementById('preloader');
  if (!pl) return;
  const num = document.getElementById('plNum'), ring = document.getElementById('plRing');
  const MIN = 450, C = 326.73, t0 = performance.now();
  let loaded = document.readyState === 'complete', shown = 0, finished = false;
  if (!loaded) addEventListener('load', () => { loaded = true; });
  document.body.style.overflow = 'hidden';
  function finish() {
    finished = true;
    pl.classList.add('ready');
    setTimeout(() => {
      pl.classList.add('done');
      document.body.style.overflow = '';
      setTimeout(() => pl.classList.add('gone'), 400);
    }, 100);
  }
  function tick(now) {
    let target = Math.min((now - t0) / MIN, 1) * 100;
    if (!loaded) target = Math.min(target, 90);
    shown += (target - shown) * 0.3;
    if (target >= 100 && shown > 99.4) shown = 100;
    num.textContent = Math.round(shown);
    ring.style.strokeDashoffset = (C * (1 - shown / 100)).toFixed(1);
    if (shown >= 100 && !finished) return finish();
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
