(() => {
const $ = i => document.getElementById(i), all = (s, r = document) => [...r.querySelectorAll(s)];
/* motion: small effects play for everyone; big ones respect the device; the footer button stops all of it */
const less = matchMedia('(prefers-reduced-motion:reduce)').matches; let calm = false;
try { calm = localStorage.getItem('u2me-still') === '1'; } catch {}
const ease = () => calm || less ? 'auto' : 'smooth';
const still = on => { calm = on; document.documentElement.toggleAttribute('data-still', on); $('motion').textContent = on ? 'Play animations' : 'Pause animations'; };
still(calm); $('motion').onclick = () => { still(!calm); try { localStorage.setItem('u2me-still', calm ? '1' : '0'); } catch {} };

/* light and dark */
const root = document.documentElement;
const setMode = m => { root.dataset.mode = m; $('mode').setAttribute('aria-checked', m === 'dark'); document.querySelector('[name=theme-color]').content = m === 'dark' ? '#0a1420' : '#e9e216'; };
setMode(root.dataset.mode);
$('mode').onclick = () => { const m = root.dataset.mode === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('u2me-mode', m); } catch {} document.startViewTransition && !calm && !less ? document.startViewTransition(() => setMode(m)) : setMode(m); };

/* phone menu */
const menu = on => { $('nav').classList.toggle('on', on); $('burger').setAttribute('aria-expanded', on); $('burger').setAttribute('aria-label', on ? 'Close menu' : 'Menu'); head.classList.toggle('open', on); document.body.style.overflow = on ? 'hidden' : ''; };
$('burger').onclick = () => menu($('burger').getAttribute('aria-expanded') !== 'true');
$('nav').onclick = e => { if (e.target.closest('a')) menu(false); };
matchMedia('(min-width:1001px)').addEventListener('change', () => menu(false));
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });

/* smooth buttons: the colour starts where the pointer enters */
addEventListener('pointerover', e => { const b = e.target.closest?.('.btn'); if (!b || b.contains(e.relatedTarget)) return; const r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--yy', e.clientY - r.top + 'px'); });
const head = document.querySelector('header'); addEventListener('scroll', () => head.classList.toggle('up', scrollY > 30), { passive: true });

/* swipe the dating problems away */
const deck = $('deck'), hand = all('li:not(.end)', deck); let gone = 0;
const cardsLeft = [...hand]; [...hand].reverse().forEach(li => deck.append(li)); // first problem sits on top
const deal = () => { cardsLeft.forEach((li, i) => { li.classList.toggle('gone', i < gone); li.style.setProperty('--i', Math.max(0, i - gone)); if (i >= gone) { li.style.transform = ''; li.style.setProperty('--n', 0); } li.setAttribute('aria-hidden', i !== gone); }); deck.querySelector('.end').style.setProperty('--i', 4 - gone); deck.querySelector('.end').inert = gone < 4; $('dn').textContent = gone < 4 ? `${gone + 1} of 4` : ''; $('nope').hidden = gone > 3; $('again').hidden = gone < 4; };
const toss = d => { const li = cardsLeft[gone]; if (!li) return; li.style.setProperty('--n', 1); li.style.transform = `translateX(${d * 130}%) rotate(${d * 24}deg)`; gone++; const t = li.style.transform; deal(); li.style.transform = t; };
$('nope').onclick = () => toss(-1); $('again').onclick = () => { gone = 0; deal(); $('nope').focus({ preventScroll: true }); };
let dx = null, dragged = 0;
deck.addEventListener('pointerdown', e => { const li = e.target.closest('li'); if (li !== cardsLeft[gone]) return; dx = e.clientX; dragged = 0; li.setPointerCapture(e.pointerId); li.classList.add('hold'); });
deck.addEventListener('pointermove', e => { if (dx === null) return; dragged = e.clientX - dx; cardsLeft[gone].style.transform = `translateX(${dragged}px) rotate(${dragged / 14}deg)`; cardsLeft[gone].style.setProperty('--n', Math.min(1, Math.abs(dragged) / 90)); });
const drop = e => { if (dx === null) return; dx = null; const li = cardsLeft[gone]; li.classList.remove('hold'); if (e.type === 'pointerup' && Math.abs(dragged) > 80) toss(Math.sign(dragged)); else { li.style.transform = ''; li.style.setProperty('--n', 0); } };
deck.addEventListener('pointerup', drop); deck.addEventListener('pointercancel', drop); deal();

/* photo text shows on hover; on touch screens a tap opens and closes it */
if (matchMedia('(hover:none)').matches) for (const li of all('#why li')) li.onclick = () => all('#why li').forEach(x => x.classList.toggle('on', x === li && !x.classList.contains('on')));

/* size finder: drag the wrist, the right wristband springs on */
const S = { S: ['Small', 16, 'Petite fit. Perfect for slim wrists.'], M: ['Medium', 18, 'Our most popular fit, made for most wrists.'], L: ['Large', 21, 'A relaxed, comfortable fit for larger wrists.'] }, K = ['S', 'M', 'L'];
let size = '', cart = {};
const radios = (id, name) => $(id).insertAdjacentHTML('beforeend', K.map(k => `<label><input type="radio" name="${name}" value="${k}">${S[k][0]}<span>${S[k][1] * 10}mm</span></label>`).join(''));
radios('bs0', 'b0'); radios('bs1', 'b1');
const PX = 10.4, HEART = 'M0 9C-3-1-17 0-17 11c0 9 11 15 17 21 6-6 17-12 17-21C17 0 3-1 0 9z';
$('ghost').innerHTML = K.map(k => `<circle cx="300" cy="300" r="${S[k][1] * PX + 24}"/>`).join('');
const ring = { r: 210, v: 0, a: 0, w: 0 }, disc = { r: 160, v: 0 }; let want = 17, busy = false, matchT;
const paint = () => {
  $('disc').setAttribute('r', Math.max(20, disc.r)); $('knob').setAttribute('transform', `translate(${300 + disc.r} 300)`);
  for (const [i, o] of [['r1', 0], ['r2', 20], ['r3', -20.5]]) $(i).setAttribute('r', Math.max(10, ring.r + o));
  $('ring').setAttribute('transform', `rotate(${ring.a} 300 300)`); $('rl').setAttribute('x', 257); $('rl').setAttribute('y', 300 + ring.r - 21);
};
const step1 = () => {
  const tr = S[size][1] * PX + 24, td = want * PX - 4;
  if (calm) { ring.r = tr; disc.r = td; ring.a = 0; busy = false; return paint(); }
  ring.v = (ring.v + (tr - ring.r) * .16) * .78; ring.r += ring.v; disc.v = (disc.v + (td - disc.r) * .3) * .6; disc.r += disc.v; ring.w = (ring.w - ring.a * .06) * .88; ring.a += ring.w; paint();
  if (Math.abs(ring.v) + Math.abs(disc.v) + Math.abs(ring.w) + Math.abs(tr - ring.r) + Math.abs(td - disc.r) + Math.abs(ring.a) > .08) requestAnimationFrame(step1); else busy = false;
};
const go1 = () => { if (!busy) { busy = true; requestAnimationFrame(step1); } };
const burst = () => { $('res').classList.remove('hit'); void $('res').offsetWidth; $('res').classList.add('hit'); if (calm) return; $('beat').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' }); $('pop').innerHTML = Array.from({ length: 18 }, () => `<path d="${HEART}"/>`).join(''); const R = S[size][1] * PX + 20; [...$('pop').children].forEach((p, i) => { const a = i / 18 * 6.283 + Math.random() * .3, f = R + 60 + Math.random() * 90, s = .5 + Math.random() * .8, at = (d, z, t) => `translate(${300 + Math.cos(a) * d}px,${300 + Math.sin(a) * d}px) scale(${z}) rotate(${t}deg)`; p.animate([{ transform: at(R, 0, 0), opacity: 1 }, { transform: at(f, s, 20), opacity: 1, offset: .55 }, { transform: at(f + 26, 0, 40), opacity: 0 }], { duration: 850 + Math.random() * 350, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' }); }); };
const pick = k => { if (k !== size) { if (size) ring.w += K.indexOf(k) > K.indexOf(size) ? 9 : -9; size = k; } $('rn').textContent = S[k][0]; $('fit').textContent = S[k][2]; $('add').firstElementChild.textContent = `Add ${S[k][0]} to Cart`; for (const c of all('.card')) c.classList.toggle('my', c.id === 'card' + k); go1(); };
const setWrist = (v, user) => { v = Math.max(13, Math.min(21, Math.round(v * 2) / 2)); if (user && v !== want) ring.w += (v - want) * 1.6; want = v; $('wrist').value = v; $('wrist').setAttribute('aria-valuetext', v + ' centimetres'); $('num').textContent = v; pick(K.find(k => S[k][1] >= v)); if (user) { $('hint').classList.add('off'); clearTimeout(matchT); matchT = setTimeout(() => { burst(); const c = $('card' + size), row = $('crow'); if (row.scrollWidth > row.clientWidth + 9) row.scrollLeft = c.offsetLeft - (row.clientWidth - c.offsetWidth) / 2 - row.offsetLeft; }, 330); } };
const slide = () => setWrist(+$('wrist').value);
$('wrist').oninput = () => setWrist(+$('wrist').value, true);
const toy = $('toy'); let grip = null;
const cmAt = e => { const r = toy.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 600 - 300, y = (e.clientY - r.top) / r.height * 600 - 300; return (Math.hypot(x, y) + 4) / PX; };
toy.addEventListener('pointerdown', e => { const k = e.target.closest('#knob'), w = e.target.closest('#wristG'); if (!k && !(w && e.pointerType === 'mouse')) return; e.preventDefault(); grip = want - cmAt(e); toy.setPointerCapture(e.pointerId); });
toy.addEventListener('pointermove', e => { if (grip !== null) setWrist(cmAt(e) + grip, true); });
toy.addEventListener('pointerup', () => grip = null); toy.addEventListener('pointercancel', () => grip = null);

/* wristband cards tilt towards the pointer */
if (matchMedia('(hover:hover)').matches) for (const c of all('.card')) { c.onpointermove = e => { if (calm) return; const r = c.getBoundingClientRect(); c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 9 + 'deg'); c.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -7 + 'deg'); }; c.onpointerleave = () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); }; }

/* cart. PREVIEW: checkout and the contact form are not connected yet. */
const R = n => 'R ' + n.toFixed(2);
const draw = () => {
  const ks = Object.keys(cart), n = ks.reduce((a, k) => a + cart[k], 0); let t = 0;
  $('count').textContent = n; $('count').hidden = !n; $('cartBtn').setAttribute('aria-label', n ? `Cart, ${n} item${n > 1 ? 's' : ''}` : 'Cart, empty');
  $('items').innerHTML = ks.map(k => { const b = k.length > 1, p = (b ? 350 : 230) * cart[k]; t += p; return `<div class="it"><img src="img/${b ? 'buddy' : 'band'}.webp" alt=""><div><b>${b ? 'Buddy Pack' : S[k][0] + ' Wristband'}</b><small>${b ? [...k].map(c => S[c][0]).join(' + ') : S[k][1] * 10 + 'mm'}</small><div class="q"><button type="button" data-k="${k}" data-d="-1" aria-label="Remove one">−</button><span>${cart[k]}</span><button type="button" data-k="${k}" data-d="1" aria-label="Add one">+</button></div></div><b>${R(p)}</b></div>`; }).join('') || '<p style="padding:28px 0">Your cart is empty. Find your size and add a wristband.</p>';
  $('foot').hidden = !n; $('sum').textContent = R(t);
};
const add = k => { cart[k] = (cart[k] || 0) + 1; $('omsg').textContent = ''; draw(); $('cart').showModal(); };
$('add').onclick = () => add(size); for (const b of all('[data-add]')) b.onclick = () => add(b.dataset.add); $('cartBtn').onclick = () => { menu(false); $('cart').showModal(); };
$('addBuddy').onclick = () => { const v = ['b0', 'b1'].map(n => document.querySelector(`[name=${n}]:checked`)?.value); if (v.includes(undefined)) { $('buddyErr').textContent = 'Please select both sizes.'; return; } add(v.sort((a, b) => K.indexOf(a) - K.indexOf(b)).join('')); };
for (const i of ['bs0', 'bs1']) $(i).onchange = () => $('buddyErr').textContent = '';
$('items').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const { k, d } = b.dataset; cart[k] += +d; if (cart[k] < 1) delete cart[k]; draw(); ($('items').querySelector(`[data-k="${k}"][data-d="${d}"]`) || $('cart').querySelector('[data-x]')).focus(); };
$('out').onclick = () => { if (!$('locker').value.trim()) { $('omsg').textContent = 'Please add your nearest Pudo locker.'; $('locker').focus(); } else $('omsg').textContent = 'Preview only. The live store goes to the Shopify checkout from here.'; };
$('form').onsubmit = e => { e.preventDefault(); e.target.reset(); $('sent').textContent = 'Preview only, so nothing was sent.'; };
$('termsBtn').onclick = () => $('terms').showModal();
for (const d of all('dialog')) d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) d.close(); });

/* gallery: swipe, drag, arrows, slider, or show all */
const film = $('film'), pics = all('li', film), N = pics.length, gal = $('gallery-section');
const max = () => film.scrollWidth - film.clientWidth, pad = () => parseFloat(getComputedStyle(film).scrollPaddingLeft) || 0;
const at = i => innerWidth <= 760 ? pics[i].offsetLeft - (film.clientWidth - pics[i].offsetWidth) / 2 : pics[i].offsetLeft - pad();
const base = () => pics[0].offsetLeft - pad();
let cur = 0, scrubbing = false, tick;
const goal = i => Math.max(0, Math.min(max(), innerWidth <= 760 ? at(i) - film.offsetLeft : at(i) - base()));
const sync = () => { const x = film.scrollLeft; if (x >= max() - 2) cur = N - 1; else { let m = 1e9; pics.forEach((_, i) => { const d = Math.abs(goal(i) - x); if (d < m - 1) { m = d; cur = i; } }); } $('gn').textContent = `${cur + 1} of ${N}`; if (!scrubbing) $('scrub').value = x / max() * 1000; $('scrub').setAttribute('aria-valuetext', `Photo ${cur + 1} of ${N}`); $('prev').disabled = false; };
film.addEventListener('scroll', () => { cancelAnimationFrame(tick); tick = requestAnimationFrame(sync); }, { passive: true });
const step = d => { let i = cur + d; if (d > 0 && film.scrollLeft >= max() - 2) i = 0; if (i < 0) i = N - 1; film.scrollTo({ left: goal(i), behavior: ease() }); };
$('prev').onclick = () => step(-1); $('next').onclick = () => step(1);
film.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && !gal.classList.contains('all')) { e.preventDefault(); step(d); } };
$('scrub').oninput = e => { scrubbing = true; film.style.scrollSnapType = 'none'; film.scrollLeft = e.target.value / 1000 * max(); };
$('scrub').onchange = () => { scrubbing = false; film.style.scrollSnapType = ''; };
let px = null, sx = 0, vx = 0, moved = false;
film.addEventListener('pointerdown', e => { moved = false; if (e.pointerType !== 'mouse' || e.button || gal.classList.contains('all')) return; px = e.clientX; sx = film.scrollLeft; vx = 0; });
addEventListener('pointermove', e => { if (px === null) return; const d = e.clientX - px; if (Math.abs(d) > 5) { moved = true; film.classList.add('drag'); } vx = vx * .6 + e.movementX * .4; film.scrollLeft = sx - d; });
addEventListener('pointerup', () => { if (px === null) return; px = null; if (!moved) return; let v = vx; const glide = () => { film.scrollLeft -= v; v *= .94; if (Math.abs(v) > .6 && px === null) requestAnimationFrame(glide); else if (px === null) film.classList.remove('drag'); }; calm ? film.classList.remove('drag') : glide(); setTimeout(() => moved = false, 0); });
$('view').onclick = () => { const on = gal.classList.toggle('all'); $('view').firstElementChild.textContent = on ? 'Show as slider' : 'Show all photos'; $('view').setAttribute('aria-pressed', on); if (!on) { film.scrollLeft = 0; sync(); } };

/* full-screen photos */
const reel = $('reel'); let bi = 0;
const count = () => { bi = Math.round(reel.scrollLeft / reel.clientWidth); $('bc').textContent = `${bi + 1} of ${N}`; };
const open = i => { if (!reel.children.length) reel.innerHTML = pics.map(p => { const m = p.querySelector('img'); return `<img src="${m.getAttribute('src')}" alt="${m.alt}" loading="lazy">`; }).join(''); $('box').showModal(); reel.scrollLeft = i * reel.clientWidth; count(); reel.focus(); };
pics.forEach((p, i) => p.firstElementChild.addEventListener('click', e => { if (moved) return e.preventDefault(); open(i); }));
reel.addEventListener('scroll', () => requestAnimationFrame(count), { passive: true });
const flip = d => reel.scrollTo({ left: ((bi + d + N) % N) * reel.clientWidth, behavior: ease() });
$('bp').onclick = () => flip(-1); $('bn').onclick = () => flip(1);
$('box').onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); flip(d); } };
$('box').addEventListener('close', () => { if (!gal.classList.contains('all')) film.scrollTo({ left: goal(bi), behavior: 'auto' }); pics[bi].firstElementChild.focus({ preventScroll: true }); });
addEventListener('resize', sync);

/* phone buy bar: shows after the first screen, hides around the shop and at the end */
if ('IntersectionObserver' in window) { const seen = new Set(), io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); $('bar').classList.toggle('on', !seen.size); }); for (const s of ['home', 'shop', 'wristbands', 'shop-buddy', 'contact']) io.observe($(s)); io.observe(document.querySelector('footer')); }

const F = ['wrist', 'locker', 'name', 'email', 'tel', 'msg'], hot = window.claude?.hot;
const start = d => { for (const f of F) if (d?.f?.[f] != null) $(f).value = d.f[f]; cart = d?.cart || {}; slide(); draw(); sync(); };
start(hot?.data); hot?.ready?.(start); hot?.snapshot?.(() => ({ cart, size, f: Object.fromEntries(F.map(f => [f, $(f).value])) }));
})();
