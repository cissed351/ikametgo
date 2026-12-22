/* Kullanım videosu: her dilin kendi videosu (video/kullanim-<dil>.mp4) ve yazılı anlatımı.
   Altyazı videonun içindedir. Her satır: başlık, söylenen söz, ekranda görülen. */
window.VIDEO = (() => {
  const M = {
    tr: [
      ["Giriş", "ikametGO'ya hoş geldiniz. Bu kısa videoda sitenin nasıl kullanıldığını göstereceğiz.", "Ana sayfa açılır. Dünya döner ve Türkiye'de durur."],
      ["Menü", "Üstteki menüde dört bölüm var: Başvuru, Başvuru takibi, Gerekli belgeler ve Yardım.", "Menü aydınlanır, imleç dört bağlantının üstünden geçer."],
      ["Dil seçimi", "Dilinizi menünün hemen üstünden seçersiniz. Site beş dilde çalışır.", "Arapça seçilir, sayfa sağdan sola döner. Sonra yeniden Türkçe seçilir."],
      ["Durumunuz", "Ana sayfada durumunuzu seçin. Biz Öğrenci kartıyla devam ediyoruz.", "Altı durum kartı görünür, Öğrenci kartına tıklanır."],
      ["Belgeler", "Hangi belgelerin gerektiğini burada görürsünüz. Hazırladıklarınızı işaretleyebilirsiniz.", "Pasaport fotokopisi ve fotoğraf işaretlenir. Sayaç 8 belgeden 2'sinin hazır olduğunu yazar."],
      ["Başvuru formu", "Şimdi başvuruya başlayalım. Form altı kısa adımdan oluşur ve süre sınırı yoktur.", "“Bu başvuruya başla” düğmesine basılır, formun altı adımı gösterilir."],
      ["Alanları doldurma", "Alanların üstünde, ne yazacağınızı anlatan kısa açıklamalar vardır.", "Ad ve soyad alanlarına örnek bir isim yazılır."],
      ["Hata uyarısı", "Bir yeri boş bırakırsanız, site neyin eksik olduğunu yazıyla söyler.", "Form eksik gönderilir. Başında, düzeltilecek altı alanın listesi çıkar."],
      ["Diğer adımlar", "Ardından iletişim ve okul bilgilerinizi yazar, randevu gününüzü ve saatinizi seçersiniz.", "Örnek bilgilerle adımlar geçilir, bir randevu saati seçilir."],
      ["Güvenlik kodu", "Güvenlik kodunu görmek zorunda değilsiniz. Kodu dinleyebilir ya da basit bir soruyu cevaplayabilirsiniz.", "“Kodu sesli dinleyeyim” seçilir, dinlenen beş rakam yazılır."],
      ["Gönderme", "Son olarak onay kutusunu işaretleyin ve başvuruyu gönderin.", "Onay kutusu işaretlenir, “Başvuruyu gönder” düğmesine basılır."],
      ["Başvuru takibi", "Başvuru numaranız hazır. Bu numarayla başvurunuzun hangi aşamada olduğunu görürsünüz.", "IKG ile başlayan numara çıkar. Takip sayfasında başvurunun alındığı görünür."],
      ["Sesli asistan", "Konuşarak da ilerleyebilirsiniz. Sol alttaki mikrofona basın ve isteğinizi söyleyin.", "Mikrofona basılır, “Yardım sayfasını aç” denir ve Yardım sayfası açılır."],
      ["Asistana sor", "Aklınıza bir soru takılırsa sağ alttaki Asistana sor düğmesine basın.", "Asistan penceresi açılır, hazır bir soru seçilir ve cevabı yazılır."],
      ["Klavye", "Fare kullanmıyorsanız Tab tuşuyla ilerleyin, Enter tuşuyla seçin.", "Tab tuşuyla bağlantılar arasında gezilir, Enter ile takip sayfası açılır."],
      ["Kapanış", "Hepsi bu kadar. Durumunuzu seçin ve başvurunuza başlayın.", "Ana sayfaya dönülür, durum kartları görünür."]
    ],
    en: [
      ["Welcome", "Hello, and welcome to ikametGO. In this short video we show you how to use the site.", "The home page opens. The globe turns and stops at Türkiye."],
      ["Menu", "The menu at the top has four parts: Apply, Track application, Documents and Help.", "The menu lights up and the pointer moves over the four links."],
      ["Language", "Choose your language just above the menu. The site works in five languages.", "Arabic is chosen and the page switches to right to left. Then English is chosen again."],
      ["Your situation", "Choose your situation on the home page. We continue with the Student card.", "Six situation cards appear and the Student card is clicked."],
      ["Documents", "Here you see which documents you need. You can tick the ones you have ready.", "The passport copy and the photos are ticked. The counter says 2 of 8 documents are ready."],
      ["Application form", "Now let's start the application. The form has six short steps and no time limit.", "The button that starts the application is pressed and the six steps are shown."],
      ["Filling in the fields", "Short explanations above the fields tell you what to write.", "A sample first name and surname are typed."],
      ["Error message", "If you leave something empty, the site tells you in words what is missing.", "The form is sent incomplete. A list of six fields to correct appears at the top."],
      ["Next steps", "Then you enter your contact and school details and choose a day and time for your appointment.", "The steps are filled in with sample details and an appointment time is chosen."],
      ["Security code", "You do not have to see the security code. You can listen to it or answer a simple question.", "The option to hear the code is chosen and the five digits are typed."],
      ["Sending", "Finally, tick the confirmation box and send your application.", "The box is ticked and the send button is pressed."],
      ["Track application", "Your application number is ready. With it you can see what stage your application is at.", "A number starting with IKG appears. The tracking page shows that the application was received."],
      ["Voice assistant", "You can also use the site by speaking. Press the microphone at the bottom left and say what you want.", "The microphone is pressed, someone asks for the Help page and it opens."],
      ["Ask the assistant", "If you have a question, press the Ask the assistant button at the bottom right.", "The assistant window opens, a ready question is chosen and the answer appears."],
      ["Keyboard", "If you do not use a mouse, move with the Tab key and choose with the Enter key.", "The Tab key moves between links and Enter opens the tracking page."],
      ["End", "That is all. Choose your situation and start your application.", "The home page returns and the situation cards are shown."]
    ],
    ar: [
      ["مقدمة", "مرحبًا بكم في ikametGO. نعرض في هذا الفيديو القصير كيفية استخدام الموقع.", "تُفتح الصفحة الرئيسية. تدور الكرة الأرضية وتتوقف عند تركيا."],
      ["القائمة", "في القائمة العلوية أربعة أقسام: تقديم الطلب، ومتابعة الطلب، والمستندات، والمساعدة.", "تُضاء القائمة ويمر المؤشر فوق الروابط الأربعة."],
      ["اختيار اللغة", "تختار لغتك من أعلى القائمة مباشرة. يعمل الموقع بخمس لغات.", "تُختار التركية فتنقلب الصفحة من اليسار إلى اليمين، ثم تُختار العربية من جديد."],
      ["حالتك", "اختر حالتك في الصفحة الرئيسية. نحن نتابع ببطاقة الطالب.", "تظهر ست بطاقات للحالات ويُنقر على بطاقة الطالب."],
      ["المستندات", "ترى هنا المستندات المطلوبة. يمكنك وضع علامة على ما جهّزته منها.", "توضع علامة على صورة جواز السفر والصور الشخصية. يكتب العدّاد أن مستندين من 8 جاهزان."],
      ["استمارة الطلب", "لنبدأ الطلب الآن. تتكون الاستمارة من ست خطوات قصيرة وليس لها حد زمني.", "يُضغط زر بدء الطلب وتظهر الخطوات الست."],
      ["ملء الحقول", "فوق الحقول شروح قصيرة تخبرك بما تكتبه.", "يُكتب اسم ولقب على سبيل المثال."],
      ["رسالة الخطأ", "إذا تركت شيئًا فارغًا، يخبرك الموقع كتابةً بما ينقص.", "تُرسل الاستمارة ناقصة، فتظهر في أعلاها قائمة بستة حقول تحتاج إلى تصحيح."],
      ["الخطوات التالية", "ثم تكتب بيانات الاتصال والدراسة وتختار يوم موعدك وساعته.", "تُملأ الخطوات ببيانات تجريبية وتُختار ساعة للموعد."],
      ["رمز الأمان", "لست مضطرًا إلى رؤية رمز الأمان. يمكنك الاستماع إليه أو الإجابة عن سؤال بسيط.", "يُختار سماع الرمز وتُكتب الأرقام الخمسة."],
      ["الإرسال", "أخيرًا ضع علامة في مربع الموافقة وأرسل الطلب.", "توضع العلامة ويُضغط زر الإرسال."],
      ["متابعة الطلب", "رقم طلبك جاهز. بهذا الرقم ترى المرحلة التي وصل إليها طلبك.", "يظهر رقم يبدأ بالحروف IKG، وتُظهر صفحة المتابعة أن الطلب قد استُلم."],
      ["المساعد الصوتي", "يمكنك أيضًا استخدام الموقع بالكلام. اضغط على الميكروفون في الأسفل وقل ما تريد.", "يُضغط على الميكروفون ويُطلب فتح صفحة المساعدة فتُفتح."],
      ["اسأل المساعد", "إذا كان لديك سؤال فاضغط على زر «اسأل المساعد» في أسفل الصفحة.", "تُفتح نافذة المساعد ويُختار سؤال جاهز وتظهر الإجابة."],
      ["لوحة المفاتيح", "إذا كنت لا تستخدم الفأرة فتنقّل بمفتاح Tab واختر بمفتاح Enter.", "يتنقل مفتاح Tab بين الروابط ويفتح Enter صفحة المتابعة."],
      ["الختام", "هذا كل شيء. اختر حالتك وابدأ طلبك.", "تعود الصفحة الرئيسية وتظهر بطاقات الحالات."]
    ],
    ru: [
      ["Начало", "Добро пожаловать в ikametGO. В этом коротком видео мы покажем, как пользоваться сайтом.", "Открывается главная страница. Глобус поворачивается и останавливается на Турции."],
      ["Меню", "В верхнем меню четыре раздела: «Подать заявление», «Статус», «Документы» и «Помощь».", "Меню подсвечено, курсор проходит по четырём ссылкам."],
      ["Выбор языка", "Язык выбирают прямо над меню. Сайт работает на пяти языках.", "Выбирают арабский, и страница читается справа налево. Затем снова выбирают русский."],
      ["Ваша ситуация", "Выберите свою ситуацию на главной странице. Мы продолжаем с карточкой «Студент».", "Видны шесть карточек, нажимают карточку «Студент»."],
      ["Документы", "Здесь видно, какие документы нужны. Готовые можно отметить.", "Отмечают копию паспорта и фотографии. Счётчик показывает, что готовы 2 документа из 8."],
      ["Анкета", "Теперь начнём заявление. В анкете шесть коротких шагов, время не ограничено.", "Нажимают кнопку начала заявления, показаны шесть шагов."],
      ["Заполнение полей", "Над полями есть короткие пояснения о том, что написать.", "Вводят имя и фамилию для примера."],
      ["Сообщение об ошибке", "Если что-то не заполнено, сайт словами сообщит, чего не хватает.", "Анкету отправляют неполной. Сверху появляется список из шести полей для исправления."],
      ["Следующие шаги", "Затем вы указываете контакты и данные об учёбе, выбираете день и время приёма.", "Шаги заполняют примерами и выбирают время приёма."],
      ["Код безопасности", "Видеть код безопасности не обязательно. Его можно прослушать или ответить на простой вопрос.", "Выбирают прослушивание кода и вводят пять цифр."],
      ["Отправка", "В конце отметьте согласие и отправьте заявление.", "Ставят отметку и нажимают кнопку отправки."],
      ["Статус", "Номер заявления готов. По нему видно, на каком этапе ваше заявление.", "Появляется номер, который начинается с IKG. На странице статуса видно, что заявление принято."],
      ["Голосовой помощник", "Сайтом можно пользоваться и голосом. Нажмите микрофон слева внизу и скажите, что вам нужно.", "Нажимают микрофон, просят открыть страницу помощи, и она открывается."],
      ["Спросить помощника", "Если появился вопрос, нажмите кнопку «Спросить помощника» справа внизу.", "Открывается окно помощника, выбирают готовый вопрос и получают ответ."],
      ["Клавиатура", "Если вы не пользуетесь мышью, переходите клавишей Tab и выбирайте клавишей Enter.", "Клавиша Tab переводит от ссылки к ссылке, Enter открывает страницу статуса."],
      ["Конец", "Вот и всё. Выберите свою ситуацию и начните заявление.", "Снова главная страница и карточки ситуаций."]
    ],
    fr: [
      ["Introduction", "Bienvenue sur ikametGO. Cette courte vidéo montre comment utiliser le site.", "La page d'accueil s'ouvre. Le globe tourne et s'arrête sur la Turquie."],
      ["Menu", "Le menu du haut a quatre parties : Demande, Suivi, Documents et Aide.", "Le menu s'éclaire et le pointeur passe sur les quatre liens."],
      ["Langue", "Choisissez votre langue juste au-dessus du menu. Le site existe en cinq langues.", "L'arabe est choisi et la page se lit de droite à gauche. Puis le français est choisi de nouveau."],
      ["Votre situation", "Choisissez votre situation sur la page d'accueil. Nous continuons avec la carte Étudiant.", "Six cartes apparaissent, la carte Étudiant est choisie."],
      ["Documents", "Vous voyez ici les documents nécessaires. Vous pouvez cocher ceux qui sont prêts.", "La copie du passeport et les photos sont cochées. Le compteur indique 2 documents prêts sur 8."],
      ["Formulaire", "Commençons la demande. Le formulaire a six étapes courtes, sans limite de temps.", "Le bouton qui commence la demande est activé et les six étapes sont montrées."],
      ["Remplir les champs", "Au-dessus des champs, de courtes explications vous disent quoi écrire.", "Un prénom et un nom d'exemple sont écrits."],
      ["Message d'erreur", "Si vous laissez un champ vide, le site vous dit par écrit ce qui manque.", "Le formulaire est envoyé incomplet. Une liste de six champs à corriger apparaît en haut."],
      ["Étapes suivantes", "Ensuite, vous indiquez vos coordonnées et votre école, puis vous choisissez le jour et l'heure du rendez-vous.", "Les étapes sont remplies avec des exemples et une heure de rendez-vous est choisie."],
      ["Code de sécurité", "Vous n'êtes pas obligé de voir le code de sécurité. Vous pouvez l'écouter ou répondre à une question simple.", "L'écoute du code est choisie et les cinq chiffres sont écrits."],
      ["Envoi", "Pour finir, cochez la case de confirmation et envoyez la demande.", "La case est cochée et le bouton d'envoi est activé."],
      ["Suivi", "Votre numéro de demande est prêt. Il vous permet de voir où en est votre demande.", "Un numéro qui commence par IKG apparaît. La page de suivi indique que la demande est reçue."],
      ["Assistant vocal", "Vous pouvez aussi parler. Appuyez sur le micro en bas à gauche et dites ce que vous voulez.", "Le micro est activé, la page Aide est demandée à voix haute et s'ouvre."],
      ["Demander à l'assistant", "Si vous avez une question, appuyez sur le bouton Demander à l'assistant en bas à droite.", "La fenêtre de l'assistant s'ouvre, une question prête est choisie et la réponse s'affiche."],
      ["Clavier", "Si vous n'utilisez pas de souris, avancez avec la touche Tab et choisissez avec la touche Entrée.", "La touche Tab passe d'un lien à l'autre et Entrée ouvre la page de suivi."],
      ["Fin", "C'est tout. Choisissez votre situation et commencez votre demande.", "La page d'accueil revient avec les cartes de situation."]
    ]
  };
  const v = document.querySelector('#video'), liste = document.querySelector('#video-metin'), oyna = document.querySelector('#video-oyna');
  let suan = '';
  function ayarla(dil, ekranda) {
    if (suan !== dil) { suan = dil; v.pause(); v.poster = `img/video-kapak-${dil}.jpg`; v.src = `video/kullanim-${dil}.mp4`; oyna.hidden = false; }
    liste.replaceChildren(...M[dil].map(([b, s, g]) => {
      const li = document.createElement('li'), h = document.createElement('b'), p = document.createElement('p'), q = document.createElement('p');
      h.textContent = b; p.textContent = s; q.textContent = `${ekranda} ${g}`; q.className = 'gor'; li.append(h, p, q); return li;
    }));
  }
  oyna.addEventListener('click', () => { v.focus({ preventScroll: true }); v.play().catch(() => {}); });
  v.addEventListener('play', () => oyna.hidden = true);
  v.addEventListener('ended', () => oyna.hidden = false);
  return { ayarla, dur: () => v.pause(), oynayinca: f => v.addEventListener('play', f) };
})();
