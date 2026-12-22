/* Türkçe: durum sayfaları, belgeler, başvuru formu, takip, yardım ve beyan yazıları */
(window.SAYFA = window.SAYFA || {}).tr = {
  g: {
    ana: "Ana sayfa", yol: "Sayfa yolu", basla: "Bu başvuruya başla", belgeH: "Hazırlamanız gereken belgeler",
    belgeP: "Hazırladıklarınızı işaretleyin. İşaretler sayfa yenilenince silinir.", say: "{m} belgeden {n} tanesi hazır", temizle: "İşaretleri kaldır",
    adimH: "Nasıl ilerler?", notH: "Bilmeniz gerekenler", digerH: "Durumunuz bu değil mi?", ayrinti: "Bu durumun ayrıntıları",
    guncel: "Bilgiler 22 Aralık 2026'da resmî kaynaklardan derlendi. Gerçek başvurudan önce resmî siteden kontrol edin.", kaynak: "Resmî belge listesi", kaynakC: "Resmî çalışma izni sayfası",
    belgelerP: "Durumunuzu seçin, size gereken belgeleri görelim.", durum: "Durumunuz"
  },
  belge: {
    form: ["İmzalı başvuru formu", "Formu bu sitedeki adımlarla doldurursunuz. Siz ya da yasal temsilciniz imzalar."],
    pasaport: ["Pasaport fotokopisi", "Aslını randevuda yanınızda götürün."],
    pasaportN: ["Noter onaylı pasaport fotokopisi", "Kimlik, fotoğraf ve işlem görmüş sayfalar yeterli. Pasaportun aslını göndermeyin."],
    foto: ["4 biyometrik fotoğraf", "Son 6 ay içinde, beyaz zeminde çekilmiş olmalı."],
    gelir: ["Gelir beyanı", "Kalacağınız süre için yeterli ve düzenli geliriniz olduğunu formda beyan edersiniz. Kanıt istenebilir."],
    harc: ["Harç ve kart bedeli makbuzu", "İnternetten kartla öderseniz makbuz gerekmez."],
    kart: ["Kart bedeli makbuzu", "İnternetten kartla öderseniz makbuz gerekmez."],
    sigorta: ["Geçerli sağlık sigortası", "İzin süresinin tamamını kapsamalı. 18 yaşından küçükler ve 65 yaşından büyükler için zorunlu değil."],
    adres: ["Adres belgesi", "Tapu fotokopisi, noter onaylı kira sözleşmesi, otel ya da yurt belgesi veya yanında kaldığınız kişinin noter onaylı taahhüdü."],
    okul: ["Öğrenci belgesi veya kabul yazısı", "Okulunuzdan alırsınız. Okul türüne göre istenir."],
    gezi: ["Gezi planı ve konaklama bilgisi", "Yalnızca istenirse gösterirsiniz."],
    destekKimlik: ["Yakınınızın kimlik veya pasaport fotokopisi", "Yakınınız yabancıysa ikamet ya da çalışma izni de gerekir."],
    destekGelir: ["Yakınınızın gelir belgesi", "En az asgari ücret kadar, ayrıca her aile üyesi için asgari ücretin üçte biri kadar gelir aranır."],
    aileSigorta: ["Bütün aileyi kapsayan sağlık sigortası", "Yakınınız adına düzenlenir."],
    sabika: ["Adli sicil kaydı", "e-Devlet üzerinden alınabilir."],
    ailesabika: ["Yakınınızın adli sicil kaydı", "e-Devlet üzerinden alınabilir."],
    adresKayit: ["Yakınınızın adres kaydı", "e-Devlet üzerinden alınabilir."],
    evlilik: ["Evlilik belgesi", "Eşinizin yanına geliyorsanız gerekir."],
    cocuk: ["Doğum belgesi ve anne baba izni", "Çocuk için başvuruluyorsa gerekir. Anne baba boşanmışsa velayet belgesi de istenir."],
    yardim: ["Sosyal yardım almadığınızı gösteren belge", "Son üç yılı kapsamalı."],
    eskiIzin: ["Önceki ikamet izinlerinizin fotokopisi", "Sekiz yıllık kesintisiz süreyi göstermek için."]
  },
  adimR: [["Formu doldurun", "Kimlik, iletişim ve başvuru bilgilerinizi yazın."], ["Randevu seçin", "Formun sonunda size uygun gün ve saati seçin."], ["Belgelerinizle gidin", "Randevu günü belgelerin asıllarını il göç idaresine götürün."], ["Sonucu takip edin", "Başvuru numaranızla durumu bu siteden görün."]],
  adimP: [["Formu doldurun", "Mevcut izninizin bitiş tarihini de yazın."], ["Ücreti ödeyin", "İnternetten kartla öderseniz makbuz göndermeniz gerekmez."], ["Belgeleri postalayın", "5 iş günü içinde, kayıtlı posta ya da kargoyla gönderin."], ["Sonucu takip edin", "Başvuru numaranızla durumu bu siteden görün."]],
  durum: {
    ogrenci: { p: "Türkiye'de bir üniversitede, okulda ya da programda okuyacaksanız öğrenci ikamet iznine başvurursunuz.",
      ozet: [["Başvuruyu tamamlama", "Başladıktan sonra 30 gün"], ["Okulunuz değişirse", "Aynı ilde 20 iş günü içinde bildirin"], ["Uzatma", "Bitişe 60 gün kala başlar"]],
      not: ["Okula kaydolduktan sonraki üç ay içinde genel sağlık sigortasına girerseniz özel sigorta yaptırmanız gerekmez. Bunu göç idaresine bildirin.", "Başka bir ildeki okula geçerseniz 10 gün içinde yeni ildeki göç idaresine başvurun.", "18 yaşından küçük öğrenciler için anne babanın izni gerekir.", "Yurt dışından alınan belgelerde apostil veya konsolosluk onayı ve noter onaylı Türkçe çeviri istenir."] },
    turist: { p: "Gezmek, tedavi olmak, iş görüşmek ya da taşınmazınız için uzun süre kalacaksanız kısa dönem ikamet iznine başvurursunuz.",
      ozet: [["Başvuruyu tamamlama", "Başladıktan sonra 30 gün"], ["Sigorta", "Bütün izin süresini kapsamalı"], ["Taşınırsanız", "20 iş günü içinde bildirin"]],
      not: ["Gezi dışındaki nedenlerde ek belge istenir. Örneğin tedavi için hastane yazısı, taşınmaz için tapu.", "Yurt dışından alınan belgelerde apostil veya konsolosluk onayı ve noter onaylı Türkçe çeviri istenir.", "Eksik belgeniz olursa tamamlamak için size en çok 30 gün verilir."] },
    aile: { p: "Türkiye'de yaşayan eşinizin ya da anne babanızın yanında kalacaksanız aile ikamet iznine başvurursunuz.",
      ozet: [["Değerlendirme", "En çok 90 gün"], ["Randevuya kim gider?", "Siz ve Türkiye'deki yakınınız"], ["Başvuruyu tamamlama", "Başladıktan sonra 30 gün"]],
      not: ["Resmî belgelerde Türkiye'deki yakınınıza “destekleyici” denir.", "Yurt dışında evlendiyseniz evlilik belgesinde apostil veya konsolosluk onayı ve noter onaylı Türkçe çeviri istenir.", "Taşınırsanız yeni adresinizi 20 iş günü içinde bildirin."] },
    calisan: { p: "Geçerli bir çalışma izniniz varsa çoğu durumda ayrıca ikamet izni almanız gerekmez. Çalışma izni, ikamet izni yerine geçer.",
      ozet: [["Kim verir?", "Çalışma ve Sosyal Güvenlik Bakanlığı"], ["Türkiye'den başvuru", "En az 6 ay geçerli ikamet izni gerekir"], ["Uzatma", "İznin son 60 gününde"]],
      adim: [["İkamet izninize bakın", "Türkiye'deyseniz ve izniniz en az 6 ay geçerliyse başvuru Türkiye'den yapılır."], ["Yurt dışındaysanız temsilciliğe gidin", "Ülkenizdeki Türk büyükelçiliği veya konsolosluğu size 16 haneli bir referans numarası verir."], ["İşvereninizle ilerleyin", "Çalışma izni başvurusunu işvereninizle birlikte internetten tamamlarsınız."], ["Süre dolmadan uzatın", "Süresi geçen izin uzatılamaz, yeniden ilk başvuru yapılır."]],
      not: ["Geçici koruma ve uluslararası koruma altındaki kişiler için kurallar farklıdır.", "Çalışma izniniz biterse ve Türkiye'de kalacaksanız durumunuza uygun ikamet iznine başvurmanız gerekir."] },
    "uzun-donem": { p: "Türkiye'de en az sekiz yıl kesintisiz ikamet izniyle yaşadıysanız uzun dönem ikamet iznine başvurabilirsiniz.",
      ozet: [["Gereken süre", "Kesintisiz 8 yıl"], ["İznin süresi", "Süresiz"], ["Değerlendirme", "En çok 90 gün"]],
      not: ["Son üç yılda sosyal yardım almamış olmanız gerekir.", "Sağlık sigortanız en az bir yıl geçerli olmalı.", "Taşınırsanız yeni adresinizi 20 iş günü içinde bildirin."] },
    uzatma: { p: "İkamet izniniz bitmeden uzatma başvurusu yapabilirsiniz. En erken 60 gün kala başlayın, süre dolmadan bitirin.",
      ozet: [["En erken", "Bitişe 60 gün kala"], ["En geç", "İzniniz bitmeden önce"], ["Belgeleri postalama", "Başvurudan sonra 5 iş günü"]],
      not: ["Üniversite öğrencileri Aralık 2026'dan beri GöçBil uygulamasından da uzatabiliyor. Bu yolda belge postalamak gerekmez.", "Her kişi için ayrı zarf kullanın. Aynı zarftaki başvurular değerlendirilmez.", "Zarfa pasaportunuzun aslını ya da para koymayın."] }
  },
  f: {
    h: "İkamet izni başvurusu", giris: "Yaklaşık 5 dakika sürer ve süre sınırı yoktur.", gizli: "Bu bir ders projesidir, uydurma bilgi yazabilirsiniz. Yazdıklarınız kaydedilmez. Sayfayı yenilerseniz ya da kapatırsanız silinir.",
    ornek: "Bu adımı örnek bilgiyle doldur", ornekOk: "Örnek bilgiler yazıldı.",
    adim: ["Durumunuz", "Kimlik bilgileri", "İletişim ve adres", "Başvuru bilgileri", "Belgeler ve randevu", "Kontrol ve gönderme"], adimPosta: "Belgeler ve posta", no: "Adım {n} / {m}",
    yildiz: "Yıldızlı (*) alanlar zorunludur.", zor: "zorunlu", istege: "isteğe bağlı", sec: "Seçin", devam: "Devam et", geri: "Geri", kontrol: "Kontrole dön", degistir: "Değiştir", gonder: "Başvuruyu gönder",
    temizle: "Formu temizle", temizleS: "Yazdığınız her şey silinsin mi?", evet: "Evet, sil", vazgec: "Vazgeç", hataH: "Düzeltilmesi gereken alan sayısı: {n}", hata: "Hata",
    tur: "Hangi durum için başvuruyorsunuz?", ad: "Adınız", soyad: "Soyadınız", adH: "Pasaportunuzda yazdığı gibi.", dogum: "Doğum tarihiniz", dogumH: "Örnek: 14 3 2004", gun: "Gün", ay: "Ay", yil: "Yıl",
    cins: "Cinsiyetiniz", kadin: "Kadın", erkek: "Erkek", uyruk: "Uyruğunuz", vatansiz: "Vatansız", pasaport: "Pasaport numaranız", pasaportH: "Türkiye'ye girerken kullandığınız belge. Örnek: U12345678", anne: "Annenizin adı", baba: "Babanızın adı",
    tercih: "Size nasıl ulaşalım?", eposta: "E-posta", sms: "SMS", epostaL: "E-posta adresiniz", epostaH: "Örnek: ad@ornek.com", tel: "Cep telefonunuz", telH: "Ülke koduyla yazın. Örnek: +90 555 123 45 67 veya +964 770 123 4567", il: "Türkiye'de yaşadığınız il", adres: "Türkiye'deki adresiniz", adresH: "Mahalle, sokak, bina ve daire numarası, ilçe.",
    okulTur: "Hangi okula gidiyorsunuz?", uni: "Üniversite", lise: "İlk, orta ya da lise", turkce: "Türkçe kursu", degisim: "Değişim programı", okul: "Okulunuzun adı", sigorta: "Sağlık sigortanız", ozel: "Özel sigortam var", gss: "Genel sağlık sigortasına gireceğim", yok: "Henüz yok",
    neden: "Neden kalacaksınız?", gezi: "Gezi", tedavi: "Tedavi", is: "İş görüşmesi", tasinmaz: "Taşınmazım var", diger: "Başka bir neden", sureAy: "Kaç ay kalacaksınız?", sureAyH: "1 ile 24 arasında bir sayı yazın.",
    yakin: "Kimin yanına geliyorsunuz?", es: "Eşimin", ana: "Annemin veya babamın", destekAd: "Yakınınızın adı ve soyadı", destekD: "Yakınınızın durumu", tc: "Türkiye Cumhuriyeti vatandaşı", yabanci: "Türkiye'de izinle yaşayan yabancı",
    yil8: "Kaç yıldır kesintisiz ikamet izniyle yaşıyorsunuz?", yil8H: "En az 8 yıl gerekir. Yalnızca rakam yazın.", izinNo: "Mevcut izin kartınızın numarası", izinNoH: "Kartın ön yüzünde yazar. Örnek: 99123456789", bitis: "İzninizin bittiği tarih", bitisH: "Kartınızda yazar. Örnek: 5 2 2027",
    calisanH: "Bu form çalışanlar için gerekmiyor", calisanP: "Geçerli bir çalışma izniniz varsa çoğu durumda ayrıca ikamet izni almazsınız.",
    randH: "Randevu", randP: "{il} İl Göç İdaresi Müdürlüğü için uygun günler. Gerçek bir randevu değildir.", rgun: "Randevu günü", rsaat: "Randevu saati", dolu: "dolu",
    postaP: "Uzatma başvurusunda randevu yok. Belgelerinizi başvurudan sonra 5 iş günü içinde kayıtlı posta ya da kargoyla gönderin.",
    kontrolP: "Bilgilerinizi kontrol edin. Yanlış bir şey varsa “Değiştir” düğmesine basın.", kucuk: "18 yaşından küçükler için formu anne, baba ya da yasal temsilci imzalar.", hazir: "Hazır belgeler", randevu: "Randevu",
    onay: "Bilgilerin doğru olduğunu ve başvuruyu 30 gün içinde tamamlamam gerektiğini anladım.", onayL: "Onay",
    guvH: "Güvenlik sorusu", guvP: "Size en kolay gelen yolu seçin.", resim: "Resimdeki kodu yazayım", sesli: "Kodu sesli dinleyeyim", soru: "Basit bir soru cevaplayayım",
    kod: "Güvenlik kodu", kodH: "5 karakter. Büyük küçük harf fark etmez.", yeniKod: "Yeni kod göster", kodAlt: "Bozuk harflerle yazılmış güvenlik kodu. Göremiyorsanız “Kodu sesli dinleyeyim” ya da “Basit bir soru cevaplayayım” seçeneğini kullanın.", dinle: "Kodu dinle", sesYok: "Cihazınızda bu dil için ses yok. “Basit bir soru cevaplayayım” seçeneğini kullanın.", soruL: "{a} artı {b} kaç eder?", soruH: "Cevabı rakamla yazın.",
    eBos: "{x}: bu alanı doldurun.", eSec: "{x}: bir seçenek seçin.", eAd: "{x}: en az iki harf yazın, rakam kullanmayın.", eTarih: "{x}: gün, ay ve yılı rakamla yazın. Örnek: 14 3 2004.", eGelecek: "{x}: gelecekte bir tarih olamaz.", ePas: "{x}: 5 ile 15 karakter arasında, yalnızca harf ve rakam yazın.",
    ePosta: "{x}: adreste @ işareti ve nokta olmalı. Örnek: ad@ornek.com.", eTel: "{x}: + işareti ve ülke koduyla başlayın. Örnek: +90 555 123 45 67.", eAy: "{x}: 1 ile 24 arasında bir sayı yazın.", eYil8: "{x}: en az 8 yıl gerekir. Süreniz daha kısaysa başka bir durum seçin.", eYilS: "{x}: yalnızca rakam yazın.",
    eBitti: "{x}: bu tarih geçmiş. Süresi dolan izin uzatılamaz, 157'yi arayın.", eErken: "{x}: henüz erken. En erken {d} tarihinde başvurabilirsiniz.", eOnay: "Devam etmek için onay kutusunu işaretleyin.", eKod: "Kod eşleşmedi. Yeni bir kod hazırladık, tekrar deneyin ya da basit soruyu seçin.", eSoru: "Cevap doğru değil. Yeni soruyu cevaplayın.",
    sonH: "Başvurunuz alındı", sonP: "Bu bir denemedir. Bilgileriniz hiçbir kuruma gönderilmedi. Numaranız sayfayı yenileyene kadar çalışır.", sonNo: "Başvuru numaranız", kopya: "Numarayı kopyala", kopyaOk: "Numara kopyalandı.", simdi: "Şimdi ne yapacaksınız?", takip: "Başvurumu takip et", yeni: "Yeni başvuru yap",
    sonR: ["Belgelerinizi tamamlayın.", "{d} günü belgelerin asıllarıyla il göç idaresine gidin.", "Sonucu başvuru numaranızla takip edin."], sonPo: ["Ücreti internetten ödeyin.", "Belgeleri 5 iş günü içinde postalayın.", "Sonucu başvuru numaranızla takip edin."]
  },
  t: {
    p: "Başvuru numaranızı yazın, başvurunuzun hangi aşamada olduğunu görün.", no: "Başvuru numarası", noH: "IKG ile başlar. Örnek: IKG-100002", bul: "Durumu göster", dene: "Denemek için örnek numaralar", cihaz: "Az önce yaptığınız başvuru",
    asama: ["Başvuru alındı", "Randevu ve belgeler", "İnceleme", "Karar ve kart"], hal: ["Tamamlandı", "Şu an burada", "Bekliyor"], tarih: "Başvuru tarihi", tur: "Başvuru türü", randevu: "Randevu", sonuc: "Başvuru durumu",
    durum: { alindi: ["Başvurunuz alındı", "Randevu gününüzde belgelerin asıllarıyla il göç idaresine gidin."], posta: ["Belgeleriniz bekleniyor", "Belgelerinizi başvurudan sonra 5 iş günü içinde postalayın."], eksik: ["Eksik belge var", "Sağlık sigortası belgeniz eksik. 30 gün içinde tamamlamazsanız başvurunuz iptal edilir."], inceleme: ["Başvurunuz inceleniyor", "Belgeleriniz tamam. Şu an bir şey yapmanız gerekmiyor. Değerlendirme en çok 90 gün sürer."], onay: ["İzniniz onaylandı", "Kartınız kayıtlı adresinize postayla gönderildi."] },
    eBos: "Başvuru numaranızı yazın.", eBicim: "Numara IKG ve 6 rakamdan oluşur. Örnek: IKG-100002.", eYok: "Bu numarayla bir başvuru bulamadık. Numarayı kontrol edin. Kendi başvurunuz sayfayı yenileyene kadar görünür."
  },
  y: {
    p: "Sorunuzun cevabını burada bulamazsanız arayabilir, asistana sorabilir ya da yüz yüze görüşebilirsiniz.", ara: "Türkiye'den", yurt: "Yurt dışından", yaz: "Yazarak sor", sesP: "Sol alttaki mikrofona basın ve ne istediğinizi söyleyin. Örneğin “Başvuru yap” ya da “Arapçaya geç”.", sesH: "Konuşarak kullanın",
    nasilH: "Siteyi nasıl kullanırım?", nasil: [["Yalnızca klavyeyle", "Tab tuşuyla ilerleyin, Shift ve Tab ile geri dönün, Enter ile seçin. Esc açık pencereyi kapatır."], ["Ekran okuyucuyla", "Her sayfanın tek bir ana başlığı var. Başlıklar arasında gezebilir ya da “İçeriğe geç” bağlantısıyla menüyü atlayabilirsiniz."], ["Yazıları büyüterek", "Ctrl ve + tuşlarıyla ya da telefonda parmaklarınızla büyütün. Sayfa yana kaymaz."], ["Kendi dilinizde", "Sayfanın üstünden dili istediğiniz an değiştirin. Formda yazdıklarınız silinmez."]],
    sssH: "Sık sorulan sorular"
  },
  b: {
    p: "ikametGO'yu herkesin tek başına kullanabilmesi için hazırladık. Bu sayfada neyi yaptığımızı ve neyin eksik olduğunu açıkça yazıyoruz.",
    k: [
      ["Hedefimiz", ["Web içeriği erişilebilirlik kılavuzu WCAG 2.2'nin AA düzeyini hedefliyoruz. Kendi testlerimize göre site bu düzeye büyük ölçüde uyuyor. Bağımsız bir denetim yapılmadı."]],
      ["Neler yaptık?", ["Dil düğmelerine ve bütün sayfalara klavyeyle ulaşılır.", "Her dilde sayfanın dili tanımlıdır, Arapça sağdan sola gösterilir.", "Zorunlu alanlar renkle değil, yıldız ve yazıyla belirtilir.", "Hatalar formun başında listelenir, alanın yanında simge ve yazıyla açıklanır.", "Güvenlik kodunun sesli ve sorulu seçeneği vardır.", "Dünya görseli kısa bir dönüşten sonra durur, hareket istemeyenlerde hiç dönmez.", "Yazılar en az 4,5'e 1 kontrastla gösterilir.", "Kullanım videosunda altyazı ve ekranda olanları da anlatan yazılı metin vardır."]],
      ["Nasıl test ettik?", ["Sayfaları axe adlı otomatik araçla, yalnızca klavyeyle ve 320 piksel genişlikte denedik."]],
      ["Bildiğimiz eksikler", ["Gerçek ekran okuyucu kullanıcılarıyla henüz test etmedik.", "İngilizce, Arapça, Rusça ve Fransızca metinleri anadili konuşanlar kontrol etmedi.", "Sesli asistan Firefox'ta dinleyemez. Aynı işler menüden ve yazılı asistandan yapılabilir.", "Sesli okuma, cihazınızda o dil için ses varsa çalışır.", "Kullanım videosunun Türkçe dışındaki sesleri yapay zekayla üretildi. Bu dilleri anadili konuşanlar henüz dinlemedi."]],
      ["Bir sorun mu buldunuz?", ["Bu site YBS435 dersi için hazırlanan bir öğrenci projesidir. Gördüğünüz engeli proje grubuna söyleyin, düzeltelim."]]
    ],
    tarih: "Son güncelleme: 22 Aralık 2026"
  }
};
