// Analitik: oyundaki bütün track() çağrıları buradan Firebase Analytics'e (GA4) gider (kullanıcı kararı 7.2, 2026-12-06).
// - FIREBASE.apiKey boşsa (config.js) hiçbir şey yüklenmez, olaylar yalnızca konsola yazılır.
// - Firebase, açılıştan sonra boşta kalınca CDN'den yüklenir; o ana kadarki olaylar sırada bekler. Çevrimdışıysa yüklenmez, oyun etkilenmez.
// - Reklam kişiselleştirme ve Google sinyalleri kapalı: veri yalnızca oyunun kendi ölçümü için.
// - Oyuncu Ayarlar > Kullanım verisi paylaş'ı kapatırsa toplama durur ve Firebase hiç yüklenmez.
// - Geliştirme makinesinde (localhost) veri gitmez; test panelinden "Analitiği bu cihazda dene" açılınca DebugView'a gider.
// Unity'ye taşınırsa olay adları ve parametreler aynı kalır (docs/analitik.md).
import { FIREBASE } from './config.js';
import { devState } from './clock.js';

const SDK = `https://www.gstatic.com/firebasejs/${FIREBASE.sdk}`;
const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) || location.protocol === 'file:';
const QUEUE_MAX = 100;

let enabled = false, started = false;
let fa = null; // { analytics, logEvent, setAnalyticsCollectionEnabled }
let queue = [];
export const analyticsInfo = { state: 'kapalı', sent: 0, last: '' };

const configured = () => !!(FIREBASE.apiKey && FIREBASE.appId && FIREBASE.measurementId);
const allowedHere = () => !local || !!devState.faDebug;

// GA4 kuralları: ad ve parametre adı en çok 40 karakter, harf/rakam/alt çizgi; değer metin (en çok 100) ya da sayı; en çok 25 parametre.
const NAME_OK = /^[a-zA-Z][a-zA-Z0-9_]{0,39}$/;
function clean(params) {
  const out = {};
  let n = 0;
  for (const [k, v] of Object.entries(params || {})) {
    if (n >= 25 || !NAME_OK.test(k) || /^(firebase_|google_|ga_)/.test(k) || v === null || v === undefined) continue;
    if (typeof v === 'boolean') out[k] = v ? 1 : 0;
    else if (typeof v === 'number') { if (!Number.isFinite(v)) continue; out[k] = v; }
    else out[k] = (typeof v === 'string' ? v : JSON.stringify(v)).slice(0, 100);
    n++;
  }
  if (devState.faDebug) out.debug_mode = true;
  return out;
}

export function track(name, params = {}) {
  console.debug('[analytics]', name, params);
  if (!enabled || !NAME_OK.test(name) || name.startsWith('dev_')) return;
  const p = clean(params);
  if (fa) send(name, p);
  else if (queue.length < QUEUE_MAX) queue.push([name, p]);
}

function send(name, p) {
  try {
    fa.logEvent(fa.analytics, name, p);
    analyticsInfo.sent++;
    analyticsInfo.last = name;
  } catch { /* analitik hatası oyunu durdurmaz */ }
}

async function load() {
  if (started) return;
  started = true;
  analyticsInfo.state = 'yükleniyor';
  try {
    const [{ initializeApp }, A] = await Promise.all([import(`${SDK}/firebase-app.js`), import(`${SDK}/firebase-analytics.js`)]);
    if (!(await A.isSupported())) { analyticsInfo.state = 'tarayıcı desteklemiyor'; queue = []; return; }
    const app = initializeApp({
      apiKey: FIREBASE.apiKey, authDomain: FIREBASE.authDomain, projectId: FIREBASE.projectId,
      storageBucket: FIREBASE.storageBucket, messagingSenderId: FIREBASE.messagingSenderId,
      appId: FIREBASE.appId, measurementId: FIREBASE.measurementId,
    });
    // Reklam amaçlı depolama ve kişiselleştirme hiç açılmaz; ölçüm, oyuncunun ayarına bağlı.
    A.setConsent({ ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: enabled ? 'granted' : 'denied' });
    const analytics = A.initializeAnalytics(app, {
      config: { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false },
    });
    fa = { analytics, logEvent: A.logEvent, setAnalyticsCollectionEnabled: A.setAnalyticsCollectionEnabled, setConsent: A.setConsent };
    fa.setAnalyticsCollectionEnabled(fa.analytics, enabled);
    analyticsInfo.state = enabled ? 'açık' : 'oyuncu kapattı';
    const q = queue; queue = [];
    if (enabled) for (const [n, p] of q) send(n, p);
  } catch {
    // Çevrimdışı ya da CDN'e ulaşılamadı: bu oturumda ölçüm yok, sıradakiler atılır.
    analyticsInfo.state = 'yüklenemedi (çevrimdışı?)';
    queue = [];
  }
}

// main.js açılışta bir kez çağırır. on: oyuncunun ayarı (Kullanım verisi paylaş).
export function startAnalytics(on) {
  if (!configured()) { analyticsInfo.state = 'yapılandırılmadı (config.js FIREBASE)'; return; }
  if (!allowedHere()) { analyticsInfo.state = 'geliştirme makinesi: gönderilmiyor'; return; }
  enabled = !!on;
  if (!enabled) { analyticsInfo.state = 'oyuncu kapattı'; return; }
  const go = () => setTimeout(load, 0);
  if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 4000 });
  else setTimeout(go, 1500);
}

// Ayarlardan aç/kapat. Kapatınca kuyruk silinir ve Firebase toplamayı durdurur.
export function setAnalyticsEnabled(on) {
  if (!configured() || !allowedHere()) return;
  enabled = !!on;
  if (!enabled) queue = [];
  if (fa) {
    try {
      fa.setConsent({ analytics_storage: enabled ? 'granted' : 'denied' });
      fa.setAnalyticsCollectionEnabled(fa.analytics, enabled);
    } catch { /* yok sayılır */ }
    analyticsInfo.state = enabled ? 'açık' : 'oyuncu kapattı';
  } else if (enabled) startAnalytics(true);
  else analyticsInfo.state = 'oyuncu kapattı';
}
