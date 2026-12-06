// Kullanım: node tools/gen-levels.mjs [adet=200] [--jobs N] [--only A-B]
// İlk N leveli üretip çözücüyle doğrular ve data/levels.json dosyasına yazar.
// --jobs N: üretimi N işleme böler (her işlem n % N == i olan levelleri üretir), sonunda birleştirir.
// Sonuç tek işlemle üretilenle aynıdır (üretici yalnızca level numarasına bağlı).
// --only A-B: yalnızca A..B aralığını yeniden üretir, diğer leveller mevcut data/levels.json'dan aynen kalır.
import { writeFileSync, readFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { fork } from 'node:child_process';
import { tmpdir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const E = await import(pathToFileURL(join(root, 'js', 'engine.js')).href);

const args = process.argv.slice(2);
const flag = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
const count = +(args.find(a => /^\d+$/.test(a) && args[args.indexOf(a) - 1] !== '--jobs') || 200);
const jobs = Math.max(1, +(flag('--jobs') || 1));
const part = flag('--part'); // iç kullanım: "i/N/dosya"
const only = flag('--only')?.split('-').map(Number);
const t0 = Date.now();

function gen(n) {
  const t = Date.now();
  const lvl = E.generateLevel(n, { balance: true }); // zorluk sınıfı hedefleri (denge 2026-11-09) ve tahta temizliği (2026-12-05)
  const { L, S } = E.parseLevel(lvl);
  const sol = E.solve(L, S, 200000);
  if (!sol || sol.length !== lvl.min) throw new Error(`Doğrulama hatası: level ${n}`);
  const ms = Date.now() - t;
  if (n <= 12 || n % 10 === 0 || ms > 2000) console.log(`L${n} ${lvl.tier} ${lvl.rows[0].length}x${lvl.rows.length} min=${lvl.min} limit=${lvl.limit ?? '-'} mech=${lvl.mech.join('+') || 'temel'} (${ms}ms)`);
  return lvl;
}

if (part) {
  const [i, N, file] = part.split('/');
  const out = [];
  for (let n = 1; n <= count; n++) if (n % +N === +i) out.push(gen(n));
  writeFileSync(file, JSON.stringify(out));
  process.exit(0);
}

let levels;
if (only) {
  levels = JSON.parse(readFileSync(join(root, 'data', 'levels.json'), 'utf8'));
  for (let n = only[0]; n <= only[1]; n++) levels[n - 1] = gen(n);
} else if (jobs === 1) {
  levels = [];
  for (let n = 1; n <= count; n++) levels.push(gen(n));
} else {
  const dir = join(tmpdir(), `pofi-gen-${process.pid}`);
  mkdirSync(dir, { recursive: true });
  const files = [...Array(jobs).keys()].map(i => join(dir, `part${i}.json`));
  await Promise.all(files.map((file, i) => new Promise((res, rej) => {
    fork(fileURLToPath(import.meta.url), [String(count), '--part', `${i}/${jobs}/${file}`])
      .on('exit', code => (code === 0 ? res() : rej(new Error(`işlem ${i} hata ile bitti (${code})`))));
  })));
  levels = files.flatMap(f => JSON.parse(readFileSync(f, 'utf8'))).sort((a, b) => a.n - b.n);
  rmSync(dir, { recursive: true, force: true });
  if (levels.length !== count || levels.some((l, i) => l.n !== i + 1)) throw new Error('Birleştirme hatası');
}
mkdirSync(join(root, 'data'), { recursive: true });
writeFileSync(join(root, 'data', 'levels.json'), JSON.stringify(levels));
console.log(`${count} level, ${((Date.now() - t0) / 1000).toFixed(1)} sn`);
