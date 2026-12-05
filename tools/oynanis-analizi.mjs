// Kullanım: node tools/oynanis-analizi.mjs
// Temel oynanışın kalitesini levellerden ölçer (leveller değişmez, yalnızca okunur). Tasarım istişaresi Aşama 1 için.
// Her level için en kısa çözüm oynatılır ve şunlara bakılır:
//  - işlevsiz mekanik: levelde bulunan ama en kısa çözümde hiç kullanılmayan mekanik (süs gibi duran engel; kar ve su hariç)
//  - kaya kullanımı: tahtadaki kayaların kaçına en kısa çözümde çarpılıp duruluyor (geri kalanı görsel gürültü olabilir)
//  - geri dönüş: bir hamlenin hemen ardından ters yöne gidilen hamle oranı (aynı yolda gidip gelme)
//  - doluluk: buz olmayan hücre oranı
// Çıktı: konsola dilim dilim özet.
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const E = await import(pathToFileURL(join(root, 'js', 'engine.js')).href);
const levels = JSON.parse(readFileSync(join(root, 'data', 'levels.json'), 'utf8'));
const USE = {
  snow: 'snow', crate: 'push', water: 'sink', crack: 'crack', lever: 'lever', arrow: 'arrow', ramp: 'jump', hole: 'warp',
  melt: 'melt', seal: 'seal', order: 'order', plate: 'plate', turn: 'turn', fragile: 'rock', icicle: 'icicle', ball: 'drift',
  key: 'key', raft: 'raft', wind: 'gust', pipi: 'pipi',
};

const rows = [];
for (const def of levels) {
  const { L, S } = E.parseLevel(def);
  const moves = E.solve(L, S);
  if (!moves) { rows.push({ n: def.n, unsolved: true }); continue; }
  const u = E.usage(L, S, moves);
  const mech = (def.mech || []).filter(m => USE[m]);
  // kar ve su zemindir (üstünde durulur, önünde durulur); işlevsiz sayımına girmez
  const idle = mech.filter(m => m !== 'snow' && m !== 'water' && !u[USE[m]]);
  // kaya kullanımı: hareketin bittiği hücrenin bir ötesi kayaysa o kaya fren olarak kullanılmış
  const rocks = [];
  for (let i = 0; i < L.t.length; i++) if (L.t[i] === E.T.ROCK) rocks.push(i);
  const used = new Set();
  let s = S, back = 0;
  moves.forEach((d, k) => {
    const r = E.simulate(L, s, d);
    const dir = d % 4, p = d >= 4 ? r.state.q : r.state.p;
    const x = p % L.w + E.DX[dir], y = Math.floor(p / L.w) + E.DY[dir];
    if (x >= 0 && y >= 0 && x < L.w && y < L.h && L.t[y * L.w + x] === E.T.ROCK) used.add(y * L.w + x);
    if (k && d < 4 && moves[k - 1] < 4 && (moves[k - 1] + 2) % 4 === d) back++;
    s = r.state;
  });
  let solid = 0;
  for (let i = 0; i < L.t.length; i++) if (L.t[i] !== E.T.ICE) solid++;
  rows.push({
    n: def.n, tier: def.tier, min: moves.length, mech: mech.length, mechNames: mech, idle: idle.length, idleNames: idle,
    rocks: rocks.length, rocksUsed: used.size, back: moves.length > 1 ? back / (moves.length - 1) : 0,
    fill: solid / L.t.length, fish: L.fishCells.length,
  });
}

const avg = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const pct = x => `${Math.round(x * 100)}%`;
const slices = [[1, 135], [136, 300], [301, 500], [501, 700], [701, 1000]];
console.log('dilim      | işlevsiz mekaniği olan level | kayaların kullanılan payı | geri dönüş | doluluk | balık | ort. mekanik');
for (const [a, b] of slices) {
  const r = rows.filter(x => !x.unsolved && x.n >= a && x.n <= b);
  const withMech = r.filter(x => (x.mechNames || []).some(m => m !== 'snow' && m !== 'water'));
  console.log(`${String(a).padStart(4)}-${String(b).padEnd(5)} | ${pct(withMech.filter(x => x.idle).length / (withMech.length || 1)).padStart(5)} (${withMech.filter(x => x.idle).length}/${withMech.length})`.padEnd(42),
    `| ${pct(avg(r.filter(x => x.rocks).map(x => x.rocksUsed / x.rocks))).padStart(5)}`.padEnd(28),
    `| ${pct(avg(r.map(x => x.back))).padStart(5)}`.padEnd(13), `| ${pct(avg(r.map(x => x.fill))).padStart(5)}`.padEnd(10),
    `| ${avg(r.map(x => x.fish)).toFixed(1).padStart(4)}`.padEnd(8), `| ${avg(r.map(x => x.mech)).toFixed(1)}`);
}
const idleBy = {};
for (const x of rows) for (const m of x.idleNames || []) idleBy[m] = (idleBy[m] || 0) + 1;
console.log('\nen kısa çözümde kullanılmayan mekanik (level sayısı):', Object.entries(idleBy).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', '));
const mixCount = {};
for (const d of levels.slice(135)) for (const m of d.mech || []) mixCount[m] = (mixCount[m] || 0) + 1;
console.log('136-1000 arasında mekaniğin geçtiği level sayısı:', Object.entries(mixCount).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', '));
const uns = rows.filter(x => x.unsolved).map(x => x.n);
if (uns.length) console.log('çözücü sınırında çözülemeyen:', uns.join(' '));
