// Shared helpers for the arcade pages
const Arcade = (() => {
  const COLORS = ['#2442d6', '#ff4d3d', '#13a36b', '#f08a1c', '#8a3ffc', '#14161f', '#e0336f', '#0f8fb8'];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safePath = p => /^(games|covers|clips)\/[\w.-]+$/.test(p || '') ? p : '';
  const isVideo = p => /\.(webm|mp4)$/i.test(p || '');
  const colorOf = g => COLORS.includes(g.color) ? g.color : COLORS[0];
  const letter = g => esc((g.title || '?').trim().charAt(0).toUpperCase());

  // Inner HTML for a .media box: clip video > gif/cover image > coloured tile
  function media(g, prefix = '') {
    const clip = safePath(g.clip), cover = safePath(g.cover);
    if (clip && isVideo(clip)) return `<video src="${prefix + esc(clip)}" muted loop playsinline preload="metadata"${cover ? ` poster="${prefix + esc(cover)}"` : ''}></video>`;
    if (clip) return `<img src="${prefix + esc(clip)}" alt="" loading="lazy">`;
    if (cover) return `<img src="${prefix + esc(cover)}" alt="" loading="lazy">`;
    return `<div class="tile" style="background-color:${colorOf(g)}">${letter(g)}</div>`;
  }

  // Autoplay clips while on screen; tiles get a live mini-preview on hover
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
    for (const e of es) { const v = e.target; if (e.isIntersecting && !reduce) v.play().catch(() => {}); else v.pause(); }
  }, { threshold: .35 }) : null;

  function wire(root, prefix = '') {
    for (const box of root.querySelectorAll('.media')) {
      const v = box.querySelector('video');
      if (v) {
        io?.observe(v);
        if (reduce) { box.addEventListener('mouseenter', () => v.play().catch(() => {})); box.addEventListener('mouseleave', () => v.pause()); }
        continue;
      }
      const file = safePath(box.dataset.file);
      if (!file || !box.querySelector('.tile') || !matchMedia('(hover: hover)').matches) continue;
      let t;
      box.addEventListener('mouseenter', () => {
        t = setTimeout(() => {
          const f = document.createElement('iframe');
          f.className = 'live'; f.src = prefix + file; f.tabIndex = -1; f.setAttribute('sandbox', 'allow-scripts'); f.setAttribute('aria-hidden', 'true');
          f.style.transform = `scale(${box.clientWidth / 800})`;
          box.appendChild(f);
        }, 350);
      });
      box.addEventListener('mouseleave', () => { clearTimeout(t); box.querySelector('.live')?.remove(); });
    }
  }

  const load = () => fetch('games.json', { cache: 'no-cache' }).then(r => r.json())
    .then(d => (Array.isArray(d) ? d : []).filter(g => g && g.title && safePath(g.file)).sort((a, b) => (b.added || 0) - (a.added || 0)));

  return { COLORS, esc, safePath, isVideo, colorOf, letter, media, wire, load };
})();
