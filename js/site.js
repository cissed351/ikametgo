/* ikametGO: dil seçimi, sayfa geçişi, menü, asistan, 3D dünya */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const ADLAR = { tr: 'Türkçe', en: 'English', ar: 'العربية', ru: 'Русский', fr: 'Français' };
let dil = 'tr', T = DILLER.tr;
// Site her yenilemede sıfırdan başlar. Tek istisna: mikrofona ilk kez izin verilince tarayıcı sayfayı yenileyebilir, o zaman kalınan yerden sürer.
const izin = {
  yaz(sn) { try { sessionStorage.setItem('ikametgo-izin', JSON.stringify({ son: Date.now() + sn * 1000, dil, sayfa, form: SAYFALAR.al() })); } catch { /* saklanamazsa baştan başlar */ } },
  sil() { try { sessionStorage.removeItem('ikametgo-izin'); } catch { /* yok */ } },
  al() { try { const o = JSON.parse(sessionStorage.getItem('ikametgo-izin')); this.sil(); return o?.son > Date.now() ? o : null; } catch { return null; } }
};
function yenilendi() {
  let once = false;
  // önizleme gibi çerçeve içinde açılınca yenileme ayırt edilemez, bu yüzden sekmeye işaret konur
  try { once = window !== top && !!sessionStorage.getItem('ikametgo-acildi'); sessionStorage.setItem('ikametgo-acildi', '1'); ['dil', 'belge', 'basvuru'].forEach(k => localStorage.removeItem('ikametgo-' + k)); sessionStorage.removeItem('ikametgo-form'); } catch { /* yok */ }
  return once || performance.getEntriesByType('navigation')[0]?.type === 'reload';
}

/* --- Diller --- */
$('#diller').innerHTML = Object.entries(ADLAR).map(([k, ad]) => `<li><button type="button" lang="${k}" data-dil="${k}" aria-pressed="false">${ad}</button></li>`).join('');
function dilSec(k) {
  dil = DILLER[k] ? k : 'tr'; T = DILLER[dil];
  const kok = document.documentElement; kok.lang = dil; kok.dir = dil === 'ar' ? 'rtl' : 'ltr';
  $$('[data-t]').forEach(e => e.textContent = T[e.dataset.t]);
  $$('[data-label]').forEach(e => e.setAttribute('aria-label', T[e.dataset.label]));
  $$('[data-dil]').forEach(b => b.setAttribute('aria-pressed', b.dataset.dil === dil));
  sus(); dinleBitir(); mikYazi(false); durum(''); balon(); asistanSifirla();
  SAYFALAR.ayarla(dil, bildir); VIDEO.ayarla(dil, T.vidE); ciz();
}
$('#diller').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { dilSec(b.dataset.dil); } });

/* --- Telefonda menü --- */
const burger = $('.burger');
const menu = ac => { burger.setAttribute('aria-expanded', ac); $('#ust').classList.toggle('open', ac); };
burger.addEventListener('click', () => menu(burger.getAttribute('aria-expanded') !== 'true'));
$('#ust').addEventListener('keydown', e => { if (e.key === 'Escape' && burger.offsetParent) { menu(false); burger.focus(); } });

/* --- Kısa bildirim --- */
let zaman;
function bildir(m) { const k = $('#bildirim'); k.textContent = ''; clearTimeout(zaman); requestAnimationFrame(() => k.textContent = m); zaman = setTimeout(() => k.textContent = '', 6000); }

/* --- Sayfa geçişi: adresin # işaretinden sonrası hangi sayfanın gösterileceğini söyler --- */
let sayfa = '', dunyaVar = false; // boş: ana sayfa
function ciz() {
  $('#gorunum-ana').hidden = !!sayfa; $('#sayfa').hidden = !sayfa; SAYFALAR.ciz(sayfa);
  if (!sayfa) document.title = T.title;
  $$('.main a, footer nav a').forEach(a => a.getAttribute('href') === '#' + sayfa ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (!sayfa && !dunyaVar && document.readyState === 'complete') { dunyaVar = true; dunyaKur(); }
}
function basaDon() {
  scrollTo({ top: 0, behavior: 'instant' });
  const h = $(sayfa ? '#sayfa h1' : '#gorunum-ana h1'); h.tabIndex = -1; h.focus({ preventScroll: true });
}
function adres() { const ad = location.hash.slice(1); return SAYFALAR.var(ad) ? ad : !ad || ad === 'ana' ? '' : null; }
function yonlen() {
  const ad = adres(); if (ad === null) return;
  sus(); dinleBitir(); VIDEO.dur(); bildir(''); menu(false); if (!pencere.hidden) asistan(false);
  sayfa = ad; ciz(); basaDon();
}
function ac(ad) { if (ad === sayfa) { ciz(); basaDon(); } else location.hash = ad || 'ana'; }
addEventListener('hashchange', yonlen);
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const ad = a.getAttribute('href').slice(1);
  if (ad === 'icerik') { e.preventDefault(); $('#icerik').focus({ preventScroll: true }); $('#icerik').scrollIntoView({ behavior: 'instant' }); return; }
  e.preventDefault(); menu(false); if (!pencere.hidden) asistan(false); ac(ad === 'ana' ? '' : ad);
});

/* --- Asistan: hazır soru ve cevaplar --- */
const pencere = $('#asistan'), log = $('#as-log'), giris = $('#as-soru');
let acan = null;
function satir(metin, ben) {
  const p = document.createElement('p'); if (ben) p.className = 'me';
  const kim = document.createElement('span'); kim.className = 'vh'; kim.textContent = (ben ? T.aYou : T.aT) + ': ';
  p.append(kim, metin); log.append(p); return p;
}
function asistanSifirla() {
  log.textContent = ''; satir(T.aHi);
  const ul = document.createElement('ul');
  T.qa.forEach(([s], i) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.dataset.i = i; li.append(b); ul.append(li); });
  log.append(ul);
}
function yanit(soru, q, sesli) {
  const cevap = q ? q[1] : T.aNo, ilgili = q && SAYFALAR.QAGIT[T.qa.indexOf(q)];
  const p = satir(soru, true); satir(cevap); durum('');
  if (ilgili) { const a = document.createElement('a'); a.href = '#' + ilgili; a.textContent = SAYFALAR.baslik(ilgili); a.className = 'ilgili'; log.append(a); }
  const b = document.createElement('button'); b.type = 'button'; b.className = 'oku';
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.500 9q2 3 0 6M19 6.500q4 5.500 0 11"/></svg><span></span>';
  b.lastChild.textContent = T.vRead; b.metin = cevap; if (SES) log.append(b);
  log.scrollTop = p.offsetTop - log.offsetTop - 10; if (sesli && SES) oku(b);
}

/* --- Sesli asistan: tarayıcının kendi konuşma özellikleri --- */
const KOD = { tr: 'tr-TR', en: 'en-US', ar: 'ar-SA', ru: 'ru-RU', fr: 'fr-FR' };
const SES = window.speechSynthesis, TANIMA = window.SpeechRecognition || window.webkitSpeechRecognition;
let okunan = null, kulak = null;
function durum(m) { $('#as-durum').textContent = m; }
function sus() { if (okunan) { const o = okunan; okunan = null; o.bitti(); } SES?.cancel(); }
// metni sesli okur; cihazda bu dil için ses yoksa false döner
function soyle(metin, bitti, olmadi) {
  sus(); dinleBitir(); VIDEO.dur();
  const sesler = SES?.getVoices() || [], ses = sesler.find(v => v.lang.toLowerCase().startsWith(dil));
  if (!SES || (sesler.length && !ses)) { olmadi(); return false; }
  const o = okunan = { bitti };
  // uzun metin yarıda kesilmesin diye cümle cümle okunur
  const c = metin.match(/[^.!?؟]+[.!?؟]*/g);
  c.forEach((x, i) => {
    const u = new SpeechSynthesisUtterance(x.trim()); u.lang = KOD[dil]; if (ses) u.voice = ses;
    if (i === c.length - 1) u.onend = () => { if (okunan === o) sus(); };
    u.onerror = e => { if (okunan === o && !/interrupted|canceled/.test(e.error)) { sus(); olmadi(); } };
    SES.speak(u);
  });
  return true;
}
function oku(b) {
  const yazi = b.lastChild;
  if (b.okunuyor) return sus();
  durum(''); b.okunuyor = soyle(b.metin, () => { b.okunuyor = false; yazi.textContent = T.vRead; }, () => durum(T.vMute));
  if (b.okunuyor) yazi.textContent = T.vHush;
}
/* Mikrofonu açar. goster(true/false): düğmenin görünümü, ara: konuşurken gelen yazı, son(metin, hata) */
function dinle(goster, ara, son) {
  sus(); dinleBitir(); VIDEO.dur(); let metin = '', hata = '';
  const k = kulak = new TANIMA(); k.goster = goster; k.lang = KOD[dil]; k.interimResults = true;
  k.onresult = e => { if (kulak === k) ara(metin = [...e.results].map(r => r[0].transcript).join('')); };
  k.onstart = () => izin.sil();
  k.onerror = e => hata = e.error;
  k.onend = () => { if (kulak !== k) return; kulak = null; if (hata === 'not-allowed') izin.yaz(5); else izin.sil(); goster(false); son(metin.trim(), /not-allowed|service|audio-capture|network|language/.test(hata)); };
  goster(true); izin.yaz(60); try { k.start(); } catch { dinleBitir(); son('', true); }
}
function dinleBitir() { if (kulak) { const k = kulak; kulak = null; izin.sil(); k.abort(); k.goster(false); } }

/* Penceredeki "Konuşarak sor" düğmesi: soruyu dinler, cevabı pencerede yazar ve okur */
const mik = $('#as-mik'); mik.hidden = !TANIMA;
function mikYazi(ac) { mik.setAttribute('aria-pressed', ac); mik.lastElementChild.textContent = ac ? T.vStop : T.vTalk; }
mik.addEventListener('click', () => {
  if (kulak) return kulak.stop();
  dinle(ac => { mikYazi(ac); durum(ac ? T.vOn : ''); }, m => giris.value = m, (metin, yok) => {
    giris.value = ''; if (metin) yanit(metin, bul(metin), true); else durum(yok ? T.vNo : T.vNone);
  });
});

/* --- Mikrofon düğmesi: dinler ve söylenen isteği sitede yapar (sözcükler js/komutlar.js içinde) --- */
const sesD = $('#as-ses'), bal = $('#balon'); let balZaman;
function balon(baslik = '', metin = '', kalsin = true) {
  clearTimeout(balZaman); bal.classList.toggle('ac', !!(baslik || metin));
  $('#bal-durum').textContent = baslik; $('#bal-metin').textContent = metin; $('#bal-kapat').hidden = !metin || !!kulak || !kalsin;
  if (!kalsin) balZaman = setTimeout(balon, 8000);
}
const git = s => { const e = $(s); e.scrollIntoView(); e.focus({ preventScroll: true }); };
function yap(is) {
  if (is === 'dur') return balon();
  if (is === 'asistan') { balon(); pencere.classList.add('sol'); return asistan(true, sesD); }
  if (is === 'ana') { ac(''); return balon(SAYFA[dil].g.ana, '', false); }
  if (is === 'durum') { if (sayfa) ac(''); setTimeout(() => git('#durumlar'), 60); return balon(T.sitH, '', false); }
  if (is === 'ust') { scrollTo(0, 0); return balon(T.vOk, '', false); }
  if (is === 'asagi') { scrollBy(0, innerHeight * .8); return balon(T.vOk, '', false); }
  if (is === 'ileri') return SAYFALAR.ileri() ? balon(T.vOk, '', false) : balon(T.vUnk, T.vEx);
  if (is === 'geri') { if (!SAYFALAR.geri()) { if (!sayfa) return balon(T.vUnk, T.vEx); history.back(); } return balon(T.vOk, '', false); }
  ac(is); balon(SAYFALAR.baslik(is), '', false);
}
function anla(soz) {
  const K = KOMUTLAR[dil]; let s = soz.toLocaleLowerCase(dil).replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
  if (dil === 'ar') s = s.replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  const yeni = Object.keys(K.dil).find(k => K.dil[k].test(s) || s.includes(ADLAR[k].toLocaleLowerCase(k)));
  if (yeni && (s.split(' ').length < 3 || K.gec.test(s))) { dilSec(yeni); return balon(ADLAR[yeni], '', false); }
  const is = K.is.find(x => x[1].test(s)), cevap = bul(soz)?.[1];
  // soru sorulduysa önce cevap, istek söylendiyse önce iş
  if (is && !(cevap && K.soru.test(s))) return yap(is[0]);
  if (!cevap) return balon(T.vUnk, T.vEx);
  balon('', cevap); soyle(cevap, () => {}, () => balon(cevap, T.vMute));
}
sesD.addEventListener('click', () => {
  if (kulak) return kulak.stop();
  if (!pencere.hidden) asistan(false);
  if (!TANIMA) return balon(T.vNo);
  dinle(ac => { sesD.classList.toggle('acik', ac); sesD.setAttribute('aria-pressed', ac); balon(ac ? T.vLis : '', ac ? T.vEx : ''); },
    m => $('#bal-metin').textContent = m,
    (metin, yok) => metin ? anla(metin) : balon(yok ? T.vNo : T.vNone, '', false));
});
VIDEO.oynayinca(() => { sus(); dinleBitir(); }); // video başlayınca asistan susar
const balKapat = () => { sus(); dinleBitir(); balon(); sesD.focus(); };
$('#bal-kapat').addEventListener('click', balKapat);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && bal.classList.contains('ac')) balKapat(); });

const sozcukler = s => s.toLocaleLowerCase(dil).split(/[^\p{L}\p{M}\p{N}]+/u).filter(w => w.length > 2);
function bul(soru) {
  const w = sozcukler(soru); let en = 0, sonuc = null;
  for (const q of T.qa) {
    const anahtar = sozcukler(q[2]), baslik = sozcukler(q[0]); let p = 0;
    for (const x of w) {
      if (anahtar.some(a => x.startsWith(a.slice(0, 5)) || (x.length > 3 && a.startsWith(x)))) p += 2;
      else if (x.length > 3 && baslik.includes(x)) p += .5;
    }
    if (p > en) { en = p; sonuc = q; }
  }
  return en >= 2 ? sonuc : null;
}
function asistan(ac, kim) {
  pencere.hidden = !ac; $('#as-ac').setAttribute('aria-expanded', ac); if (ac) balon();
  if (ac) { acan = kim; giris.focus(); } else sus(), dinleBitir(), durum(''), (acan || $('#as-ac')).focus();
}
$$('[data-asistan]').forEach(b => b.addEventListener('click', () => { if (pencere.hidden) pencere.classList.remove('sol'); asistan(pencere.hidden, b); }));
$('#as-kapat').addEventListener('click', () => asistan(false));
pencere.addEventListener('keydown', e => { if (e.key === 'Escape') asistan(false); });
log.addEventListener('click', e => { const b = e.target.closest('button'); if (b?.metin) oku(b); else if (b) yanit(T.qa[b.dataset.i][0], T.qa[b.dataset.i]); });
$('#as-form').addEventListener('submit', e => { e.preventDefault(); const s = giris.value.trim(); if (s) { yanit(s, bul(s)); giris.value = ''; } giris.focus(); });

/* --- 3D dünya: açılamazsa sabit resim kalır --- */
async function dunyaKur() {
  const yer = $('#dunya'), al = async u => URL.createObjectURL(await (await fetch(u)).blob());
  try {
    const [m, map, bump] = await Promise.all([import(new URL('js/globe.js', document.baseURI)), al('img/dunya.jpg'), al('img/dunya-kabartma.jpg')]);
    const dunya = await m.default(yer.querySelector('canvas'), { map, bump, label: yer.querySelector('.pin'), onStop: () => yer.classList.add('geldi') });
    yer.classList.add('on');
    // dünya en çok 4,5 saniye döner ve Türkiye'de durur (WCAG 2.2.2); hareket istemeyenlerde hiç dönmez
    dunya.gel(matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 4500);
  } catch (e) { console.info('3D dünya açılamadı, sabit resim gösteriliyor.', e.message); }
}

const yeniden = yenilendi(), kalan = izin.al();
if (kalan) { SAYFALAR.koy(kalan.form); sayfa = kalan.sayfa; }
else if (yeniden) { if (location.hash) try { history.replaceState(null, '', '#ana'); } catch { location.hash = 'ana'; } }
else sayfa = adres() || '';
dilSec(kalan?.dil || new URLSearchParams(location.search).get('dil') || 'tr');
if (yeniden && !kalan) { history.scrollRestoration = 'manual'; scrollTo({ top: 0, behavior: 'instant' }); }
if (document.readyState !== 'complete') addEventListener('load', () => { if (!sayfa && !dunyaVar) { dunyaVar = true; dunyaKur(); } });
}
