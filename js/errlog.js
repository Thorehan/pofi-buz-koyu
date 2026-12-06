// Hata günlüğü: oyunda yakalanan hatalar bu cihazda tutulur (son 30 kayıt).
// Oyuncu ya da test eden kişi Ayarlar > Sorun bildir'den metni kopyalayıp gönderir.
// Ayrıca her yeni hatanın kısa özeti analitiğe 'js_error' olayı olarak gider (oturumda en çok 5; oyuncu veri paylaşımını kapattıysa gitmez).
// Aynı hata art arda gelirse yeni satır açılmaz, sayacı artar (kare döngüsünde tekrarlayan hata günlüğü doldurmasın).
// main.js'te ilk import olarak yüklenir ki açılışta çıkan hatalar da yakalansın.
import { track } from './analytics.js';

const KEY = 'pofi.err.v1';
const MAX = 30;
let context = () => ({});
let sentErr = 0;

function read() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function write(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* yer yoksa tutulmaz */ }
}

// O anki ekran ve level gibi bilgiler (main.js verir).
export function setErrContext(fn) { context = fn; }

// count: bu kayıt kaç kez yaşandı (kare döngüsü birikmiş kare sayısını tek seferde verir).
export function logError(message, stack = '', count = 1) {
  const list = read(), last = list[list.length - 1];
  const m = String(message || 'Bilinmeyen hata').slice(0, 300);
  const s = String(stack || '').split('\n').slice(0, 4).map(x => x.trim()).filter(Boolean).join(' | ').slice(0, 400);
  if (last && last.m === m && last.s === s) {
    last.n = (last.n || 1) + count;
    last.t = Date.now();
  } else {
    let c = {};
    try { c = context() || {}; } catch { /* bağlam alınamazsa boş kalır */ }
    list.push({ t: Date.now(), m, s, n: count, ...c });
    if (sentErr++ < 5) track('js_error', { msg: m.slice(0, 100), at: s.split(' | ')[0]?.slice(-100) || '', screen: c.ekran || '', level: c.level || 0 });
    while (list.length > MAX) list.shift();
  }
  write(list);
}

export const errList = () => read();
export function clearErrors() { write([]); }

// Kopyalanacak düz metin: sürüm, ekran boyutu, tarayıcı ve her hata.
export function errText() {
  const list = read(), ver = document.querySelector('.version')?.textContent || '';
  const head = [`Pofi: Buz Köyü ${ver} · hata kaydı · ${list.length} kayıt`, `Ekran ${innerWidth}x${innerHeight} · ${navigator.userAgent}`];
  const rows = list.map((e, i) => {
    const when = new Date(e.t).toLocaleString('tr-TR');
    const where = [e.ekran && `ekran: ${e.ekran}`, e.level && `level: ${e.level}`, e.oyun && `oynanan: ${e.oyun}`].filter(Boolean).join(', ');
    return `${i + 1}. ${when}${e.n > 1 ? ` (x${e.n})` : ''}${where ? ` [${where}]` : ''}\n   ${e.m}${e.s ? `\n   ${e.s}` : ''}`;
  });
  return [...head, '', ...rows].join('\n');
}

addEventListener('error', e => {
  if (e.target && e.target !== window) return; // görsel ya da ses yüklenemedi: oyun bunu zaten yedekle karşılar
  logError(e.message, e.error?.stack || `${e.filename || ''}:${e.lineno || ''}:${e.colno || ''}`);
}, true);
addEventListener('unhandledrejection', e => {
  const r = e.reason;
  logError(`Promise: ${r?.message || r}`, r?.stack);
});
