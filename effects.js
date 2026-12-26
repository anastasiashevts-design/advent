// Lightweight canvas snow; no dependencies, no audio, and no animation for reduced motion.
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const surfaces = ['winter-snow','dialog-snow'].map(id => {
    const canvas = document.getElementById(id);
    return { canvas, context: canvas?.getContext('2d'), flakes: [], width: 0, height: 0 };
  }).filter(surface => surface.context);
  const dialog = document.getElementById('surprise');
  let frame = 0, previous = 0;
  const rand = (min, max) => min + Math.random() * (max - min);
  function seed(surface, flake, fromTop = false) {
    Object.assign(flake, {
      x: rand(0, surface.width),
      y: fromTop ? -8 : rand(0, surface.height),
      r: rand(.65, 2.4),
      speed: rand(9, 39),
      wind: rand(-5, 9),
      phase: rand(0, Math.PI * 2),
      alpha: rand(.12,.58),
      twinkle: rand(.45,1.2),
    });
  }
  function size() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.6);
    for (const surface of surfaces) {
      // The dialog is hidden until opened; size to viewport in advance.
      const width = window.innerWidth, height = window.innerHeight;
      surface.width = width; surface.height = height;
      surface.canvas.width = Math.round(width * ratio);
      surface.canvas.height = Math.round(height * ratio);
      surface.context.setTransform(ratio,0,0,ratio,0,0);
      const count = Math.min(64, Math.max(19, Math.round(width * height / 23500)));
      surface.flakes = Array.from({length: count}, () => { const flake = {}; seed(surface, flake); return flake; });
    }
  }
  function run(now) {
    if (reduced.matches || document.hidden) { frame = 0; previous = 0; return; }
    const dt = Math.min((now - (previous || now)) / 1000, .04);
    previous = now;
    const opened = Boolean(dialog?.open);
    for (const surface of surfaces) {
      const isDialog = surface.canvas.id === 'dialog-snow';
      if (opened !== isDialog) continue;
      const ctx = surface.context;
      ctx.clearRect(0,0,surface.width,surface.height);
      for (const flake of surface.flakes) {
        flake.y += flake.speed * dt;
        flake.x += (flake.wind + Math.sin(now/1600 + flake.phase)*4) * dt;
        if (flake.y > surface.height + 8 || flake.x < -12 || flake.x > surface.width+12) seed(surface,flake,true);
        const opacity = flake.alpha * (.68 + .32*Math.sin(now/2300 * flake.twinkle + flake.phase));
        ctx.beginPath();
        ctx.arc(flake.x,flake.y,flake.r,0,Math.PI*2);
        ctx.fillStyle = `rgba(225,237,255,${Math.max(.03,opacity)})`;
        ctx.fill();
      }
    }
    frame = requestAnimationFrame(run);
  }
  function sync() {
    if (reduced.matches || document.hidden) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0; previous = 0;
      for (const surface of surfaces) surface.context.clearRect(0,0,surface.width,surface.height);
    } else if (!frame) {
      frame = requestAnimationFrame(run);
    }
  }
  size(); sync();
  window.addEventListener('resize',size,{passive:true});
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener?.('change',sync);
  const grid = document.getElementById('days');
  grid?.addEventListener('pointermove', event => {
    if (reduced.matches || !pointer.matches) return;
    const card = event.target.closest('.card');
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--light-x', ((event.clientX-bounds.left)/bounds.width*100)+'%');
    card.style.setProperty('--light-y', ((event.clientY-bounds.top)/bounds.height*100)+'%');
  }, {passive:true});
  document.getElementById('team-next')?.addEventListener('click', () => {
    if (reduced.matches) return;
    for (const id of ['team-meme','team-recommendation']) {
      document.getElementById(id)?.animate?.([{opacity: .45, transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:270,easing:'ease-out'});
    }
  });
})();
