import { works, TOPICS, OWNER } from '../src/data/works.js';
import assert from 'node:assert';
const by = new Map(works.map((w) => [w.id, w]));
assert.equal(by.size, works.length, 'trùng id');
assert.equal(works.length, 71);
for (const w of works) {
  assert(TOPICS[w.topic], w.id); assert(w.authors.includes(OWNER), w.id);
  assert.equal(new Set(w.authors).size, w.authors.length, 'trùng tác giả ' + w.id);
  assert(!w.authors.some((a) => /^[A-Z]+$/.test(a)), 'mã tên lạ ' + w.authors);
  for (const r of w.refs) { assert(by.has(r), `${w.id} -> ${r}`); assert(by.get(r).year <= w.year, `${w.id} -> ${r} sai thứ tự`); }
}
const n = {}; works.forEach((w) => (n[w.topic] = (n[w.topic] || 0) + 1));
console.log(works.length, 'công trình;', works.reduce((s, w) => s + w.refs.length, 0), 'trích dẫn nội bộ;', new Set(works.flatMap((w) => w.authors)).size, 'tác giả;', works.reduce((s, w) => s + w.cited, 0), 'lượt trích dẫn', n);
