// Gerçek para satın alma. Ödeme altyapısı yerine simülasyon (ads.js gibi): gerçek entegrasyonda yalnızca bu dosya
// değişir (Google Play Billing / StoreKit), oyun kodu aynı Promise arayüzünü kullanır.
// IAP.live false iken satın alma kapalıdır (mağaza "yakında" der). Test panelinde "Test satın alma" açıkken
// satın alma bir simülasyon penceresiyle onaylanır; para alınmaz. (Tasarım istişaresi 4.7-4.9, 2026-12-06.)
import { IAP } from './config.js';
import { devState } from './clock.js';
import { track } from './ads.js';

export const iapOpen = () => IAP.live || !!devState.iapTest;

export function purchase(product) {
  return new Promise(resolve => {
    if (!iapOpen()) { resolve(false); return; }
    const L = document.getElementById('adLayer');
    const finish = ok => {
      L.classList.add('hidden');
      L.innerHTML = '';
      track(ok ? 'iap_purchase' : 'iap_cancel', { item: product.id, price: product.price });
      resolve(ok);
    };
    L.innerHTML = `<div class="ad-box">
      <div class="ad-tag">SATIN ALMA · TEST (PARA ALINMAZ)</div>
      <div class="ad-title">${product.name}</div>
      <button id="iapOk" class="btn primary big">Satın al · ${product.price}</button>
      <button id="iapNo" class="btn link">Vazgeç</button>
    </div>`;
    L.classList.remove('hidden');
    track('iap_start', { item: product.id });
    document.getElementById('iapOk').onclick = () => finish(true);
    document.getElementById('iapNo').onclick = () => finish(false);
  });
}
