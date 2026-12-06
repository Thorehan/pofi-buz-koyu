// Kullanım: node tools/ilerleme-sim.mjs [--carpan X]
// --carpan X: yapıların 4. ve 5. seviye maliyetlerini X ile çarparak dener (öneri hesabı için; config değişmez).
// Köy ilerlemesinin (kar tanesi) 1000 level boyunca nasıl aktığını tahmin eder. Oyun değişmez, yalnızca config okunur.
// Varsayımlar (gerçek oyuncu verisi yok; senaryolarla bakılır):
//  - Oyuncu her gün D level oynar, levellerin R kadarını 3 yıldızla bitirir.
//  - Günlük kaynaklar: köylü işi (1), görev sandığı (QUEST_CHEST), sipariş bonusu (köy Lv3+), günlük ödülün haftalık
//    kar tanesi, festival aşamaları (köy Lv4+, ayda bir kez hepsi). Etkin oyuncu her gün hepsini alır.
//  - Level kaynakları: level başına 1, 3 yıldızda +1, kulübe şansı, yıldız sandığı, yan yol (ilk bitiriş), usta kalesi,
//    köy seviyesi ödülleri.
//  - Kar tanesi takası (coin → kar tanesi) hesaba katılmaz: katılırsa köy daha da erken biter.
//  - Oyuncu kar tanesini hep en ucuz açık yapıya harcar; arazi (coin) her zaman alınabilir sayılır.
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const C = await import(pathToFileURL(join(root, 'js', 'config.js')).href);
const { VILLAGE_LEVELS, DISTRICTS, ZONES, ECON, STAR_CHEST, SIDE_LEVELS, SIDE_REWARD, MASTER_LEVELS, MASTER_REWARD,
  TASK_REWARD, QUEST_CHEST, ORDERS, FESTIVAL, DAILY_REWARDS } = C;
const ci = process.argv.indexOf('--carpan');
const mult = ci > 0 ? +process.argv[ci + 1] : 1;
const BUILDINGS = C.BUILDINGS.map(b => ({ ...b, costs: b.costs.map((c, i) => (i >= 3 ? Math.round(c * mult) : c)) }));

// onLevel(n, lv, vl, three): her level sonunda çağrılır (ekonomi-sim.mjs yapı seviyelerini buradan alır).
export function sim(perDay, threeStar, onLevel) {
  const lv = Object.fromEntries(BUILDINGS.map(b => [b.id, 0]));
  let flakes = 0, built = 0, stars = 0, chests = 0, earned = 0, spent = 0;
  const vl = () => VILLAGE_LEVELS.reduce((v, x) => (built >= x.need ? x.lv : v), 1);
  const marks = {}, rewarded = new Set();
  const hutChance = () => (lv.hut ? BUILDINGS.find(b => b.id === 'hut').values[lv.hut - 1] : 0);
  const weeklyFlakes = DAILY_REWARDS.reduce((a, r) => a + (r.flakes || 0), 0) / 7;
  const festPerDay = FESTIVAL.stages.reduce((a, s) => a + (s.reward.flakes || 0), 0) / 30;
  const add = n => { flakes += n; earned += n; };
  const spend = () => {
    for (;;) {
      const v = vl();
      const cap = ZONES.filter(z => v >= z.fromVillageLevel).pop().maxLevel;
      const land = DISTRICTS.filter(d => v >= d.vl).length;
      const opts = BUILDINGS.filter(b => v >= b.unlock && (b.district || 0) < land && lv[b.id] < Math.min(cap, b.costs.length))
        .map(b => ({ b, c: b.costs[lv[b.id]] })).sort((a, b) => a.c - b.c);
      if (!opts.length || opts[0].c > flakes) return;
      flakes -= opts[0].c; spent += opts[0].c; lv[opts[0].b.id]++; built++;
      const nv = vl();
      for (const x of VILLAGE_LEVELS) if (nv >= x.lv && !rewarded.has(x.lv)) { rewarded.add(x.lv); add(x.reward?.flakes || 0); }
    }
  };
  for (let n = 1; n <= 1000; n++) {
    const three = (n * 0.618) % 1 < threeStar; // dağınık ama belirlenimli 3 yıldız
    const s = three ? 3 : 2;
    stars += s;
    add(1 + (three ? ECON.starFlake : 0) + hutChance());
    while (Math.floor(stars / STAR_CHEST.every) > chests) { add(STAR_CHEST.rewards[chests % STAR_CHEST.rewards.length].flakes || 0); chests++; }
    if (n % SIDE_LEVELS.every === 0 && n / SIDE_LEVELS.every <= SIDE_LEVELS.count) add(SIDE_REWARD.flakes);
    if (MASTER_LEVELS.some(m => m.after === n)) add(MASTER_REWARD.flakes);
    if (n % perDay === 0) { // gün sonu
      add(TASK_REWARD.flakes + QUEST_CHEST.flakes + weeklyFlakes + (vl() >= ORDERS.vl ? ORDERS.bonusFlakes : 0) + (vl() >= FESTIVAL.vl ? festPerDay : 0));
    }
    spend();
    const v = vl();
    if (!marks['Lv' + v]) marks['Lv' + v] = n;
    if (!marks.snow5 && lv.snowman === 5) marks.snow5 = n; // zor levellerde +4 hamle
    if (!marks.light5 && lv.lighthouse === 5) marks.light5 = n; // günde 5 ücretsiz +5 hamle
    if (onLevel) onLevel(n, lv, v, three);
    if (built === BUILDINGS.reduce((a, b) => a + b.costs.length, 0) && !marks.max) marks.max = n;
  }
  return { marks, left: Math.round(flakes), earned: Math.round(earned), spent };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();

function main() {
  const total = BUILDINGS.reduce((a, b) => a + b.costs.reduce((x, y) => x + y, 0), 0);
  console.log(`Köyün tamamı: ${BUILDINGS.length} yapı × 5 seviye = ${total} kar tanesi\n`);
  console.log('senaryo                      | köy Lv5 | köy Lv8 | köy Lv12 (son) | bütün yapılar Lv5 | 1000\'de kazanılan | harcanmadan kalan');
  for (const [d, r] of [[8, 0.6], [15, 0.8], [30, 0.9]]) {
    const x = sim(d, r);
    const day = n => (n ? `${n} (gün ${Math.ceil(n / d)})` : '—');
    console.log(`günde ${String(d).padStart(2)} level, %${Math.round(r * 100)} 3 yıldız`.padEnd(29), '|', day(x.marks.Lv5).padEnd(8), '|', day(x.marks.Lv8).padEnd(8), '|',
      day(x.marks.Lv12).padEnd(15), '|', day(x.marks.max).padEnd(18), '|', String(x.earned).padEnd(18), '|', x.left);
  }
  const x = sim(15, 0.8);
  console.log(`
  Günde 15 level senaryosunda kardan adam Lv5 (zor levellerde +4 hamle): level ${x.marks.snow5}, deniz feneri Lv5 (günde 5 ücretsiz "+5 hamle"): level ${x.marks.light5}`);
}
