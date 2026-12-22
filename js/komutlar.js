/* Sesli asistanın anladığı istekler.
   Her satır: yapılacak iş, sonra o dilde duyulursa işi başlatan sözcük parçaları.
   Üstteki satır önce denenir. "dil" satırlarındaki adlar yalnız kısa ya da "geç, çevir" gibi sözcüklü isteklerde sayılır. */
window.KOMUTLAR = {
tr: {
  soru: /(^| )(hangi|kaç|ne|nasıl|neden|niye|nerede|nereye|m[ıiuü](y\S*)?)(?= |$)/,
  gec: /geç|çevir|değiştir|dil|olsun|yap/,
  dil: { tr: /türkçe/, en: /ingilizce/, ar: /arapça/, ru: /rusça/, fr: /fransızca/ },
  is: [
    ['dur', /^(dur|kapat|iptal|vazgeç|tamam)( |$)/], ['ileri', /^(devam|ileri|sonraki)/], ['geri', /^(geri|önceki)/], ['ana', /ana sayfa/], ['asistan', /asistan|yazarak|sohbet/], ['beyan', /beyan|erişilebilirlik/],
    ['takip', /takip|sonuc|sonuç|başvuru\S* durum/], ['uzatma', /uzat/], ['ogrenci', /öğrenci/], ['turist', /turist|gezmek|gezi|kısa (süre|dönem)/],
    ['aile', /aile|eşim|çocuğum/], ['calisan', /çalışan|çalışıyor|işçi|çalışma/], ['uzun-donem', /uzun (süre|dönem)/], ['belgeler', /belge|evrak/],
    ['durum', /durum|kart/], ['yardim', /yardım|destek|iletişim|telefon/], ['basvuru', /başvur|form/], ['ust', /yukarı|başa dön/], ['asagi', /aşağı/]
  ]
},
en: {
  soru: /(^| )(which|what|how|when|where|why|do|does|can|should|must)(?= |$)/,
  gec: /switch|change|language|speak|(^| )in /,
  dil: { tr: /turkish/, en: /english/, ar: /arabic/, ru: /russian/, fr: /french/ },
  is: [
    ['dur', /^(stop|close|cancel|never mind)( |$)/], ['ileri', /^(next|continue)/], ['geri', /^(go back|back|previous)/], ['ana', /home/], ['asistan', /assistant|chat/], ['beyan', /accessibility|statement/],
    ['takip', /track|status|result|follow/], ['uzatma', /extend|extension|renew/], ['ogrenci', /student/], ['turist', /tourist|visit|short (stay|term)/],
    ['aile', /family|wife|husband|spouse/], ['calisan', /worker|employee|working/], ['uzun-donem', /long (stay|term)/], ['belgeler', /document|paper/],
    ['durum', /situation/], ['yardim', /help|support|contact/], ['basvuru', /appl|form/], ['ust', /scroll up|go up|top/], ['asagi', /down/]
  ]
},
ar: {
  soru: /(^| )(هل|ما|ماذا|كيف|كم|متى|متي|اين|اي)(?= |$)/,
  gec: /غير|حول|لغه|بدل|انتقل|(^| )الي /,
  dil: { tr: /تركيه|تركي( |$)/, en: /انجليزي|انكليزي/, ar: /عربي/, ru: /روسي/, fr: /فرنسي/ },
  is: [
    ['dur', /^(توقف|قف|اغلق|الغاء)( |$)/], ['ileri', /^(التالي|استمر)/], ['geri', /^(رجوع|ارجع|السابق)/], ['ana', /الرئيسيه/], ['asistan', /مساعد( |$)|دردشه/], ['beyan', /بيان|امكانيه الوصول/],
    ['takip', /متابعه|تابع|نتيجه/], ['uzatma', /تمديد|تجديد/], ['ogrenci', /طالب/], ['turist', /سائح|سياحه|قصيره/],
    ['aile', /عائله|زوج/], ['calisan', /عامل|اعمل/], ['uzun-donem', /طويله/], ['belgeler', /مستند|وثائق|اوراق/],
    ['durum', /حالت|حاله/], ['yardim', /مساعده|ساعد|دعم/], ['basvuru', /طلب|تقديم|استماره/], ['ust', /فوق|اعلي/], ['asagi', /اسفل|تحت/]
  ]
},
ru: {
  soru: /(^| )(какие|какой|какая|как|сколько|нужно|нужны|где|когда|почему|ли|что)(?= |$)/,
  gec: /переключ|перейд|смен|язык|(^| )на /,
  dil: { tr: /турецк/, en: /английск/, ar: /арабск/, ru: /русск/, fr: /французск/ },
  is: [
    ['dur', /^(стоп|хватит|закрой|отмена)( |$)/], ['ileri', /^(дальше|далее|продолж)/], ['geri', /^(назад|вернись)/], ['ana', /главн/], ['asistan', /помощник|чат/], ['beyan', /доступност/],
    ['takip', /отслед|статус|результат|проверить/], ['uzatma', /продл/], ['ogrenci', /студент/], ['turist', /турист|коротк|ненадолго/],
    ['aile', /семь|муж|жен/], ['calisan', /работник|работаю/], ['uzun-donem', /долго|длительн/], ['belgeler', /документ/],
    ['durum', /ситуац/], ['yardim', /помощь|помоги|поддержк/], ['basvuru', /заявлен|подать|анкет|начать/], ['ust', /вверх|наверх/], ['asagi', /вниз/]
  ]
},
fr: {
  soru: /(^| )(quel\S*|comment|combien|quand|où|pourquoi|est|dois|faut|que)(?= |$)/,
  gec: /pass|chang|langue|met|(^| )en /,
  dil: { tr: /turc/, en: /anglais/, ar: /arabe/, ru: /russe/, fr: /français/ },
  is: [
    ['dur', /^(stop|arrête|ferme|annule)( |$)/], ['ileri', /^(suivant|continue)/], ['geri', /^(retour|précédent|reviens)/], ['ana', /accueil/], ['asistan', /assistant|discussion/], ['beyan', /accessibilité|déclaration/],
    ['takip', /suivi|suivre|résultat/], ['uzatma', /prolong|renouvel/], ['ogrenci', /étudiant/], ['turist', /touris|court/],
    ['aile', /famille|mari|femme/], ['calisan', /salarié|travaille/], ['uzun-donem', /long/], ['belgeler', /document|papier/],
    ['durum', /situation/], ['yardim', /aide|contact/], ['basvuru', /demande|commencer|formulaire/], ['ust', /haut/], ['asagi', /bas( |$)|descend/]
  ]
}
};
