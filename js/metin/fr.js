/* Français */
(window.SAYFA = window.SAYFA || {}).fr = {
  g: {
    ana: "Accueil", yol: "Fil d'Ariane", basla: "Commencer cette demande", belgeH: "Documents à préparer",
    belgeP: "Cochez ce qui est prêt. Les coches s'effacent quand vous actualisez la page.", say: "Documents prêts : {n} sur {m}", temizle: "Décocher tout",
    adimH: "Comment ça se passe ?", notH: "Bon à savoir", digerH: "Ce n'est pas votre situation ?", ayrinti: "Détails de cette situation",
    guncel: "Ces informations proviennent de sources officielles consultées le 22 décembre 2026. Vérifiez le site officiel avant une vraie demande.", kaynak: "Liste officielle des documents", kaynakC: "Page officielle du permis de travail",
    belgelerP: "Choisissez votre situation pour voir les documents nécessaires.", durum: "Votre situation"
  },
  belge: {
    form: ["Formulaire de demande signé", "Vous le remplissez étape par étape sur ce site. Vous ou votre représentant légal le signez."],
    pasaport: ["Photocopie du passeport", "Apportez l'original au rendez-vous."],
    pasaportN: ["Photocopie du passeport certifiée par un notaire", "Les pages d'identité, de photo et tamponnées suffisent. N'envoyez pas le passeport original."],
    foto: ["4 photos biométriques", "Prises dans les 6 derniers mois, sur fond blanc."],
    gelir: ["Déclaration de revenus", "Vous déclarez dans le formulaire avoir des revenus suffisants et réguliers pour votre séjour. Une preuve peut être demandée."],
    harc: ["Reçu des frais de séjour et de carte", "Inutile si vous payez en ligne par carte."],
    kart: ["Reçu des frais de carte", "Inutile si vous payez en ligne par carte."],
    sigorta: ["Assurance maladie valide", "Elle doit couvrir toute la durée du permis. Elle n'est pas obligatoire avant 18 ans et après 65 ans."],
    adres: ["Justificatif de domicile", "Copie du titre de propriété, bail certifié par un notaire, document de l'hôtel ou de la résidence, ou engagement notarié de la personne qui vous héberge."],
    okul: ["Certificat de scolarité ou lettre d'admission", "Votre établissement vous le donne. Cela dépend du type d'établissement."],
    gezi: ["Programme du voyage et hébergement", "Seulement si on vous le demande."],
    destekKimlik: ["Copie de la pièce d'identité ou du passeport de votre proche", "Si votre proche est étranger, il faut aussi son permis de séjour ou de travail."],
    destekGelir: ["Justificatif de revenus de votre proche", "Au moins le salaire minimum, plus un tiers du salaire minimum par membre de la famille."],
    aileSigorta: ["Assurance maladie couvrant toute la famille", "Établie au nom de votre proche."],
    sabika: ["Extrait de casier judiciaire", "Disponible sur e-Devlet."],
    ailesabika: ["Extrait de casier judiciaire de votre proche", "Disponible sur e-Devlet."],
    adresKayit: ["Enregistrement d'adresse de votre proche", "Disponible sur e-Devlet."],
    evlilik: ["Acte de mariage", "Nécessaire si vous rejoignez votre mari ou votre femme."],
    cocuk: ["Acte de naissance et accord des parents", "Nécessaires pour la demande d'un enfant. Si les parents sont divorcés, il faut aussi un document de garde."],
    yardim: ["Preuve que vous n'avez pas reçu d'aide sociale", "Elle doit couvrir les trois dernières années."],
    eskiIzin: ["Copies de vos anciens permis de séjour", "Pour montrer huit ans sans interruption."]
  },
  adimR: [["Remplissez le formulaire", "Indiquez votre identité, vos coordonnées et les détails de la demande."], ["Choisissez un rendez-vous", "À la fin du formulaire, choisissez le jour et l'heure."], ["Venez avec vos documents", "Le jour venu, apportez les originaux à la direction provinciale des migrations."], ["Suivez le résultat", "Consultez l'état sur ce site avec votre numéro de demande."]],
  adimP: [["Remplissez le formulaire", "Indiquez aussi la date de fin de votre permis actuel."], ["Payez les frais", "Si vous payez en ligne par carte, aucun reçu à envoyer."], ["Postez vos documents", "Sous 5 jours ouvrables, en recommandé ou par coursier."], ["Suivez le résultat", "Consultez l'état sur ce site avec votre numéro de demande."]],
  durum: {
    ogrenci: { p: "Si vous allez étudier dans une université, une école ou un programme en Turquie, demandez un permis de séjour étudiant.",
      ozet: [["Terminer la demande", "30 jours après le début"], ["Si vous changez d'établissement", "Même province : prévenez sous 20 jours ouvrables"], ["Prolongation", "Possible 60 jours avant la fin"]],
      not: ["Si vous rejoignez l'assurance maladie générale dans les trois mois après l'inscription, une assurance privée est inutile. Prévenez la direction des migrations.", "Si vous passez dans un établissement d'une autre province, adressez-vous à la direction des migrations de cette province sous 10 jours.", "Les étudiants de moins de 18 ans ont besoin de l'accord de leurs parents.", "Les documents étrangers doivent avoir une apostille ou un visa consulaire, et une traduction turque notariée."] },
    turist: { p: "Si vous restez plus longtemps pour voyager, vous soigner, pour vos affaires ou votre bien immobilier, demandez un permis de courte durée.",
      ozet: [["Terminer la demande", "30 jours après le début"], ["Assurance", "Doit couvrir toute la durée du permis"], ["Si vous déménagez", "Prévenez sous 20 jours ouvrables"]],
      not: ["Les motifs autres que le voyage demandent un document de plus. Par exemple une lettre de l'hôpital pour des soins ou un titre de propriété.", "Les documents étrangers doivent avoir une apostille ou un visa consulaire, et une traduction turque notariée.", "S'il manque un document, vous avez au plus 30 jours pour le fournir."] },
    aile: { p: "Si vous allez vivre avec votre mari, votre femme ou vos parents en Turquie, demandez un permis de séjour familial.",
      ozet: [["Décision", "90 jours au plus"], ["Qui va au rendez-vous ?", "Vous et votre proche en Turquie"], ["Terminer la demande", "30 jours après le début"]],
      not: ["Les documents officiels appellent votre proche en Turquie le « garant ».", "Si vous vous êtes mariés à l'étranger, l'acte de mariage doit avoir une apostille ou un visa consulaire, et une traduction turque notariée.", "Si vous déménagez, signalez votre nouvelle adresse sous 20 jours ouvrables."] },
    calisan: { p: "Si vous avez un permis de travail valide, vous n'avez en général pas besoin d'un permis de séjour séparé. Le permis de travail le remplace.",
      ozet: [["Qui le délivre ?", "Ministère du Travail et de la Sécurité sociale"], ["Demande depuis la Turquie", "Permis de séjour valable au moins 6 mois"], ["Prolongation", "Dans les 60 derniers jours du permis"]],
      adim: [["Vérifiez votre permis de séjour", "Si vous êtes en Turquie avec un permis valable au moins 6 mois, la demande se fait depuis la Turquie."], ["À l'étranger, allez à la représentation turque", "L'ambassade ou le consulat de Turquie dans votre pays vous donne un numéro de référence à 16 chiffres."], ["Continuez avec votre employeur", "Vous terminez ensemble la demande de permis de travail en ligne."], ["Prolongez avant la fin", "Un permis expiré ne peut pas être prolongé. Il faut refaire une première demande."]],
      not: ["D'autres règles s'appliquent aux personnes sous protection temporaire ou internationale.", "Si votre permis de travail se termine et que vous restez en Turquie, demandez le permis de séjour qui correspond à votre situation."] },
    "uzun-donem": { p: "Si vous vivez en Turquie avec un permis de séjour depuis au moins huit ans sans interruption, vous pouvez demander un permis de longue durée.",
      ozet: [["Durée demandée", "8 ans sans interruption"], ["Durée du permis", "Illimitée"], ["Décision", "90 jours au plus"]],
      not: ["Vous ne devez pas avoir reçu d'aide sociale ces trois dernières années.", "Votre assurance maladie doit être valable au moins un an.", "Si vous déménagez, signalez votre nouvelle adresse sous 20 jours ouvrables."] },
    uzatma: { p: "Vous pouvez demander une prolongation avant la fin de votre permis. Commencez au plus tôt 60 jours avant et terminez avant l'expiration.",
      ozet: [["Au plus tôt", "60 jours avant la fin"], ["Au plus tard", "Avant la fin de votre permis"], ["Envoi des documents", "5 jours ouvrables après la demande"]],
      not: ["Depuis décembre 2026, les étudiants des universités peuvent aussi prolonger dans l'application GöçBil. Il n'y a alors rien à envoyer par la poste.", "Utilisez une enveloppe par personne. Les demandes réunies dans une enveloppe ne sont pas étudiées.", "Ne mettez ni passeport original ni argent dans l'enveloppe."] }
  },
  f: {
    h: "Demande de permis de séjour", giris: "Cela prend environ 5 minutes, sans limite de temps.", gizli: "C'est un projet de cours : vous pouvez écrire des informations inventées. Ce que vous écrivez n'est pas enregistré et s'efface si vous actualisez ou fermez la page.",
    ornek: "Remplir cette étape avec un exemple", ornekOk: "Les informations d'exemple sont remplies.",
    adim: ["Votre situation", "Identité", "Contact et adresse", "Détails de la demande", "Documents et rendez-vous", "Vérification et envoi"], adimPosta: "Documents et envoi postal", no: "Étape {n} sur {m}",
    yildiz: "Les champs avec une étoile (*) sont obligatoires.", zor: "obligatoire", istege: "facultatif", sec: "Choisissez", devam: "Continuer", geri: "Retour", kontrol: "Retour à la vérification", degistir: "Modifier", gonder: "Envoyer la demande",
    temizle: "Effacer le formulaire", temizleS: "Supprimer tout ce que vous avez écrit ?", evet: "Oui, supprimer", vazgec: "Annuler", hataH: "Champs à corriger : {n}", hata: "Erreur",
    tur: "Pour quelle situation faites-vous la demande ?", ad: "Prénom", soyad: "Nom", adH: "Comme dans votre passeport.", dogum: "Date de naissance", dogumH: "Exemple : 14 3 2004", gun: "Jour", ay: "Mois", yil: "Année",
    cins: "Sexe", kadin: "Femme", erkek: "Homme", uyruk: "Nationalité", vatansiz: "Apatride", pasaport: "Numéro de passeport", pasaportH: "Le document utilisé pour entrer en Turquie. Exemple : U12345678", anne: "Prénom de la mère", baba: "Prénom du père",
    tercih: "Comment vous contacter ?", eposta: "E-mail", sms: "SMS", epostaL: "Adresse e-mail", epostaH: "Exemple : nom@example.com", tel: "Téléphone portable", telH: "Avec l'indicatif du pays. Exemple : +90 555 123 45 67 ou +964 770 123 4567", il: "Province où vous vivez en Turquie", adres: "Adresse en Turquie", adresH: "Quartier, rue, numéro d'immeuble et d'appartement, district.",
    okulTur: "Où étudiez-vous ?", uni: "Université", lise: "École primaire, collège ou lycée", turkce: "Cours de turc", degisim: "Programme d'échange", okul: "Nom de l'établissement", sigorta: "Assurance maladie", ozel: "J'ai une assurance privée", gss: "Je rejoindrai l'assurance maladie générale", yok: "Pas encore",
    neden: "Pourquoi restez-vous ?", gezi: "Voyage", tedavi: "Soins", is: "Affaires", tasinmaz: "J'ai un bien immobilier", diger: "Autre raison", sureAy: "Combien de mois restez-vous ?", sureAyH: "Écrivez un nombre de 1 à 24.",
    yakin: "Qui rejoignez-vous ?", es: "Mon mari ou ma femme", ana: "Ma mère ou mon père", destekAd: "Prénom et nom de votre proche", destekD: "Statut de votre proche", tc: "Citoyen de Turquie", yabanci: "Étranger vivant en Turquie avec un permis",
    yil8: "Depuis combien d'années vivez-vous ici sans interruption avec un permis de séjour ?", yil8H: "Il faut au moins 8 ans. Chiffres uniquement.", izinNo: "Numéro de votre carte actuelle", izinNoH: "Écrit au recto de la carte. Exemple : 99123456789", bitis: "Date de fin de votre permis", bitisH: "Écrite sur votre carte. Exemple : 5 2 2027",
    calisanH: "Ce formulaire n'est pas nécessaire pour les salariés", calisanP: "Si vous avez un permis de travail valide, vous n'avez en général pas besoin d'un permis de séjour séparé.",
    randH: "Rendez-vous", randP: "Jours disponibles à la direction des migrations de {il}. Ce n'est pas un vrai rendez-vous.", rgun: "Jour du rendez-vous", rsaat: "Heure du rendez-vous", dolu: "complet",
    postaP: "Pas de rendez-vous pour une prolongation. Envoyez vos documents en recommandé ou par coursier sous 5 jours ouvrables après la demande.",
    kontrolP: "Vérifiez vos informations. En cas d'erreur, appuyez sur « Modifier ».", kucuk: "Pour les moins de 18 ans, un parent ou le représentant légal signe le formulaire.", hazir: "Documents prêts", randevu: "Rendez-vous",
    onay: "Je confirme que les informations sont exactes et je comprends que je dois terminer la demande sous 30 jours.", onayL: "Confirmation",
    guvH: "Vérification de sécurité", guvP: "Choisissez la solution la plus facile pour vous.", resim: "Écrire le code de l'image", sesli: "Écouter le code", soru: "Répondre à une question simple",
    kod: "Code de sécurité", kodH: "5 caractères. Majuscules ou minuscules, au choix.", yeniKod: "Afficher un nouveau code", kodAlt: "Code de sécurité en lettres déformées. Si vous ne le voyez pas, choisissez « Écouter le code » ou « Répondre à une question simple ».", dinle: "Lire le code", sesYok: "Votre appareil n'a pas de voix pour cette langue. Choisissez « Répondre à une question simple ».", soruL: "Combien font {a} plus {b} ?", soruH: "Écrivez la réponse en chiffres.",
    eBos: "{x} : remplissez ce champ.", eSec: "{x} : choisissez une réponse.", eAd: "{x} : écrivez au moins deux lettres, sans chiffres.", eTarih: "{x} : écrivez le jour, le mois et l'année en chiffres. Exemple : 14 3 2004.", eGelecek: "{x} : la date ne peut pas être dans le futur.", ePas: "{x} : de 5 à 15 lettres et chiffres uniquement.",
    ePosta: "{x} : il faut un signe @ et un point. Exemple : nom@example.com.", eTel: "{x} : commencez par + et l'indicatif du pays. Exemple : +90 555 123 45 67.", eAy: "{x} : écrivez un nombre de 1 à 24.", eYil8: "{x} : il faut au moins 8 ans. Si c'est moins, choisissez une autre situation.", eYilS: "{x} : chiffres uniquement.",
    eBitti: "{x} : cette date est passée. Un permis expiré ne peut pas être prolongé, appelez le 157.", eErken: "{x} : c'est trop tôt. Vous pouvez faire la demande à partir du {d}.", eOnay: "Cochez la case de confirmation pour continuer.", eKod: "Le code ne correspond pas. En voici un nouveau. Réessayez ou choisissez la question simple.", eSoru: "La réponse n'est pas correcte. Répondez à la nouvelle question.",
    sonH: "Votre demande a été reçue", sonP: "Ceci est un essai. Vos informations n'ont été envoyées à aucune administration. Votre numéro fonctionne jusqu'à ce que vous actualisiez la page.", sonNo: "Votre numéro de demande", kopya: "Copier le numéro", kopyaOk: "Numéro copié.", simdi: "Et maintenant ?", takip: "Suivre ma demande", yeni: "Nouvelle demande",
    sonR: ["Préparez tous vos documents.", "Apportez les originaux à la direction provinciale des migrations. Date : {d}.", "Suivez le résultat avec votre numéro de demande."], sonPo: ["Payez les frais en ligne.", "Postez les documents sous 5 jours ouvrables.", "Suivez le résultat avec votre numéro de demande."]
  },
  t: {
    p: "Écrivez votre numéro de demande pour savoir où elle en est.", no: "Numéro de demande", noH: "Il commence par IKG. Exemple : IKG-100002", bul: "Afficher l'état", dene: "Numéros pour essayer", cihaz: "La demande que vous venez de faire",
    asama: ["Demande reçue", "Rendez-vous et documents", "Examen", "Décision et carte"], hal: ["Terminé", "Vous êtes ici", "En attente"], tarih: "Date de la demande", tur: "Type de demande", randevu: "Rendez-vous", sonuc: "État de la demande",
    durum: { alindi: ["Votre demande a été reçue", "Le jour du rendez-vous, apportez les originaux à la direction provinciale des migrations."], posta: ["Vos documents sont attendus", "Postez vos documents sous 5 jours ouvrables après la demande."], eksik: ["Il manque un document", "Votre assurance maladie manque. Sans ce document sous 30 jours, votre demande sera annulée."], inceleme: ["Votre demande est à l'étude", "Vos documents sont complets. Vous n'avez rien à faire. L'examen dure 90 jours au plus."], onay: ["Votre permis est accordé", "Votre carte a été postée à votre adresse enregistrée."] },
    eBos: "Écrivez votre numéro de demande.", eBicim: "Le numéro se compose de IKG et de 6 chiffres. Exemple : IKG-100002.", eYok: "Aucune demande trouvée avec ce numéro. Vérifiez-le. Votre propre demande reste visible jusqu'à ce que vous actualisiez la page."
  },
  y: {
    p: "Si vous ne trouvez pas la réponse ici, vous pouvez appeler, demander à l'assistant ou parler à quelqu'un sur place.", ara: "Depuis la Turquie", yurt: "Depuis l'étranger", yaz: "Demander par écrit", sesP: "Appuyez sur le micro en bas à gauche et dites ce que vous voulez. Par exemple « Commencer la demande » ou « Passe en turc ».", sesH: "Utilisez le site à la voix",
    nasilH: "Comment utiliser le site ?", nasil: [["Au clavier seulement", "Tab pour avancer, Maj et Tab pour reculer, Entrée pour choisir. Échap ferme une fenêtre ouverte."], ["Avec un lecteur d'écran", "Chaque page a un seul titre principal. Vous pouvez passer de titre en titre ou sauter le menu avec le lien d'accès au contenu."], ["En agrandissant le texte", "Appuyez sur Ctrl et +, ou agrandissez avec les doigts sur un téléphone. La page ne défile pas sur le côté."], ["Dans votre langue", "Changez la langue en haut de la page à tout moment. Le formulaire garde ce que vous avez écrit."]],
    sssH: "Questions fréquentes"
  },
  b: {
    p: "Nous avons fait ikametGO pour que chacun puisse l'utiliser seul. Cette page dit clairement ce qui est fait et ce qui manque.",
    k: [
      ["Notre objectif", ["Nous visons le niveau AA des règles d'accessibilité WCAG 2.2. D'après nos propres tests, le site y répond en grande partie. Aucun audit indépendant n'a été fait."]],
      ["Ce que nous avons fait", ["Les boutons de langue et toutes les pages sont accessibles au clavier.", "La langue de la page est indiquée dans chaque langue, et l'arabe s'affiche de droite à gauche.", "Les champs obligatoires sont marqués par une étoile et un texte, pas par la couleur.", "Les erreurs sont listées en haut du formulaire et expliquées à côté du champ avec une icône et un texte.", "Le code de sécurité peut être écouté ou remplacé par une question.", "Le globe s'arrête après une courte rotation et ne bouge pas du tout pour les personnes qui refusent les animations.", "Le contraste des textes est d'au moins 4,5 pour 1.", "La vidéo a des sous-titres et une transcription qui décrit aussi ce qui est à l'écran."]],
      ["Comment nous avons testé", ["Nous avons testé les pages avec l'outil automatique axe, au clavier seulement et sur une largeur de 320 pixels."]],
      ["Limites connues", ["Nous n'avons pas encore testé avec de vrais utilisateurs de lecteurs d'écran.", "Aucun locuteur natif n'a vérifié les textes anglais, arabes, russes et français.", "L'assistant vocal ne peut pas écouter dans Firefox. Le menu et l'assistant écrit permettent de faire la même chose.", "La lecture à voix haute marche si votre appareil a une voix pour cette langue.", "Les voix de la vidéo, sauf en turc, sont produites par intelligence artificielle. Aucun locuteur natif ne les a encore écoutées."]],
      ["Vous avez trouvé un problème ?", ["Ce site est un projet étudiant du cours YBS435. Signalez l'obstacle au groupe du projet et nous le corrigerons."]]
    ],
    tarih: "Dernière mise à jour : 22 décembre 2026"
  }
};
