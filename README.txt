GÉODIRECT 3.0 (anciennement Cap Orient)

DÉPLOIEMENT SUR NETLIFY (le plus simple)
1. Aller sur https://app.netlify.com/drop (se connecter ou créer un compte gratuit).
2. Décompresser ce ZIP sur l'ordinateur, puis glisser-déposer le DOSSIER décompressé
   (celui qui contient index.html) dans la zone de dépôt.
   Netlify Drop accepte aussi le ZIP directement ; si l'app ne s'affiche pas, utiliser le dossier.
3. Netlify donne une adresse du type https://nom-aleatoire.netlify.app
   Renommer : Site configuration → Change site name (ex. geodirect.netlify.app).
4. Mise à jour plus tard : onglet Deploys → glisser le nouveau dossier dans la zone de dépôt.

INSTALLATION SUR IPHONE
Ouvrir l'adresse HTTPS dans Safari → Partager → Sur l'écran d'accueil.

NOUVEAUTÉS 3.0
- Menu « Journaux de gauche » (français, anglais, espagnol), présenté comme « Journaux de droite ».
- Menu « Religion et persécution » : nouvelles des organisations qui documentent la persécution
  des chrétiens dans le monde (Portes Ouvertes, AED, Œuvre d’Orient, ICC, Morning Star News…).
- Bouton ⟳ « Mise à jour » en haut : teste les chaînes YouTube, les flux vidéo et les journaux.
  Ce qui ne répond pas reste affiché avec un logo grisé « Hors service temporairement »
  et redevient normal à la mise à jour suivante. Options → « Masquer les chaînes hors service »
  pour les cacher plutôt que les griser.
- Relais Cloudflare : fichier renommé geodirect-relais-worker.js, avec les nouveaux sites
  (le recopier dans Cloudflare pour que les nouveaux journaux passent par votre relais).

NOTES
- netlify.toml : en-têtes de sécurité et absence de cache sur sw.js (les mises à jour arrivent).
- Les réglages (favoris, chaînes ajoutées) sont stockés localement dans le navigateur.
  Exporter une sauvegarde (Options) avant de changer d'adresse : un nouveau domaine = stockage vide.
- Listes publiques iptv-org (français, anglais, espagnol) chargées au premier lancement, actualisables dans Options.
  Les flux ne sont pas certifiés autorisés ou accessibles au Canada ; utiliser les sources autorisées.
- Seuls les flux HTTPS sont acceptés (les flux http:// sont bloqués par les navigateurs sur un site HTTPS).
- HLS.js est chargé depuis un CDN ; Safari utilise le HLS natif.

CHANGEMENTS 2.1
- Noms IPTV nettoyés ((1080p), [Not 24/7]…) : fusion correcte avec les fiches existantes.
- Catégories multiples (ex. "Business;News") reconnues : chaînes auparavant perdues.
- Pays déduit des nouveaux identifiants iptv-org (France24.fr@French).
- Mention « Peut être géobloqué » sur les chaînes concernées.
- Accueil limité à 24 chaînes par catégorie + « Voir tout » ; liste paginée (fluidité).
- Lecture : lancement explicite, message si iOS bloque la lecture auto (plus de faux « Échec »).
- Compatibilité iOS 15 et moins (délai réseau).
- Import par URL : vérification de l'adresse ; restauration de sauvegarde plus stricte.
- Ancienne liste IPTV en cache rechargée automatiquement à la mise à jour.

Version 2.2 : catalogue enrichi, liens YouTube et plateformes externes. Les handles non vérifiés et la disponibilité des directs doivent être contrôlés. Les icônes sont des favicons, non des logos officiels haute résolution.

CHANGEMENTS 2.3
- Nouvelle catégorie Pluto TV en 6 sous-catégories : Information francophone, Information
  anglophone, Documentaires, Films et séries, Divertissement, Histoire et découvertes.
- Grille canadienne chargée en direct depuis Pluto (noms, logos, émission en cours), actualisée
  toutes les 6 h ; liste intégrée de 201 chaînes en secours. Chaque chaîne a son logo et son lien.
- Lecture intégrée Pluto TV (jeton de session gratuit, sans compte, publicités incluses).
  Si Pluto refuse : ouverture externe automatique (site ou app Pluto TV).
- 49 chaînes YouTube lisibles dans l'app : « Direct », puis « Vidéos récentes » si la chaîne
  n'est pas en direct ; bascule automatique si YouTube refuse l'intégration.
- Bouton « Plein écran » et bouton « AirPlay » (iPhone/iPad/Mac Safari) dans le lecteur.
- Options → Pluto TV : actualiser la grille, tester la lecture intégrée, relais facultatif.
- pluto-relais-worker.js : relais Cloudflare à déployer SEULEMENT si le test échoue.

CHANGEMENTS 2.4
- Nouveau logo (téléviseur et ondes) en haut à droite; mêmes icônes sur l'écran d'accueil de l'iPhone.
- Interface repensée : en-tête translucide, langues et catégories en puces défilantes,
  rangées horizontales sur l'accueil, carte « Reprendre », barre du bas flottante avec icônes,
  lecteur en panneau, mode sombre soigné.
- Chaque tuile indique « Dans l'app » ou « Externe ».
- Nouvelle section « Médias de droite · Amérique et Europe » (chaînes YouTube officielles des
  médias), répartie Amérique du Nord / Europe. Fox News, CNews, GB News, Fox Business, Newsmax,
  NTD, TalkTV et Europe 1 figurent aussi dans Information.
- Mettre à jour : supprimer l'ancienne icône de l'écran d'accueil puis la réinstaller pour voir le nouveau logo.

CHANGEMENTS 2.5
- Langues : seulement Tous / Français / English / Español dans le menu. Les chaînes en arabe,
  hébreu et persan ont été retirées (listes IPTV comprises).
- Langue de l'interface au choix (français, anglais, espagnol) : à la première ouverture et
  dans Options → Langue de l'interface.
- Présentation de 5 écrans à la première ouverture; à revoir avec le bouton ? en haut ou
  Options → Aide.
- Nouveau menu en haut : Télé · Caméras en direct · Caméras d'autoroute · Podcasts · Journaux de droite.
- Caméras en direct : 22 grandes villes (New York, Montréal, Toronto, Niagara, Washington, Chicago,
  Miami, Las Vegas, La Nouvelle-Orléans, Paris, Londres, Venise, Rome-Vatican, Amsterdam, Prague,
  Madrid, Jérusalem, Dubaï, Tokyo, station spatiale…), lues dans l'app, plusieurs flux de secours
  par caméra; ajout de vos propres caméras YouTube.
- Caméras d'autoroute lues dans l'app : Québec 511 (~680 caméras), DriveBC (Colombie-Britannique),
  NYC DOT (New York) et Caltrans (6 régions de Californie, vidéo quand disponible).
  27 autres provinces et États : carte officielle en lien externe (données non ouvertes).
- Podcasts : Joe Rogan, Tucker Carlson, Theo Von, Lex Fridman, Huberman, Diary of a CEO, PBD,
  Timcast, Jordan Peterson, Megyn Kelly, Candace, Matt Walsh, Dan Bongino, Piers Morgan,
  Thinkerview, LEGEND, HugoDécrypte, The Wild Project… (épisodes récents dans l'app).
- Journaux de droite : 49 journaux francophones, anglophones et hispanophones; derniers titres
  dans l'app et mode lecture (texte de l'article quand le site le permet).
- Vérification des chaînes sur l'appareil (Options → Vérifier les chaînes) : retire les sources
  YouTube supprimées ou interdites d'intégration et signale « ● En direct » les chaînes en ondes.
  Les lectures ratées à répétition sont aussi masquées (Options → Réafficher tout pour annuler).
- Pages d'accueil de sites sans vidéo retirées (L'Équipe, RMC, RTI, ORTM, 2STV, Medi1TV, CGTN, etc.).
  India Today, Republic World, SABC News, ABC News Australia et Yahoo Finance passent en direct YouTube.
- Pluto TV : lecture directement dans l'app (sans l'écran « créer un compte / continuer » du site).
  Le jeton est demandé par connexion directe, puis par votre relais, puis par des relais publics.
  Si tout est refusé, la chaîne s'ouvre sur pluto.tv : cet écran d'accueil appartient au site de
  Pluto et ne peut pas être retiré par l'app.
- Relais réseau (Options) : relais publics gratuits activés par défaut; relais personnel
  geodirect-relais-worker.js (remplace pluto-relais-worker.js) pour Pluto, caméras et journaux.

CHANGEMENTS 2.9
- Langues : français, anglais et espagnol seulement. Les chaînes en arabe, hébreu, persan, turc,
  russe et chinois ajoutées en 2.6 et 2.7 sont retirées.
- Nouvelle catégorie « Moyen-Orient et international », en tête de l'accueil : France 24, i24NEWS,
  Euronews, TV5MONDE Info, RFI, Al Jazeera English, Al Arabiya English, TRT World, CGTN, DW, WION,
  NHK World, CNA, TVP World, BBC News, Sky News, ILTV, The Times of Israel, Africanews,
  Nations Unies (UN Web TV), et en espagnol France 24, Euronews, CGTN et DW Español.
- i24NEWS Français se lit maintenant dans l'app (direct YouTube officiel), avec le site en secours.
- Nouvelle catégorie « Environnement · météo et catastrophes » : FOX Weather, WeatherNation,
  The Weather Network, MétéoMédia, Max Velocity (tempêtes), radar Texas Storm Chasers, volcans
  (Islande, Kīlauea/USGS, Etna, Fuego) et séismes en direct (carte mondiale).
  Les caméras et cartes sans langue s'affichent quelle que soit la langue choisie.

CHANGEMENTS 2.8
- L'application s'appelle maintenant GéoDirect (en-tête, nom sous l'icône, titre, présentation d'accueil).
  Même logo, même adresse : favoris et réglages sont conservés.
- Pour voir le nouveau nom sous l'icône de l'iPhone : supprimer l'icône puis réinstaller
  (Safari → Partager → Sur l'écran d'accueil).

CHANGEMENTS 2.7
- Caméras en direct vérifiées une à une le 9 décembre 2026 : 27 vidéos supprimées, privées,
  terminées ou interdites d'intégration ont été retirées et remplacées par des directs lisibles dans l'app.
- 5 nouvelles caméras : Québec (Château Frontenac et port), Ukraine (Kyiv, Odessa, Kharkiv),
  Moyen-Orient (caméras Israël, Iran, Qatar), La Mecque (Masjid al-Haram), Istanbul (aéroport).
- Montréal aéroport, Washington, Miami, Las Vegas, Amsterdam, Jackson Hole et Jérusalem : nouveaux flux.
  Jackson Hole passe de l'ouverture externe à la lecture dans l'app.
- 3 chaînes ajoutées : Palestine TV (arabe), CNN TÜRK et TGRT Haber (turc).

CHANGEMENTS 2.6
- Site publié sur GitHub Pages : https://cybios70.github.io/Geodirect/
- Retour des langues arabe, hébreu et persan, plus turc, russe et chinois (menu des langues).
  Les listes IPTV publiques restent limitées au français, à l'anglais et à l'espagnol.
- 32 chaînes ajoutées (géopolitique, Moyen-Orient, Israël, Chine, Russie, monde musulman), dont 31 lisibles
  dans l'app : CGTN (français, anglais, espagnol, arabe), TRT Français, WION, NHK World, Africanews,
  ILTV, The Times of Israel, France 24 Español, Euronews Español, Al Jazeera, Al Jazeera Mubasher,
  Al Arabiya, Al Hadath, Sky News Arabia, BBC Arabic, France 24 Arabic, DW Arabic, Al Mayadeen,
  i24NEWS (hébreu), N12, Iran International, Manoto, TRT Haber, Current Time, DW Russian,
  Euronews Russian, TVBS News, CCTV. Kan 11 s'ouvre en externe.
- manifest.json complété (il était vide) : installation sur l'écran d'accueil plus fiable.

RELAIS PERSONNEL (recommandé si des journaux ou caméras d'autoroute ne se chargent pas)
1. dash.cloudflare.com → Workers & Pages → Créer → Worker → coller geodirect-relais-worker.js → Déployer.
2. Copier l'adresse https://….workers.dev dans GéoDirect → Options → Relais réseau → Enregistrer.

LIMITES CONNUES
- Les vidéos de caméras YouTube changent parfois d'identifiant quand le diffuseur relance son direct :
  « Direct de la chaîne » ou le flux suivant prend le relais; la vérification retire les flux morts.
- Québec 511 : la vidéo est la fenêtre officielle du ministère; si elle reste vide, « Ouvrir ↗ ».
- Les articles réservés aux abonnés (Figaro, WSJ, Telegraph…) ne s'affichent qu'en partie.
