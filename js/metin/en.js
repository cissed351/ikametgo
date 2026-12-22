/* English */
(window.SAYFA = window.SAYFA || {}).en = {
  g: {
    ana: "Home", yol: "Breadcrumb", basla: "Start this application", belgeH: "Documents to prepare",
    belgeP: "Tick what you have ready. The ticks are cleared when you refresh the page.", say: "{n} of {m} documents ready", temizle: "Clear the ticks",
    adimH: "How does it work?", notH: "Good to know", digerH: "Not your situation?", ayrinti: "Details for this situation",
    guncel: "This information was gathered from official sources on 22 December 2026. Check the official site before a real application.", kaynak: "Official document list", kaynakC: "Official work permit page",
    belgelerP: "Choose your situation to see the documents you need.", durum: "Your situation"
  },
  belge: {
    form: ["Signed application form", "You fill it in step by step on this site. You or your legal representative sign it."],
    pasaport: ["Photocopy of your passport", "Bring the original to your appointment."],
    pasaportN: ["Notarised photocopy of your passport", "The identity, photo and stamped pages are enough. Do not send the original passport."],
    foto: ["4 biometric photos", "Taken in the last 6 months on a white background."],
    gelir: ["Income declaration", "In the form you declare that you have enough regular income for your stay. Proof may be requested."],
    harc: ["Receipts for the permit fee and card fee", "Not needed if you pay online by card."],
    kart: ["Receipt for the card fee", "Not needed if you pay online by card."],
    sigorta: ["Valid health insurance", "It must cover the whole permit period. It is not compulsory for people under 18 or over 65."],
    adres: ["Proof of address", "A copy of the title deed, a notarised rental contract, a hotel or dormitory document, or a notarised statement from the person you stay with."],
    okul: ["Student certificate or acceptance letter", "You get it from your school. It depends on the type of school."],
    gezi: ["Travel plan and accommodation details", "Only if you are asked for them."],
    destekKimlik: ["Copy of your relative's ID card or passport", "If your relative is a foreigner, their residence or work permit is needed too."],
    destekGelir: ["Proof of your relative's income", "At least the minimum wage, plus one third of the minimum wage for each family member."],
    aileSigorta: ["Health insurance covering the whole family", "Issued in your relative's name."],
    sabika: ["Criminal record certificate", "You can get it through e-Devlet."],
    ailesabika: ["Your relative's criminal record certificate", "Available through e-Devlet."],
    adresKayit: ["Your relative's address registration", "Available through e-Devlet."],
    evlilik: ["Marriage certificate", "Needed if you are joining your husband or wife."],
    cocuk: ["Birth certificate and parents' consent", "Needed when applying for a child. If the parents are divorced, a custody document is needed too."],
    yardim: ["Proof that you received no social assistance", "It must cover the last three years."],
    eskiIzin: ["Copies of your previous residence permits", "To show eight years without a break."]
  },
  adimR: [["Fill in the form", "Enter your identity, contact and application details."], ["Choose an appointment", "At the end of the form, pick a day and time that suits you."], ["Go with your documents", "On the day, take the originals to the provincial migration office."], ["Track the result", "See the status on this site with your application number."]],
  adimP: [["Fill in the form", "Include the expiry date of your current permit."], ["Pay the fee", "If you pay online by card, you do not need to send a receipt."], ["Post your documents", "Send them by registered post or courier within 5 working days."], ["Track the result", "See the status on this site with your application number."]],
  durum: {
    ogrenci: { p: "If you will study at a university, school or programme in Türkiye, you apply for a student residence permit.",
      ozet: [["Completing the application", "30 days after you start"], ["If you change school", "Same province: report within 20 working days"], ["Extension", "Opens 60 days before expiry"]],
      not: ["If you join general health insurance within three months of enrolling, you do not need private insurance. Tell the migration office.", "If you move to a school in another province, apply to the migration office there within 10 days.", "Students under 18 need their parents' consent.", "Documents from abroad need an apostille or consular approval and a notarised Turkish translation."] },
    turist: { p: "If you will stay for a longer time for travel, treatment, business contacts or your property, you apply for a short-term residence permit.",
      ozet: [["Completing the application", "30 days after you start"], ["Insurance", "Must cover the whole permit period"], ["If you move home", "Report it within 20 working days"]],
      not: ["Reasons other than travel need an extra document. For example a hospital letter for treatment or a title deed for property.", "Documents from abroad need an apostille or consular approval and a notarised Turkish translation.", "If a document is missing, you get at most 30 days to complete it."] },
    aile: { p: "If you will live with your husband, wife or parents in Türkiye, you apply for a family residence permit.",
      ozet: [["Decision", "At most 90 days"], ["Who goes to the appointment?", "You and your relative in Türkiye"], ["Completing the application", "30 days after you start"]],
      not: ["Official documents call your relative in Türkiye the “sponsor”.", "If you married abroad, the marriage certificate needs an apostille or consular approval and a notarised Turkish translation.", "If you move, report your new address within 20 working days."] },
    calisan: { p: "If you have a valid work permit, in most cases you do not need a separate residence permit. The work permit replaces it.",
      ozet: [["Who issues it?", "Ministry of Labour and Social Security"], ["Applying from Türkiye", "Needs a residence permit valid for at least 6 months"], ["Extension", "In the last 60 days of the permit"]],
      adim: [["Check your residence permit", "If you are in Türkiye and your permit is valid for at least 6 months, you apply from Türkiye."], ["If you are abroad, go to the Turkish mission", "The Turkish embassy or consulate in your country gives you a 16-digit reference number."], ["Continue with your employer", "You and your employer complete the work permit application online."], ["Extend before it expires", "An expired permit cannot be extended. You would have to apply again from the start."]],
      not: ["Different rules apply to people under temporary or international protection.", "If your work permit ends and you stay in Türkiye, you must apply for the residence permit that fits your situation."] },
    "uzun-donem": { p: "If you have lived in Türkiye with residence permits for at least eight years without a break, you can apply for a long-term residence permit.",
      ozet: [["Time required", "8 years without a break"], ["Length of the permit", "No end date"], ["Decision", "At most 90 days"]],
      not: ["You must not have received social assistance in the last three years.", "Your health insurance must be valid for at least one year.", "If you move, report your new address within 20 working days."] },
    uzatma: { p: "You can apply for an extension before your residence permit ends. Start at the earliest 60 days before, and finish before it expires.",
      ozet: [["Earliest", "60 days before expiry"], ["Latest", "Before your permit ends"], ["Posting your documents", "5 working days after applying"]],
      not: ["Since December 2026, university students can also extend in the GöçBil app. No documents need to be posted that way.", "Use a separate envelope for each person. Applications sharing an envelope are not evaluated.", "Do not put your original passport or money in the envelope."] }
  },
  f: {
    h: "Residence permit application", giris: "It takes about 5 minutes and there is no time limit.", gizli: "This is a course project, so you can use made-up details. What you type is not saved. It is deleted if you refresh or close the page.",
    ornek: "Fill this step with sample details", ornekOk: "Sample details filled in.",
    adim: ["Your situation", "Identity", "Contact and address", "Application details", "Documents and appointment", "Check and send"], adimPosta: "Documents and post", no: "Step {n} of {m}",
    yildiz: "Fields with a star (*) are required.", zor: "required", istege: "optional", sec: "Choose", devam: "Continue", geri: "Back", kontrol: "Back to the check", degistir: "Change", gonder: "Send application",
    temizle: "Clear the form", temizleS: "Delete everything you typed?", evet: "Yes, delete", vazgec: "Cancel", hataH: "Fields to correct: {n}", hata: "Error",
    tur: "Which situation are you applying for?", ad: "First name", soyad: "Last name", adH: "As written in your passport.", dogum: "Date of birth", dogumH: "Example: 14 3 2004", gun: "Day", ay: "Month", yil: "Year",
    cins: "Gender", kadin: "Female", erkek: "Male", uyruk: "Nationality", vatansiz: "Stateless", pasaport: "Passport number", pasaportH: "The document you used to enter Türkiye. Example: U12345678", anne: "Mother's first name", baba: "Father's first name",
    tercih: "How should we contact you?", eposta: "Email", sms: "SMS", epostaL: "Email address", epostaH: "Example: name@example.com", tel: "Mobile phone", telH: "Include the country code. Example: +90 555 123 45 67 or +964 770 123 4567", il: "Province where you live in Türkiye", adres: "Address in Türkiye", adresH: "Neighbourhood, street, building and flat number, district.",
    okulTur: "What kind of school do you attend?", uni: "University", lise: "Primary, middle or high school", turkce: "Turkish course", degisim: "Exchange programme", okul: "Name of your school", sigorta: "Health insurance", ozel: "I have private insurance", gss: "I will join general health insurance", yok: "Not yet",
    neden: "Why will you stay?", gezi: "Travel", tedavi: "Treatment", is: "Business contacts", tasinmaz: "I own property", diger: "Another reason", sureAy: "How many months will you stay?", sureAyH: "Enter a number from 1 to 24.",
    yakin: "Who are you joining?", es: "My husband or wife", ana: "My mother or father", destekAd: "Your relative's full name", destekD: "Your relative's status", tc: "Citizen of Türkiye", yabanci: "Foreigner living in Türkiye with a permit",
    yil8: "For how many years have you lived here with residence permits without a break?", yil8H: "At least 8 years are needed. Numbers only.", izinNo: "Number of your current permit card", izinNoH: "Printed on the front of the card. Example: 99123456789", bitis: "Expiry date of your permit", bitisH: "Printed on your card. Example: 5 2 2027",
    calisanH: "Workers do not need this form", calisanP: "If you have a valid work permit, in most cases you do not need a separate residence permit.",
    randH: "Appointment", randP: "Available days at the {il} Provincial Migration Office. This is not a real appointment.", rgun: "Appointment day", rsaat: "Appointment time", dolu: "full",
    postaP: "Extensions have no appointment. Send your documents by registered post or courier within 5 working days after applying.",
    kontrolP: "Check your details. If something is wrong, press “Change”.", kucuk: "For people under 18, a parent or legal representative signs the form.", hazir: "Documents ready", randevu: "Appointment",
    onay: "I confirm that the details are correct and I understand that I must complete the application within 30 days.", onayL: "Confirmation",
    guvH: "Security check", guvP: "Choose the way that is easiest for you.", resim: "Type the code in the picture", sesli: "Listen to the code", soru: "Answer a simple question",
    kod: "Security code", kodH: "5 characters. Capital or small letters both work.", yeniKod: "Show a new code", kodAlt: "Security code in distorted letters. If you cannot see it, choose “Listen to the code” or “Answer a simple question”.", dinle: "Play the code", sesYok: "Your device has no voice for this language. Choose “Answer a simple question”.", soruL: "What is {a} plus {b}?", soruH: "Write the answer as a number.",
    eBos: "{x}: fill in this field.", eSec: "{x}: choose an option.", eAd: "{x}: write at least two letters and no numbers.", eTarih: "{x}: write the day, month and year as numbers. Example: 14 3 2004.", eGelecek: "{x}: the date cannot be in the future.", ePas: "{x}: use 5 to 15 letters and numbers only.",
    ePosta: "{x}: the address needs an @ sign and a dot. Example: name@example.com.", eTel: "{x}: start with + and the country code. Example: +90 555 123 45 67.", eAy: "{x}: enter a number from 1 to 24.", eYil8: "{x}: at least 8 years are needed. If you have fewer, choose another situation.", eYilS: "{x}: use numbers only.",
    eBitti: "{x}: this date has passed. An expired permit cannot be extended. Call 157.", eErken: "{x}: it is too early. You can apply from {d}.", eOnay: "Tick the confirmation box to continue.", eKod: "The code did not match. We made a new one. Try again or choose the simple question.", eSoru: "That answer is not correct. Please answer the new question.",
    sonH: "Your application has been received", sonP: "This is a trial. Your details were not sent to any authority. Your number works until you refresh the page.", sonNo: "Your application number", kopya: "Copy the number", kopyaOk: "Number copied.", simdi: "What happens next?", takip: "Track my application", yeni: "Start a new application",
    sonR: ["Get all your documents ready.", "On {d}, take the originals to the provincial migration office.", "Track the result with your application number."], sonPo: ["Pay the fee online.", "Post the documents within 5 working days.", "Track the result with your application number."]
  },
  t: {
    p: "Enter your application number to see where your application is.", no: "Application number", noH: "It starts with IKG. Example: IKG-100002", bul: "Show status", dene: "Sample numbers to try", cihaz: "The application you just made",
    asama: ["Application received", "Appointment and documents", "Review", "Decision and card"], hal: ["Done", "You are here", "Waiting"], tarih: "Application date", tur: "Type of application", randevu: "Appointment", sonuc: "Application status",
    durum: { alindi: ["Your application has been received", "On your appointment day, take the original documents to the provincial migration office."], posta: ["Waiting for your documents", "Post your documents within 5 working days after applying."], eksik: ["A document is missing", "Your health insurance document is missing. If you do not send it within 30 days, your application will be cancelled."], inceleme: ["Your application is being reviewed", "Your documents are complete. You do not need to do anything now. The review takes at most 90 days."], onay: ["Your permit is approved", "Your card has been posted to your registered address."] },
    eBos: "Enter your application number.", eBicim: "The number is IKG and 6 digits. Example: IKG-100002.", eYok: "We could not find an application with this number. Check the number. Your own application is visible until you refresh the page."
  },
  y: {
    p: "If you cannot find your answer here, you can call, ask the assistant or talk to someone in person.", ara: "From Türkiye", yurt: "From abroad", yaz: "Ask in writing", sesP: "Press the microphone at the bottom left and say what you want. For example “Apply” or “Switch to Arabic”.", sesH: "Use the site by voice",
    nasilH: "How do I use the site?", nasil: [["With the keyboard only", "Press Tab to move forward, Shift and Tab to go back, Enter to choose. Esc closes an open window."], ["With a screen reader", "Every page has one main heading. You can move between headings or skip the menu with the “Skip to content” link."], ["With larger text", "Press Ctrl and +, or pinch with your fingers on a phone. The page does not scroll sideways."], ["In your own language", "Change the language at the top of the page at any time. What you typed in the form is kept."]],
    sssH: "Frequently asked questions"
  },
  b: {
    p: "We made ikametGO so that everyone can use it on their own. On this page we say openly what we did and what is still missing.",
    k: [
      ["Our goal", ["We aim for level AA of the web accessibility guidelines, WCAG 2.2. By our own tests the site largely meets this level. No independent audit has been done."]],
      ["What we did", ["The language buttons and all pages can be reached with the keyboard.", "The page language is set in every language, and Arabic runs from right to left.", "Required fields are marked with a star and text, not with colour.", "Errors are listed at the top of the form and explained next to the field with an icon and text.", "The security code has an audio option and a question option.", "The globe stops after a short turn and does not move at all for people who prefer no motion.", "Text has a contrast of at least 4.5 to 1.", "The how-to video has captions and a transcript that also describes what is on screen."]],
      ["How we tested", ["We checked the pages with the automatic tool axe, with the keyboard only and at a width of 320 pixels."]],
      ["Known gaps", ["We have not yet tested with real screen reader users.", "Native speakers have not checked the English, Arabic, Russian and French texts.", "The voice assistant cannot listen in Firefox. You can do the same things from the menu and the written assistant.", "Reading aloud works if your device has a voice for that language.", "The voices of the how-to video, except Turkish, were made with artificial intelligence. Native speakers have not listened to them yet."]],
      ["Found a problem?", ["This site is a student project for the course YBS435. Tell the project group about the barrier and we will fix it."]]
    ],
    tarih: "Last updated: 22 December 2026"
  }
};
