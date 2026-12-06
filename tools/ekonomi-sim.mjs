// Kullanım: node tools/ekonomi-sim.mjs [--kakao X]
// --kakao X: kakao gelirini X ile çarparak dener (öneri hesabı için; config değişmez).
// Coin ekonomisinin kaba tahmini: 1000 level boyunca coin geliri (kaynağa göre) ve bütün tek seferlik coin harcamalarının toplamı.
// Oyun değişmez, yalnızca config ve data/levels.json okunur. Yapı seviyeleri tools/ilerleme-sim.mjs'ten gelir.
// Varsayımlar (gerçek oyuncu verisi yok):
//  - Günde 15 level, levellerin %80'i 3 yıldız. Etkin oyuncu her gün görev, günlük görevler, günlük bulmaca, günlük ödül,
//    siparişler ve haftalık etkinlik yolunu alır.
//  - Kakao: oyuncu günde 2 kez stanta uğrar; günlük satış = min(24 saatlik üretim, 2 × stant sınırı). Tarifler açılır açılmaz alınır.
//  - Senaryo "reklamsız": hiç ödüllü reklam izlenmez. Senaryo "reklamlı": her level sonu çarpanı, kakao x2, günlük ödül x2,
//    köy seviyesi x2 ve mağazadaki günlük ücretsiz coin reklamları izlenir.
//  - Arkadaş köyü hediyesi, başarımlar, albüm ve tüccar hesaba katılmaz (gelir biraz daha yüksektir).
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';
import { sim } from './ilerleme-sim.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const C = await import(pathToFileURL(join(root, 'js', 'config.js')).href);
const E = await import(pathToFileURL(join(root, 'js', 'engine.js')).href);
const levels = JSON.parse(readFileSync(join(root, 'data', 'levels.json'), 'utf8'));
const fishOf = levels.map(l => E.parseLevel(l).L.fishCells.length);
const PER_DAY = 15, THREE = 0.8;
const ki = process.argv.indexOf('--kakao');
const COCOA_X = ki > 0 ? +process.argv[ki + 1] : 1;

const bv = (lv, id) => { const b = C.BUILDINGS.find(x => x.id === id); return lv[id] ? b.values[lv[id] - 1] : (b.base || 0); };
// Level sonu çarpanının beklenen değeri (buz pisti x5 bölgesini genişletir).
function expMult(lv) {
  const w = bv(lv, 'rink'), d = (w - 10) / 2;
  const zones = C.MULT_ZONES.map(z => (z.m === 5 ? { m: 5, w } : z.m === 2 ? { m: 2, w: z.w - d } : z));
  return zones.reduce((a, z) => a + z.m * z.w, 0) / zones.reduce((a, z) => a + z.w, 0);
}

// ---------- tek seferlik coin harcamaları ----------
const sum = a => a.reduce((x, y) => x + y, 0);
const sinks = {
  'Araziler (Buz Limanı, Çam Ormanı)': sum(C.DISTRICTS.map(d => d.price)),
  'Köy projeleri': sum(C.PROJECTS.map(p => p.cost)),
  'Köylü davetleri': sum(C.VILLAGERS.map(v => v.price)),
  'Kakao tarifleri': sum(C.COCOA.recipes.map(r => r.price)),
  'İglo iç mekânı': sum(Object.values(C.INTERIOR).flatMap(x => x.slots.flatMap(s => s.items.map(i => i.price)))),
  'Yapı stilleri': sum(C.BUILDINGS.map(b => b.stylePrice * (b.styles.length - 1))),
  'Renk paleti': C.COLORS.length * C.COLOR_PRICE,
  'Kıyafetler (dükkân + tüccar)': sum(Object.values(C.WARDROBE).flat().map(i => i.price || i.merchant || 0)),
  'Evcil dostlar, yataklar, oyuncaklar': sum(C.PET.kinds.map(k => k.price)) + sum(C.PET.beds.map(b => b.price)) + sum(C.PET_TOYS.map(t => t.price)),
  'Tüccar süsleri': sum(C.DECOR_ITEMS.map(d => d.merchant || 0)),
  'Süs yerlerini bir kez doldurmak': C.DECOR_SLOTS.length * Math.max(...C.DECOR_ITEMS.map(d => d.price)),
};
const sinkTotal = sum(Object.values(sinks));

// ---------- gelir ----------
function run(ads) {
  const src = { level: 0, starChest: 0, villageLv: 0, master: 0, cocoa: 0, orders: 0, daily: 0 };
  const marks = {};
  let stars = 0, chests = 0, total = 0, recipes = 0, vlPaid = 1;
  const add = (k, v) => { src[k] += v; total += v; };
  sim(PER_DAY, THREE, (n, lv, vl, three) => {
    const def = levels[n - 1], s = three ? 3 : 2;
    const pct = bv(lv, 'igloo') + (vl - 1) * C.VILLAGE_BONUS_PCT;
    const raw = C.ECON.coin[def.tier] + s * (C.ECON.coinPerStar + bv(lv, 'market'));
    add('level', Math.round((raw + Math.round(raw * pct)) * (ads ? expMult(lv) : 1)) + fishOf[n - 1] * bv(lv, 'pier'));
    stars += s;
    while (Math.floor(stars / C.STAR_CHEST.every) > chests) { add('starChest', C.STAR_CHEST.rewards[chests % C.STAR_CHEST.rewards.length].coins || 0); chests++; }
    for (; vlPaid < vl; vlPaid++) add('villageLv', (C.VILLAGE_LEVELS[vlPaid].reward?.coins || 0) * (ads ? 2 : 1));
    if (C.MASTER_LEVELS.some(m => m.after === n)) add('master', C.MASTER_REWARD.coins);
    if (n % PER_DAY === 0) { // gün sonu
      while (recipes < C.COCOA.recipes.length && vl >= C.COCOA.recipes[recipes].vl) recipes++;
      const rate = bv(lv, 'cocoa') * (1 + bv(lv, 'ferry')), cap = rate * bv(lv, 'observatory');
      const cupPrice = C.COCOA.cupPrice + bv(lv, 'cafe') + C.COCOA.recipes.slice(0, recipes).reduce((a, r) => a + r.add, 0);
      add('cocoa', Math.round(Math.min(rate * 24, 2 * cap) * cupPrice * (ads ? 2 : 1) * COCOA_X));
      if (n === 990) marks.cocoaDay = Math.round(Math.min(rate * 24, 2 * cap) * cupPrice * COCOA_X);
      if (vl >= C.ORDERS.vl) add('orders', lv.cocoa && lv.pier ? 270 : 0); // ~1 kakao, 1 balık, 1 karışık sipariş
      const streakDay = Math.min(7, Math.ceil(n / PER_DAY));
      const puzzle = (C.DAILY_PUZZLE.coins + (streakDay - 1) * C.DAILY_PUZZLE.streakBonus) * (1 + bv(lv, 'sled'));
      const dailyReward = (sum(C.DAILY_REWARDS.map(r => r.coins || 0)) / 7) * (1 + bv(lv, 'tree')) * (ads ? 2 : 1);
      const eventTrack = sum(C.EVENT_TRACK.map(t => t.r.coins || 0)) / 7;
      add('daily', Math.round(C.TASK_REWARD.coins + 3 * C.QUEST_REWARD.coins + C.QUEST_CHEST.coins + puzzle + dailyReward + eventTrack
        + (ads ? C.ECON.freeCoinAmount * C.ECON.freeCoinPerDay : 0)));
    }
    if (!marks.sinks && total >= sinkTotal) marks.sinks = n;
    if ([50, 100, 250, 500, 1000].includes(n)) marks[n] = { total, cocoaShare: src.cocoa / total, perLevelNow: null };
  });
  return { src, total, marks };
}

const fmt = n => Math.round(n).toLocaleString('tr-TR');
console.log('Tek seferlik coin harcamaları (indirimsiz):');
for (const [k, v] of Object.entries(sinks)) console.log(`  ${k.padEnd(40)} ${fmt(v).padStart(8)}`);
console.log(`  ${'TOPLAM'.padEnd(40)} ${fmt(sinkTotal).padStart(8)}\n`);
console.log(`Günde ${PER_DAY} level, %${THREE * 100} üç yıldız. Toplam kazanılan coin (o levele kadar) ve içinde kakaonun payı:`);
for (const ads of [false, true]) {
  const r = run(ads);
  console.log(`\n${ads ? 'Reklamlı' : 'Reklamsız'}:`);
  for (const n of [50, 100, 250, 500, 1000]) console.log(`  ${String(n).padStart(4)}. level: ${fmt(r.marks[n].total).padStart(10)} coin · kakao %${Math.round(r.marks[n].cocoaShare * 100)}`);
  console.log(`  Kakao standının geç oyundaki günlük satışı (reklamsız, çarpansız): ${fmt(r.marks.cocoaDay)} coin`);
  console.log(`  Bütün tek seferlik harcamaları karşılayan gelir: ${r.marks.sinks ? `${r.marks.sinks}. level (gün ${Math.ceil(r.marks.sinks / PER_DAY)})` : 'yok'}`);
  console.log('  Kaynaklara göre (1000 level):', Object.entries(r.src).map(([k, v]) => `${k} %${Math.round((v / r.total) * 100)}`).join(', '));
}
