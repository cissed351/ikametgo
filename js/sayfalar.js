/* ikametGO: durum sayfaları, belgeler, başvuru formu, takip, yardım ve beyan.
   Yazılar js/metin/ klasöründe. Formdaki hiçbir bilgi internete gönderilmez. */
window.SAYFALAR = (() => {
  const kutu = document.querySelector('#sayfa'), $ = s => kutu.querySelector(s);
  const DURUMLAR = ['ogrenci', 'turist', 'aile', 'calisan', 'uzun-donem', 'uzatma'];
  const BELGE = {
    ogrenci: ['form', 'pasaport', 'foto', 'gelir', 'kart', 'sigorta', 'adres', 'okul'],
    turist: ['form', 'pasaport', 'foto', 'gelir', 'harc', 'sigorta', 'adres', 'gezi'],
    aile: ['form', 'pasaport', 'foto', 'harc', 'destekKimlik', 'destekGelir', 'aileSigorta', 'ailesabika', 'adresKayit', 'evlilik', 'cocuk'],
    'uzun-donem': ['form', 'pasaport', 'foto', 'harc', 'gelir', 'sigorta', 'adres', 'sabika', 'yardim', 'eskiIzin'],
    uzatma: ['form', 'pasaportN', 'foto', 'gelir', 'harc', 'sigorta', 'adres', 'okul']
  };
  const YEREL = { tr: 'tr-TR', en: 'en-GB', ar: 'ar-u-nu-latn-ca-gregory', ru: 'ru-RU', fr: 'fr-FR' };
  const OK = '<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const UNLEM = '<svg class="unlem" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6.500v7M12 17.200v.1"/></svg>';
  let dil = 'tr', T, M, bildir = () => {}, sayfa = '';

  /* --- Yardımcılar --- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const yaz = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
  const durumAdi = d => T['s' + (DURUMLAR.indexOf(d) + 1)];
  const simge = d => document.querySelector(`.cards a[href="#${d}"] svg`).outerHTML;
  const kasa = {}; // yazılanlar yalnız açık sayfada durur; sayfa yenilenince silinir
  const bugun = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const gunEkle = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const kod8 = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  const gunden = s => { const [y, a, g] = s.split('-').map(Number); return new Date(y, a - 1, g); };
  const tarihYaz = (d, haftaGunu) => new Intl.DateTimeFormat(YEREL[dil], { day: 'numeric', month: 'long', year: 'numeric', ...(haftaGunu && { weekday: 'long' }) }).format(d);

  function bas(baslik, metin, ikon = '') {
    return `<div class="bas"><div class="wrap"><nav class="yol" aria-label="${esc(M.g.yol)}"><ol><li><a href="#ana">${M.g.ana}</a></li><li aria-current="page">${esc(baslik)}</li></ol></nav>
      <div class="basyazi">${ikon}<div><h1 tabindex="-1">${esc(baslik)}</h1>${metin ? `<p>${metin}</p>` : ''}</div></div></div></div>`;
  }

  /* --- Belge listesi: işaretler cihazda kalır --- */
  const isaretler = d => kasa.belge?.[d] || [];
  function belgeListesi(d) {
    const secili = isaretler(d);
    return `<div class="belgeler" data-durum="${d}"><p class="sayac" role="status">${yaz(M.g.say, { n: secili.length, m: BELGE[d].length })}</p><div class="cubuk" aria-hidden="true"><i style="width:${secili.length / BELGE[d].length * 100}%"></i></div>
      <ul>${BELGE[d].map(b => `<li><input type="checkbox" id="b-${b}" value="${b}" aria-describedby="ba-${b}"${secili.includes(b) ? ' checked' : ''}><div><label for="b-${b}">${M.belge[b][0]}</label><p id="ba-${b}">${M.belge[b][1]}</p></div></li>`).join('')}</ul>
      <button type="button" class="sade" data-is="belge-temizle">${M.g.temizle}</button></div>`;
  }
  function belgeGuncelle(kap) {
    const d = kap.dataset.durum, secili = [...kap.querySelectorAll('input:checked')].map(i => i.value);
    kasa.belge = { ...kasa.belge, [d]: secili };
    kap.querySelector('.sayac').textContent = yaz(M.g.say, { n: secili.length, m: BELGE[d].length });
    kap.querySelector('.cubuk i').style.width = secili.length / BELGE[d].length * 100 + '%';
  }
  const TUR = { ogrenci: 5, turist: 0 };
  const kaynak = d => `<p class="kaynak">${M.g.guncel} <a href="${d === 'calisan' ? 'https://csgb.gov.tr/uigm/tr/calisma-izni/basvuru-turleri/' : d in TUR ? 'https://e-ikamet.goc.gov.tr/Ikamet/BasvuruIstenenBelgeler/BasvuruFormuIstenenBelgeler?tur=' + TUR[d] : 'https://e-ikamet.goc.gov.tr/'}">${d === 'calisan' ? M.g.kaynakC : d in TUR ? M.g.kaynak : 'e-ikamet.goc.gov.tr'}</a></p>`;
  const adimlar = a => `<ol class="adimlar">${a.map(([b, m]) => `<li><h3>${b}</h3><p>${m}</p></li>`).join('')}</ol>`;

  /* --- Durum sayfaları --- */
  function durumSayfasi(d) {
    const D = M.durum[d], calisan = d === 'calisan';
    return bas(durumAdi(d), D.p, simge(d)) + `<div class="wrap govde">
      <dl class="ozet">${D.ozet.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      ${calisan ? '' : `<p><a class="btn" href="#basvuru" data-tur="${d}">${M.g.basla}${OK}</a></p>`}
      <div class="iki">
        ${calisan ? '' : `<section><h2>${M.g.belgeH}</h2><p>${M.g.belgeP}</p>${belgeListesi(d)}</section>`}
        <section><h2>${M.g.adimH}</h2>${adimlar(D.adim || (d === 'uzatma' ? M.adimP : M.adimR))}</section>
        ${calisan ? notlar(D) : ''}
      </div>
      ${calisan ? '' : notlar(D)}
      ${kaynak(d)}
      <nav class="diger" aria-labelledby="dg"><h2 id="dg">${M.g.digerH}</h2><ul>${DURUMLAR.filter(x => x !== d).map(x => `<li><a href="#${x}">${durumAdi(x)}</a></li>`).join('')}</ul></nav></div>`;
  }
  const notlar = D => `<section class="notlar"><h2>${M.g.notH}</h2><ul>${D.not.map(n => `<li>${n}</li>`).join('')}</ul></section>`;

  /* --- Gerekli belgeler --- */
  let belgeDurum = 'ogrenci';
  function belgelerSayfasi() {
    const d = belgeDurum;
    return bas(T.n3, M.g.belgelerP) + `<div class="wrap govde dar"><div class="alan"><label for="belge-durum">${M.g.durum}</label><select id="belge-durum">${DURUMLAR.map(x => `<option value="${x}"${x === d ? ' selected' : ''}>${durumAdi(x)}</option>`).join('')}</select></div>
      <h2>${durumAdi(d)}</h2>${d === 'calisan' ? `<p>${M.durum.calisan.p}</p>` : `<p>${M.g.belgeP}</p>${belgeListesi(d)}`}
      <p class="sira"><a class="btn line" href="#${d}">${M.g.ayrinti}</a>${d === 'calisan' ? '' : ` <a class="btn" href="#basvuru" data-tur="${d}">${M.g.basla}${OK}</a>`}</p>${kaynak(d)}</div>`;
  }

  /* --- Yardım --- */
  const QAGIT = ['belgeler', 'calisan', 'basvuru', 'ogrenci', 'basvuru', ''];
  function yardimSayfasi() {
    return bas(T.n4, M.y.p) + `<div class="wrap govde"><ul class="kanallar">
      <li><h2>${T.k1}</h2><p>${T.k1d}</p><p>${M.y.ara}: <a href="tel:157" dir="ltr">157</a><br>${M.y.yurt}: <a href="tel:+903121571122" dir="ltr">+90 312 157 11 22</a></p></li>
      <li><h2>${T.k2}</h2><p>${T.k2d}</p><p><button type="button" class="btn" data-asistan>${T.k2b}</button></p></li>
      <li><h2>${M.y.sesH}</h2><p>${M.y.sesP}</p></li>
      <li><h2>${T.k3}</h2><p>${T.k3d}</p></li></ul>
      <section class="sss"><h2>${M.y.sssH}</h2>${T.qa.map(([s, c], i) => `<details><summary>${s}</summary><p>${c}</p>${QAGIT[i] ? `<p><a href="#${QAGIT[i]}">${baslik(QAGIT[i])}</a></p>` : ''}</details>`).join('')}</section>
      <section><h2>${M.y.nasilH}</h2><ul class="nasil">${M.y.nasil.map(([b, m]) => `<li><h3>${b}</h3><p>${m}</p></li>`).join('')}</ul></section></div>`;
  }

  /* --- Erişilebilirlik beyanı --- */
  const beyanSayfasi = () => bas(T.f2, M.b.p) + `<div class="wrap govde dar beyan">${M.b.k.map(([b, m]) => `<h2>${b}</h2>${m.length > 1 ? `<ul>${m.map(x => `<li>${x}</li>`).join('')}</ul>` : `<p>${m[0]}</p>`}`).join('')}<p class="kaynak">${M.b.tarih}</p></div>`;

  /* --- Başvuru formu --- */
  const ULKELER = 'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KP KR XK KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PS PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA SS ES LK SD SR SE CH SY TJ TZ TH TL TG TO TT TN TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW'.split(' ');
  const ILLER = 'Adana,Adıyaman,Afyonkarahisar,Ağrı,Aksaray,Amasya,Ankara,Antalya,Ardahan,Artvin,Aydın,Balıkesir,Bartın,Batman,Bayburt,Bilecik,Bingöl,Bitlis,Bolu,Burdur,Bursa,Çanakkale,Çankırı,Çorum,Denizli,Diyarbakır,Düzce,Edirne,Elazığ,Erzincan,Erzurum,Eskişehir,Gaziantep,Giresun,Gümüşhane,Hakkâri,Hatay,Iğdır,Isparta,İstanbul,İzmir,Kahramanmaraş,Karabük,Karaman,Kars,Kastamonu,Kayseri,Kırıkkale,Kırklareli,Kırşehir,Kilis,Kocaeli,Konya,Kütahya,Malatya,Manisa,Mardin,Mersin,Muğla,Muş,Nevşehir,Niğde,Ordu,Osmaniye,Rize,Sakarya,Samsun,Siirt,Sinop,Sivas,Şanlıurfa,Şırnak,Tekirdağ,Tokat,Trabzon,Tunceli,Uşak,Van,Yalova,Yozgat,Zonguldak'.split(',');
  const BOS = () => ({ adim: 0, v: {}, denendi: false, don: false, bitti: null });
  let S = BOS(), G = null;
  const F = () => M.f;
  const secenek = (...k) => k.map(x => [x, F()[x]]);

  // Her adımın alanları: tip, etiket, ipucu, zorunlu mu, kontrol
  const adKontrol = v => (v.match(/\p{L}/gu) || []).length < 2 || /\d/.test(v) ? 'eAd' : '';
  function alanlar(adim) {
    const f = F(), v = S.v;
    if (adim === 0) return [{ id: 'tur', tip: 'radyo', ad: f.tur, sec: DURUMLAR.map((d, i) => [d, durumAdi(d), T[`s${i + 1}d`]]) }];
    if (adim === 1) return [
      { id: 'ad', ad: f.ad, ipucu: f.adH, ac: 'given-name', k: adKontrol }, { id: 'soyad', ad: f.soyad, ipucu: f.adH, ac: 'family-name', k: adKontrol },
      { id: 'dogum', tip: 'tarih', ad: f.dogum, ipucu: f.dogumH, ac: 'bday', k: t => t > new Date() ? 'eGelecek' : t.getFullYear() < 1900 ? 'eTarih' : '' },
      { id: 'cins', tip: 'radyo', yan: 1, ad: f.cins, sec: secenek('kadin', 'erkek') },
      { id: 'uyruk', tip: 'sec', ad: f.uyruk, sec: ulkeler() },
      { id: 'pasaport', ad: f.pasaport, ipucu: f.pasaportH, k: x => /^[A-Za-z0-9]{5,15}$/.test(x.replace(/\s/g, '')) ? '' : 'ePas' },
      { id: 'anne', ad: f.anne, k: adKontrol }, { id: 'baba', ad: f.baba, k: adKontrol }];
    if (adim === 2) return [
      { id: 'tercih', tip: 'radyo', yan: 1, ad: f.tercih, sec: secenek('eposta', 'sms') },
      { id: 'eposta', tur: 'email', ad: f.epostaL, ipucu: f.epostaH, ac: 'email', istege: v.tercih !== 'eposta', k: x => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x) ? '' : 'ePosta' },
      { id: 'tel', tur: 'tel', ad: f.tel, ipucu: f.telH, ac: 'tel', istege: v.tercih !== 'sms', k: x => /^\+[\d\s().-]+$/.test(x) && /^\d{8,15}$/.test(x.replace(/\D/g, '')) ? '' : 'eTel' },
      { id: 'il', tip: 'sec', ad: f.il, sec: ILLER.map(x => [x, x]) },
      { id: 'adres', tip: 'uzun', ad: f.adres, ipucu: f.adresH, ac: 'street-address' }];
    if (adim === 3) return {
      ogrenci: [{ id: 'okulTur', tip: 'radyo', ad: f.okulTur, sec: secenek('uni', 'lise', 'turkce', 'degisim') }, { id: 'okul', ad: f.okul }, { id: 'sigorta', tip: 'radyo', ad: f.sigorta, sec: secenek('ozel', 'gss', 'yok') }],
      turist: [{ id: 'neden', tip: 'radyo', ad: f.neden, sec: secenek('gezi', 'tedavi', 'is', 'tasinmaz', 'diger') }, { id: 'sureAy', kisa: 1, ad: f.sureAy, ipucu: f.sureAyH, k: x => /^\d+$/.test(x) && +x >= 1 && +x <= 24 ? '' : 'eAy' }],
      aile: [{ id: 'yakin', tip: 'radyo', ad: f.yakin, sec: secenek('es', 'ana') }, { id: 'destekAd', ad: f.destekAd, k: adKontrol }, { id: 'destekD', tip: 'radyo', ad: f.destekD, sec: secenek('tc', 'yabanci') }],
      'uzun-donem': [{ id: 'yil8', kisa: 1, ad: f.yil8, ipucu: f.yil8H, k: x => !/^\d+$/.test(x) ? 'eYilS' : +x < 8 ? 'eYil8' : '' }],
      uzatma: [{ id: 'izinNo', ad: f.izinNo, ipucu: f.izinNoH, k: x => /^[A-Za-z0-9]{5,15}$/.test(x.replace(/\s/g, '')) ? '' : 'ePas' }, { id: 'bitis', tip: 'tarih', ad: f.bitis, ipucu: f.bitisH, k: t => t < bugun() ? 'eBitti' : gunEkle(t, -60) > bugun() ? 'eErken' : '' }]
    }[v.tur] || [];
    if (adim === 4) return v.tur === 'uzatma' ? [] : [
      { id: 'rgun', tip: 'sec', ad: f.rgun, sec: gunler().map(g => [kod8(g), tarihYaz(g, true)]) },
      { id: 'rsaat', tip: 'radyo', yan: 1, ad: f.rsaat, sec: SAATLER.map(s => [s, s + (doluMu(v.rgun, s) ? ` (${f.dolu})` : ''), '', doluMu(v.rgun, s)]) }];
    return [];
  }
  function ulkeler() {
    const ad = new Intl.DisplayNames([dil], { type: 'region' });
    return ULKELER.map(k => [k, ad.of(k)]).sort((a, b) => a[1].localeCompare(b[1], dil)).concat([['XX', F().vatansiz]]);
  }
  const SAATLER = ['09:30', '10:30', '11:30', '13:30', '14:30', '15:30'], TATIL = ['1-1', '4-23', '5-1', '5-19', '7-15', '8-30', '10-29'];
  function gunler() {
    const l = []; for (let g = gunEkle(bugun(), 4); l.length < 8; g = gunEkle(g, 1)) if (g.getDay() % 6 && !TATIL.includes(`${g.getMonth() + 1}-${g.getDate()}`)) l.push(g);
    return l;
  }
  const doluMu = (g, s) => !!g && (+g.slice(-2) + SAATLER.indexOf(s)) % 3 === 0;
  const tarihOku = o => {
    const [g, a, y] = ['g', 'a', 'y'].map(k => (o?.[k] || '').trim());
    if (!/^\d{1,2}$/.test(g) || !/^\d{1,2}$/.test(a) || !/^\d{4}$/.test(y)) return null;
    const t = new Date(+y, a - 1, +g); return t.getDate() === +g && t.getMonth() === a - 1 ? t : null;
  };
  function hataBul(a) {
    const v = S.v[a.id], f = F(), h = (k, d) => yaz(f[k], { x: a.ad, d });
    if (a.tip === 'tarih') {
      if (!v || !(v.g || v.a || v.y)) return h('eBos');
      const t = tarihOku(v); if (!t) return h('eTarih');
      const k = a.k?.(t); return k ? h(k, k === 'eErken' ? tarihYaz(gunEkle(t, -60)) : '') : '';
    }
    const m = (v || '').trim();
    if (!m) return a.istege ? '' : h(a.tip === 'radyo' || a.tip === 'sec' ? 'eSec' : 'eBos');
    if (a.sec && !a.sec.some(s => s[0] === m && !s[3])) return h('eSec');
    const k = a.k?.(m); return k ? h(k) : '';
  }
  const hatalar = adim => adim === 0 && S.v.tur === 'calisan' ? [] : alanlar(adim).map(a => [a, hataBul(a)]).filter(x => x[1]);
  const odakId = a => a.tip === 'radyo' ? `f-${a.id}-0` : a.tip === 'tarih' ? `f-${a.id}-g` : `f-${a.id}`;

  function alanHtml(a, hata) {
    const f = F(), v = S.v[a.id], id = `f-${a.id}`, isaret = a.istege ? ` <span class="bilgi">(${f.istege})</span>` : ` <span class="yildiz" aria-hidden="true">*</span> <span class="bilgi">(${f.zor})</span>`;
    const acik = [a.ipucu && `${id}-i`, hata && `${id}-h`].filter(Boolean).join(' '), tan = (acik ? ` aria-describedby="${acik}"` : '') + (hata ? ' aria-invalid="true"' : '');
    const ipucu = a.ipucu ? `<p class="ipucu" id="${id}-i">${a.ipucu}</p>` : '', hataP = `<p class="hata" id="${id}-h"${hata ? '' : ' hidden'}>${UNLEM}<span><b>${f.hata}:</b> <span>${esc(hata || '')}</span></span></p>`;
    const zor = a.istege ? '' : ' aria-required="true"';
    if (a.tip === 'radyo') return `<fieldset class="alan${hata ? ' hatali' : ''}" id="${id}"${acik ? ` aria-describedby="${acik}"` : ''}><legend>${a.ad}${isaret}</legend>${ipucu}${hataP}<div class="radyolar${a.yan ? ' yan' : ''}">${a.sec.map(([d, ad, alt, kapali], i) =>
      `<label class="radyo"><input type="radio" name="${a.id}" id="${id}-${i}" value="${d}"${v === d && !kapali ? ' checked' : ''}${kapali ? ' disabled' : ''}><span>${ad}${alt ? `<small>${alt}</small>` : ''}</span></label>`).join('')}</div></fieldset>`;
    if (a.tip === 'tarih') return `<fieldset class="alan${hata ? ' hatali' : ''}" id="${id}"${acik ? ` aria-describedby="${acik}"` : ''}><legend>${a.ad}${isaret}</legend>${ipucu}${hataP}<div class="tarih">${[['g', f.gun, 2, 'day'], ['a', f.ay, 2, 'month'], ['y', f.yil, 4, 'year']].map(([k, ad, n, ac]) =>
      `<div><label for="${id}-${k}">${ad}</label><input id="${id}-${k}" name="${a.id}.${k}" inputmode="numeric" maxlength="${n}" value="${esc(v?.[k] || '')}"${zor}${hata ? ' aria-invalid="true"' : ''}${a.ac ? ` autocomplete="${a.ac}-${ac}"` : ' autocomplete="off"'}></div>`).join('')}</div></fieldset>`;
    const giris = a.tip === 'sec' ? `<select id="${id}" name="${a.id}"${zor}${tan}><option value="">${f.sec}</option>${a.sec.map(([d, ad]) => `<option value="${d}"${v === d ? ' selected' : ''}>${ad}</option>`).join('')}</select>`
      : a.tip === 'uzun' ? `<textarea id="${id}" name="${a.id}" rows="3" autocomplete="${a.ac}"${zor}${tan}>${esc(v || '')}</textarea>`
      : `<input id="${id}" name="${a.id}" type="${a.tur || 'text'}"${a.kisa ? ' class="kisa" inputmode="numeric" maxlength="3"' : ''} autocomplete="${a.ac || 'off'}"${a.tur ? ' dir="ltr"' : ''} value="${esc(v || '')}"${zor}${tan}>`;
    return `<div class="alan${hata ? ' hatali' : ''}"><label for="${id}">${a.ad}${isaret}</label>${ipucu}${hataP}${giris}</div>`;
  }
  const adimAdi = i => i === 4 && S.v.tur === 'uzatma' ? F().adimPosta : F().adim[i];
  const hataOzeti = l => l.length ? `<div class="hataozet" id="hataozet" tabindex="-1"><h3>${UNLEM}${yaz(F().hataH, { n: l.length })}</h3><ul>${l.map(([id, m]) => `<li><a href="#${id}" data-odak="${id}">${esc(m)}</a></li>`).join('')}</ul></div>` : '';

  function degerYaz(a) {
    const v = S.v[a.id];
    if (a.tip === 'tarih') { const t = tarihOku(v); return t ? tarihYaz(t) : ''; }
    return a.sec ? a.sec.find(s => s[0] === v)?.[1] || '' : v || '';
  }
  function kontrolAdimi() {
    const f = F(), t = tarihOku(S.v.dogum), kucuk = t && gunEkle(new Date(t.getFullYear() + 18, t.getMonth(), t.getDate()), 0) > bugun(), d = S.v.tur;
    const satir = (a, b, ltr) => `<div><dt>${a}</dt><dd>${ltr ? `<span dir="ltr">${esc(b)}</span>` : esc(b)}</dd></div>`;
    return `<p>${f.kontrolP}</p>${[0, 1, 2, 3, 4].map(i => `<section class="kontrol"><h3>${adimAdi(i)}</h3><button type="button" class="sade" data-git="${i}">${f.degistir}<span class="vh">: ${adimAdi(i)}</span></button>
      <dl>${alanlar(i).filter(a => i !== 0).map(a => degerYaz(a) ? satir(a.ad, degerYaz(a), ['eposta', 'tel', 'pasaport', 'izinNo'].includes(a.id)) : '').join('')}${i === 0 ? satir(M.g.durum, durumAdi(d)) : ''}${i === 4 ? satir(f.hazir, yaz(M.g.say, { n: isaretler(d).length, m: BELGE[d].length })) : ''}</dl></section>`).join('')}
      ${kucuk ? `<p class="kutu">${f.kucuk}</p>` : ''}${guvenlik()}
      <div class="alan${G.onayHata ? ' hatali' : ''}"><p class="hata" id="f-onay-h"${G.onayHata ? '' : ' hidden'}>${UNLEM}<span><b>${f.hata}:</b> <span>${f.eOnay}</span></span></p><label class="radyo"><input type="checkbox" id="f-onay" name="onay" aria-required="true"${G.onay ? ' checked' : ''}${G.onayHata ? ' aria-invalid="true" aria-describedby="f-onay-h"' : ''}><span>${f.onay} <span class="yildiz" aria-hidden="true">*</span> <span class="bilgi">(${f.zor})</span></span></label></div>`;
  }

  /* Güvenlik sorusu: resim, ses ya da basit soru */
  const rast = n => Math.floor(Math.random() * n);
  function yeniKod(yontem) {
    const h = yontem === 'sesli' ? '0123456789' : 'ACDEFHJKMNPRTUVWXY34679';
    G = { ...G, yontem, kod: Array.from({ length: 5 }, () => h[rast(h.length)]).join(''), a: 2 + rast(7), b: 1 + rast(8), yazilan: '' };
  }
  const guvHata = () => !G.hata ? '' : G.hata === 'kodBos' ? yaz(F().eBos, { x: G.yontem === 'soru' ? yaz(F().soruL, G) : F().kod }) : F()[G.hata];
  function guvenlik() {
    const f = F(); if (!G) yeniKod('resim');
    const y = G.yontem, soru = y === 'soru', hata = guvHata();
    return `<fieldset class="alan guv"><legend>${f.guvH}</legend><p class="ipucu">${f.guvP}</p><div class="radyolar">${['resim', 'sesli', 'soru'].map((k, i) => `<label class="radyo"><input type="radio" name="yontem" id="f-yontem-${i}" value="${k}"${y === k ? ' checked' : ''}><span>${f[k]}</span></label>`).join('')}</div>
      <div class="kodkutu">${y === 'resim' ? `<canvas id="kodresim" width="260" height="84" role="img" aria-label="${esc(f.kodAlt)}"></canvas><button type="button" class="btn line" data-is="yenikod">${f.yeniKod}</button>` : y === 'sesli' ? `<button type="button" class="btn line" data-is="dinle">${f.dinle}</button><button type="button" class="btn line" data-is="yenikod">${f.yeniKod}</button>` : ''}
      <div class="alan${hata ? ' hatali' : ''}"><label for="f-kod">${soru ? yaz(f.soruL, G) : f.kod} <span class="yildiz" aria-hidden="true">*</span> <span class="bilgi">(${f.zor})</span></label><p class="ipucu" id="f-kod-i">${soru ? f.soruH : f.kodH}</p><p class="hata" id="f-kod-h"${hata ? '' : ' hidden'}>${UNLEM}<span><b>${f.hata}:</b> <span>${hata}</span></span></p>
      <input id="f-kod" name="kod" class="orta" dir="ltr" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-required="true"${soru ? ' inputmode="numeric"' : ''} value="${esc(G.yazilan)}" aria-describedby="f-kod-i${hata ? ' f-kod-h' : ''}"${hata ? ' aria-invalid="true"' : ''}></div><p id="kod-durum" role="status"></p></div></fieldset>`;
  }
  function kodCiz() {
    const c = $('#kodresim'); if (!c) return; const x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, 260, 84); x.fillStyle = '#a50021'; x.font = '700 44px Onest, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    [...G.kod].forEach((h, i) => { x.save(); x.translate(34 + i * 48, 42 + (i % 2 ? 8 : -6)); x.rotate((i % 2 ? 1 : -1) * .2); x.fillText(h, 0, 0); x.restore(); });
    x.strokeStyle = '#a50021'; x.lineWidth = 2; x.beginPath(); x.moveTo(6, 60); x.bezierCurveTo(80, 0, 160, 90, 254, 26); x.stroke();
  }
  function kodOku() {
    const s = window.speechSynthesis, sesler = s?.getVoices() || [], ses = sesler.find(v => v.lang.toLowerCase().startsWith(dil)), yok = () => $('#kod-durum') && ($('#kod-durum').textContent = F().sesYok);
    $('#kod-durum').textContent = ''; if (!s || (sesler.length && !ses)) return yok();
    s.cancel(); const u = new SpeechSynthesisUtterance([...G.kod].join(', ')); u.lang = YEREL[dil].slice(0, 5).replace(/^ar.*/, 'ar-SA'); if (ses) u.voice = ses; u.rate = .7;
    u.onerror = e => /interrupted|canceled/.test(e.error) || yok(); s.speak(u);
  }

  function formSayfasi() {
    const f = F();
    if (S.bitti) return sonSayfasi();
    const i = S.adim, l = S.denendi ? hatalar(i) : [], hataOf = Object.fromEntries(l.map(([a, m]) => [a.id, m]));
    if (i === 5 && !G) yeniKod('resim');
    const ozet = i === 5 ? [G.hata && ['f-kod', guvHata()], G.onayHata && ['f-onay', f.eOnay]].filter(Boolean) : l.map(([a, m]) => [odakId(a), m]);
    const calisan = i === 0 && S.v.tur === 'calisan';
    return bas(f.h, `${f.giris} ${f.gizli}`) + `<div class="wrap govde dar"><ol class="ilerleme" aria-hidden="true">${f.adim.map((a, k) => `<li class="${k < i ? 'bitti' : k === i ? 'simdi' : ''}"><i></i><span>${adimAdi(k)}</span></li>`).join('')}</ol>
      <form id="form" novalidate autocomplete="on"><h2 id="adimbas" tabindex="-1"><small>${yaz(f.no, { n: i + 1, m: 6 })}</small> ${adimAdi(i)}</h2>
      ${hataOzeti(ozet)}${i === 4 ? '' : `<p class="yildizp">${f.yildiz}</p>`}
      ${i === 4 ? `<h3>${M.g.belgeH}</h3><p>${M.g.belgeP}</p>${belgeListesi(S.v.tur)}${S.v.tur === 'uzatma' ? `<p class="kutu">${f.postaP}</p>` : `<h3>${f.randH}</h3><p>${f.randP.replace('{il}', esc(S.v.il))}</p><p class="yildizp">${f.yildiz}</p>`}` : ''}
      <div class="alanlar">${alanlar(i).map(a => alanHtml(a, hataOf[a.id])).join('')}</div>
      ${i === 5 ? kontrolAdimi() : ''}
      ${calisan ? `<div class="kutu" role="status"><h3>${f.calisanH}</h3><p>${f.calisanP} <a href="#calisan">${M.g.ayrinti}</a></p></div>` : ''}
      <div class="sira">${calisan ? '' : `<button class="btn">${i === 5 ? f.gonder : S.don ? f.kontrol : f.devam}${OK}</button>`}${i ? `<button type="button" class="btn line" data-is="geri">${f.geri}</button>` : ''}</div>
      <div class="altis">${i < 4 && i ? `<button type="button" class="sade" data-is="ornek">${f.ornek}</button>` : ''}<span id="temizlik"><button type="button" class="sade" data-is="temizle">${f.temizle}</button></span></div></form></div>`;
  }
  function sonSayfasi() {
    const f = F(), b = S.bitti, posta = !b.randevu;
    return bas(f.sonH, f.sonP) + `<div class="wrap govde dar"><div class="numara"><p>${f.sonNo}</p><p class="no" dir="ltr">${b.no}</p><button type="button" class="btn line" data-is="kopya">${f.kopya}</button></div>
      <h2>${f.simdi}</h2><ol class="sonadim">${(posta ? f.sonPo : f.sonR).map(x => `<li>${yaz(x, { d: posta ? '' : `${tarihYaz(gunden(b.randevu.gun), true)}, <span dir="ltr">${b.randevu.saat}</span>` })}</li>`).join('')}</ol>
      <p class="sira"><a class="btn" href="#takip">${f.takip}${OK}</a> <button type="button" class="btn line" data-is="yeni">${f.yeni}</button></p></div>`;
  }

  const ORNEK = [{}, { ad: 'Amira', soyad: 'Haddad', dogum: { g: '14', a: '3', y: '2004' }, cins: 'kadin', uyruk: 'JO', pasaport: 'N1234567', anne: 'Layla', baba: 'Omar' },
    { tercih: 'eposta', eposta: 'amira@ornek.com', tel: '+90 555 123 45 67', il: 'İzmir', adres: 'Örnek Mah. Deneme Sok. No: 5 D: 3, Bornova' }];
  const ORNEK3 = { ogrenci: { okulTur: 'uni', okul: 'Örnek Üniversitesi', sigorta: 'ozel' }, turist: { neden: 'gezi', sureAy: '6' }, aile: { yakin: 'es', destekAd: 'Kerem Yıldız', destekD: 'tc' }, 'uzun-donem': { yil8: '9' } };
  function formCiz(odak) { if (sayfa !== 'basvuru') return; kutu.innerHTML = formSayfasi(); kodCiz(); baslikYaz(); if (odak) { const e = document.getElementById(odak); if (e) { e.focus({ preventScroll: true }); e.scrollIntoView({ block: odak === 'adimbas' || odak === 'hataozet' ? 'start' : 'center', behavior: 'instant' }); } } }
  function adimaGit(n) { bildir(''); S.adim = n; S.denendi = false; if (n === 5) { S.don = false; G = null; } formCiz('adimbas'); }
  function ileri() {
    if (S.adim === 5) return gonder();
    const l = hatalar(S.adim); if (S.v.tur === 'calisan') return;
    if (l.length) { S.denendi = true; return formCiz('hataozet'); }
    adimaGit(S.don ? ilkEksik(5) : S.adim + 1);
  }
  // başvuru türü değişince eksik kalan ilk adımı bulur
  const ilkEksik = son => { for (let i = 0; i < son; i++) if (hatalar(i).length) return i; return son; };
  function gonder() {
    const dogru = G.yontem === 'soru' ? G.yazilan.trim() !== '' && +G.yazilan === G.a + G.b : G.yazilan.replace(/\s/g, '').toUpperCase() === G.kod;
    G.hata = dogru ? '' : !G.yazilan.trim() ? 'kodBos' : G.yontem === 'soru' ? 'eSoru' : 'eKod'; G.onayHata = !G.onay;
    if (G.hata && G.hata !== 'kodBos') yeniKod(G.yontem);
    if (G.hata || G.onayHata) return formCiz('hataozet');
    const n = ilkEksik(5); if (n < 5) { S.adim = n; S.denendi = true; return formCiz('hataozet'); }
    const b = { no: 'IKG-' + (200000 + rast(800000)), tur: S.v.tur, tarih: kod8(new Date()), randevu: S.v.tur === 'uzatma' ? null : { gun: S.v.rgun, saat: S.v.rsaat } };
    kasa.basvuru = b; S = { ...BOS(), bitti: b }; G = null; takipNo = b.no; takipSonuc = null; formCiz(); ustte();
  }

  /* --- Başvuru takibi --- */
  let takipNo = '', takipHata = '', takipSonuc = null;
  const ORNEKLER = { 'IKG-100001': ['alindi', 'ogrenci', -3], 'IKG-100002': ['inceleme', 'aile', -40], 'IKG-100003': ['eksik', 'ogrenci', -25], 'IKG-100004': ['onay', 'turist', -80] };
  function takipBul(no) {
    takipNo = no; takipHata = ''; takipSonuc = null; const n = no.trim().toUpperCase().replace(/\s|-/g, '').replace(/^IKG/, 'IKG-'), b = kasa.basvuru;
    if (!no.trim()) takipHata = 'eBos'; else if (!/^IKG-\d{6}$/.test(n)) takipHata = 'eBicim';
    else if (b?.no === n) takipSonuc = { ...b, hal: b.randevu ? 'alindi' : 'posta' };
    else if (ORNEKLER[n]) { const [hal, tur, g] = ORNEKLER[n]; takipSonuc = { no: n, hal, tur, tarih: kod8(gunEkle(new Date(), g)), randevu: hal === 'alindi' ? { gun: kod8(gunler()[1]), saat: '10:30' } : null }; }
    else takipHata = 'eYok';
    if (takipSonuc) takipNo = n; kutu.innerHTML = takipSayfasi(); baslikYaz(); const e = $(takipSonuc ? '#sonuc-h' : '#takip-no'); e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'center', behavior: 'instant' });
  }
  function takipSayfasi() {
    const t = M.t, h = takipHata && t[takipHata], b = kasa.basvuru, s = takipSonuc;
    const sira = s && { alindi: 1, posta: 1, eksik: 1, inceleme: 2, onay: 4 }[s.hal];
    return bas(T.n2, t.p) + `<div class="wrap govde dar"><form id="takipform" novalidate><div class="alan${h ? ' hatali' : ''}"><label for="takip-no">${t.no} <span class="yildiz" aria-hidden="true">*</span> <span class="bilgi">(${M.f.zor})</span></label><p class="ipucu" id="takip-i">${t.noH}</p>
      <p class="hata" id="takip-h"${h ? '' : ' hidden'}>${UNLEM}<span><b>${M.f.hata}:</b> <span>${h}</span></span></p>
      <div class="yanyana"><input id="takip-no" class="orta" dir="ltr" autocomplete="off" spellcheck="false" aria-required="true" value="${esc(takipNo)}" aria-describedby="takip-i${h ? ' takip-h' : ''}"${h ? ' aria-invalid="true"' : ''}><button class="btn">${t.bul}</button></div></div></form>
      ${b ? `<p class="numaralar">${t.cihaz}: <button type="button" class="sade" data-no="${b.no}" dir="ltr">${b.no}</button></p>` : ''}
      <p class="numaralar">${t.dene}: ${Object.keys(ORNEKLER).map(n => `<button type="button" class="sade" data-no="${n}" dir="ltr">${n}</button>`).join(' ')}</p>
      ${s ? `<section class="sonuc ${s.hal}" aria-labelledby="sonuc-h"><h2 id="sonuc-h" tabindex="-1"><small>${t.sonuc}, <span dir="ltr">${s.no}</span></small> ${t.durum[s.hal][0]}</h2><p>${t.durum[s.hal][1]}</p>
        <ol class="asama">${t.asama.map((a, i) => `<li class="${i < sira ? 'bitti' : i === sira ? 'simdi' : ''}"${i === sira ? ' aria-current="step"' : ''}><b>${a}</b><span>${t.hal[i < sira ? 0 : i === sira ? 1 : 2]}</span></li>`).join('')}</ol>
        <dl class="bilgiler"><div><dt>${t.tur}</dt><dd>${durumAdi(s.tur)}</dd></div><div><dt>${t.tarih}</dt><dd>${tarihYaz(gunden(s.tarih))}</dd></div>${s.randevu ? `<div><dt>${t.randevu}</dt><dd>${tarihYaz(gunden(s.randevu.gun), true)}, <span dir="ltr">${s.randevu.saat}</span></dd></div>` : ''}</dl>
        <p><a class="btn line" href="#${s.tur}">${M.g.ayrinti}</a></p></section>` : ''}</div>`;
  }

  /* --- Olaylar --- */
  const ustte = () => { scrollTo({ top: 0, behavior: 'instant' }); $('h1')?.focus({ preventScroll: true }); };
  kutu.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'form') ileri(); else takipBul($('#takip-no').value); });
  kutu.addEventListener('input', e => {
    if (e.target.id === 'takip-no') takipNo = e.target.value;
    const n = e.target.name; if (!n || !e.target.closest('#form')) return;
    if (n === 'kod') return void (G.yazilan = e.target.value); if (n === 'onay') return void (G.onay = e.target.checked); if (n === 'yontem') return;
    const [a, k] = n.split('.'); if (k) S.v[a] = { ...S.v[a], [k]: e.target.value }; else S.v[a] = e.target.value;
  });
  kutu.addEventListener('change', e => {
    const t = e.target, kap = t.closest('.belgeler');
    if (kap) return belgeGuncelle(kap);
    if (t.id === 'belge-durum') { belgeDurum = t.value; kutu.innerHTML = belgelerSayfasi(); return $('#belge-durum').focus(); }
    if (t.name === 'yontem') { G.hata = ''; yeniKod(t.value); return formCiz(t.id); }
    if (t.name === 'rgun' && doluMu(S.v.rgun, S.v.rsaat)) delete S.v.rsaat;
    if (['tur', 'tercih', 'rgun'].includes(t.name)) return formCiz(t.id);
    // düzeltilen alanın hatası hemen kalkar
    if (S.denendi && t.closest('.hatali')) { const a = alanlar(S.adim).find(x => x.id === t.name.split('.')[0]); if (a) { const h = hataBul(a), p = $(`#f-${a.id}-h`); if (a.tip === 'tarih' && !h || a.tip !== 'tarih') { p.hidden = !h; p.querySelector('span span').textContent = h; t.closest('.hatali').querySelectorAll('[aria-invalid]').forEach(x => h ? 0 : x.removeAttribute('aria-invalid')); if (!h) t.closest('.hatali').classList.remove('hatali'); } } }
  });
  kutu.addEventListener('click', e => {
    const o = e.target.closest('[data-odak]'); if (o) { e.preventDefault(); const x = document.getElementById(o.dataset.odak); x.focus({ preventScroll: true }); x.scrollIntoView({ block: 'center' }); return; }
    const tur = e.target.closest('[data-tur]'); if (tur) { baslat(tur.dataset.tur); return; }
    const no = e.target.closest('[data-no]'); if (no) return takipBul(no.dataset.no);
    const git = e.target.closest('[data-git]'); if (git) { const n = +git.dataset.git; adimaGit(n); S.don = true; return formCiz('adimbas'); }
    const is = e.target.closest('[data-is]')?.dataset.is; if (!is) return;
    if (is === 'geri') { S.don = false; adimaGit(S.adim - 1); }
    if (is === 'belge-temizle') { const k = e.target.closest('.belgeler'); k.querySelectorAll('input').forEach(i => i.checked = false); belgeGuncelle(k); }
    if (is === 'ornek') { Object.assign(S.v, ORNEK[S.adim] || (S.v.tur === 'uzatma' ? { izinNo: '99123456789', bitis: (d => ({ g: String(d.getDate()), a: String(d.getMonth() + 1), y: String(d.getFullYear()) }))(gunEkle(bugun(), 45)) } : ORNEK3[S.v.tur])); S.denendi = false; formCiz(); bildir(F().ornekOk); $('[data-is=ornek]').focus({ preventScroll: true }); }
    if (is === 'temizle') { $('#temizlik').innerHTML = `<span id="tsoru">${F().temizleS}</span> <button type="button" class="sade" data-is="evet" aria-describedby="tsoru">${F().evet}</button> <button type="button" class="sade" data-is="vazgec">${F().vazgec}</button>`; $('[data-is=evet]').focus(); }
    if (is === 'vazgec') { $('#temizlik').innerHTML = `<button type="button" class="sade" data-is="temizle">${F().temizle}</button>`; $('[data-is=temizle]').focus(); }
    if (is === 'evet' || is === 'yeni') { S = BOS(); G = null; formCiz('adimbas'); }
    if (is === 'yenikod') { G.hata = ''; yeniKod(G.yontem); formCiz('f-kod'); if (G.yontem === 'sesli') kodOku(); }
    if (is === 'dinle') kodOku();
    if (is === 'kopya') navigator.clipboard?.writeText(S.bitti.no).then(() => bildir(F().kopyaOk), () => {});
  });
  // durum sayfasından gelen başvuru: tür seçili başlar
  function baslat(tur) { if (S.bitti) S = BOS(); if (S.v.tur !== tur) { S.v.tur = tur; S.adim = Math.min(S.adim, 3); } if (S.adim === 0) S.adim = 1; G = null; S.denendi = false; }

  const baslik = ad => ({ basvuru: T.n1, takip: T.n2, belgeler: T.n3, yardim: T.n4, beyan: T.f2 }[ad] || durumAdi(ad));
  const baslikYaz = () => {
    let b = baslik(sayfa);
    if (sayfa === 'basvuru') b = S.bitti ? F().sonH : `${$('#hataozet') ? F().hata + ': ' : ''}${adimAdi(S.adim)} (${yaz(F().no, { n: S.adim + 1, m: 6 })}) | ${b}`;
    if (sayfa === 'takip' && takipHata) b = F().hata + ': ' + b;
    document.title = b + ' | ikametGO';
  };
  return {
    var: ad => DURUMLAR.includes(ad) || ['basvuru', 'takip', 'belgeler', 'yardim', 'beyan'].includes(ad), baslik, QAGIT, baslat,
    ayarla(d, b) { dil = d; T = window.DILLER[d]; M = window.SAYFA[d]; if (b) bildir = b; },
    ciz(ad) { sayfa = ad; if (!ad) { kutu.innerHTML = ''; return; } kutu.innerHTML = { basvuru: formSayfasi, takip: takipSayfasi, belgeler: belgelerSayfasi, yardim: yardimSayfasi, beyan: beyanSayfasi }[ad]?.() ?? durumSayfasi(ad); kodCiz(); baslikYaz(); },
    // mikrofon izni sayfayı bir kez yenilerse kalınan yer böyle taşınır
    al: () => ({ S, kasa }), koy(o) { S = o.S; Object.assign(kasa, o.kasa); },
    ileri() { if (sayfa !== 'basvuru' || S.bitti) return false; ileri(); return true; },
    geri() { if (sayfa !== 'basvuru' || S.bitti || !S.adim) return false; S.don = false; adimaGit(S.adim - 1); return true; }
  };
})();
