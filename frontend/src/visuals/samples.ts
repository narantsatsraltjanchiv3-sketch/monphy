/**
 * Six hand-made, tested physics animations. Used as examples and as a fallback when Gemini fails.
 * Each one follows the same contract as AI animations (window.MONPHY), so the same controls work.
 * Physics uses SI units and g = 9.8 m/s².
 */
import type { Localized } from '../content/types'
import { buildAnimationDoc } from './animationDoc'

export type SampleId = 'projectile' | 'pendulum' | 'spring' | 'freefall' | 'refraction' | 'circuit'

/** Shared drawing helpers available to every sample. */
const HELPERS = String.raw`
window.L = function (mn, en) { return window.MONPHY_LANG === 'en' ? en : mn; };
window.RED = '#E11D2E'; window.INK = '#111111'; window.MUTED = '#6b6b6b'; window.BLUE = '#2563eb';
window.txt = function (ctx, s, x, y, o) {
  o = o || {}; ctx.fillStyle = o.color || INK; ctx.font = (o.bold ? '600 ' : '') + (o.size || 14) + 'px system-ui, sans-serif';
  ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic'; ctx.fillText(s, x, y);
};
window.arrow = function (ctx, x1, y1, x2, y2, color, w) {
  var a = Math.atan2(y2 - y1, x2 - x1), h = 9; ctx.strokeStyle = ctx.fillStyle = color || RED; ctx.lineWidth = w || 2.5;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  if (Math.hypot(x2 - x1, y2 - y1) < 3) return;
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45));
  ctx.lineTo(x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill();
};
window.fmt = function (v, d) { var s = v.toFixed(d === undefined ? 1 : d); return window.MONPHY_LANG === 'en' ? s : s.replace('.', ','); };
window.U = function (en) { if (window.MONPHY_LANG === 'en') return en; return { 'm': 'м', 's': 'с', 'm/s': 'м/с', 'N': 'Н', 'V': 'В', 'A': 'А', 'Ω': 'Ом', 'kg': 'кг', 'N/m': 'Н/м' }[en] || en; };
window.dash = function (ctx, x1, y1, x2, y2, color) { ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = color || '#bbb'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); };
`

/** Canvas loop + window.MONPHY implementation shared by all samples. */
const RUNTIME = String.raw`
(function () {
  var c = document.getElementById('c'), ctx = c.getContext('2d'), W = 0, H = 0, DPR = Math.min(2, window.devicePixelRatio || 1);
  function resize() { W = innerWidth; H = innerHeight; c.width = W * DPR; c.height = H * DPR; c.style.width = W + 'px'; c.style.height = H + 'px'; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  addEventListener('resize', resize); resize();
  var S = window.SIM, p = {}; S.params.forEach(function (q) { p[q.name] = q.value; });
  var state = S.init(p), playing = true, last = performance.now();
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (playing) state = S.step(state, dt, p) || state;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    S.draw(ctx, state, p, W, H);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  window.MONPHY = {
    params: S.params,
    play: function () { playing = true; }, pause: function () { playing = false; },
    reset: function () { state = S.init(p); },
    set: function (n, v) { if (Object.prototype.hasOwnProperty.call(p, n) && isFinite(v)) { p[n] = v; state = S.init(p); } }
  };
})();
`

const SIMS: Record<SampleId, string> = {
  projectile: String.raw`
window.SIM = {
  params: [
    { name: 'v0', label_mn: 'Анхны хурд', label_en: 'Launch speed', min: 5, max: 30, step: 1, value: 18, unit: 'm/s' },
    { name: 'angle', label_mn: 'Шидэлтийн өнцөг', label_en: 'Launch angle', min: 10, max: 80, step: 1, value: 45, unit: '°' }
  ],
  init: function (p) { var a = p.angle * Math.PI / 180; return { t: 0, vx: p.v0 * Math.cos(a), vy: p.v0 * Math.sin(a), trail: [], done: false, hold: 0 }; },
  step: function (s, dt, p) {
    var g = 9.8;
    if (s.done) { s.hold += dt; return s.hold > 1.5 ? this.init(p) : s; }
    s.t += dt; var y = s.vy * s.t - g * s.t * s.t / 2;
    if (y <= 0 && s.t > 0) { s.done = true; s.t = 2 * s.vy / g; }
    s.trail.push([s.vx * s.t, Math.max(0, s.vy * s.t - g * s.t * s.t / 2)]);
    return s;
  },
  draw: function (ctx, s, p, W, H) {
    var g = 9.8, a = p.angle * Math.PI / 180, R = p.v0 * p.v0 * Math.sin(2 * a) / g, Hm = Math.pow(p.v0 * Math.sin(a), 2) / (2 * g);
    var pad = 36, gy = H - 40, sc = Math.min((W - 2 * pad) / Math.max(R, 5), (gy - 70) / Math.max(Hm, 3));
    ctx.strokeStyle = '#999'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(10, gy); ctx.lineTo(W - 10, gy); ctx.stroke();
    ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath();
    s.trail.forEach(function (q, i) { var x = pad + q[0] * sc, y = gy - q[1] * sc; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke();
    var t = s.t, x = s.vx * t, y = Math.max(0, s.vy * t - g * t * t / 2), bx = pad + x * sc, by = gy - y * sc;
    if (!s.done) arrow(ctx, bx, by, bx + s.vx * 2.2, by - (s.vy - g * t) * 2.2, BLUE);
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(bx, by, 7, 0, 7); ctx.fill();
    dash(ctx, pad, gy - Hm * sc, pad + R * sc, gy - Hm * sc);
    txt(ctx, L('Шидэлт', 'Projectile motion'), 12, 22, { bold: true, size: 16 });
    txt(ctx, L('Тусгалын зай', 'Range') + ': L = ' + fmt(R) + ' ' + U('m'), 12, 44, { color: MUTED });
    txt(ctx, L('Хамгийн их өндөр', 'Max height') + ': h = ' + fmt(Hm) + ' ' + U('m'), 12, 62, { color: MUTED });
    txt(ctx, L('Нислэгийн хугацаа', 'Flight time') + ': t = ' + fmt(2 * p.v0 * Math.sin(a) / g) + ' ' + U('s'), 12, 80, { color: MUTED });
  }
};`,

  pendulum: String.raw`
window.SIM = {
  params: [
    { name: 'len', label_mn: 'Утасны урт', label_en: 'String length', min: 0.5, max: 3, step: 0.1, value: 1.5, unit: 'm' },
    { name: 'amp', label_mn: 'Хазайлтын өнцөг', label_en: 'Release angle', min: 5, max: 60, step: 1, value: 30, unit: '°' }
  ],
  init: function (p) { return { th: p.amp * Math.PI / 180, w: 0, t: 0 }; },
  step: function (s, dt, p) {
    var g = 9.8, n = 20, h = dt / n;
    for (var i = 0; i < n; i++) { s.w += -(g / p.len) * Math.sin(s.th) * h; s.th += s.w * h; }
    s.t += dt; return s;
  },
  draw: function (ctx, s, p, W, H) {
    var ox = W / 2, oy = 40, sc = (H - 90) / 3.1, l = p.len * sc, a0 = p.amp * Math.PI / 180;
    ctx.fillStyle = '#ddd'; ctx.fillRect(ox - 60, oy - 8, 120, 8);
    dash(ctx, ox, oy, ox, oy + l + 20);
    ctx.strokeStyle = '#ccc'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(ox, oy, l, Math.PI / 2 - a0, Math.PI / 2 + a0); ctx.stroke(); ctx.setLineDash([]);
    var bx = ox + l * Math.sin(s.th), by = oy + l * Math.cos(s.th);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bx, by); ctx.stroke();
    ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(bx, by, 14, 0, 7); ctx.fill();
    arrow(ctx, bx, by, bx, by + 40, BLUE);
    txt(ctx, 'mg', bx + 6, by + 44, { color: BLUE, size: 13 });
    var T = 2 * Math.PI * Math.sqrt(p.len / 9.8);
    txt(ctx, L('Математик дүүжин', 'Simple pendulum'), 12, 22, { bold: true, size: 16 });
    txt(ctx, 'T = 2π√(l/g) ≈ ' + fmt(T, 2) + ' ' + U('s'), 12, 44, { color: MUTED });
    txt(ctx, 'θ = ' + fmt(s.th * 180 / Math.PI, 0) + '°', 12, 62, { color: MUTED });
  }
};`,

  spring: String.raw`
window.SIM = {
  params: [
    { name: 'm', label_mn: 'Ачааны масс', label_en: 'Mass', min: 0.2, max: 2, step: 0.1, value: 1, unit: 'kg' },
    { name: 'k', label_mn: 'Пүршний хатуулаг', label_en: 'Spring constant', min: 5, max: 100, step: 1, value: 20, unit: 'N/m' },
    { name: 'A', label_mn: 'Далайц', label_en: 'Amplitude', min: 0.05, max: 0.3, step: 0.01, value: 0.2, unit: 'm' }
  ],
  init: function () { return { t: 0 }; },
  step: function (s, dt) { s.t += dt; return s; },
  draw: function (ctx, s, p, W, H) {
    var w = Math.sqrt(p.k / p.m), x = p.A * Math.cos(w * s.t), sc = (W - 140) / 0.9, cy = H / 2 + 20, wall = 30, eq = wall + 0.45 * sc, bx = eq + x * sc, bw = 56;
    ctx.fillStyle = '#ddd'; ctx.fillRect(wall - 14, cy - 60, 14, 120);
    ctx.strokeStyle = '#999'; ctx.beginPath(); ctx.moveTo(10, cy + 30); ctx.lineTo(W - 10, cy + 30); ctx.stroke();
    var n = 14, len = bx - bw / 2 - wall; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(wall, cy);
    for (var i = 1; i < n; i++) ctx.lineTo(wall + len * i / n, cy + (i % 2 ? -12 : 12)); ctx.lineTo(bx - bw / 2, cy); ctx.stroke();
    ctx.fillStyle = RED; ctx.fillRect(bx - bw / 2, cy - 28, bw, 56);
    txt(ctx, fmt(p.m) + ' ' + U('kg'), bx, cy + 5, { color: '#fff', align: 'center', bold: true, size: 13 });
    dash(ctx, eq, cy - 70, eq, cy + 60);
    txt(ctx, 'x = 0', eq, cy + 78, { color: MUTED, align: 'center', size: 12 });
    var F = -p.k * x; if (Math.abs(F) > 0.05) arrow(ctx, bx, cy - 40, bx + F * 6, cy - 40, BLUE);
    txt(ctx, L('Пүршин дүүжин', 'Mass on a spring'), 12, 22, { bold: true, size: 16 });
    txt(ctx, 'T = 2π√(m/k) ≈ ' + fmt(2 * Math.PI / w, 2) + ' ' + U('s'), 12, 44, { color: MUTED });
    txt(ctx, 'x = ' + fmt(x, 2) + ' ' + U('m') + '   F = −kx = ' + fmt(F) + ' ' + U('N'), 12, 62, { color: MUTED });
  }
};`,

  freefall: String.raw`
window.SIM = {
  params: [{ name: 'h0', label_mn: 'Анхны өндөр', label_en: 'Drop height', min: 5, max: 50, step: 1, value: 20, unit: 'm' }],
  init: function () { return { t: 0, hold: 0 }; },
  step: function (s, dt, p) {
    var T = Math.sqrt(2 * p.h0 / 9.8);
    if (s.t >= T) { s.t = T; s.hold += dt; return s.hold > 1.2 ? this.init(p) : s; }
    s.t = Math.min(T, s.t + dt); return s;
  },
  draw: function (ctx, s, p, W, H) {
    var g = 9.8, top = 40, gy = H - 30, sc = (gy - top) / p.h0, h = Math.max(0, p.h0 - g * s.t * s.t / 2), x = W / 2;
    ctx.strokeStyle = '#999'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(10, gy); ctx.lineTo(W - 10, gy); ctx.stroke();
    ctx.strokeStyle = '#ccc'; ctx.lineWidth = 1;
    for (var m = 0; m <= p.h0; m += 5) { var yy = gy - m * sc; ctx.beginPath(); ctx.moveTo(x - 70, yy); ctx.lineTo(x - 58, yy); ctx.stroke(); txt(ctx, m + ' ' + U('m'), x - 76, yy + 4, { align: 'right', size: 11, color: MUTED }); }
    var by = gy - h * sc - 10, v = g * s.t;
    ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(x, by, 10, 0, 7); ctx.fill();
    if (v > 0.2) arrow(ctx, x + 18, by, x + 18, by + Math.min(90, v * 4), BLUE);
    txt(ctx, L('Чөлөөт уналт', 'Free fall'), 12, 22, { bold: true, size: 16 });
    txt(ctx, 't = ' + fmt(s.t, 2) + ' ' + U('s'), W - 12, 22, { align: 'right', color: MUTED });
    txt(ctx, 'v = gt = ' + fmt(v) + ' ' + U('m/s'), W - 12, 40, { align: 'right', color: MUTED });
    txt(ctx, 'h = ' + fmt(h) + ' ' + U('m'), W - 12, 58, { align: 'right', color: MUTED });
  }
};`,

  refraction: String.raw`
window.SIM = {
  params: [
    { name: 'n1', label_mn: 'Дээд орчны n₁', label_en: 'Top medium n₁', min: 1, max: 2.4, step: 0.01, value: 1, unit: '' },
    { name: 'n2', label_mn: 'Доод орчны n₂', label_en: 'Bottom medium n₂', min: 1, max: 2.4, step: 0.01, value: 1.33, unit: '' },
    { name: 'i', label_mn: 'Тусгалын өнцөг', label_en: 'Angle of incidence', min: 0, max: 85, step: 1, value: 40, unit: '°' }
  ],
  init: function () { return { u: 0 }; },
  step: function (s, dt) { s.u = (s.u + dt * 0.45) % 1; return s; },
  draw: function (ctx, s, p, W, H) {
    var ox = W / 2, oy = H / 2 + 10, Lr = Math.min(W, H) * 0.42, a = p.i * Math.PI / 180, sr = p.n1 / p.n2 * Math.sin(a), tir = sr > 1;
    ctx.fillStyle = '#f7f7f7'; ctx.fillRect(0, 0, W, oy); ctx.fillStyle = '#e6f0ff'; ctx.fillRect(0, oy, W, H - oy);
    ctx.strokeStyle = '#888'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(W, oy); ctx.stroke();
    dash(ctx, ox, oy - Lr, ox, oy + Lr);
    var sx = ox - Lr * Math.sin(a), sy = oy - Lr * Math.cos(a), ex, ey;
    if (tir) { ex = ox + Lr * Math.sin(a); ey = oy - Lr * Math.cos(a); } else { var r = Math.asin(sr); ex = ox + Lr * Math.sin(r); ey = oy + Lr * Math.cos(r); }
    arrow(ctx, sx, sy, ox, oy, RED, 3); arrow(ctx, ox, oy, ex, ey, RED, 3);
    if (!tir) { ctx.globalAlpha = 0.25; arrow(ctx, ox, oy, ox + Lr * 0.6 * Math.sin(a), oy - Lr * 0.6 * Math.cos(a), RED, 2); ctx.globalAlpha = 1; }
    var q = s.u < 0.5 ? s.u * 2 : (s.u - 0.5) * 2, px = s.u < 0.5 ? sx + (ox - sx) * q : ox + (ex - ox) * q, py = s.u < 0.5 ? sy + (oy - sy) * q : oy + (ey - oy) * q;
    ctx.fillStyle = '#ffb703'; ctx.beginPath(); ctx.arc(px, py, 6, 0, 7); ctx.fill();
    txt(ctx, 'n₁ = ' + fmt(p.n1, 2), 12, oy - 12, { color: MUTED }); txt(ctx, 'n₂ = ' + fmt(p.n2, 2), 12, oy + 22, { color: MUTED });
    txt(ctx, L('Гэрлийн хугарал', 'Refraction of light'), 12, 22, { bold: true, size: 16 });
    txt(ctx, 'n₁ sin α = n₂ sin γ', 12, 42, { color: MUTED });
    txt(ctx, 'α = ' + fmt(p.i, 0) + '°', W - 12, 22, { align: 'right', color: MUTED });
    txt(ctx, tir ? L('Бүрэн дотоод ойлт!', 'Total internal reflection!') : 'γ = ' + fmt(Math.asin(sr) * 180 / Math.PI, 1) + '°', W - 12, 42, { align: 'right', color: tir ? RED : MUTED, bold: tir });
  }
};`,

  circuit: String.raw`
window.SIM = {
  params: [
    { name: 'U', label_mn: 'Хүчдэл', label_en: 'Voltage', min: 1, max: 12, step: 0.5, value: 6, unit: 'V' },
    { name: 'R1', label_mn: 'Эсэргүүцэл R₁', label_en: 'Resistance R₁', min: 1, max: 20, step: 1, value: 4, unit: 'Ω' },
    { name: 'R2', label_mn: 'Эсэргүүцэл R₂', label_en: 'Resistance R₂', min: 1, max: 20, step: 1, value: 8, unit: 'Ω' }
  ],
  init: function () { return { s: 0 }; },
  step: function (st, dt, p) { st.s += dt * (p.U / (p.R1 + p.R2)) * 120; return st; },
  draw: function (ctx, st, p, W, H) {
    var I = p.U / (p.R1 + p.R2), x0 = 50, y0 = 104, x1 = W - 50, y1 = H - 40, w = x1 - x0, h = y1 - y0, per = 2 * (w + h);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.strokeRect(x0, y0, w, h);
    function res(cx, cy, vertical, label, val) {
      ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 2;
      if (vertical) { ctx.fillRect(cx - 12, cy - 30, 24, 60); ctx.strokeRect(cx - 12, cy - 30, 24, 60); txt(ctx, label + ' = ' + val + ' ' + U('Ω'), cx - 20, cy + 4, { align: 'right', size: 13 }); }
      else { ctx.fillRect(cx - 30, cy - 12, 60, 24); ctx.strokeRect(cx - 30, cy - 12, 60, 24); txt(ctx, label + ' = ' + val + ' ' + U('Ω'), cx, cy - 18, { align: 'center', size: 13 }); }
    }
    res(x0 + w / 2, y0, false, 'R₁', p.R1); res(x1, y0 + h / 2, true, 'R₂', p.R2);
    var bx = x0, by = y0 + h / 2; ctx.fillStyle = '#fff'; ctx.fillRect(bx - 14, by - 16, 28, 32);
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx - 14, by - 5); ctx.lineTo(bx + 14, by - 5); ctx.stroke();
    ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(bx - 7, by + 5); ctx.lineTo(bx + 7, by + 5); ctx.stroke();
    txt(ctx, 'U = ' + fmt(p.U) + ' ' + U('V'), bx + 22, by + 5, { size: 13 });
    function pos(d) { d = ((d % per) + per) % per; if (d < w) return [x0 + d, y0]; d -= w; if (d < h) return [x1, y0 + d]; d -= h; if (d < w) return [x1 - d, y1]; d -= w; return [x0, y1 - d]; }
    ctx.fillStyle = BLUE; for (var k = 0; k < per; k += 34) { var q = pos(k + st.s); ctx.beginPath(); ctx.arc(q[0], q[1], 3.5, 0, 7); ctx.fill(); }
    txt(ctx, L('Цуваа холболт', 'Series circuit'), 12, 22, { bold: true, size: 16 });
    txt(ctx, 'I = U/(R₁+R₂) = ' + fmt(I, 2) + ' ' + U('A'), 12, 42, { color: MUTED });
    txt(ctx, 'U₁ = IR₁ = ' + fmt(I * p.R1, 2) + ' ' + U('V') + '    U₂ = IR₂ = ' + fmt(I * p.R2, 2) + ' ' + U('V'), 12, 60, { color: MUTED });
  }
};`,
}

export const SAMPLES: { id: SampleId; name: Localized; keywords: RegExp }[] = [
  {
    id: 'projectile',
    name: { mn: 'Шидэлт', en: 'Projectile motion' },
    keywords: /шидэлт|шидэх|парабол|projectile|throw|launch|trajectory/i,
  },
  {
    id: 'pendulum',
    name: { mn: 'Математик дүүжин', en: 'Simple pendulum' },
    keywords: /дүүжин|pendulum/i,
  },
  {
    id: 'spring',
    name: { mn: 'Пүршин дүүжин', en: 'Mass on a spring' },
    keywords: /пүрш|гук|хэлбэлз|далайц|spring|hooke|oscillat|harmonic|amplitude/i,
  },
  {
    id: 'freefall',
    name: { mn: 'Чөлөөт уналт', en: 'Free fall' },
    keywords: /уналт|унах|хүндийн хүч|таталц|free.?fall|falling|gravity|weight/i,
  },
  {
    id: 'refraction',
    name: { mn: 'Гэрлийн хугарал', en: 'Refraction of light' },
    keywords: /хугарал|гэрэл|линз|ойлт|refract|snell|light|lens|reflect|optic/i,
  },
  {
    id: 'circuit',
    name: { mn: 'Цуваа хэлхээ', en: 'Series circuit' },
    keywords: /хэлхээ|гүйдэл|эсэргүүцэл|хүчдэл|омын|circuit|current|resist|voltage|ohm/i,
  },
]

/** Best ready-made sample for a topic text, or null. */
export function pickSample(text: string): SampleId | null {
  return SAMPLES.find((s) => s.keywords.test(text))?.id ?? null
}

/** The HTML source for one sample (before sandboxing). */
export function sampleSource(id: SampleId): string {
  return `<!doctype html><html><head><title>${id}</title></head><body><canvas id="c"></canvas><script>${HELPERS}</script><script>${SIMS[id]}</script><script>${RUNTIME}</script></body></html>`
}

export const sampleDoc = (id: SampleId, lang: 'mn' | 'en') =>
  buildAnimationDoc(sampleSource(id), lang)
