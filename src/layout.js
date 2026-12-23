// Vị trí 3D của các nút. Tất định: cùng dữ liệu cho cùng bản đồ.
import { works, TOPICS, OWNER } from './data/works.js';
const topicKeys = Object.keys(TOPICS);
export const Y0 = Math.min(...works.map((w) => w.year));
export const Y1 = Math.max(...works.map((w) => w.year));
export const xOf = (y) => (y - (Y0 + Y1) / 2) * 7.6;
export const RING = 27;
export const angleOf = (t) => Math.PI / 2 + 0.2 - (topicKeys.indexOf(t) / topicKeys.length) * Math.PI * 2;
export const radius = (w) => 0.95 + Math.sqrt(w.cited) * 0.29;

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;

function separate(p, r, i, j, gap, k = 0.5) {
  const d = [0, 1, 2].map((a) => p[j][a] - p[i][a]);
  const l = Math.hypot(...d) || 1e-3, o = r[i] + r[j] + gap - l;
  if (o > 0) for (let a = 0; a < 3; a++) { const m = (d[a] / l) * o * k; p[i][a] -= m; p[j][a] += m; }
}

// Trục dài là thời gian; mỗi chủ đề là một làn quanh trục.
export function timeLayout() {
  const r = works.map(radius);
  const home = works.map((w) => { const a = angleOf(w.topic); return [xOf(w.year), Math.sin(a) * RING, Math.cos(a) * RING]; });
  const p = home.map((h) => h.map((v) => v + rnd() * 3));
  for (let s = 0; s < 260; s++) {
    for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) separate(p, r, i, j, 0.8);
    p.forEach((q, i) => { q[0] += (home[i][0] - q[0]) * 0.25; q[1] += (home[i][1] - q[1]) * 0.03; q[2] += (home[i][2] - q[2]) * 0.03; });
  }
  return p;
}

function force(n, r, links, { repel, len, pull, steps = 420, start, pin = -1 }) {
  const p = start ?? Array.from({ length: n }, () => [rnd() * 60, rnd() * 60, rnd() * 60]);
  const v = p.map(() => [0, 0, 0]);
  const linked = new Set(links.flatMap(([i, j]) => [i, j])); // nút không có liên kết được kéo vào gần hơn
  for (let s = 0; s < steps; s++) {
    const t = 1 - s / steps;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const d = [0, 1, 2].map((a) => p[j][a] - p[i][a]);
      const l2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 + 4, f = (repel * t) / l2 / Math.sqrt(l2);
      for (let a = 0; a < 3; a++) { v[i][a] -= d[a] * f; v[j][a] += d[a] * f; }
    }
    for (const [i, j, w] of links) {
      const d = [0, 1, 2].map((a) => p[j][a] - p[i][a]);
      const l = Math.hypot(...d) || 1, f = ((l - len) / l) * w * t;
      for (let a = 0; a < 3; a++) { v[i][a] += d[a] * f; v[j][a] -= d[a] * f; }
    }
    for (let i = 0; i < n; i++) for (let a = 0; a < 3; a++) {
      v[i][a] = (v[i][a] - p[i][a] * pull * (linked.has(i) ? 1 : 3) * t) * 0.6;
      p[i][a] = i === pin ? 0 : p[i][a] + Math.max(-4, Math.min(4, v[i][a]));
    }
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) separate(p, r, i, j, 1);
  }
  return p;
}

const idx = new Map(works.map((w, i) => [w.id, i]));
export const citeLinks = works.flatMap((w, i) => w.refs.map((x) => [i, idx.get(x)]));

export function netLayout() {
  const deg = works.map(() => 0);
  citeLinks.forEach(([a, b]) => { deg[a]++; deg[b]++; });
  return force(works.length, works.map(radius), citeLinks.map(([a, b]) => [a, b, 0.32 / Math.min(deg[a], deg[b])]), { repel: 260, len: 15, pull: 0.014 });
}

const count = new Map(), first = new Map(), pair = new Map();
works.forEach((w) => {
  w.authors.forEach((a) => { count.set(a, (count.get(a) || 0) + 1); if (!first.has(a)) first.set(a, w.year); });
  for (let i = 0; i < w.authors.length; i++) for (let j = i + 1; j < w.authors.length; j++) {
    const k = [w.authors[i], w.authors[j]].sort().join('|'); pair.set(k, (pair.get(k) || 0) + 1);
  }
});
export const people = [...count].map(([name, n]) => ({
  name, n, first: first.get(name), papers: works.filter((w) => w.authors.includes(name)),
})).sort((a, b) => b.n - a.n);
people.forEach((q) => {
  const c = {}; q.papers.forEach((w) => (c[w.topic] = (c[w.topic] || 0) + 1));
  q.topic = Object.entries(c).sort((a, b) => b[1] - a[1])[0][0]; q.owner = q.name === OWNER;
});
export const personRadius = (q) => (q.owner ? 3.6 : 0.85 + Math.sqrt(q.n) * 0.36);
const pi = new Map(people.map((q, i) => [q.name, i]));
export const pairLinks = [...pair].map(([k, n]) => { const [a, b] = k.split('|'); return [pi.get(a), pi.get(b), n]; });
export function peopleLayout() {
  return force(people.length, people.map(personRadius), pairLinks.map(([a, b, n]) => [a, b, people[a].owner || people[b].owner ? 0.004 * n : 0.02 * Math.sqrt(n)]), { repel: 420, len: 13, pull: 0.012, pin: 0 });
}
