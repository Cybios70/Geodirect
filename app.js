"use strict";
// Grille Pluto TV Canada de repli (utilisée si l'API Pluto n'est pas joignable).
// Format : identifiant Pluto | nom | sous-catégorie | langue (eng par défaut)
// Sous-catégories : nf = Information francophone, ne = Information anglophone,
// doc = Documentaires, film = Films et séries, ent = Divertissement, hist = Histoire et découvertes
const plutoFallback = `62cc1e1e0d0611000837dc1d|Radio-Canada INFO|nf|fra
6536725167bd1a00084481bc|CBC News|ne
66a8f01914a2bb00084dd86c|CBC News British Columbia|ne
6536721dbfbaec00088687c0|CBC News Toronto|ne
6350fdd266e9ea0007bedec5|CBS News 24/7|ne
66c45c274f25dd00092739ee|CNN Headlines|ne
62b976b93279cb000772c6f9|Bloomberg TV+|ne
62cbef9ebb857100072fc187|Global News National|ne
62cbfbd6ad95670007f567af|Global News Montreal|ne
62cc00b3b821cf00070f82c3|Global News Toronto|ne
62cbf063257170000724590c|Global News BC|ne
62cbf23dcfb48300077f8348|Global News Calgary|ne
62cbf2de1fba5f0007e47d9c|Global News Edmonton|ne
62cbf398b8e02600071deda5|Global News Halifax|ne
62cbf4964446e2000742073e|Global News Kingston|ne
62cbf7439cb58900088dc77b|Global News Lethbridge|ne
62cbfc572dc3750007a493ce|Global News Okanagan|ne
62cbfcd8c2db990007861e43|Global News Peterborough|ne
62cbff53ca8f2200080253b5|Global News Regina|ne
62cc00359cb58900088dc840|Global News Saskatoon|ne
62cc0120880c890007191016|Global News Winnipeg|ne
63da370e2e477400081cf8b6|The Weather Network|ne
62e925bc68d18a00077bb990|48 Hours|doc
69173ce8abd4703b27f71d44|Anthony Bourdain: Parts Unknown|doc
68b9afd66985e192657a2b7f|APTN Beyond|doc
6540fe4bbdf3cf0008aa2cdd|Ax Men|doc
66166989635c7500084105a2|Bondi Rescue|doc
62fb9c4539183b00076a3875|Busted at the Border|doc
6601948129adfd0008a1c0ba|Crime & Justice|doc
6703a96763292d000836b4fa|Crime Up Close|doc
62bdaa32a1b2fd00076693e8|FBI Files|doc
62e92392a3e6270007f562e8|Forensic Files|doc
62e92a58f3e4290007290c96|Pluto TV Paranormal|doc
62e9289f8d467f0007fbc701|Pluto TV True Crime|doc
64e89cfc9c1e3900084ca663|Real Disaster Channel|doc
681b196b896dcc617f8558fe|RigTV|doc
62bdabbc5611f2000761ca30|The New Detectives|doc
69dd5d9dceddf13a1a7e39c2|True Crime Now|doc
62e924f2be69bc0007b7d53d|Unsolved Mysteries|doc
6728c561daad7f000881ac83|Wicked Tuna|doc
638e10de75c3a30007092693|Antiques Road Show UK|hist
62fb9844db5a4a0007ebc2a3|Beyond History|hist
69dd5d7bfcb9bf5e3063cb16|History & Warfare|hist
6540ff2d770cf1000866b90a|Modern Marvels|hist
65367e914f123d000877d021|River Monsters|hist
66289716039f940008cf20a2|The Dog Whisperer with Cesar Millan|hist
62e92b5fca869f00078f0162|The Pet Collective|hist
66588931a3865300085ca800|Bob l'éponge|film|fra
62bdb919d36cbd0007e6ab8a|South Park en français|film|fra
62e9566e27ce19000732ec85|Tortues Ninja TV|film|fra
62ea3c2e4823db00072788ed|Pluto TV Action Movies|film
653bdb0fbdf3cf00089cc395|Pluto TV Adventure|film
62ea3d24b8e02600071fa296|Pluto TV Comedy Movies|film
62bdb0bcd707b9000739d2e5|Pluto TV Drama Movies|film
62ea3f8a38acc80007072d26|Pluto TV Horror|film
66166cb1307fa30008f275e7|Pluto TV Sci-fi|film
62bdacc96a3751000811842d|Pluto TV Westerns|film
66dad50215d2c60008d7afbd|Pluto Classic Movie Westerns|film
69a9ae4d3bd16a4ed04240d7|Pluto TV Retro Action Movies|film
69aee8a1acb7eb0bb68df641|Pluto TV Retro Crime Action|film
64a3d96f060e830008af6745|MovieSphere by Lionsgate|film
691e0561e32eb094b835c418|Fresh Movies by VVS Films|film
6368e15a51e9560007c592ed|OUTflix Movies|film
62fb6d4308f5ec0007453c09|Christmas 365|film
62fb6cd97b90e60007bc318a|Romance 365|film
62fb6da41afad500077e9178|Thrillers 365|film
62fb9ade112ca70007d8441d|Nonstop Drama|film
6729d651c7626f0008b5dacf|Super Channel Hearties|film
62e92178946c8000079a3160|Pluto TV Comedy|film
62e91c3add66e00007eeb24c|More Pluto TV Comedy|film
638e11951177840007fdd6b2|Pluto TV British Comedy|film
62e92708a7ce600007b2676a|Pluto TV Crime Drama|film
630f1e6073bd1800082107f0|Pluto TV Retro Crime Drama|film
696e61287d2afdec4ff2cb75|Pluto TV Classic TV Crime Drama|film
693adae77f21340ef9746f56|Pluto TV FBI|film
62e91af00c43540007f2bb43|Pluto TV Classic TV Families|film
69b83e4169056557a9252f61|Hit Sitcoms|film
68d25b620a0f3829b116bb6f|Pluto TV Anime|film
6408b41b83f58900081d91ad|Pluto TV Retro Kid|film
69b03041cafd86d9dc5763c3|All My Children|film
6850335b5965a2fd49f7e36d|Andromeda|film
65cf8bdaa25d5e00081e1e5d|Anger Management|film
65cf8b9328730900087c5324|Are We There Yet?|film
6482f27c17f5e10008c10ff0|Arthur|film
62bdae69a47b6c00076af298|Baywatch|film
696e647b07ea70192d49f6a5|Bonanza|film
62bdb7f0db2eb30007376d4d|Cheers|film
64f8a949f5b5e4000862467c|Comedy Central Animation|film
62bdaf3470f09a000714a2f6|Degrassi|film
62e922f6675f71000736db3b|Doc Martin|film
62bdad934d73d50007a82472|Doctor Who Classic|film
62e951258a26d40007b3034c|Dora TV|film
62f4f90e39183b000769f12b|Frasier|film
677f927554f43dad4b3258aa|Garfield and Friends|film
62e917b5e354cf0007b97a67|Happy Days|film
63a2f1dda0d69700078b7cba|I Love Lucy|film
66a105f4a79dea0008aa5e0f|JAG|film
62f4f414c2ba130007f8b24e|King of Queens|film
62b97c5f0d8c8e0007cf48b9|Life & Legend of Wyatt Earp|film
66bb3212fe11e5000883ea6b|Married... with Children|film
63da365f60bc8f0008a50f44|Matlock|film
62fb6a4feb32e8000708f4d0|Max & Ruby|film
62e92447ea1e2a000735ed33|Midsomer Murders|film
62ea43aa0c43540007f2db96|Mission Impossible|film
666021cccb3ea10008406866|Nash Bridges|film
65cf8d7428730900087c5907|Nashville|film
62f4f5de1c100100075665ef|NCIS|film
66a106c8a79dea0008aa5ef3|NCIS: Los Angeles|film
62bdb75c3afd1200079146a6|Nick Jr. Pluto TV|film
654ca7f92c1d3300086b608c|NickToons|film
62e94ec74823db0007277a8f|One Piece|film
63e20bd160bc8f0008b4c949|Perry Mason|film
66ebf4a88131f10008b74739|Pokémon|film
65660223635c3c00086c2578|Rawhide|film
62bdb1c5e25122000798ac79|South Park|film
65df4934f7f0af0008c32545|South Park: Cartman Collection|film
65df47f428730900089f83ac|South Park: Kenny Collection|film
65df49b30d45610008172c5b|South Park: Kyle Collection|film
65df48ba28730900089f8480|South Park: Stan Collection|film
663115d923e24f000843b49c|South Park: Welcome to Canada!|film
63f87d057533d80008ab9549|SpongeBob SquarePants|film
693bf37b75432d022c85ef01|Stargate|film
62e9186f8b685d000773cf58|Taxi|film
62e9145ec07f2a00070e68dc|The Andy Griffith Show|film
6565fefdc917a50008485cc6|The Beverly Hillbillies|film
66e2a94d167a8b000813485d|The Conners|film
62e91384210bec0007ba714c|The Dick Van Dyke Show|film
6874ad743ffa5e0c917f6e20|The Outer Limits|film
691b023a7613e09a8b209539|The X-Files|film
64ca723a2bc49300081a8966|Three's Company|film
62e95265c9fd030007268fb9|Totally Turtles|film
635659445b4c4700076d2ad1|Walker Texas Ranger|film
688a44cf5d73ec0a3f49718b|Weeds / Nurse Jackie|film
69172f1699758a0f03459c5b|America's Funniest Home Videos|ent
68679fc6bb46d0bdd38ac9a4|America's Next Top Model|ent
6408ae8f9b39550008caf94f|American Pickers|ent
66fd394e9269330008413302|AWSN|ent
655f2ee6c0fc88000877d26c|Bar Rescue|ent
666815f24b9fb400083f7e31|Best of Dr. Phil|ent
6310cbee5a8ad300070fdb7c|Best of The Drew Barrymore Show|ent
64f8a2a23a0d700008a6ed7b|Catfish|ent
6582f7d612d5ee00089a663d|Cheaters|ent
65367e724f123d000877cfe5|Come Dine with Me|ent
64f8a408bd341e000818fcda|Comedy Central|ent
638e0f4832494900074481e7|Confess by Nosey|ent
6540fec1770cf1000866b65b|Dance Moms|ent
647f07e74cfc2c0008a2e557|DAZN TV|ent
62e92951c2db99000787c00d|Deal or No Deal|ent
6540fee72cf13100085d5a18|Dog The Bounty Hunter|ent
6540fe6fbfbaec0008a583ae|Duck Dynasty|ent
62bdb5500c21270007218ce1|FailArmy|ent
64c2222fb0cf5c0008288c4f|Family Feud Classic|ent
660c29b5aec9680008f5b4a4|FIFA+|ent
62fb62081afad500077e915e|Fixers and Flippers|ent
62e90e8cb05d2b0007f10a61|Game Show Central|ent
65cf8ace332fec00081e7ea2|Ghost Hunters|ent
62ea45010d0611000839868c|Gordon Ramsay's Hell's Kitchen|ent
691b012d1148fa1cd8a75d5c|Hardcore Pawn|ent
63934c218ef524000757b122|HauntTV|ent
62e92967cd663f0007e604fd|Homeful|ent
65a803b607e03a0008925118|Hot Ones|ent
62e926429cb58900088f951f|Income Property|ent
655f2d713944b60008bc7e90|Ink Master|ent
677f929054f43dad4b325c1c|Just for Laughs Gags|ent
62fb66c867976d0007647e54|Kitchen Battles|ent
62e91b5ca909cb0008114ae4|Leave it to Bryan|ent
64c2201a2a7f2200089a0af2|Let's Make a Deal|ent
671645c4529ac900080c9a0b|MODUS Super Series Darts|ent
65bcc9c8d77d450008b34c6b|Monster Jam|ent
65410176770cf1000866bf31|MTV Biggest Pop|ent
64f8a0c230ab3300084369b8|MTV Dating|ent
68b9b0dbf9cf3d7cb9f56d88|MTV Jersey Shore|ent
64f89fcfd661bb00081ba45c|MTV Reality|ent
64f9cccf110545000837912e|MTV Ridiculousness|ent
6541010f770cf1000866be98|MTV Spankin' New|ent
654100b4bdf3cf0008aa49c7|Pluto TV MTV Classic|ent
62e93d0a80d8d10008a0181e|Nosey|ent
69c592dff0f1a7d732dc6e36|Pluto TV Cars|ent
68d25c623175a2780d051d3a|Pluto TV Classic TV Variety|ent
67922858b83355184c699699|Pluto TV Reality|ent
639b4f75d3d35c0007d37b30|Pluto TV Snooker 900|ent
681b16158f97d58ff194a3a9|Project Runway|ent
64240d3d466225000827412b|Qello Concerts|ent
62fb61992443200008c59aef|Reno Duo|ent
62fb6057f923fb0007eafb24|Reno Rehab|ent
6874ad2f3484d60732267ba8|Scare Tactics|ent
6874ac742704ca31d815b8ed|Survivor|ent
64f8a22a3efb510008245df0|The Challenge|ent
66166ce7aec96800080f6bd3|The Graham Norton Show|ent
62e92e536f28870007fa9b3a|The Judge Judy Channel|ent
67b4b8b47d8025b1610a0a57|The Martha Stewart Channel|ent
64c2214c2a7f2200089a0c4b|The Price is Right|ent
64c220e15dc1660008a79c96|The Price is Right: The Barker Era|ent
6540ff4f7312a40008297b59|Tiny House Nation|ent
62ea4dadce395f0007086df2|TNA Wrestling|ent
638e10220aa6a6000726979f|Top Gear|ent
66ed3eb27358ce000830df49|UFC|ent
6972546cc62833833a187f50|Willow Sports|ent
667d419415f35c0008942dd1|World of Love Island|ent
62ea4b755e8e770007387b79|World Poker Tour|ent
654102ed770cf1000866c307|Yo! MTV|ent`;
const $ = (id) => document.getElementById(id),
  langs = {
    all: "Tous",
    fra: "Français",
    eng: "English",
    spa: "Español",
  },
  LANG_KEYS = ["fra", "eng", "spa"],
  cats = {
    geo: "Moyen-Orient et international",
    news: "Information",
    weather: "Environnement · météo et catastrophes",
    droite: "Médias de droite · Amérique et Europe",
    alternative: "Médias indépendants et opinions",
    eschatology: "Eschatologie chrétienne",
    plex: "Plex TV",
    pluto: "Pluto TV",
    external: "Information externe",
    business: "Économie et finance",
    sports: "Sport",
    religious: "Religion",
    legislative: "Parlements et politique",
    movies: "Films",
    kids: "Enfants",
    music: "Musique",
    documentary: "Culture et documentaires",
    science: "Science et nature",
    general: "Généraliste",
  },
  regions = { am: "Amérique du Nord", eu: "Europe" },
  plutoSubs = {
    nf: "Information francophone",
    ne: "Information anglophone",
    doc: "Documentaires",
    film: "Films et séries",
    ent: "Divertissement",
    hist: "Histoire et découvertes",
  },
  // Identifiants de chaîne YouTube (UC…) vérifiés : permettent la lecture intégrée
  // (direct en cours, sinon vidéos récentes) au lieu d'une simple ouverture externe.
  ytIds = {
    FRANCE24: "UCCCPCZNChQdGa9EkATeye4g",
    euronewsfr: "UCW2QcKZiU8aUGg4yxCIditg",
    TV5MONDEInfo: "UCzKH70qfN_yuXq3s91fdwmg",
    BFMTV: "UCXwDLMDV86ldKoFVc_g8P0g",
    CNEWS: "UCciBAhIME9MQEmGbBPnh44g",
    LCI: "UCewhc0fvja891XkpIPGRMxQ",
    franceinfo: "UCO6K_kkdP-lnSCiO3tPx7WA",
    africanewsfr: "UC25EuGAePOPvPrUA5cmu3dQ",
    France24_en: "UCQfwfsi5VrQ8yKZ-UWmAEFg",
    i24NEWS_EN: "UCvHDpsWKADrDia0c99X37vg",
    dwnews: "UCknLrEdhRCp1aegoMqRaCZg",
    aljazeeraenglish: "UCNye-wNBqNL5ZzHSJj3l8Bg",
    SkyNews: "UCoMdktPbSTixAyNGwb-UYkQ",
    BBCNews: "UC16niRr50-MSBwiO3YDb3RA",
    ABCNews: "UCBi2mrWuNuyYy4gbM6fU18Q",
    CBSNews: "UC8p1vwvWtl6T73JiExfWs1g",
    NBCNews: "UCeY0bbntWzzVIaj2z3QigXg",
    CNN: "UCupvZG-5ko_eiXAupbDfxWw",
    FoxNews: "UCXIJgqnII2ZOINSWNOGFThA",
    livenowfox: "UCJg9wBPyKMNA5sRDnvzmkdg",
    CBCNews: "UCuFFtHWoLl5fauMMD5Ww2jA",
    CTVNews: "UCi7Zk9baY1tvdlgxIML8MXg",
    globalnews: "UChLtXXpo4Ge1ReTEboVvTDg",
    PBSNewsHour: "UC6ZFN9Tx6xh-skXCuRHCDpQ",
    trtworld: "UC7fWeaHhqgM4Ry-RMpM2YYw",
    channelnewsasia: "UC83jt4dlz1Gjl58fzQrrKZg",
    euronews: "UCSrZ3UV4jOidv8ppoVuvW9Q",
    markets: "UCIALMKvObZNtJ6AmdCLP7Lg",
    TVPWorld: "UCBjUPsHj7bXt24SUWNoZ0zA",
    blastinfo: "UC__xRB5L4toU9yYawt_lIKg",
    mediapart: "UCdnaDhU-LDQrIEEmSIfq0-Q",
    Frontieresmedia: "UCDfP-0yRKYOEqleFIQHiIKw",
    SudRadioOfficiel: "UCESTwDXpoMgiYBHipMdKTkQ",
    DemocracyNow: "UCzuqE7-t13O4NIDYJfakrhw",
    TheYoungTurks: "UC1yBKRuGpC1tSM73A0ZjYjQ",
    DailyWire: "UCaeO5vkdj5xOQHp4UmIN6dw",
    ReasonTV: "UC0uVZd8N7FfIZnPu0y7o95A",
    breakingpoints: "UCDRIjKy6eZOvKtOELtTdeUA",
    theintercept: "UCTXHtWnYSONpnBpNPtbPv0w",
    AymerickSroka: "UCi8uBBsnmQf8y08zZj4a03w",
    beholdisrael: "UCa3C7WpFobavsDJdkKUtodw",
    OliveTreeMinistries: "UCi6jTFJAgL16-KknynFtlKA",
    ChristinProphecy: "UCKQxxsBSSpr9FAUmSDhEjqg",
    ProphecyWatchers: "UC3X8sYjKJuDefK1kiY9H4LA",
    answersingenesis: "UCicvc24eAbFp-thRrBnSP2A",
    NASA: "UCLA_DiR1FfKNvjuUpBHmylQ",
    arte: "UCwI-JbGNsojunnHbFAc0M4Q",
    TV5MONDE: "UCJsZHPR1jqKu-soDmKNMBFg",
    NatGeo: "UCpVm7bg6pXKo1Pr6k5kxG9A",
    FoxBusiness: "UCCXoCcu9Rp7NPbTzIvogpZg",
    NewsmaxTV: "UCx6h-dWzJ5NpAlja1YsApdg",
    BlazeTV: "UCKgJEs_v0JB-6jWb8lIy9Xw",
    prageru: "UCZWlSUNDvCCS1hBiXV0zKcA",
    DailyCaller: "UCP4BdwPKyYnfRLjSNfGAPRA",
    NTDNews: "UCjz-4y6ts-VF2KSQX-jsnVg",
    GBNewsOnline: "UC0vn8ISa4LKMunLbzaXLnOQ",
    Europe1: "UCIMGfEAERXjmWwQeg15BFsg",
    ElToroTV: "UCFbgG3xehhpibXP7nwa3Ijw",
    libertaddigitaltv: "UCEQK4XwBLpX6iCl5vJpRe_w",
    BenShapiro: "UCnQC_G5Xsjhp9fEJKuIcrSw",
    RebelNewsOnline: "UCGy6uV7yqGWDeUWTZzT3ZEg",
    NationalReview: "UCun4tg1BecN4PuxwZ6mL3NA",
  };
// v2.5 : les liens vers de simples pages d'accueil (sans vidéo) ont été retirés.
const seed = [];
const curated = [
  {
    name: "France 24",
    lang: "fra",
    country: "FR",
    cat: "news",
    sources: [
      {
        type: "youtube",
        url: "https://www.youtube.com/embed/live_stream?channel=UCCCPCZNChQdGa9EkATeye4g",
        external: "https://www.youtube.com/@FRANCE24/live",
      },
      {
        type: "web",
        url: "https://www.youtube.com/@FRANCE24/live",
        external: "https://www.youtube.com/@FRANCE24",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=france24.com",
    youtube: true,
  },
  {
    name: "i24NEWS Français",
    lang: "fra",
    country: "IL",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@i24NEWS_FR/live",
        external: "https://www.youtube.com/@i24NEWS_FR",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=i24news.tv",
    youtube: true,
  },
  {
    name: "Euronews Français",
    lang: "fra",
    country: "FR",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@euronewsfr/live",
        external: "https://www.youtube.com/@euronewsfr",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=euronews.com",
    youtube: true,
  },
  {
    name: "TV5MONDE Info",
    lang: "fra",
    country: "FR",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@TV5MONDEInfo/live",
        external: "https://www.youtube.com/@TV5MONDEInfo",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=tv5monde.com",
    youtube: true,
  },
  {
    name: "BFMTV",
    lang: "fra",
    country: "FR",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@BFMTV/live",
        external: "https://www.youtube.com/@BFMTV",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=bfmtv.com",
    youtube: true,
  },
  {
    name: "CNews",
    lang: "fra",
    country: "FR",
    cat: "news",
    tags: ["droite"],
    region: "eu",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@CNEWS/live",
        external: "https://www.youtube.com/@CNEWS",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=cnews.fr",
    youtube: true,
  },
  {
    name: "LCI",
    lang: "fra",
    country: "FR",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@LCI/live",
        external: "https://www.youtube.com/@LCI",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=tf1info.fr",
    youtube: true,
  },
  {
    name: "franceinfo",
    lang: "fra",
    country: "FR",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@franceinfo/live",
        external: "https://www.youtube.com/@franceinfo",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=franceinfo.fr",
    youtube: true,
  },
  {
    name: "Radio-Canada Info",
    lang: "fra",
    country: "CA",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@RadioCanadaInfo/live",
        external: "https://www.youtube.com/@RadioCanadaInfo",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=radio-canada.ca",
    youtube: true,
  },
  {
    name: "TVA Nouvelles",
    lang: "fra",
    country: "CA",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@TVANouvelles/live",
        external: "https://www.youtube.com/@TVANouvelles",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=tvanouvelles.ca",
    youtube: true,
  },
  {
    name: "Africanews Français",
    lang: "fra",
    country: "CG",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@africanewsfr/live",
        external: "https://www.youtube.com/@africanewsfr",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=africanews.com",
    youtube: true,
  },
  {
    name: "RFI",
    lang: "fra",
    country: "FR",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@RFI/live",
        external: "https://www.youtube.com/@RFI",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=rfi.fr",
    youtube: true,
  },
  {
    name: "France 24 English",
    lang: "eng",
    country: "FR",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@France24_en/live",
        external: "https://www.youtube.com/@France24_en",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=france24.com",
    youtube: true,
  },
  {
    name: "i24NEWS English",
    lang: "eng",
    country: "IL",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@i24NEWS_EN/live",
        external: "https://www.youtube.com/@i24NEWS_EN",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=i24news.tv",
    youtube: true,
  },
  {
    name: "DW News",
    lang: "eng",
    country: "DE",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@dwnews/live",
        external: "https://www.youtube.com/@dwnews",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=dw.com",
    youtube: true,
  },
  {
    name: "Al Jazeera English",
    lang: "eng",
    country: "QA",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@aljazeeraenglish/live",
        external: "https://www.youtube.com/@aljazeeraenglish",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=aljazeera.com",
    youtube: true,
  },
  {
    name: "Sky News",
    lang: "eng",
    country: "GB",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@SkyNews/live",
        external: "https://www.youtube.com/@SkyNews",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=news.sky.com",
    youtube: true,
  },
  {
    name: "BBC News",
    lang: "eng",
    country: "GB",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@BBCNews/live",
        external: "https://www.youtube.com/@BBCNews",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=bbc.com",
    youtube: true,
  },
  {
    name: "ABC News",
    lang: "eng",
    country: "US",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@ABCNews/live",
        external: "https://www.youtube.com/@ABCNews",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=abcnews.go.com",
    youtube: true,
  },
  {
    name: "CBS News",
    lang: "eng",
    country: "US",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@CBSNews/live",
        external: "https://www.youtube.com/@CBSNews",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=cbsnews.com",
    youtube: true,
  },
  {
    name: "NBC News",
    lang: "eng",
    country: "US",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@NBCNews/live",
        external: "https://www.youtube.com/@NBCNews",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=nbcnews.com",
    youtube: true,
  },
  {
    name: "CNN",
    lang: "eng",
    country: "US",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@CNN/live",
        external: "https://www.youtube.com/@CNN",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=cnn.com",
    youtube: true,
  },
  {
    name: "Fox News",
    lang: "eng",
    country: "US",
    cat: "news",
    tags: ["droite"],
    region: "am",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@FoxNews/live",
        external: "https://www.youtube.com/@FoxNews",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=foxnews.com",
    youtube: true,
  },
  {
    name: "LiveNOW from FOX",
    lang: "eng",
    country: "US",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@livenowfox/live",
        external: "https://www.youtube.com/@livenowfox",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=livenowfox.com",
    youtube: true,
  },
  {
    name: "CBC News",
    lang: "eng",
    country: "CA",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@CBCNews/live",
        external: "https://www.youtube.com/@CBCNews",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=cbc.ca",
    youtube: true,
  },
  {
    name: "CTV News",
    lang: "eng",
    country: "CA",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@CTVNews/live",
        external: "https://www.youtube.com/@CTVNews",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=ctvnews.ca",
    youtube: true,
  },
  {
    name: "Global News",
    lang: "eng",
    country: "CA",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@globalnews/live",
        external: "https://www.youtube.com/@globalnews",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=globalnews.ca",
    youtube: true,
  },
  {
    name: "PBS NewsHour",
    lang: "eng",
    country: "US",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@PBSNewsHour/live",
        external: "https://www.youtube.com/@PBSNewsHour",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=pbs.org",
    youtube: true,
  },
  {
    name: "TRT World",
    lang: "eng",
    country: "TR",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@trtworld/live",
        external: "https://www.youtube.com/@trtworld",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=trtworld.com",
    youtube: true,
  },
  {
    name: "CNA",
    lang: "eng",
    country: "SG",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@channelnewsasia/live",
        external: "https://www.youtube.com/@channelnewsasia",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=channelnewsasia.com",
    youtube: true,
  },
  {
    name: "Euronews English",
    lang: "eng",
    country: "FR",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@euronews/live",
        external: "https://www.youtube.com/@euronews",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=euronews.com",
    youtube: true,
  },
  {
    name: "Bloomberg Television",
    lang: "eng",
    country: "US",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@markets/live",
        external: "https://www.youtube.com/@markets",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=bloomberg.com",
    youtube: true,
  },
  {
    name: "TVP World",
    lang: "eng",
    country: "PL",
    cat: "news",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@TVPWorld/live",
        external: "https://www.youtube.com/@TVPWorld",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=tvpworld.com",
    youtube: true,
  },
  {
    name: "Le Média",
    lang: "fra",
    country: "FR",
    cat: "alternative",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@LeMediaOfficiel/streams",
        external: "https://www.youtube.com/@LeMediaOfficiel",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=lemediatv.fr",
    youtube: true,
  },
  {
    name: "Blast",
    lang: "fra",
    country: "FR",
    cat: "alternative",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@blastinfo/streams",
        external: "https://www.youtube.com/@blastinfo",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=blast-info.fr",
    youtube: true,
  },
  {
    name: "Mediapart",
    lang: "fra",
    country: "FR",
    cat: "alternative",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@mediapart/streams",
        external: "https://www.youtube.com/@mediapart",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=mediapart.fr",
    youtube: true,
  },
  {
    name: "Frontières",
    lang: "fra",
    country: "FR",
    cat: "droite",
    region: "eu",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@Frontieresmedia/streams",
        external: "https://www.youtube.com/@Frontieresmedia",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=frontieresmedia.fr",
    youtube: true,
  },
  {
    name: "Boulevard Voltaire",
    lang: "fra",
    country: "FR",
    cat: "droite",
    region: "eu",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@BoulevardVoltaire/streams",
        external: "https://www.youtube.com/@BoulevardVoltaire",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=bvoltaire.fr",
    youtube: true,
  },
  {
    name: "Sud Radio",
    lang: "fra",
    country: "FR",
    cat: "droite",
    region: "eu",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@SudRadioOfficiel/streams",
        external: "https://www.youtube.com/@SudRadioOfficiel",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=sudradio.fr",
    youtube: true,
  },
  {
    name: "Democracy Now!",
    lang: "eng",
    country: "US",
    cat: "alternative",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@DemocracyNow/streams",
        external: "https://www.youtube.com/@DemocracyNow",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=democracynow.org",
    youtube: true,
  },
  {
    name: "The Young Turks",
    lang: "eng",
    country: "US",
    cat: "alternative",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@TheYoungTurks/streams",
        external: "https://www.youtube.com/@TheYoungTurks",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=tyt.com",
    youtube: true,
  },
  {
    name: "The Daily Wire",
    lang: "eng",
    country: "US",
    cat: "droite",
    region: "am",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@DailyWire/streams",
        external: "https://www.youtube.com/@DailyWire",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=dailywire.com",
    youtube: true,
  },
  {
    name: "Reason",
    lang: "eng",
    country: "US",
    cat: "alternative",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@ReasonTV/streams",
        external: "https://www.youtube.com/@ReasonTV",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=reason.com",
    youtube: true,
  },
  {
    name: "Breaking Points",
    lang: "eng",
    country: "US",
    cat: "alternative",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@breakingpoints/streams",
        external: "https://www.youtube.com/@breakingpoints",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=breakingpoints.com",
    youtube: true,
  },
  {
    name: "The Intercept",
    lang: "eng",
    country: "US",
    cat: "alternative",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@theintercept/streams",
        external: "https://www.youtube.com/@theintercept",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=theintercept.com",
    youtube: true,
  },
  {
    name: "Venez et Raisonnons",
    lang: "fra",
    country: "FR",
    cat: "eschatology",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@VenezetRaisonnons/streams",
        external: "https://www.youtube.com/@VenezetRaisonnons",
      },
    ],
    logo: "",
    youtube: true,
  },
  {
    name: "EMCI TV",
    lang: "fra",
    country: "CA",
    cat: "eschatology",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@EMCITV/streams",
        external: "https://www.youtube.com/@EMCITV",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=emcitv.com",
    youtube: true,
  },
  {
    name: "La Voix Prophétique",
    lang: "fra",
    country: "FR",
    cat: "eschatology",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@AymerickSroka/streams",
        external: "https://www.youtube.com/@AymerickSroka",
      },
    ],
    logo: "",
    youtube: true,
  },
  {
    name: "Behold Israel",
    lang: "eng",
    country: "IL",
    cat: "eschatology",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@beholdisrael/streams",
        external: "https://www.youtube.com/@beholdisrael",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=beholdisrael.org",
    youtube: true,
  },
  {
    name: "Olive Tree Ministries",
    lang: "eng",
    country: "US",
    cat: "eschatology",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@OliveTreeMinistries/streams",
        external: "https://www.youtube.com/@OliveTreeMinistries",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=olivetreeviews.org",
    youtube: true,
  },
  {
    name: "Lamb & Lion Ministries",
    lang: "eng",
    country: "US",
    cat: "eschatology",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@ChristinProphecy/streams",
        external: "https://www.youtube.com/@ChristinProphecy",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=christinprophecy.org",
    youtube: true,
  },
  {
    name: "David Jeremiah",
    lang: "eng",
    country: "US",
    cat: "eschatology",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@DavidJeremiah/streams",
        external: "https://www.youtube.com/@DavidJeremiah",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=davidjeremiah.org",
    youtube: true,
  },
  {
    name: "Endtime Ministries",
    lang: "eng",
    country: "US",
    cat: "eschatology",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@EndtimeMinistries/streams",
        external: "https://www.youtube.com/@EndtimeMinistries",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=endtime.com",
    youtube: true,
  },
  {
    name: "Prophecy Watchers",
    lang: "eng",
    country: "US",
    cat: "eschatology",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@ProphecyWatchers/streams",
        external: "https://www.youtube.com/@ProphecyWatchers",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=prophecywatchers.com",
    youtube: true,
  },
  {
    name: "Answers in Genesis",
    lang: "eng",
    country: "US",
    cat: "eschatology",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@answersingenesis/streams",
        external: "https://www.youtube.com/@answersingenesis",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=answersingenesis.org",
    youtube: true,
  },
  {
    name: "ARTE",
    lang: "fra",
    country: "FR",
    cat: "general",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@arte/streams",
        external: "https://www.youtube.com/@arte",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=arte.tv",
    youtube: true,
  },
  {
    name: "Télé-Québec",
    lang: "fra",
    country: "CA",
    cat: "general",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@telequebec/streams",
        external: "https://www.youtube.com/@telequebec",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=telequebec.tv",
    youtube: true,
  },
  {
    name: "TV5MONDE",
    lang: "fra",
    country: "FR",
    cat: "general",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@TV5MONDE/streams",
        external: "https://www.youtube.com/@TV5MONDE",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=tv5monde.com",
    youtube: true,
  },
  {
    name: "NASA",
    lang: "eng",
    country: "US",
    cat: "general",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@NASA/streams",
        external: "https://www.youtube.com/@NASA",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=nasa.gov",
    youtube: true,
  },
  {
    name: "National Geographic",
    lang: "eng",
    country: "US",
    cat: "general",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@NatGeo/streams",
        external: "https://www.youtube.com/@NatGeo",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=nationalgeographic.com",
    youtube: true,
  },
  {
    name: "Plex TV",
    lang: "fra",
    country: "CA",
    cat: "plex",
    sources: [{ type: "web", url: "https://watch.plex.tv/live-tv" }],
  },
  {
    name: "Plex TV",
    lang: "eng",
    country: "CA",
    cat: "plex",
    sources: [{ type: "web", url: "https://watch.plex.tv/live-tv" }],
  },
  {
    name: "Fox Business",
    lang: "eng",
    country: "US",
    cat: "news",
    tags: ["droite"],
    region: "am",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@FoxBusiness/streams",
        external: "https://www.youtube.com/@FoxBusiness",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=foxbusiness.com",
    youtube: true,
  },
  {
    name: "Newsmax",
    lang: "eng",
    country: "US",
    cat: "news",
    tags: ["droite"],
    region: "am",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@NewsmaxTV/streams",
        external: "https://www.youtube.com/@NewsmaxTV",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=newsmax.com",
    youtube: true,
  },
  {
    name: "Ben Shapiro",
    lang: "eng",
    country: "US",
    cat: "droite",
    region: "am",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@BenShapiro/streams",
        external: "https://www.youtube.com/@BenShapiro",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=dailywire.com",
    youtube: true,
  },
  {
    name: "BlazeTV",
    lang: "eng",
    country: "US",
    cat: "droite",
    region: "am",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@BlazeTV/streams",
        external: "https://www.youtube.com/@BlazeTV",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=theblaze.com",
    youtube: true,
  },
  {
    name: "PragerU",
    lang: "eng",
    country: "US",
    cat: "droite",
    region: "am",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@prageru/streams",
        external: "https://www.youtube.com/@prageru",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=prageru.com",
    youtube: true,
  },
  {
    name: "The Daily Caller",
    lang: "eng",
    country: "US",
    cat: "droite",
    region: "am",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@DailyCaller/streams",
        external: "https://www.youtube.com/@DailyCaller",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=dailycaller.com",
    youtube: true,
  },
  {
    name: "National Review",
    lang: "eng",
    country: "US",
    cat: "droite",
    region: "am",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@NationalReview/streams",
        external: "https://www.youtube.com/@NationalReview",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=nationalreview.com",
    youtube: true,
  },
  {
    name: "NTD News",
    lang: "eng",
    country: "US",
    cat: "news",
    tags: ["droite"],
    region: "am",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@NTDNews/streams",
        external: "https://www.youtube.com/@NTDNews",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=ntd.com",
    youtube: true,
  },
  {
    name: "Rebel News",
    lang: "eng",
    country: "CA",
    cat: "droite",
    region: "am",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@RebelNewsOnline/streams",
        external: "https://www.youtube.com/@RebelNewsOnline",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=rebelnews.com",
    youtube: true,
  },
  {
    name: "True North",
    lang: "eng",
    country: "CA",
    cat: "droite",
    region: "am",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@TrueNorthCentre/streams",
        external: "https://www.youtube.com/@TrueNorthCentre",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=tnc.news",
    youtube: true,
  },
  {
    name: "GB News",
    lang: "eng",
    country: "GB",
    cat: "news",
    tags: ["droite"],
    region: "eu",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@GBNewsOnline/streams",
        external: "https://www.youtube.com/@GBNewsOnline",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=gbnews.com",
    youtube: true,
  },
  {
    name: "TalkTV",
    lang: "eng",
    country: "GB",
    cat: "news",
    tags: ["droite"],
    region: "eu",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@TalkTV/streams",
        external: "https://www.youtube.com/@TalkTV",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=talk.tv",
    youtube: true,
  },
  {
    name: "Europe 1",
    lang: "fra",
    country: "FR",
    cat: "news",
    tags: ["droite"],
    region: "eu",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@Europe1/streams",
        external: "https://www.youtube.com/@Europe1",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=europe1.fr",
    youtube: true,
  },
  {
    name: "Le Figaro",
    lang: "fra",
    country: "FR",
    cat: "droite",
    region: "eu",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@lefigaro/streams",
        external: "https://www.youtube.com/@lefigaro",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=lefigaro.fr",
    youtube: true,
  },
  {
    name: "El Toro TV",
    lang: "spa",
    country: "ES",
    cat: "droite",
    region: "eu",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@ElToroTV/streams",
        external: "https://www.youtube.com/@ElToroTV",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=eltorotv.com",
    youtube: true,
  },
  {
    name: "Libertad Digital",
    lang: "spa",
    country: "ES",
    cat: "droite",
    region: "eu",
    sources: [
      {
        type: "web",
        url: "https://www.youtube.com/@libertaddigitaltv/streams",
        external: "https://www.youtube.com/@libertaddigitaltv",
      },
    ],
    logo: "https://www.google.com/s2/favicons?sz=128&domain=libertaddigital.com",
    youtube: true,
  },
];
/* ---------- Catalogue 2.5 : podcasts, caméras des villes, chaînes ajoutées ---------- */
// Identifiants UC… vérifiés sur YouTube le 2 décembre 2026 (sauf mention « à confirmer »,
// que l'outil « Vérifier les chaînes » de l'app confirme ou retire sur l'appareil).
Object.assign(ytIds, {
  joerogan: "UCzQUP1qoWDoEbmsQxvdjxgQ",
  TuckerCarlson: "UCGttrUON87gWfU6dMWm1fcA",
  TheoVon: "UC5AQEUAwCh1sGDvkQtkDWUQ",
  lexfridman: "UCSHZKyawb77ixDdsGog4iWA",
  hubermanlab: "UC2D2CMWXMOVWx7giW1n3LIg",
  TheDiaryOfACEO: "UCGq-a57w-aPwyi3pW7XLiHw",
  PBDPodcast: "UCGX7nGXpz-CmO_Arg-cgJ7A",
  TimcastIRL: "UCLwNTXWEjVd2qIHLcXxQWxA",
  JordanBPeterson: "UCL_f53ZEJxp8TtlOkHwMV9Q",
  ShawnRyanShow: "UCkoujZQZatbqy4KGcgjpVxQ",
  PiersMorganUncensored: "UCatt7TBjfBkiJWx8khav_Gg",
  MegynKelly: "UCzJXNzqz6VMHSNInQt_7q6w",
  RealCandaceO: "UCL0u5uz7KZ9q-pe-VC8TY-w",
  MattWalsh: "UCO01ytfzgXYy4glnPJm4PPQ",
  dbongino: "UCKFsY0GX1h9uXgJ57elPMbQ",
  RussellBrand: "UCswH8ovgUp5Bdg-0_JTYFNw",
  StevenCrowder: "UCIveFvW-ARp_B_RckhweNJw",
  allin: "UCESLZhusAkFfsNsApnjF_Cg",
  thinkerview: "UCQgWpmt02UtJkyO32HGUASQ",
  legendmedia: "UCIh7PDUAP226Pa_NtjN9Jqw",
  TheWildProject: "UCBYyJBCtCvgqA4NwtoPMwpQ",
  // à confirmer par la vérification sur l'appareil
  HugoDecrypte: "UCAcAnMF0OrCtUep3Y4M-ZPw",
  Valuetainment: "UCIHdDJ0tjn_3j-FS7s_X1kQ",
  DarkHorsePod: "UCi5N_uAqApEUIlg32QzkPlg",
  ImpactTheory: "UCnYMOamNKLGVlJgRUbamveA",
  indiatoday: "UCYPvAwZP8pZhSMW8qs7cVCw",
  RepublicWorld: "UCwqusr8YDwM-3mEYTDeJHzw",
  SABCDigitalNews: "UC8yH-uI81UUtEMDsowQyx1g",
  abcnewsaustralia: "UCVgO39Bk5sMo66-6o6Spn6Q",
  YahooFinance: "UCEAZeUIeJs0IjQiqTCdVSIg",
});
// Podcasts : épisodes récents d'abord, puis le direct s'il y en a un.
const pod = (name, lang, handle, country, tags) => ({
  name, lang, country, cat: "podcast", vod: true, tags,
  sources: [{ type: "web", url: "https://www.youtube.com/@" + handle + "/videos" }],
});
curated.push(
  pod("The Joe Rogan Experience", "eng", "joerogan", "US"),
  pod("Tucker Carlson", "eng", "TuckerCarlson", "US"),
  pod("Theo Von · This Past Weekend", "eng", "TheoVon", "US"),
  pod("Lex Fridman Podcast", "eng", "lexfridman", "US"),
  pod("Huberman Lab", "eng", "hubermanlab", "US"),
  pod("The Diary of a CEO", "eng", "TheDiaryOfACEO", "GB"),
  pod("PBD Podcast", "eng", "PBDPodcast", "US"),
  pod("Valuetainment", "eng", "Valuetainment", "US"),
  pod("Timcast IRL", "eng", "TimcastIRL", "US"),
  pod("Jordan B. Peterson", "eng", "JordanBPeterson", "CA"),
  pod("Shawn Ryan Show", "eng", "ShawnRyanShow", "US"),
  pod("Piers Morgan Uncensored", "eng", "PiersMorganUncensored", "GB"),
  pod("The Megyn Kelly Show", "eng", "MegynKelly", "US"),
  pod("Candace", "eng", "RealCandaceO", "US"),
  pod("The Matt Walsh Show", "eng", "MattWalsh", "US"),
  pod("The Dan Bongino Show", "eng", "dbongino", "US"),
  pod("Russell Brand · Stay Free", "eng", "RussellBrand", "GB"),
  pod("Louder with Crowder", "eng", "StevenCrowder", "US"),
  pod("All-In Podcast", "eng", "allin", "US"),
  pod("DarkHorse Podcast", "eng", "DarkHorsePod", "US"),
  pod("Impact Theory", "eng", "ImpactTheory", "US"),
  pod("Thinkerview", "fra", "thinkerview", "FR"),
  pod("LEGEND", "fra", "legendmedia", "FR"),
  pod("HugoDécrypte", "fra", "HugoDecrypte", "FR"),
  pod("The Wild Project", "spa", "TheWildProject", "ES"),
);
// Chaînes d'information ajoutées (direct YouTube).
const ytNews = (name, lang, country, handle, cat = "news") => ({
  name, lang, country, cat,
  sources: [{ type: "web", url: "https://www.youtube.com/@" + handle + "/live" }],
});
curated.push(
  ytNews("India Today", "eng", "IN", "indiatoday"),
  ytNews("Republic World", "eng", "IN", "RepublicWorld"),
  ytNews("SABC News", "eng", "ZA", "SABCDigitalNews"),
  ytNews("ABC News Australia", "eng", "AU", "abcnewsaustralia"),
  ytNews("Yahoo Finance", "eng", "US", "YahooFinance", "business"),
);
// Émissions-débats déjà au catalogue qui figurent aussi dans Podcasts.
for (let c of curated)
  if (["Ben Shapiro", "The Daily Wire", "Sud Radio", "Frontières", "Breaking Points", "PragerU", "El Toro TV"].includes(c.name))
    c.tags = [...(c.tags || []), "podcast"];

// Caméras en direct des grandes villes. Plusieurs flux par caméra : si l'un s'arrête,
// le suivant prend le relais; « Direct de la chaîne » suit la diffusion en cours du diffuseur.
const camRegions = {
  na: "Amérique du Nord",
  eu: "Europe",
  me: "Moyen-Orient et Asie",
  sp: "Espace",
};
const cam = (name, region, country, vids, chan, site) => ({
  name, lang: "und", country, cat: "cams", region, dark: true,
  thumb: vids[0] ? "https://i.ytimg.com/vi/" + vids[0] + "/mqdefault.jpg" : "",
  sources: [
    ...vids.map((v, i) => ({
      type: "youtube",
      label: "Flux " + (i + 1),
      url: "https://www.youtube.com/embed/" + v,
      external: "https://www.youtube.com/watch?v=" + v,
    })),
    ...(chan
      ? [{
          type: "youtube",
          label: "Direct de la chaîne",
          url: "https://www.youtube.com/embed/live_stream?channel=" + chan,
          external: "https://www.youtube.com/channel/" + chan + "/live",
        }]
      : []),
    {
      type: "web",
      label: "Site ↗",
      url: site || "https://www.youtube.com/results?search_query=" + encodeURIComponent(name + " live cam") + "&sp=EgJAAQ%3D%3D",
    },
  ],
});
curated.push(
  // Flux vérifiés le 9 décembre 2026 : vidéo existante et intégration autorisée.
  cam("New York · Times Square", "na", "US", ["VGnFLdQW39A", "72_Z0JfX500"], "UC6qrG3W8SMK0jior2olka3g", "https://www.earthcam.com/usa/newyork/timessquare/"),
  cam("Montréal · centre-ville", "na", "CA", [], "UCOfTJ2Bx0NANF26D44We_Lg"),
  cam("Montréal · aéroport Trudeau", "na", "CA", ["8MPTuJiwpGI", "nD9t2DdlSvc"]),
  cam("Québec · Château Frontenac et port", "na", "CA", ["LIuxkx5Dexg", "h_NkY62h7uM"], "UCZdjU2sWPeLjmh75zOxekUg"),
  cam("Toronto · Tour CN", "na", "CA", ["uTOEIrok5Ls", "dm-ciIzlp0c", "GqCsYMat8yw"]),
  cam("Chutes du Niagara", "na", "CA", ["qx7gry390YA", "7gBzLGlJnwk", "UBTpYGj4cik"], "UC15QFO-cdISk-4Sn5CPd78g", "https://www.earthcam.com/world/canada/niagarafalls/"),
  cam("Washington · Capitole et Maison-Blanche", "na", "US", ["oDCAAfOSqvA", "mG2gAWY_Guw", "5p_KGD4fJZs"]),
  cam("Chicago · lac Michigan", "na", "US", ["faeNEB7xyk4", "Za1vTE6AB74"], "UCKrTulUx22nWscKWpQarAOQ"),
  cam("Miami Beach · South Beach", "na", "US", ["bRY7kdBRsog", "NGkc-2iuhCw"], "UCbUR8dyZV0yOEWdYdcaT1mQ"),
  cam("Las Vegas · le Strip et Fremont Street", "na", "US", ["Y-dnxuExye0", "T9me0N2i2M4", "uaIhqF1hz0I"], "UCCs9Fy2QlMXah1JPxRs9Xdw"),
  cam("La Nouvelle-Orléans · Bourbon Street", "na", "US", ["rzEbIWigQ2Q", "E5ahVS1RxNM"]),
  cam("Jackson Hole · Town Square", "na", "US", ["ykBTJHb8NM8"], "UCEpDjqeFIGTqHwk-uULx72Q", "https://site.seejh.com/live"),
  cam("Paris · Tour Eiffel", "eu", "FR", ["NgIxlgi-QEQ"]),
  cam("Londres · Abbey Road", "eu", "GB", ["zMCea32gpmg"], null, "https://www.earthcam.com/world/england/london/abbeyroad/"),
  cam("Venise · pont du Rialto", "eu", "IT", ["nviU2HYj-Jc", "a1mcaV3Sf9U"], "UCMpn1qLudF-zb4M4bqxLIbw"),
  cam("Rome · Vatican, place Saint-Pierre", "eu", "VA", ["89d3tEaqImM", "4Q5WQGC3stg", "vvrlWjzTAMg"]),
  cam("Amsterdam · place du Dam", "eu", "NL", ["Gd9d4q6WvUY", "43qH0tDA6lM"], "UCCbkDvw6wI4Z5VX3BhSuw7w"),
  cam("Prague · place de la Vieille-Ville", "eu", "CZ", ["EeKSE1rimOo", "0FvTdT3EJY4"]),
  cam("Madrid · Puerta del Sol", "eu", "ES", ["b6j7y_GuZVI", "9O6X8y3lyfg"]),
  cam("Ukraine · Kyiv, Odessa, Kharkiv", "eu", "UA", ["e2gC37ILQmk", "c71XKAmyI1Q"]),
  cam("Jérusalem · mur des Lamentations", "me", "IL", ["FtI4lVfYov4", "y4k2lXk1MBw", "AKGqd20ik_A", "LAo1ww3zkkQ", "LMHUcDktP-w"], null, "https://www.earthcam.com/cams/israel/jerusalem/"),
  cam("Moyen-Orient · caméras Israël, Iran, Qatar", "me", "", ["q1NR5q9tZd0", "jC8_C4yGHas", "5697z6yX7RU"], "UCper-NWj8xdXacSpFtF4Mgg"),
  cam("La Mecque · Masjid al-Haram", "me", "SA", ["IsJTAdC3-Jw", "ezCp-r1Ab9I"]),
  cam("Istanbul · aéroport", "me", "TR", ["fKgK_p9ruYM"]),
  cam("Dubaï · Burj Khalifa", "me", "AE", ["z0GLWg-bouk", "G7nfOBHtqTg", "oRIDxB6neUc"]),
  cam("Tokyo · carrefour de Shibuya", "me", "JP", ["5B4LmH4JbnY", "dfVK7ld38Ys", "7RCvUO7omGM"]),
  cam("Station spatiale internationale", "sp", "", ["MLH0Jr6nmkE", "1nnQQaLuyLY", "l8Mwbk6ulZA", "L7RIxGDVMfw"]),
);

// Ajoute aux chaînes YouTube connues une lecture intégrée : direct, puis vidéos récentes.
for (let c of curated) {
  let h = /youtube\.com\/@([\w.-]+)/.exec(c.sources[0]?.url || "")?.[1],
    uc = ytIds[h];
  if (!uc) continue;
  let web = c.sources.filter((s) => s.type === "web"),
    live = {
      type: "youtube",
      label: "Direct",
      url: "https://www.youtube.com/embed/live_stream?channel=" + uc,
      external: "https://www.youtube.com/@" + h + "/live",
    },
    recent = {
      type: "youtube",
      label: c.vod ? "Épisodes récents" : "Vidéos récentes",
      url: "https://www.youtube.com/embed/videoseries?list=UU" + uc.slice(2),
      external: "https://www.youtube.com/@" + h + "/videos",
    };
  c.sources = [
    ...(c.vod ? [recent, live] : [live, recent]),
    ...web.map((s) => ({ ...s, label: "YouTube ↗" })),
  ];
}

/* ---------- 2.9 : Moyen-Orient et international, Environnement ----------
   Langues gardées : français, anglais, espagnol. Identifiants vérifiés le 9 décembre 2026
   (chaîne existante, intégration autorisée). */
const IPTV_LANGS = LANG_KEYS;
const ytLogo = (domain) => "https://www.google.com/s2/favicons?sz=128&domain=" + domain;
// Chaîne YouTube : direct, puis vidéos récentes, puis ouverture externe.
const geo = (name, lang, country, uc, domain, cat = "geo") => ({
  name, lang, country, cat, youtube: true, logo: ytLogo(domain),
  sources: [
    {
      type: "youtube",
      label: "Direct",
      url: "https://www.youtube.com/embed/live_stream?channel=" + uc,
      external: "https://www.youtube.com/channel/" + uc + "/live",
    },
    {
      type: "youtube",
      label: "Vidéos récentes",
      url: "https://www.youtube.com/embed/videoseries?list=UU" + uc.slice(2),
      external: "https://www.youtube.com/channel/" + uc + "/videos",
    },
    { type: "web", label: "YouTube ↗", url: "https://www.youtube.com/channel/" + uc + "/live" },
  ],
});
// Directs précis (vidéos) quand l'identifiant de chaîne n'est pas connu, plus un lien externe.
const vids = (name, lang, country, ids, handle, domain, cat = "geo", extra = {}) => ({
  name, lang, country, cat, youtube: true, logo: ytLogo(domain), ...extra,
  sources: [
    ...ids.map((v, i) => ({
      type: "youtube",
      label: ids.length > 1 ? "Flux " + (i + 1) : "Direct",
      url: "https://www.youtube.com/embed/" + v,
      external: "https://www.youtube.com/watch?v=" + v,
    })),
    { type: "web", label: "YouTube ↗", url: "https://www.youtube.com/@" + handle + "/live" },
  ],
});
curated.push(
  // Moyen-Orient et international · français
  geo("CGTN Français", "fra", "CN", "UCcfLuU0NFT0ZRoQy4jk6GdA", "cgtn.com"),
  geo("TRT Français", "fra", "TR", "UC6raWB-dh2MZKIxe-NMdJ2Q", "trt.net.tr"),
  // anglais
  geo("Al Arabiya English", "eng", "SA", "UCIZJ9a6P_nxCFJTmL0gh_IQ", "english.alarabiya.net"),
  geo("CGTN", "eng", "CN", "UCgrNz-aDmcr2uuto8_DL2jg", "cgtn.com"),
  geo("WION", "eng", "IN", "UC_gUM8rL-Lrg6O3adPW9K1g", "wionews.com"),
  geo("NHK World", "eng", "JP", "UCSPEjw8F2nQDtmUKPFNF7_A", "nhk.or.jp"),
  geo("Africanews", "eng", "CG", "UC1_E8NeF5QHY2dtdLRBCCLA", "africanews.com"),
  geo("ILTV Israel News", "eng", "IL", "UCBjNT5icGqnxUs4tjjqaagw", "iltv.tv"),
  geo("The Times of Israel", "eng", "IL", "UCKM3VQFIITaRegPDkLlLeKA", "timesofisrael.com"),
  vids("Nations Unies · UN Web TV", "eng", "UN", ["vYRfQo6JMxc"], "unitednations", "un.org"),
  // espagnol
  geo("France 24 Español", "spa", "FR", "UCUdOoVWuWmgo1wByzcsyKDQ", "france24.com"),
  geo("Euronews Español", "spa", "EU", "UCyoGb3SMlTlB8CLGVH4c8Rw", "euronews.com"),
  geo("CGTN Español", "spa", "CN", "UCd94YCD7yp6d-YZSRYWyeFA", "cgtn.com"),
  vids("DW Español", "spa", "DE", ["yZh3xsFqCt8"], "dwespanol", "dw.com"),
  // Environnement · météo et catastrophes
  geo("FOX Weather", "eng", "US", "UC1FbPiXx59_ltnFVx7IxWow", "foxweather.com", "weather"),
  geo("WeatherNation", "eng", "US", "UCiOmTCan1HRYtZ_wWu15KJQ", "weathernationtv.com", "weather"),
  geo("The Weather Network", "eng", "CA", "UClQK9j4uUAnrZamq1_FhtcQ", "theweathernetwork.com", "weather"),
  geo("MétéoMédia", "fra", "CA", "UC_FoNxQ_Uw8gp0_7GcBmcIQ", "meteomedia.com", "weather"),
  geo("Max Velocity · tempêtes en direct", "eng", "US", "UCpYQmszu4IP37xyt3RQb2gw", "youtube.com", "weather"),
  vids("Volcans d'Islande · multicaméras", "und", "IS", ["qkSvU9j4kqM", "NHWYF3BfBkA", "8VjPqa2go6o"], "afartv", "afar.tv", "weather"),
  vids("Volcan Kīlauea · Hawaï (USGS)", "und", "US", ["HggWKlZv9yk", "JH8npQ8FhjA", "gXKuUyKt8mc", "6IaMqotNF_s"], "usgs", "usgs.gov", "weather"),
  vids("Volcan Etna · Sicile", "und", "IT", ["EGk3Mr0OshE", "l7dshNvAvpw"], "afartv", "afar.tv", "weather"),
  vids("Volcan de Fuego · Guatemala", "und", "GT", ["cNW2nytVkfs"], "afartv", "afar.tv", "weather"),
  vids("Séismes en direct · carte mondiale", "und", "", ["rvtygG4n6ew", "MRR5Ex4W4_Q"], "GlobalQuake", "usgs.gov", "weather"),
  vids("Radar météo · Texas Storm Chasers", "eng", "US", ["JUk7ZT-io6c"], "texasstormchasers", "texasstormchasers.com", "weather"),
);
// i24NEWS Français : direct intégré ajouté devant le lien externe.
for (let c of curated)
  if (c.name === "i24NEWS Français")
    c.sources.unshift(
      { type: "youtube", label: "Direct", url: "https://www.youtube.com/embed/59Xwwk4eS3s", external: "https://www.youtube.com/watch?v=59Xwwk4eS3s" },
      { type: "youtube", label: "Flux 2", url: "https://www.youtube.com/embed/sI2EIVDhiT8", external: "https://www.youtube.com/watch?v=sI2EIVDhiT8" },
    );
// Chaînes internationales déplacées d'« Information » vers « Moyen-Orient et international ».
const GEO_NAMES = [
  "France 24", "France 24 English", "i24NEWS Français", "i24NEWS English", "Euronews Français",
  "Euronews English", "TV5MONDE Info", "Africanews Français", "RFI", "DW News", "Al Jazeera English",
  "TRT World", "CNA", "TVP World", "BBC News", "Sky News",
];
for (let c of curated) if (c.cat === "news" && GEO_NAMES.includes(c.name)) c.cat = "geo";

/* ---------- Pluto TV ---------- */
const PLUTO_WEB = "https://pluto.tv/ca/live-tv/";
let plutoLive = null, // grille obtenue de l'API Pluto (chargée plus bas)
  plutoSession = null,
  plutoSessionPromise = null,
  plutoBlocked = false, // vrai si l'API Pluto est inaccessible depuis l'app
  plutoVia = ""; // chemin qui a fonctionné : direct, votre relais ou relais public
const uuid = () =>
  crypto.randomUUID
    ? crypto.randomUUID()
    : "xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g, () =>
        ((Math.random() * 16) | 0).toString(16),
      );
function plutoClientId() {
  let id = load("plutoClient", "");
  if (!id) save("plutoClient", (id = uuid()));
  return id;
}
const plutoLogo = (id) =>
  "https://images.pluto.tv/channels/" + id + "/colorLogoPNG.png";
const plutoFix = new Map(
  plutoFallback.split("\n").map((l) => {
    let [id, name, sub, lang] = l.split("|");
    return [id, { id, name, sub, lang: lang || "eng" }];
  }),
);
const FR_WORDS =
  /[éèêàçôûî]|\b(en français|films?|séries?|cinéma|nouvelles|télé|l'|les|des|du|une)\b/i;
function plutoLang(name, cat, summary) {
  if (/fran[cç]ais|french|québec/i.test(cat) || FR_WORDS.test(name))
    return "fra";
  let s = " " + (summary || "").toLowerCase() + " ",
    fr = (s.match(/ (le|la|les|des|et|une|pour|dans|avec|du) /g) || []).length,
    en = (s.match(/ (the|and|of|to|with|for|in|your) /g) || []).length;
  return fr > en ? "fra" : "eng";
}
function plutoSub(name, cat, lang) {
  let t = (cat + " " + name).toLowerCase();
  if (/news|nouvelles|info\b|infos|opinion|weather|météo|actualit/.test(t))
    return lang === "fra" ? "nf" : "ne";
  if (/histor|histoire|science|nature|animal|anima|discover|découv|travel|voyage|space|espace|pet/.test(t))
    return "hist";
  if (/docu|true crime|investig|paranormal|unsolved|forensic|disaster/.test(t))
    return "doc";
  if (/movie|film|ciné|drama|drame|série|series|classic tv|sitcom|comed|western|sci-?fi|thrill|horror|horreur|action|romance|anime|kid|enfant|jeunesse|famil|crime/.test(t))
    return "film";
  return "ent";
}
function plutoChannel(o) {
  let lang = o.lang,
    sub = o.sub;
  return {
    name: o.name,
    lang,
    country: "CA",
    cat: "pluto",
    sub,
    logo: o.logo || plutoLogo(o.id),
    dark: true,
    plutoNow: o.now,
    sources: [
      {
        type: "pluto",
        id: o.id,
        label: "Pluto TV",
        url: PLUTO_WEB + (o.slug || o.id),
      },
    ],
  };
}
function plutoChannels() {
  let list = plutoLive?.list?.length ? plutoLive.list : [...plutoFix.values()];
  return list.map(plutoChannel);
}
function jwtExp(t) {
  try {
    let p = t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(p)).exp * 1000;
  } catch {
    return Date.now() + 3600e3;
  }
}
function plutoSessionValid() {
  return plutoSession && plutoSession.exp - Date.now() > 5 * 60e3;
}
// Jeton de session Pluto (aucun compte requis). Obtenu depuis l'appareil : la région est celle de l'utilisateur.
async function getPlutoSession(force = false) {
  if (!force && plutoSessionValid()) return plutoSession;
  if (plutoSessionPromise) return plutoSessionPromise;
  plutoSessionPromise = (async () => {
    let q = new URLSearchParams({
      appName: "web",
      appVersion: "9.19.0",
      deviceVersion: "17.0.0",
      deviceModel: "web",
      deviceMake: "safari",
      deviceType: "web",
      clientID: plutoClientId(),
      clientModelNumber: "1.0.0",
      serverSideAds: "false",
      drmCapabilities: "",
      blockingMode: "",
      notificationVersion: "1",
      appLaunchCount: "0",
    });
    let boot = "https://boot.pluto.tv/v4/start?" + q,
      relay = prefs.plutoRelay ? safe(prefs.plutoRelay).replace(/\/$/, "") : "",
      tries = [];
    if (relay) tries.push([relay + "/boot?" + q, "votre relais"]);
    tries.push([boot, "connexion directe"]);
    if (prefs.publicRelay)
      tries.push(
        ["https://api.allorigins.win/raw?url=" + encodeURIComponent(boot), "relais public"],
        ["https://api.codetabs.com/v1/proxy/?quest=" + encodeURIComponent(boot), "relais public"],
      );
    let d = null;
    for (let [u, via] of tries) {
      try {
        let r = await fetch(u, { signal: timeout(12000) });
        if (!r.ok) throw Error("boot " + r.status);
        let j = await r.json();
        if (j.sessionToken && j.servers?.stitcher) {
          d = j;
          plutoVia = via;
          break;
        }
      } catch {}
    }
    if (!d) throw Error("boot");
    if (!d.sessionToken || !d.servers?.stitcher) throw Error("boot");
    plutoSession = {
      token: d.sessionToken,
      stitcher: d.servers.stitcher,
      params: String(d.stitcherParams || "").replace(/^\?/, ""),
      exp: jwtExp(d.sessionToken),
    };
    save("plutoSession", plutoSession);
    plutoBlocked = false;
    return plutoSession;
  })();
  try {
    return await plutoSessionPromise;
  } catch (e) {
    plutoBlocked = true;
    throw e;
  } finally {
    plutoSessionPromise = null;
  }
}
function plutoStreamUrl(id, s) {
  return (
    s.stitcher.replace(/\/$/, "") +
    "/v2/stitch/hls/channel/" +
    encodeURIComponent(id) +
    "/master.m3u8?" +
    (s.params ? s.params + "&" : "") +
    "jwt=" +
    encodeURIComponent(s.token) +
    "&masterJWTPassthrough=true&includeExtendedEvents=true"
  );
}
// Grille canadienne en direct (noms, logos, catégories, émission en cours).
async function refreshPluto(silent = false) {
  if (!silent) notify(T("Chargement de la grille Pluto TV…"));
  let list = null;
  try {
    let now = new Date(),
      stop = new Date(now.getTime() + 4 * 3600e3),
      relay = prefs.plutoRelay ? safe(prefs.plutoRelay).replace(/\/$/, "") : "",
      qs = "?start=" + encodeURIComponent(now.toISOString()) + "&stop=" + encodeURIComponent(stop.toISOString()),
      a = null;
    if (relay)
      try {
        let r = await fetch(relay + "/channels" + qs, { signal: timeout(15000) });
        if (r.ok) a = await r.json();
      } catch {}
    if (!Array.isArray(a)) a = await fetchVia("https://api.pluto.tv/v2/channels" + qs, "json", 20000);
    if (!Array.isArray(a)) throw Error();
    list = a
      .filter((c) => c._id && c.name && c.isStitched !== false)
      .map((c) => {
        let known = plutoFix.get(c._id),
          cat = c.category || "",
          lang = known?.lang || plutoLang(c.name, cat, c.summary),
          t = (c.timelines || []).find(
            (x) => Date.parse(x.stop) > Date.now(),
          );
        return {
          id: c._id,
          name: c.name,
          slug: c.slug,
          lang,
          sub: known?.sub || plutoSub(c.name, cat, lang),
          logo: safe(c.colorLogoPNG?.path || c.logo?.path || ""),
          now: t
            ? {
                title: t.episode?.series?.name || t.title,
                stop: Date.parse(t.stop),
              }
            : null,
        };
      });
  } catch {
    // Second essai : service des chaînes (nécessite le jeton).
    try {
      let s = await getPlutoSession(),
        h = { headers: { Authorization: "Bearer " + s.token }, signal: timeout(15000) },
        [ch, ca] = await Promise.all([
          fetch(
            "https://service-channels.clusters.pluto.tv/v2/guide/channels?channelIds=&offset=0&limit=1000&sort=number%3Aasc",
            h,
          ).then((r) => r.json()),
          fetch(
            "https://service-channels.clusters.pluto.tv/v2/guide/categories",
            h,
          ).then((r) => r.json()),
        ]),
        catOf = {};
      for (let g of ca.data || [])
        for (let id of g.channelIDs || []) catOf[id] ||= g.name;
      list = (ch.data || []).map((c) => {
        let known = plutoFix.get(c.id),
          cat = catOf[c.id] || "",
          lang = known?.lang || plutoLang(c.name, cat, c.summary);
        return {
          id: c.id,
          name: c.name,
          slug: c.slug,
          lang,
          sub: known?.sub || plutoSub(c.name, cat, lang),
          logo: safe(
            (c.images || []).find((i) => i.type === "colorLogoPNG")?.url || "",
          ),
        };
      });
    } catch {}
  }
  if (list?.length) {
    plutoLive = { date: Date.now(), list };
    save("plutoLive", plutoLive);
    merge();
    render();
    if (!silent) notify(Tf("{n} chaînes Pluto TV chargées", { n: list.length }));
  } else if (!silent)
    notify(T("Grille Pluto TV indisponible : liste intégrée utilisée"));
}
// Traductions de l'interface (le français est la langue source).
const I18N = {
"en": {
"Moyen-Orient et international": "Middle East & international",
"Moyen-Orient": "Middle East",
"Environnement · météo et catastrophes": "Environment · weather & disasters",
"Environnement": "Environment",
"Caméras et cartes": "Cams & maps",
"Accueil": "Home",
"Options": "Settings",
"Chaînes": "Channels",
"Aide": "Help",
"Tous": "All",
"Télé": "TV",
"Télé par Internet · en direct": "Live Internet TV",
"Caméras en direct": "Live cams",
"Caméras d’autoroute": "Highway cams",
"Journaux de droite": "Right-leaning papers",
"Journaux": "Newspapers",
"Actualiser la grille Pluto TV": "Refresh the Pluto TV guide",
"Actualiser les listes IPTV": "Refresh IPTV lists",
"Adresse HTTPS de la liste": "HTTPS address of the list",
"Adresse HTTPS invalide": "Invalid HTTPS address",
"Afficher les chaînes Pluto TV": "Show Pluto TV channels",
"Afficher les chaînes iptv-org (français, anglais, espagnol)": "Show iptv-org channels (French, English, Spanish)",
"Afficher plus ({n})": "Show more ({n})",
"Agrandir": "Expand",
"Ajouter": "Add",
"Ajouter une caméra YouTube": "Add a YouTube cam",
"Ajouter une chaîne YouTube": "Add a YouTube channel",
"Amérique du Nord": "North America",
"Apparence et lecture": "Appearance and playback",
"Appuyez sur ▶ pour lancer la lecture": "Tap ▶ to start playback",
"Arrêter la vérification": "Stop checking",
"Astuces": "Tips",
"Aucun podcast dans cette langue.": "No podcast in this language.",
"Aucune caméra ne correspond.": "No camera matches.",
"Aucune chaîne ne correspond à ces filtres.": "No channel matches these filters.",
"Automatique": "Automatic",
"Autres provinces et États": "Other provinces and states",
"Bienvenue dans GéoDirect": "Welcome to GéoDirect",
"Caméra ajoutée": "Cam added",
"Caméra en direct. Si elle est hors ligne, touchez un autre flux.": "Live cam. If it is offline, tap another stream.",
"Caméras d’autoroute · Amérique du Nord": "Highway cams · North America",
"Caméras en direct des grandes villes": "Live cams from major cities",
"GéoDirect 3.0 — reconstruction indépendante. Les flux appartiennent à leurs diffuseurs; disponibilité variable selon la région.": "GéoDirect 2.9 — independent build. Streams belong to their broadcasters; availability varies by region.",
"Ce diffuseur ne permet pas la lecture dans l’app.": "This broadcaster does not allow in-app playback.",
"Ce réseau ne répond pas depuis l’app pour le moment.": "This network is not responding from the app right now.",
"Ces réseaux n’ouvrent pas leurs données : leur carte officielle s’ouvre à l’extérieur.": "These networks don’t share their data: their official map opens outside the app.",
"Chargement de la grille Pluto TV…": "Loading the Pluto TV guide…",
"Chargement de l’article…": "Loading the article…",
"Chargement des caméras…": "Loading cameras…",
"Chargement des listes publiques…": "Loading public lists…",
"Chargement des titres…": "Loading headlines…",
"Chargement…": "Loading…",
"Chaîne ajoutée, lecture à vérifier": "Channel added, playback to be checked",
"Chaînes d’information, Pluto TV et chaînes YouTube. « ▶ Dans l’app » se lit ici; « ↗ Externe » s’ouvre chez le diffuseur. Les puces du haut filtrent par langue : français, anglais ou espagnol.": "News channels, Pluto TV and YouTube channels. “▶ In app” plays here; “↗ External” opens at the broadcaster. The chips at the top filter by language: French, English or Spanish.",
"Choisir automatiquement une source de lecture": "Pick a playback source automatically",
"Choisissez un réseau ci-dessus.": "Choose a network above.",
"Clair": "Light",
"Commencer": "Start",
"Connexion à Pluto TV…": "Connecting to Pluto TV…",
"Culture et documentaires": "Culture and documentaries",
"Direct": "Live",
"Direct YouTube. Hors direct ? Touchez « Vidéos récentes ».": "YouTube live. Not live? Tap “Recent videos”.",
"Direct de la chaîne": "Channel live",
"Directs YouTube ↗": "YouTube lives ↗",
"Disponibles": "Available",
"Divertissement": "Entertainment",
"Documentaires": "Documentaries",
"Effacer historique": "Clear history",
"En direct maintenant": "Live now",
"En direct sur Pluto TV (publicités incluses)": "Live on Pluto TV (with ads)",
"En lecture": "Playing",
"Enfants": "Kids",
"Enregistrer le relais": "Save relay",
"Entrez une adresse HTTPS valide": "Enter a valid HTTPS address",
"Eschatologie": "Eschatology",
"Eschatologie chrétienne": "Christian eschatology",
"Espace": "Space",
"Espagne": "Spain",
"Exporter": "Export",
"Externes": "External",
"Favori": "Favourite",
"Favoris": "Favourites",
"Films": "Movies",
"Films et séries": "Movies and series",
"Flux": "Stream",
"Grille": "Grid",
"Grille Pluto TV indisponible : liste intégrée utilisée": "Pluto TV guide unavailable: built-in list used",
"Guide XMLTV invalide": "Invalid XMLTV guide",
"Guide des programmes XMLTV": "XMLTV programme guide",
"Généraliste": "General",
"Géobloqué ?": "Geo-blocked?",
"Histoire et découvertes": "History and discovery",
"Historique": "History",
"Identifiant UC… ou identifiant vidéo (11 caractères)": "UC… channel ID or video ID (11 characters)",
"Image en direct · actualisée à {h}": "Live image · updated at {h}",
"Images en direct des ministères des Transports, actualisées automatiquement dans l’app.": "Live images from transportation departments, refreshed automatically in the app.",
"Import impossible : adresse, réseau ou CORS": "Import failed: address, network or CORS",
"Importer depuis URL": "Import from URL",
"Importer un guide XMLTV non compressé correspondant aux identifiants tvg-id des chaînes.": "Import an uncompressed XMLTV guide matching the channels’ tvg-id.",
"Importer une liste M3U": "Import an M3U list",
"Indépendants": "Independent",
"Information": "News",
"Information anglophone": "English-language news",
"Information externe": "External news",
"Information francophone": "French-language news",
"Journaux de droite · francophones, anglophones et hispanophones": "Right-leaning newspapers · French, English and Spanish",
"La télé en direct": "Live TV",
"Langue de l’interface": "Interface language",
"Le menu du haut donne accès aux caméras des grandes villes et aux caméras d’autoroute du Québec, de la Colombie-Britannique, de New York et de la Californie, lues dans l’app.": "The top menu opens live cams from major cities and highway cams from Québec, British Columbia, New York and California, played in the app.",
"Le texte complet n’est pas accessible dans l’app pour cet article (site protégé ou réservé aux abonnés).": "The full text of this article isn’t available in the app (protected or subscriber-only site).",
"Lecture intégrée impossible : ouverture externe.": "In-app playback unavailable: opening externally.",
"Lecture intégrée impossible.": "In-app playback unavailable.",
"Les chaînes Pluto se lisent directement dans l’app, sans passer par l’écran d’accueil de Pluto qui propose de créer un compte. Si la lecture intégrée est refusée, la chaîne s’ouvre sur pluto.tv : cet écran d’accueil appartient au site de Pluto et l’app ne peut pas le retirer (« Continuer » suffit; avec l’app Pluto TV installée, l’iPhone l’ouvre souvent directement).": "Pluto channels play directly in the app, skipping Pluto’s welcome screen that offers to create an account. If in-app playback is refused, the channel opens on pluto.tv: that welcome screen belongs to Pluto’s site and the app can’t remove it (“Continue” is enough; with the Pluto TV app installed, the iPhone often opens it directly).",
"Les chaînes, podcasts et journaux se filtrent aussi par langue avec les puces du haut : français, anglais ou espagnol.": "Channels, podcasts and newspapers can also be filtered by language with the chips at the top: French, English or Spanish.",
"Les derniers titres s’affichent dans l’app, avec un mode lecture. L’article complet reste sur le site du journal (abonnement parfois requis).": "The latest headlines show in the app, with a reading mode. The full article stays on the paper’s site (subscription sometimes required).",
"Les flux publics peuvent être géobloqués, indisponibles ou soumis à des droits. Aucun contournement des restrictions.": "Public streams may be geo-blocked, unavailable or rights-restricted. No restrictions are bypassed.",
"Les podcasts populaires (Joe Rogan, Tucker Carlson, Thinkerview…) se lisent dans l’app. « Journaux de droite » affiche les derniers titres en français, en anglais et en espagnol, avec un mode lecture.": "Popular podcasts (Joe Rogan, Tucker Carlson, Thinkerview…) play in the app. “Right-leaning papers” shows the latest headlines in French, English and Spanish, with a reading mode.",
"Les titres de ce journal ne peuvent pas être chargés ici pour le moment.": "This paper’s headlines can’t be loaded here right now.",
"Lien YouTube du direct (youtube.com/watch?v=… ou /live/…)": "YouTube live link (youtube.com/watch?v=… or /live/…)",
"Lire l’article sur le site ↗": "Read the article on the site ↗",
"Lire sur le site ↗": "Read on the site ↗",
"Liste": "List",
"Liste intégrée ({n} chaînes) en attendant la grille en direct": "Built-in list ({n} channels) until the live guide loads",
"Masquer les chaînes et sources en panne": "Hide broken channels and sources",
"Mes caméras ajoutées": "My added cams",
"Mes favoris": "My favourites",
"Moyen-Orient et Asie": "Middle East and Asia",
"Musique": "Music",
"Médias de droite": "Right-leaning media",
"Médias de droite · Amérique et Europe": "Right-leaning media · America and Europe",
"Médias indépendants et opinions": "Independent media and opinion",
"Météo": "Weather",
"Nom (ex. Québec · Château Frontenac)": "Name (e.g. Québec · Château Frontenac)",
"Nom de la chaîne": "Channel name",
"Nom ou identifiant invalide": "Invalid name or ID",
"Nom ou lien invalide": "Invalid name or link",
"Ouverture dans un nouvel onglet ou l’app.": "Opening in a new tab or the app.",
"Ouvrir la carte officielle ↗": "Open the official map ↗",
"Ouvrir le site du journal ↗": "Open the newspaper’s site ↗",
"Ouvrir à l’extérieur ↗": "Open externally ↗",
"Ouvrir ↗": "Open ↗",
"Parlements et politique": "Parliaments and politics",
"Passer": "Skip",
"Plein écran": "Full screen",
"Plein écran : bouton ⛶ du lecteur. AirPlay : bouton AirPlay (vidéos Pluto et caméras) ou Recopie de l’écran pour YouTube.": "Full screen: the player’s ⛶ button. AirPlay: the AirPlay button (Pluto videos and cams) or Screen Mirroring for YouTube.",
"Plein écran : touchez ⛶ dans le lecteur YouTube, ou tournez l’iPhone à l’horizontale.": "Full screen: tap ⛶ in the YouTube player, or turn the iPhone sideways.",
"Plus de caméras du monde entier :": "More cams from around the world:",
"Pluto TV : lecture intégrée disponible": "Pluto TV: in-app playback available",
"Pluto TV refuse la connexion : les chaînes s’ouvriront dans Pluto": "Pluto TV refuses the connection: channels will open in Pluto",
"Pluto TV refuse la lecture intégrée ici.": "Pluto TV refuses in-app playback here.",
"Podcasts et journaux": "Podcasts and newspapers",
"Podcasts populaires": "Popular podcasts",
"Politique": "Politics",
"Précédent": "Back",
"Rechercher une chaîne": "Search channels",
"Rechercher une route, une ville…": "Search a road, a city…",
"Regarder": "Watch",
"Relais enregistré": "Relay saved",
"Relais retiré": "Relay removed",
"Relais réseau": "Network relays",
"Reprendre": "Resume",
"Revoir la présentation": "Replay the introduction",
"Royaume-Uni": "United Kingdom",
"Réafficher tout": "Show everything again",
"Réessayer": "Retry",
"Sauvegarde et restauration": "Backup and restore",
"Sauvegarde invalide": "Invalid backup",
"Sauvegarde restaurée": "Backup restored",
"Science et nature": "Science and nature",
"Sombre": "Dark",
"Sport": "Sports",
"Stockage local indisponible ou plein": "Local storage unavailable or full",
"Suivant": "Next",
"Sur iPhone : Safari → Partager → Sur l’écran d’accueil. Les réglages restent locaux. Les vidéos nécessitent Internet.": "On iPhone: Safari → Share → Add to Home Screen. Settings stay on the device. Videos need Internet.",
"Teste chaque chaîne YouTube sur cet appareil (environ 5 minutes) : celles qui sont supprimées ou interdites d’intégration sont retirées, et « ● En direct » s’affiche sur celles qui diffusent. Les lectures ratées comptent aussi. Chaînes ou sources masquées actuellement : {n}.": "Tests every YouTube channel on this device (about 5 minutes): deleted ones or ones that forbid embedding are removed, and “● Live” appears on those broadcasting. Failed plays count too. Channels or sources currently hidden: {n}.",
"Tester la lecture intégrée": "Test in-app playback",
"Texte extrait automatiquement; mise en page, images et contenu réservé aux abonnés sur le site.": "Text extracted automatically; layout, images and subscriber content are on the site.",
"Tous les pays": "All countries",
"Tout": "All",
"Tout voir ({n}) ›": "See all ({n}) ›",
"Tout voir ›": "See all ›",
"Toutes les chaînes": "All channels",
"Toutes les chaînes sont réaffichées": "All channels are shown again",
"Télé en direct, caméras du monde, podcasts et journaux, réunis dans une seule app. Choisissez la langue de l’interface :": "Live TV, world cams, podcasts and newspapers in a single app. Choose the interface language:",
"Utiliser des relais publics gratuits si un site bloque l’accès (journaux, caméras, Pluto)": "Use free public relays when a site blocks access (papers, cams, Pluto)",
"Vidéo": "Video",
"Vidéo du ministère des Transports. Si l’écran reste vide, touchez « Ouvrir ↗ ».": "Transportation department video. If the screen stays blank, tap “Open ↗”.",
"Vidéos YouTube de la chaîne.": "The channel’s YouTube videos.",
"Vidéos récentes": "Recent videos",
"Épisodes récents": "Recent episodes",
"Votre propre relais (fichier geodirect-relais-worker.js du ZIP, Cloudflare gratuit) est le plus fiable : il sert à Pluto TV, aux caméras d’autoroute et aux journaux. Les relais publics (allorigins, codetabs, rss2json) dépannent sans installation.": "Your own relay (geodirect-relais-worker.js in the ZIP, free on Cloudflare) is the most reliable: it serves Pluto TV, highway cams and newspapers. Public relays (allorigins, codetabs, rss2json) help without any setup.",
"Votre relais Cloudflare facultatif (https://…workers.dev)": "Your optional Cloudflare relay (https://…workers.dev)",
"Vues en direct lues dans l’app. Si un flux s’arrête, le suivant prend le relais; « Direct de la chaîne » suit la diffusion en cours.": "Live views played in the app. If a stream stops, the next one takes over; “Channel live” follows the current broadcast.",
"Vérification : {n}/{total} · {fail} en panne · {live} en direct": "Checking: {n}/{total} · {fail} broken · {live} live",
"Vérification terminée : {fail} sources en panne retirées, {live} chaînes en direct.": "Check complete: {fail} broken sources removed, {live} channels live.",
"Vérifier les chaînes": "Check channels",
"Vérifier toutes les chaînes": "Check all channels",
"YouTube : passez en plein écran puis touchez l’icône AirPlay, ou utilisez Recopie de l’écran (Centre de contrôle).": "YouTube: go full screen then tap the AirPlay icon, or use Screen Mirroring (Control Centre).",
"YouTube est inaccessible : vérification impossible.": "YouTube is unreachable: cannot check.",
"actif": "active",
"connexion directe": "direct connection",
"lecteur intégré :": "in-app player:",
"non testé": "not tested",
"refusé, ouverture externe": "refused, opening externally",
"relais public": "public relay",
"votre relais": "your relay",
"{n} caméras": "{n} cameras",
"{n} chaînes Pluto TV chargées": "{n} Pluto TV channels loaded",
"{n} chaînes · disponibilité variable": "{n} channels · availability varies",
"{n} chaînes · grille du {d}": "{n} channels · guide of {d}",
"{n} entrées importées": "{n} entries imported",
"{n} programmes en cours": "{n} programmes on now",
"{ok}/{all} listes actualisées · {n} entrées; disponibilité et droits à vérifier": "{ok}/{all} lists refreshed · {n} entries; check availability and rights",
"Échec récent": "Recent failure",
"Économie": "Business",
"Économie et finance": "Business and finance",
"Épisodes récents lus dans l’app; « Direct » quand l’émission est en ondes.": "Recent episodes play in the app; “Live” when the show is on air.",
"États-Unis": "United States",
"↗ Externe": "↗ External",
"▶ Dans l’app": "▶ In app",
"▶ Dans l’app : lecture ici. ↗ Externe : ouverture chez le diffuseur. Si une chaîne YouTube n’est pas en direct, touchez « Vidéos récentes ». Pour une caméra hors ligne, essayez un autre flux.": "▶ In app: plays here. ↗ External: opens at the broadcaster. If a YouTube channel isn’t live, tap “Recent videos”. For an offline cam, try another stream.",
"▶ Titres": "▶ Headlines",
"● En direct": "● Live",
"★ ajoute aux favoris. ⛶ Plein écran et AirPlay sont dans le lecteur. Options → « Vérifier les chaînes » teste toutes les chaînes et retire celles qui ne fonctionnent plus. Le bouton ? en haut ou Options → Aide rouvre cette présentation.": "★ adds to favourites. ⛶ Full screen and AirPlay are in the player. Settings → “Check channels” tests every channel and removes those that no longer work. The ? button at the top or Settings → Help reopens this introduction.",
"Amsterdam · place du Dam": "Amsterdam · Dam Square",
"Chicago · lac Michigan": "Chicago · Lake Michigan",
"Chutes du Niagara": "Niagara Falls",
"Dubaï · Burj Khalifa": "Dubai · Burj Khalifa",
"Jérusalem · mur des Lamentations": "Jerusalem · Western Wall",
"La Nouvelle-Orléans · Bourbon Street": "New Orleans · Bourbon Street",
"Las Vegas · le Strip": "Las Vegas · the Strip",
"Londres · Abbey Road": "London · Abbey Road",
"Montréal · aéroport Trudeau": "Montreal · Trudeau Airport",
"Montréal · centre-ville": "Montreal · downtown",
"Paris · Tour Eiffel": "Paris · Eiffel Tower",
"Prague · place de la Vieille-Ville": "Prague · Old Town Square",
"Rome · Vatican, place Saint-Pierre": "Rome · Vatican, St. Peter’s Square",
"Station spatiale internationale": "International Space Station",
"Tokyo · carrefour de Shibuya": "Tokyo · Shibuya Crossing",
"Toronto · Tour CN": "Toronto · CN Tower",
"Venise · pont du Rialto": "Venice · Rialto Bridge",
"Washington · Capitole": "Washington · Capitol",
"Colombie-Britannique · DriveBC": "British Columbia · DriveBC",
"Californie · Baie de San Francisco · Caltrans": "California · San Francisco Bay Area · Caltrans",
"Californie · Los Angeles · Caltrans": "California · Los Angeles · Caltrans",
"Californie · Orange County · Caltrans": "California · Orange County · Caltrans",
"Californie · Sacramento · Caltrans": "California · Sacramento · Caltrans",
"Californie · San Bernardino · Riverside · Caltrans": "California · San Bernardino · Riverside · Caltrans",
"Californie · San Diego · Caltrans": "California · San Diego · Caltrans",
"Californie · QuickMap": "California · QuickMap",
"Caroline du Nord · DriveNC": "North Carolina · DriveNC",
"Floride · FL511": "Florida · FL511",
"Géorgie · 511GA": "Georgia · 511GA",
"New York (État) · 511NY": "New York State · 511NY",
"Nouveau-Brunswick · 511 NB": "New Brunswick · 511 NB",
"Nouvelle-Écosse · 511 NS": "Nova Scotia · 511 NS",
"Pennsylvanie · 511PA": "Pennsylvania · 511PA",
"Virginie · 511 Virginia": "Virginia · 511 Virginia"
},
"es": {
"Moyen-Orient et international": "Oriente Medio e internacional",
"Moyen-Orient": "Oriente Medio",
"Environnement · météo et catastrophes": "Medio ambiente · tiempo y desastres",
"Environnement": "Medio ambiente",
"Caméras et cartes": "Cámaras y mapas",
"Accueil": "Inicio",
"Options": "Ajustes",
"Chaînes": "Canales",
"Aide": "Ayuda",
"Tous": "Todos",
"Télé": "TV",
"Télé par Internet · en direct": "TV por Internet · en vivo",
"Caméras en direct": "Cámaras en vivo",
"Caméras d’autoroute": "Cámaras de autopista",
"Journaux de droite": "Periódicos de derecha",
"Journaux": "Periódicos",
"Actualiser la grille Pluto TV": "Actualizar la guía de Pluto TV",
"Actualiser les listes IPTV": "Actualizar listas IPTV",
"Adresse HTTPS de la liste": "Dirección HTTPS de la lista",
"Adresse HTTPS invalide": "Dirección HTTPS no válida",
"Afficher les chaînes Pluto TV": "Mostrar canales de Pluto TV",
"Afficher les chaînes iptv-org (français, anglais, espagnol)": "Mostrar canales de iptv-org (francés, inglés, español)",
"Afficher plus ({n})": "Mostrar más ({n})",
"Agrandir": "Ampliar",
"Ajouter": "Añadir",
"Ajouter une caméra YouTube": "Añadir una cámara de YouTube",
"Ajouter une chaîne YouTube": "Añadir un canal de YouTube",
"Amérique du Nord": "América del Norte",
"Apparence et lecture": "Apariencia y reproducción",
"Appuyez sur ▶ pour lancer la lecture": "Toque ▶ para reproducir",
"Arrêter la vérification": "Detener la verificación",
"Astuces": "Consejos",
"Aucun podcast dans cette langue.": "No hay pódcasts en este idioma.",
"Aucune caméra ne correspond.": "Ninguna cámara coincide.",
"Aucune chaîne ne correspond à ces filtres.": "Ningún canal coincide con estos filtros.",
"Automatique": "Automático",
"Autres provinces et États": "Otras provincias y estados",
"Bienvenue dans GéoDirect": "Bienvenido a GéoDirect",
"Caméra ajoutée": "Cámara añadida",
"Caméra en direct. Si elle est hors ligne, touchez un autre flux.": "Cámara en vivo. Si está desconectada, toque otra señal.",
"Caméras d’autoroute · Amérique du Nord": "Cámaras de autopista · América del Norte",
"Caméras en direct des grandes villes": "Cámaras en vivo de grandes ciudades",
"GéoDirect 3.0 — reconstruction indépendante. Les flux appartiennent à leurs diffuseurs; disponibilité variable selon la région.": "GéoDirect 2.9 — versión independiente. Las señales pertenecen a sus emisoras; la disponibilidad varía según la región.",
"Ce diffuseur ne permet pas la lecture dans l’app.": "Esta emisora no permite la reproducción en la app.",
"Ce réseau ne répond pas depuis l’app pour le moment.": "Esta red no responde desde la app por ahora.",
"Ces réseaux n’ouvrent pas leurs données : leur carte officielle s’ouvre à l’extérieur.": "Estas redes no abren sus datos: su mapa oficial se abre fuera de la app.",
"Chargement de la grille Pluto TV…": "Cargando la guía de Pluto TV…",
"Chargement de l’article…": "Cargando el artículo…",
"Chargement des caméras…": "Cargando cámaras…",
"Chargement des listes publiques…": "Cargando listas públicas…",
"Chargement des titres…": "Cargando titulares…",
"Chargement…": "Cargando…",
"Chaîne ajoutée, lecture à vérifier": "Canal añadido, reproducción por verificar",
"Chaînes d’information, Pluto TV et chaînes YouTube. « ▶ Dans l’app » se lit ici; « ↗ Externe » s’ouvre chez le diffuseur. Les puces du haut filtrent par langue : français, anglais ou espagnol.": "Canales de noticias, Pluto TV y canales de YouTube. «▶ En la app» se ve aquí; «↗ Externo» se abre en la emisora. Los botones de arriba filtran por idioma: francés, inglés o español.",
"Choisir automatiquement une source de lecture": "Elegir automáticamente una fuente",
"Choisissez un réseau ci-dessus.": "Elija una red arriba.",
"Clair": "Claro",
"Commencer": "Empezar",
"Connexion à Pluto TV…": "Conectando con Pluto TV…",
"Culture": "Cultura",
"Culture et documentaires": "Cultura y documentales",
"Direct": "En vivo",
"Direct YouTube. Hors direct ? Touchez « Vidéos récentes ».": "Directo de YouTube. ¿No está en vivo? Toque «Vídeos recientes».",
"Direct de la chaîne": "Directo del canal",
"Directs YouTube ↗": "Directos de YouTube ↗",
"Divertissement": "Entretenimiento",
"Documentaires": "Documentales",
"Effacer historique": "Borrar historial",
"En direct maintenant": "En vivo ahora",
"En direct sur Pluto TV (publicités incluses)": "En vivo en Pluto TV (con anuncios)",
"En lecture": "Reproduciendo",
"Enfants": "Niños",
"Enregistrer le relais": "Guardar relé",
"Entrez une adresse HTTPS valide": "Introduzca una dirección HTTPS válida",
"Eschatologie": "Escatología",
"Eschatologie chrétienne": "Escatología cristiana",
"Espace": "Espacio",
"Espagne": "España",
"Europe": "Europa",
"Exporter": "Exportar",
"Externes": "Externos",
"Favori": "Favorito",
"Favoris": "Favoritos",
"Films": "Películas",
"Films et séries": "Películas y series",
"Flux": "Señal",
"France": "Francia",
"Grille": "Cuadrícula",
"Grille Pluto TV indisponible : liste intégrée utilisée": "Guía de Pluto TV no disponible: se usa la lista integrada",
"Guide XMLTV invalide": "Guía XMLTV no válida",
"Guide des programmes XMLTV": "Guía de programación XMLTV",
"Généraliste": "Generalista",
"Géobloqué ?": "¿Geobloqueado?",
"Histoire et découvertes": "Historia y descubrimientos",
"Historique": "Historial",
"Identifiant UC… ou identifiant vidéo (11 caractères)": "ID de canal UC… o ID de vídeo (11 caracteres)",
"Image": "Imagen",
"Image en direct · actualisée à {h}": "Imagen en vivo · actualizada a las {h}",
"Images en direct des ministères des Transports, actualisées automatiquement dans l’app.": "Imágenes en vivo de los departamentos de transporte, actualizadas automáticamente en la app.",
"Import impossible : adresse, réseau ou CORS": "Importación imposible: dirección, red o CORS",
"Importer depuis URL": "Importar desde URL",
"Importer un guide XMLTV non compressé correspondant aux identifiants tvg-id des chaînes.": "Importe una guía XMLTV sin comprimir que coincida con los tvg-id de los canales.",
"Importer une liste M3U": "Importar una lista M3U",
"Indépendants": "Independientes",
"Information": "Noticias",
"Information anglophone": "Noticias en inglés",
"Information externe": "Noticias externas",
"Information francophone": "Noticias en francés",
"Installation": "Instalación",
"Journaux de droite · francophones, anglophones et hispanophones": "Periódicos de derecha · en francés, inglés y español",
"La télé en direct": "La TV en vivo",
"Langue de l’interface": "Idioma de la interfaz",
"Le menu du haut donne accès aux caméras des grandes villes et aux caméras d’autoroute du Québec, de la Colombie-Britannique, de New York et de la Californie, lues dans l’app.": "El menú superior da acceso a cámaras de grandes ciudades y de autopistas de Quebec, Columbia Británica, Nueva York y California, vistas en la app.",
"Le texte complet n’est pas accessible dans l’app pour cet article (site protégé ou réservé aux abonnés).": "El texto completo de este artículo no está disponible en la app (sitio protegido o solo para suscriptores).",
"Lecture intégrée impossible : ouverture externe.": "Reproducción integrada imposible: apertura externa.",
"Lecture intégrée impossible.": "Reproducción integrada imposible.",
"Les chaînes Pluto se lisent directement dans l’app, sans passer par l’écran d’accueil de Pluto qui propose de créer un compte. Si la lecture intégrée est refusée, la chaîne s’ouvre sur pluto.tv : cet écran d’accueil appartient au site de Pluto et l’app ne peut pas le retirer (« Continuer » suffit; avec l’app Pluto TV installée, l’iPhone l’ouvre souvent directement).": "Los canales de Pluto se ven directamente en la app, sin pasar por la pantalla de bienvenida de Pluto que propone crear una cuenta. Si se rechaza la reproducción integrada, el canal se abre en pluto.tv: esa pantalla pertenece al sitio de Pluto y la app no puede quitarla («Continuar» basta; con la app Pluto TV instalada, el iPhone suele abrirla directamente).",
"Les chaînes, podcasts et journaux se filtrent aussi par langue avec les puces du haut : français, anglais ou espagnol.": "Los canales, pódcasts y periódicos también se filtran por idioma con los botones de arriba: francés, inglés o español.",
"Les derniers titres s’affichent dans l’app, avec un mode lecture. L’article complet reste sur le site du journal (abonnement parfois requis).": "Los últimos titulares se muestran en la app, con modo lectura. El artículo completo está en el sitio del periódico (a veces requiere suscripción).",
"Les flux publics peuvent être géobloqués, indisponibles ou soumis à des droits. Aucun contournement des restrictions.": "Las señales públicas pueden estar geobloqueadas, no disponibles o sujetas a derechos. No se eluden restricciones.",
"Les podcasts populaires (Joe Rogan, Tucker Carlson, Thinkerview…) se lisent dans l’app. « Journaux de droite » affiche les derniers titres en français, en anglais et en espagnol, avec un mode lecture.": "Los pódcasts populares (Joe Rogan, Tucker Carlson, Thinkerview…) se ven en la app. «Periódicos de derecha» muestra los últimos titulares en francés, inglés y español, con modo lectura.",
"Les titres de ce journal ne peuvent pas être chargés ici pour le moment.": "Los titulares de este periódico no se pueden cargar aquí por ahora.",
"Lien YouTube du direct (youtube.com/watch?v=… ou /live/…)": "Enlace del directo de YouTube (youtube.com/watch?v=… o /live/…)",
"Lire l’article sur le site ↗": "Leer el artículo en el sitio ↗",
"Lire sur le site ↗": "Leer en el sitio ↗",
"Liste": "Lista",
"Liste intégrée ({n} chaînes) en attendant la grille en direct": "Lista integrada ({n} canales) mientras carga la guía",
"Masquer les chaînes et sources en panne": "Ocultar canales y fuentes caídos",
"Mes caméras ajoutées": "Mis cámaras añadidas",
"Mes favoris": "Mis favoritos",
"Moyen-Orient et Asie": "Oriente Medio y Asia",
"Musique": "Música",
"Médias de droite": "Medios de derecha",
"Médias de droite · Amérique et Europe": "Medios de derecha · América y Europa",
"Médias indépendants et opinions": "Medios independientes y opinión",
"Météo": "El tiempo",
"Nom (ex. Québec · Château Frontenac)": "Nombre (p. ej. Quebec · Château Frontenac)",
"Nom de la chaîne": "Nombre del canal",
"Nom ou identifiant invalide": "Nombre o ID no válido",
"Nom ou lien invalide": "Nombre o enlace no válido",
"Ouverture dans un nouvel onglet ou l’app.": "Abriendo en una pestaña nueva o en la app.",
"Ouvrir la carte officielle ↗": "Abrir el mapa oficial ↗",
"Ouvrir le site du journal ↗": "Abrir el sitio del periódico ↗",
"Ouvrir à l’extérieur ↗": "Abrir fuera ↗",
"Ouvrir ↗": "Abrir ↗",
"Parlements et politique": "Parlamentos y política",
"Passer": "Omitir",
"Plein écran": "Pantalla completa",
"Plein écran : bouton ⛶ du lecteur. AirPlay : bouton AirPlay (vidéos Pluto et caméras) ou Recopie de l’écran pour YouTube.": "Pantalla completa: botón ⛶ del reproductor. AirPlay: botón AirPlay (vídeos de Pluto y cámaras) o Duplicar pantalla para YouTube.",
"Plein écran : touchez ⛶ dans le lecteur YouTube, ou tournez l’iPhone à l’horizontale.": "Pantalla completa: toque ⛶ en el reproductor de YouTube o gire el iPhone en horizontal.",
"Plus de caméras du monde entier :": "Más cámaras de todo el mundo:",
"Pluto TV : lecture intégrée disponible": "Pluto TV: reproducción integrada disponible",
"Pluto TV refuse la connexion : les chaînes s’ouvriront dans Pluto": "Pluto TV rechaza la conexión: los canales se abrirán en Pluto",
"Pluto TV refuse la lecture intégrée ici.": "Pluto TV rechaza la reproducción integrada aquí.",
"Podcasts et journaux": "Pódcasts y periódicos",
"Podcasts populaires": "Pódcasts populares",
"Politique": "Política",
"Précédent": "Anterior",
"Rechercher une chaîne": "Buscar un canal",
"Rechercher une route, une ville…": "Buscar una carretera, una ciudad…",
"Regarder": "Ver",
"Relais enregistré": "Relé guardado",
"Relais retiré": "Relé eliminado",
"Relais réseau": "Relés de red",
"Religion": "Religión",
"Reprendre": "Continuar",
"Revoir la présentation": "Ver de nuevo la presentación",
"Royaume-Uni": "Reino Unido",
"Réafficher tout": "Mostrar todo de nuevo",
"Réessayer": "Reintentar",
"Sauvegarde et restauration": "Copia de seguridad y restauración",
"Sauvegarde invalide": "Copia no válida",
"Sauvegarde restaurée": "Copia restaurada",
"Science": "Ciencia",
"Science et nature": "Ciencia y naturaleza",
"Site ↗": "Sitio ↗",
"Sombre": "Oscuro",
"Sport": "Deportes",
"Stockage local indisponible ou plein": "Almacenamiento local no disponible o lleno",
"Suivant": "Siguiente",
"Sur iPhone : Safari → Partager → Sur l’écran d’accueil. Les réglages restent locaux. Les vidéos nécessitent Internet.": "En iPhone: Safari → Compartir → Añadir a pantalla de inicio. Los ajustes quedan en el dispositivo. Los vídeos requieren Internet.",
"Teste chaque chaîne YouTube sur cet appareil (environ 5 minutes) : celles qui sont supprimées ou interdites d’intégration sont retirées, et « ● En direct » s’affiche sur celles qui diffusent. Les lectures ratées comptent aussi. Chaînes ou sources masquées actuellement : {n}.": "Prueba cada canal de YouTube en este dispositivo (unos 5 minutos): los eliminados o que prohíben la integración se retiran, y «● En vivo» aparece en los que emiten. Las reproducciones fallidas también cuentan. Canales o fuentes ocultos ahora: {n}.",
"Tester la lecture intégrée": "Probar la reproducción integrada",
"Texte extrait automatiquement; mise en page, images et contenu réservé aux abonnés sur le site.": "Texto extraído automáticamente; diseño, imágenes y contenido para suscriptores en el sitio.",
"Tous les pays": "Todos los países",
"Tout": "Todo",
"Tout voir ({n}) ›": "Ver todo ({n}) ›",
"Tout voir ›": "Ver todo ›",
"Toutes les chaînes": "Todos los canales",
"Toutes les chaînes sont réaffichées": "Todos los canales se muestran de nuevo",
"Télé en direct, caméras du monde, podcasts et journaux, réunis dans une seule app. Choisissez la langue de l’interface :": "TV en vivo, cámaras del mundo, pódcasts y periódicos en una sola app. Elija el idioma de la interfaz:",
"Utiliser des relais publics gratuits si un site bloque l’accès (journaux, caméras, Pluto)": "Usar relés públicos gratuitos si un sitio bloquea el acceso (periódicos, cámaras, Pluto)",
"Vidéo": "Vídeo",
"Vidéo du ministère des Transports. Si l’écran reste vide, touchez « Ouvrir ↗ ».": "Vídeo del ministerio de Transporte. Si la pantalla queda vacía, toque «Abrir ↗».",
"Vidéos YouTube de la chaîne.": "Vídeos de YouTube del canal.",
"Vidéos récentes": "Vídeos recientes",
"Épisodes récents": "Episodios recientes",
"Votre propre relais (fichier geodirect-relais-worker.js du ZIP, Cloudflare gratuit) est le plus fiable : il sert à Pluto TV, aux caméras d’autoroute et aux journaux. Les relais publics (allorigins, codetabs, rss2json) dépannent sans installation.": "Su propio relé (archivo geodirect-relais-worker.js del ZIP, gratis en Cloudflare) es el más fiable: sirve para Pluto TV, cámaras de autopista y periódicos. Los relés públicos (allorigins, codetabs, rss2json) ayudan sin instalación.",
"Votre relais Cloudflare facultatif (https://…workers.dev)": "Su relé Cloudflare opcional (https://…workers.dev)",
"Vues en direct lues dans l’app. Si un flux s’arrête, le suivant prend le relais; « Direct de la chaîne » suit la diffusion en cours.": "Vistas en vivo en la app. Si una señal se detiene, la siguiente toma el relevo; «Directo del canal» sigue la emisión actual.",
"Vérification : {n}/{total} · {fail} en panne · {live} en direct": "Verificación: {n}/{total} · {fail} caídos · {live} en vivo",
"Vérification terminée : {fail} sources en panne retirées, {live} chaînes en direct.": "Verificación terminada: {fail} fuentes caídas retiradas, {live} canales en vivo.",
"Vérifier les chaînes": "Verificar canales",
"Vérifier toutes les chaînes": "Verificar todos los canales",
"YouTube : passez en plein écran puis touchez l’icône AirPlay, ou utilisez Recopie de l’écran (Centre de contrôle).": "YouTube: pase a pantalla completa y toque el icono AirPlay, o use Duplicar pantalla (Centro de control).",
"YouTube est inaccessible : vérification impossible.": "YouTube no está accesible: verificación imposible.",
"actif": "activo",
"connexion directe": "conexión directa",
"lecteur intégré :": "reproductor integrado:",
"non testé": "no probado",
"refusé, ouverture externe": "rechazado, apertura externa",
"relais public": "relé público",
"votre relais": "su relé",
"{n} caméras": "{n} cámaras",
"{n} chaînes Pluto TV chargées": "{n} canales de Pluto TV cargados",
"{n} chaînes · disponibilité variable": "{n} canales · disponibilidad variable",
"{n} chaînes · grille du {d}": "{n} canales · guía del {d}",
"{n} entrées importées": "{n} entradas importadas",
"{n} programmes en cours": "{n} programas en emisión",
"{ok}/{all} listes actualisées · {n} entrées; disponibilité et droits à vérifier": "{ok}/{all} listas actualizadas · {n} entradas; verifique disponibilidad y derechos",
"Échec récent": "Fallo reciente",
"Économie": "Economía",
"Économie et finance": "Economía y finanzas",
"Épisodes récents lus dans l’app; « Direct » quand l’émission est en ondes.": "Episodios recientes en la app; «En vivo» cuando el programa está en el aire.",
"États-Unis": "Estados Unidos",
"↗ Externe": "↗ Externo",
"↗ Site": "↗ Sitio",
"▶ Dans l’app": "▶ En la app",
"▶ Dans l’app : lecture ici. ↗ Externe : ouverture chez le diffuseur. Si une chaîne YouTube n’est pas en direct, touchez « Vidéos récentes ». Pour une caméra hors ligne, essayez un autre flux.": "▶ En la app: se ve aquí. ↗ Externo: se abre en la emisora. Si un canal de YouTube no está en vivo, toque «Vídeos recientes». Para una cámara desconectada, pruebe otra señal.",
"▶ Titres": "▶ Titulares",
"● En direct": "● En vivo",
"★ ajoute aux favoris. ⛶ Plein écran et AirPlay sont dans le lecteur. Options → « Vérifier les chaînes » teste toutes les chaînes et retire celles qui ne fonctionnent plus. Le bouton ? en haut ou Options → Aide rouvre cette présentation.": "★ añade a favoritos. ⛶ Pantalla completa y AirPlay están en el reproductor. Ajustes → «Verificar canales» prueba todos los canales y retira los que ya no funcionan. El botón ? arriba o Ajustes → Ayuda vuelve a abrir esta presentación.",
"Amsterdam · place du Dam": "Ámsterdam · plaza Dam",
"Chicago · lac Michigan": "Chicago · lago Míchigan",
"Chutes du Niagara": "Cataratas del Niágara",
"Dubaï · Burj Khalifa": "Dubái · Burj Khalifa",
"Jérusalem · mur des Lamentations": "Jerusalén · Muro de las Lamentaciones",
"La Nouvelle-Orléans · Bourbon Street": "Nueva Orleans · Bourbon Street",
"Las Vegas · le Strip": "Las Vegas · el Strip",
"Montréal · aéroport Trudeau": "Montreal · aeropuerto Trudeau",
"Montréal · centre-ville": "Montreal · centro",
"New York · Times Square": "Nueva York · Times Square",
"Paris · Tour Eiffel": "París · Torre Eiffel",
"Prague · place de la Vieille-Ville": "Praga · plaza de la Ciudad Vieja",
"Rome · Vatican, place Saint-Pierre": "Roma · Vaticano, plaza de San Pedro",
"Station spatiale internationale": "Estación Espacial Internacional",
"Tokyo · carrefour de Shibuya": "Tokio · cruce de Shibuya",
"Toronto · Tour CN": "Toronto · Torre CN",
"Venise · pont du Rialto": "Venecia · puente de Rialto",
"Washington · Capitole": "Washington · Capitolio",
"Québec · Québec 511": "Quebec · Québec 511",
"Colombie-Britannique · DriveBC": "Columbia Británica · DriveBC",
"New York City · NYC DOT": "Ciudad de Nueva York · NYC DOT",
"Californie · Baie de San Francisco · Caltrans": "California · Bahía de San Francisco · Caltrans",
"Californie · Los Angeles · Caltrans": "California · Los Ángeles · Caltrans",
"Californie · Orange County · Caltrans": "California · Condado de Orange · Caltrans",
"Californie · Sacramento · Caltrans": "California · Sacramento · Caltrans",
"Californie · San Bernardino · Riverside · Caltrans": "California · San Bernardino · Riverside · Caltrans",
"Californie · San Diego · Caltrans": "California · San Diego · Caltrans",
"Californie · QuickMap": "California · QuickMap",
"Caroline du Nord · DriveNC": "Carolina del Norte · DriveNC",
"Floride · FL511": "Florida · FL511",
"Géorgie · 511GA": "Georgia · 511GA",
"New York (État) · 511NY": "Estado de Nueva York · 511NY",
"Nouveau-Brunswick · 511 NB": "Nuevo Brunswick · 511 NB",
"Nouvelle-Écosse · 511 NS": "Nueva Escocia · 511 NS",
"Pennsylvanie · 511PA": "Pensilvania · 511PA",
"Virginie · 511 Virginia": "Virginia · 511 Virginia"
}
};
const norm = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const key = (n, l) => norm(n) + "-" + l;
const safe = (u) => {
  try {
    let x = new URL(u);
    return x.protocol === "https:" ? x.href : "";
  } catch {
    return "";
  }
};
const load = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem("cap." + k)) ?? d;
  } catch {
    return d;
  }
};
const save = (k, v) => {
  try {
    localStorage.setItem("cap." + k, JSON.stringify(v));
  } catch {
    notify(T("Stockage local indisponible ou plein"));
  }
};
let prefs = {
    lang: "all",
    ui: "",
    theme: "auto",
    layout: "grid",
    iptv: false,
    auto: true,
    pluto: true,
    plutoRelay: "",
    hideBroken: false,
    publicRelay: true,
    ...load("prefs", {}),
  },
  fav = load("fav", []),
  history = load("history", []),
  custom = load("custom", []),
  remote = load("remote", []),
  checks = load("checks", {}),
  srcChecks = load("src", {}), // état de chaque source : {fail: n} ou {ok: date}
  liveNow = load("liveNow", {}), // chaînes vues en direct lors de la dernière vérification
  epg = {},
  tab = "home",
  query = "",
  country = "",
  category = "",
  only = false,
  favOnly = false,
  current = null,
  hls = null,
  token = 0,
  sourceIndex = 0,
  imgTimer = 0,
  hiddenCount = 0;
let channels = [],
  limit = 150;
let verifying = null; // mise à jour en cours (bouton ⟳)
// Langue de l'interface : français, anglais ou espagnol (choisie à la première ouverture).
if (!["fr", "en", "es"].includes(prefs.ui))
  prefs.ui = /^es/i.test(navigator.language) ? "es" : /^en/i.test(navigator.language) ? "en" : "fr";
if (prefs.lang !== "all" && !LANG_KEYS.includes(prefs.lang)) prefs.lang = "all";
document.documentElement.lang = prefs.ui;
// 3.0 : journaux de gauche, religion et persécution, bouton « Mise à jour ».
Object.assign(I18N.en, {
"Journaux de gauche": "Left-leaning papers",
"Religion et persécution": "Religion & persecution",
"🗞️ Journaux de gauche · francophones, anglophones et hispanophones": "🗞️ Left-leaning newspapers · French, English and Spanish",
"📰 Journaux de droite · francophones, anglophones et hispanophones": "📰 Right-leaning newspapers · French, English and Spanish",
"✝️ Religion et persécution · les chrétiens persécutés dans le monde": "✝️ Religion & persecution · persecuted Christians around the world",
"Nouvelles des organisations qui documentent la persécution des chrétiens et viennent en aide aux Églises persécutées, en français, en anglais et en espagnol. « ↗ Site » ouvre l’organisation (rapports, Index mondial, prière).": "News from organizations that document the persecution of Christians and help persecuted churches, in French, English and Spanish. “↗ Site” opens the organization (reports, World Watch List, prayer).",
"Hors service": "Offline",
"Hors service temporairement": "Temporarily offline",
"Retour": "Back",
"Italie (Rome)": "Italy (Rome)",
"Mexique": "Mexico",
"Argentine": "Argentina",
"International": "International",
"Arrêter la mise à jour": "Stop the update",
"Mise à jour : vérifier les chaînes et les journaux": "Update: check channels and newspapers",
"Pas de connexion Internet : mise à jour impossible.": "No Internet connection: update not possible.",
"Mise à jour en cours… touchez ⟳ pour arrêter.": "Updating… tap ⟳ to stop.",
"Mise à jour : {n}/{total} · {fail} hors service · {live} en direct": "Update: {n}/{total} · {fail} offline · {live} live",
"Mise à jour arrêtée : {fail} hors service, {live} chaînes en direct.": "Update stopped: {fail} offline, {live} channels live.",
"Mise à jour terminée : {fail} hors service temporairement, {live} chaînes en direct.": "Update done: {fail} temporarily offline, {live} channels live.",
"Mise à jour des chaînes et journaux": "Update channels and newspapers",
"Mettre à jour maintenant": "Update now",
"Masquer les chaînes hors service (au lieu de griser leur logo)": "Hide offline channels (instead of greying out their logo)",
"Le bouton ⟳ en haut (ou celui-ci) teste les chaînes YouTube, les flux vidéo et les journaux sur cet appareil (quelques minutes). Ce qui ne répond pas garde sa place avec un logo grisé « Hors service temporairement », et redevient normal à la prochaine mise à jour s’il fonctionne. « ● En direct » s’affiche sur les chaînes qui diffusent. Hors service actuellement : {n} chaînes, {p} journaux.": "The ⟳ button at the top (or this one) tests YouTube channels, video streams and newspapers on this device (a few minutes). Anything that doesn’t respond keeps its place with a greyed-out “Temporarily offline” logo, and returns to normal at the next update if it works. “● Live” shows on channels that are broadcasting. Currently offline: {n} channels, {p} newspapers.",
"Dernière mise à jour : {d}": "Last update: {d}",
"Aucune mise à jour faite sur cet appareil.": "No update done on this device yet.",
"Tout remettre en service": "Put everything back in service",
"Toutes les chaînes et tous les journaux sont remis en service": "All channels and newspapers are back in service",
"Arrêt de la mise à jour…": "Stopping the update…",
"Aucune réponse : la connexion semble coupée. Rien n’a été marqué hors service.": "No response: the connection seems to be down. Nothing was marked offline.",
"Les podcasts populaires (Joe Rogan, Tucker Carlson, Thinkerview…) se lisent dans l’app. « Journaux de droite », « Journaux de gauche » et « Religion et persécution » affichent les derniers titres en français, en anglais et en espagnol, avec un mode lecture.": "Popular podcasts (Joe Rogan, Tucker Carlson, Thinkerview…) play in the app. “Right-leaning papers”, “Left-leaning papers” and “Religion & persecution” show the latest headlines in French, English and Spanish, with a reading mode.",
"★ ajoute aux favoris. ⛶ Plein écran et AirPlay sont dans le lecteur. Le bouton ⟳ en haut fait une mise à jour : les chaînes et journaux qui ne répondent pas s’affichent avec un logo grisé « Hors service temporairement ». Le bouton ? rouvre cette présentation.": "★ adds to favourites. ⛶ Full screen and AirPlay are in the player. The ⟳ button at the top runs an update: channels and newspapers that don’t respond show a greyed-out “Temporarily offline” logo. The ? button reopens this introduction."
});
Object.assign(I18N.es, {
"Journaux de gauche": "Periódicos de izquierda",
"Religion et persécution": "Religión y persecución",
"🗞️ Journaux de gauche · francophones, anglophones et hispanophones": "🗞️ Periódicos de izquierda · en francés, inglés y español",
"📰 Journaux de droite · francophones, anglophones et hispanophones": "📰 Periódicos de derecha · en francés, inglés y español",
"✝️ Religion et persécution · les chrétiens persécutés dans le monde": "✝️ Religión y persecución · los cristianos perseguidos en el mundo",
"Nouvelles des organisations qui documentent la persécution des chrétiens et viennent en aide aux Églises persécutées, en français, en anglais et en espagnol. « ↗ Site » ouvre l’organisation (rapports, Index mondial, prière).": "Noticias de las organizaciones que documentan la persecución de los cristianos y ayudan a las Iglesias perseguidas, en francés, inglés y español. «↗ Sitio» abre la organización (informes, Lista mundial, oración).",
"Hors service": "Fuera de servicio",
"Hors service temporairement": "Fuera de servicio temporalmente",
"Retour": "Volver",
"Italie (Rome)": "Italia (Roma)",
"Mexique": "México",
"Argentine": "Argentina",
"International": "Internacional",
"Arrêter la mise à jour": "Detener la actualización",
"Mise à jour : vérifier les chaînes et les journaux": "Actualizar: verificar canales y periódicos",
"Pas de connexion Internet : mise à jour impossible.": "Sin conexión a Internet: no se puede actualizar.",
"Mise à jour en cours… touchez ⟳ pour arrêter.": "Actualizando… toque ⟳ para detener.",
"Mise à jour : {n}/{total} · {fail} hors service · {live} en direct": "Actualización: {n}/{total} · {fail} fuera de servicio · {live} en vivo",
"Mise à jour arrêtée : {fail} hors service, {live} chaînes en direct.": "Actualización detenida: {fail} fuera de servicio, {live} canales en vivo.",
"Mise à jour terminée : {fail} hors service temporairement, {live} chaînes en direct.": "Actualización terminada: {fail} fuera de servicio temporalmente, {live} canales en vivo.",
"Mise à jour des chaînes et journaux": "Actualizar canales y periódicos",
"Mettre à jour maintenant": "Actualizar ahora",
"Masquer les chaînes hors service (au lieu de griser leur logo)": "Ocultar los canales fuera de servicio (en lugar de atenuar su logo)",
"Le bouton ⟳ en haut (ou celui-ci) teste les chaînes YouTube, les flux vidéo et les journaux sur cet appareil (quelques minutes). Ce qui ne répond pas garde sa place avec un logo grisé « Hors service temporairement », et redevient normal à la prochaine mise à jour s’il fonctionne. « ● En direct » s’affiche sur les chaînes qui diffusent. Hors service actuellement : {n} chaînes, {p} journaux.": "El botón ⟳ de arriba (o este) prueba los canales de YouTube, las señales de vídeo y los periódicos en este dispositivo (unos minutos). Lo que no responde conserva su lugar con un logo atenuado «Fuera de servicio temporalmente» y vuelve a la normalidad en la siguiente actualización si funciona. «● En vivo» aparece en los canales que emiten. Fuera de servicio ahora: {n} canales, {p} periódicos.",
"Dernière mise à jour : {d}": "Última actualización: {d}",
"Aucune mise à jour faite sur cet appareil.": "Aún no se ha actualizado en este dispositivo.",
"Tout remettre en service": "Volver a poner todo en servicio",
"Toutes les chaînes et tous les journaux sont remis en service": "Todos los canales y periódicos vuelven a estar en servicio",
"Arrêt de la mise à jour…": "Deteniendo la actualización…",
"Aucune réponse : la connexion semble coupée. Rien n’a été marqué hors service.": "Sin respuesta: la conexión parece caída. No se marcó nada como fuera de servicio.",
"Les podcasts populaires (Joe Rogan, Tucker Carlson, Thinkerview…) se lisent dans l’app. « Journaux de droite », « Journaux de gauche » et « Religion et persécution » affichent les derniers titres en français, en anglais et en espagnol, avec un mode lecture.": "Los pódcasts populares (Joe Rogan, Tucker Carlson, Thinkerview…) se ven en la app. «Periódicos de derecha», «Periódicos de izquierda» y «Religión y persecución» muestran los últimos titulares en francés, inglés y español, con modo lectura.",
"★ ajoute aux favoris. ⛶ Plein écran et AirPlay sont dans le lecteur. Le bouton ⟳ en haut fait une mise à jour : les chaînes et journaux qui ne répondent pas s’affichent avec un logo grisé « Hors service temporairement ». Le bouton ? rouvre cette présentation.": "★ añade a favoritos. ⛶ Pantalla completa y AirPlay están en el reproductor. El botón ⟳ de arriba hace una actualización: los canales y periódicos que no responden aparecen con un logo atenuado «Fuera de servicio temporalmente». El botón ? vuelve a abrir esta presentación."
});
const T = (s) => (prefs.ui !== "fr" && I18N[prefs.ui]?.[s]) || s;
const Tf = (s, o) => T(s).replace(/\{(\w+)\}/g, (_, k) => o[k] ?? "");
const timeout = (ms) => {
  if (AbortSignal.timeout) return AbortSignal.timeout(ms);
  let c = new AbortController();
  setTimeout(() => c.abort(), ms);
  return c.signal;
};
if (load("ver", 0) < 4) {
  // 2.5 : listes IPTV limitées au français, à l'anglais et à l'espagnol.
  remote = remote.filter((c) => LANG_KEYS.includes(c.lang));
  save("remote", remote);
  save("ver", 4);
}
if (load("ver", 0) < 5) {
  // 3.0 : les chaînes en panne restent visibles avec un logo grisé « Hors service temporairement ».
  prefs.hideBroken = false;
  save("prefs", prefs);
  save("ver", 5);
}
plutoLive = load("plutoLive", null);
plutoSession = load("plutoSession", null);
function notify(s) {
  $("toast").textContent = s;
  setTimeout(() => {
    if ($("toast").textContent === s) $("toast").textContent = "";
  }, 4500);
}

/* ---------- Accès réseau avec relais ----------
   Beaucoup de sites publics (caméras, journaux, Pluto) n'autorisent pas la lecture
   depuis une autre adresse web (CORS). On essaie : accès direct, puis votre relais
   Cloudflare (Options), puis des relais publics gratuits si l'option est activée. */
function viaList(url) {
  let list = [url],
    relay = prefs.plutoRelay ? safe(prefs.plutoRelay).replace(/\/$/, "") : "";
  if (relay) list.push(relay + "/proxy?url=" + encodeURIComponent(url));
  if (prefs.publicRelay)
    list.push(
      "https://api.allorigins.win/raw?url=" + encodeURIComponent(url),
      "https://api.codetabs.com/v1/proxy/?quest=" + encodeURIComponent(url),
    );
  return list;
}
async function fetchVia(url, type = "json", ms = 20000) {
  let err;
  for (let u of viaList(url)) {
    try {
      let r = await fetch(u, { signal: timeout(ms) });
      if (!r.ok) throw Error("HTTP " + r.status);
      if (type === "json") return await r.json();
      let t = await r.text();
      if (!t) throw Error("vide");
      return t;
    } catch (e) {
      err = e;
    }
  }
  throw err || Error("réseau");
}

/* ---------- Fusion du catalogue ---------- */
const broken = (u) => (srcChecks[u]?.fail || 0) >= 2;
function merge() {
  let map = new Map();
  for (let c of [
    ...curated,
    ...seed.map(([name, lang, country, cat, url]) => ({
      name,
      lang,
      country,
      cat,
      sources: [{ type: "web", url }],
    })),
    ...custom,
    ...(prefs.iptv ? remote : []),
    ...(prefs.pluto ? plutoChannels() : []),
  ]) {
    // Seules les langues française, anglaise et espagnole sont gardées (les caméras n'ont pas de langue).
    if (!LANG_KEYS.includes(c.lang) && c.cat !== "cams" && c.lang !== "und") continue;
    let id =
      c.cat === "pluto" ? "pluto-" + c.sources[0].id : key(c.name, c.lang);
    if (!map.has(id)) map.set(id, { ...c, id, sources: [] });
    let a = map.get(id);
    a.logo ||= c.logo;
    a.tvg ||= c.tvg;
    a.country ||= c.country;
    a.geo ||= c.geo;
    for (let s of c.sources || [])
      if (safe(s.url) && !a.sources.some((x) => x.url === s.url))
        a.sources.push(s);
  }
  channels = [...map.values()];
  hiddenCount = 0;
  // Hors service temporairement : toutes les sources vérifiables de la chaîne sont en panne
  // (le « Direct » d'une chaîne qui n'est pas en ondes ne compte pas comme une panne).
  for (let c of channels) {
    let inapp = c.sources.filter((s) => s.type !== "web" && s.type !== "pluto"),
      checkable = inapp.filter((s) => !/live_stream/.test(s.url));
    if (!checkable.length) checkable = inapp.filter((s) => !/live_stream/.test(s.url) || srcChecks[s.url]);
    c.down = checkable.length > 0 && checkable.every((s) => broken(s.url)) && !isLive(c);
  }
  if (prefs.hideBroken) {
    // Les sources confirmées en panne sont retirées; une chaîne sans source restante disparaît.
    channels = channels.filter((c) => {
      let ok = c.sources.filter((s) => !broken(s.url));
      if (ok.length < c.sources.length) hiddenCount++;
      c.sources = ok;
      return ok.length > 0;
    });
  }
}
function el(tag, text, cls) {
  let e = document.createElement(tag);
  if (text != null) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function btn(t, fn, active = false) {
  let e = el("button", t, active ? "active" : "");
  e.onclick = fn;
  return e;
}
function link(t, url, cls) {
  let a = el("a", t, cls);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}
function theme() {
  document.body.classList.toggle(
    "dark",
    prefs.theme === "dark" ||
      (prefs.theme === "auto" &&
        matchMedia("(prefers-color-scheme: dark)").matches),
  );
}
function pref(k, v) {
  prefs[k] = v;
  save("prefs", prefs);
  theme();
  merge();
  render();
}
function toggle(id) {
  fav = fav.includes(id) ? fav.filter((x) => x !== id) : [...fav, id];
  save("fav", fav);
  render();
  if (current) $("star").textContent = fav.includes(current.id) ? "★" : "☆";
}
const shortCats = {
  geo: "Moyen-Orient",
  weather: "Environnement",
  news: "Information",
  droite: "Médias de droite",
  alternative: "Indépendants",
  eschatology: "Eschatologie",
  plex: "Plex",
  pluto: "Pluto TV",
  external: "Externes",
  business: "Économie",
  legislative: "Politique",
  documentary: "Culture",
  science: "Science",
};
const inApp = (c) => c.sources.some((s) => s.type !== "web");
const tLabel = (l) => l.replace(/^Flux (\d+)$/, (_, n) => T("Flux") + " " + n).replace(/^[^0-9]+$/, (x) => T(x));
const title = (c) => (c.cat === "cams" ? T(c.name) : c.name);
const isLive = (c) => Date.now() - (liveNow[c.id] || 0) < 3 * 3600e3;
function initials(n) {
  return n
    .split(/[\s·]+/)
    .filter(Boolean)
    .map((x) => x[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
}
function logoBox(c) {
  let logo = el("span", c.cat === "cams" ? "◉" : initials(c.name), c.dark ? "logo dark" : "logo");
  logo.style.setProperty("--hue", [...c.name].reduce((h, x) => h + x.charCodeAt(0), 0) % 360);
  let src = c.logo || c.thumb;
  if (safe(src)) {
    let im = el("img");
    im.src = src;
    im.loading = "lazy";
    im.alt = "";
    if (c.thumb) im.className = "cover";
    im.onload = () => im.naturalWidth > 20 ? logo.classList.add("img") : im.remove();
    im.onerror = () => im.remove();
    logo.append(im);
  }
  if (c.cat === "cams" || c.cat === "road") logo.append(el("span", "LIVE", "livetag"));
  return logo;
}
function tile(c) {
  let t = el("article", null, c.down ? "tile down" : "tile"),
    b = btn("", () => play(c));
  b.className = "play";
  b.setAttribute("aria-label", T("Regarder") + " " + title(c));
  let meta = el("span", null, "meta");
  if (c.cat !== "road" && !c.down)
    meta.append(
      el("span", inApp(c) ? T("▶ Dans l’app") : T("↗ Externe"), inApp(c) ? "badge live" : "badge"),
    );
  if (isLive(c)) meta.append(el("span", T("● En direct"), "badge onair"));
  let status = checks[c.id];
  if (c.down) meta.append(el("span", T("Hors service temporairement"), "badge off"));
  else if (status?.state === "fail") meta.append(el("span", T("Échec récent"), "badge warn"));
  if (c.geo) meta.append(el("span", T("Géobloqué ?"), "badge warn"));
  let lg = logoBox(c);
  if (c.down) {
    lg.querySelector(".livetag")?.remove();
    lg.append(el("span", T("Hors service"), "offtag"));
  }
  b.append(lg, el("span", title(c), "name"), meta);
  let now = epg[c.tvg] ||
    (c.plutoNow?.title && c.plutoNow.stop > Date.now() ? c.plutoNow.title : "") ||
    c.sub2 || "";
  if (now) b.append(el("span", now, "now"));
  t.append(b);
  if (c.cat !== "road") {
    let f = btn(fav.includes(c.id) ? "★" : "☆", (e) => {
      e.stopPropagation();
      toggle(c.id);
    });
    f.className = "fav" + (fav.includes(c.id) ? " on" : "");
    f.setAttribute("aria-label", T("Favori"));
    t.append(f);
  }
  return t;
}
function goCategory(k) {
  category = k;
  tab = "channels";
  limit = 150;
  render();
  scrollTo(0, 0);
}
function go(t) {
  tab = t;
  limit = 150;
  render();
  scrollTo(0, 0);
}
function group(parent, title, arr, max = 0, more, row = false) {
  if (!arr.length) return;
  let head = el("div", null, "section-head");
  head.append(el("h2", title));
  arr = [...arr].sort((a, b) => (a.down ? 1 : 0) - (b.down ? 1 : 0));
  let shown = max ? arr.slice(0, max) : arr;
  if (more && (row || shown.length < arr.length)) {
    let m = btn(more[0], more[1]);
    m.className = "more";
    head.append(m);
  }
  let g = el("div", null, row ? "row" : prefs.layout);
  for (let c of shown) g.append(tile(c));
  parent.append(head, g);
}
const tvOnly = (c) => c.cat !== "cams" && c.cat !== "podcast";
function filtered() {
  return channels.filter(
    (c) =>
      (prefs.lang === "all" || c.lang === prefs.lang || c.lang === "und") &&
      (query ? norm(c.name).includes(norm(query)) : tvOnly(c)) &&
      (!country || c.country === country) &&
      (!category ||
        c.cat === category ||
        c.tags?.includes(category) ||
        (category.startsWith("pluto/") &&
          c.cat === "pluto" &&
          c.sub === category.slice(6)) ||
        (category === "external" &&
          c.sources.every((s) => s.type === "web"))) &&
      (!only || checks[c.id]?.state === "ok") &&
      (!favOnly || fav.includes(c.id)),
  );
}
function select(options, value, fn) {
  let s = el("select");
  for (let [v, t] of options) {
    let o = el("option", t);
    o.value = v;
    s.append(o);
  }
  s.value = value;
  s.onchange = () => fn(s.value);
  return s;
}
function chip(label, fn, active) {
  let b = btn(label, fn, active);
  b.classList.add("chip");
  return b;
}
function catChips() {
  let list = [["", T("Tout")]];
  for (let k of Object.keys(cats)) {
    list.push([k, T(shortCats[k] || cats[k])]);
    if (k === "pluto")
      for (let [s, t] of Object.entries(plutoSubs)) list.push(["pluto/" + s, "Pluto · " + T(t)]);
  }
  let present = new Set(
    channels.flatMap((c) => [c.cat, ...(c.tags || []), c.cat === "pluto" ? "pluto/" + c.sub : ""]),
  );
  present.add("external");
  let row = el("div", null, "chips");
  for (let [k, t] of list)
    if (!k || present.has(k))
      row.append(
        chip(t, () => (tab === "home" ? goCategory(k) : ((category = k), (limit = 150), render())),
          tab !== "home" && category === k),
      );
  return row;
}
// Menu du haut : télé, caméras des villes, caméras d'autoroute, podcasts, journaux.
const MENU = [
  ["home", "📺", "Télé"],
  ["cams", "🏙️", "Caméras en direct"],
  ["roads", "🛣️", "Caméras d’autoroute"],
  ["podcasts", "🎙️", "Podcasts"],
  ["papers", "📰", "Journaux de droite"],
  ["left", "🗞️", "Journaux de gauche"],
  ["persecution", "✝️", "Religion et persécution"],
];
function chrome() {
  $("menu").replaceChildren(
    ...MENU.map(([k, ic, t]) =>
      chip(ic + " " + T(t), () => {
        if (k === "home") category = "";
        go(k);
      }, tab === k || (k === "home" && tab === "channels")),
    ),
  );
  $("langs").replaceChildren(
    ...Object.entries(langs).map(([k, v]) =>
      chip(k === "all" ? T(v) : v, () => pref("lang", k), prefs.lang === k),
    ),
  );
  $("langs").hidden = ["roads", "options", "cams"].includes(tab);
  document.querySelector(".brand small").textContent = T("Télé par Internet · en direct");
  $("help").setAttribute("aria-label", T("Aide"));
  updateButton();
  let labels = { home: "Accueil", channels: "Chaînes", options: "Options" };
  document.querySelectorAll("nav button").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tab);
    b.querySelector("span").textContent = T(labels[b.dataset.tab]);
  });
  $("fs").textContent = "⛶ " + T("Plein écran");
  $("expand").textContent = "⤢ " + T("Agrandir");
  $("external").textContent = T("Ouvrir ↗");
}
function searchBox(placeholder, value, onInput) {
  let sw = el("label", null, "searchbox"),
    input = el("input");
  input.className = "search";
  input.type = "search";
  input.setAttribute("aria-label", placeholder);
  input.placeholder = placeholder;
  input.value = value;
  input.oninput = () => onInput(input.value, input);
  sw.append(input);
  return sw;
}
function render() {
  let m = $("main");
  m.replaceChildren();
  chrome();
  if (tab === "options") return options(m);
  if (tab === "cams") return renderCams(m);
  if (tab === "roads") return renderRoads(m);
  if (tab === "podcasts") return renderPodcasts(m);
  if (isPress(tab)) return renderPapers(m);
  m.append(
    searchBox(T("Rechercher une chaîne"), query, (v) => {
      query = v;
      limit = 150;
      if (query && tab === "home") {
        tab = "channels";
        render();
        let i = m.querySelector(".search");
        i.focus();
        i.setSelectionRange(query.length, query.length);
        return;
      }
      drawResults();
    }),
    catChips(),
  );
  if (tab === "channels") {
    let f = el("div", null, "filters");
    f.append(
      select(
        [
          ["", T("Tous les pays")],
          ...[...new Set(channels.map((c) => c.country).filter(Boolean))]
            .sort()
            .map((x) => [x, x]),
        ],
        country,
        (v) => {
          country = v;
          limit = 150;
          drawResults();
        },
      ),
      chip(prefs.layout === "grid" ? "☰ " + T("Liste") : "▦ " + T("Grille"), () =>
        pref("layout", prefs.layout === "grid" ? "list" : "grid"),
      ),
      chip("★ " + T("Favoris"), () => {
        favOnly = !favOnly;
        render();
      }, favOnly),
      chip("✓ " + T("Disponibles"), () => {
        only = !only;
        render();
      }, only),
    );
    m.append(f);
  }
  m.append(el("div"));
  m.lastChild.id = "results";
  drawResults();
}
const langName = (l) => langs[l] || l;
function drawResults() {
  let r = $("results");
  if (!r) return;
  r.replaceChildren();
  let a = filtered();
  if (tab === "home") {
    let last = channels.find((c) => c.id === history[0]?.id);
    if (last) {
      let h = btn("", () => play(last));
      h.className = "resume";
      let txt = el("span", null, "resume-txt");
      txt.append(el("small", T("Reprendre")), el("strong", last.name));
      h.append(logoBox(last), txt, el("span", "▶", "resume-play"));
      r.append(h);
    }
    let favs = channels.filter((c) => fav.includes(c.id) && (prefs.lang === "all" || c.lang === prefs.lang || c.cat === "cams"));
    group(r, "★ " + T("Mes favoris"), favs, 0, null, true);
    let live = a.filter((c) => isLive(c) && c.cat !== "pluto");
    group(r, "● " + T("En direct maintenant"), live, 20, null, true);
    for (let [k, v] of Object.entries(cats)) {
      if (k === "pluto") {
        let all = a.filter((c) => c.cat === "pluto");
        for (let [s, t] of Object.entries(plutoSubs)) {
          let subset = all.filter((c) => c.sub === s);
          group(r, "Pluto TV · " + T(t), subset, 20,
            [Tf("Tout voir ({n}) ›", { n: subset.length }), () => goCategory("pluto/" + s)], true);
        }
        continue;
      }
      if (k === "droite") {
        let all = a.filter((c) => c.cat === "droite" || c.tags?.includes("droite"));
        for (let [g, t] of Object.entries(regions))
          group(r, T("Médias de droite") + " · " + T(t), all.filter((c) => c.region === g), 20,
            [T("Tout voir ›"), () => goCategory("droite")], true);
        continue;
      }
      let arr = a.filter((c) =>
        k === "external" ? c.sources.every((s) => s.type === "web") : c.cat === k,
      );
      for (let lng of LANG_KEYS) {
        let subset = arr.filter((c) => c.lang === lng);
        group(r, T(v) + " · " + langName(lng), subset, 20,
          [Tf("Tout voir ({n}) ›", { n: arr.length }), () => goCategory(k)], true);
      }
      // Sans langue (volcans, séismes…) : une rangée à part.
      group(r, T(v) + " · " + T("Caméras et cartes"), arr.filter((c) => c.lang === "und"), 20,
        [Tf("Tout voir ({n}) ›", { n: arr.length }), () => goCategory(k)], true);
    }
  } else {
    r.append(el("p", Tf("{n} chaînes · disponibilité variable", { n: a.length }), "muted count"));
    let title = !category
      ? T("Toutes les chaînes")
      : T(cats[category] || "") ||
        (plutoSubs[category.slice(6)] ? "Pluto TV · " + T(plutoSubs[category.slice(6)]) : T("Chaînes"));
    group(r, title, a, limit);
    if (a.length > limit) {
      let more = btn(Tf("Afficher plus ({n})", { n: a.length - limit }), () => {
        limit += 150;
        drawResults();
      });
      more.className = "loadmore";
      r.append(more);
    }
  }
  if (!a.length) r.append(el("p", T("Aucune chaîne ne correspond à ces filtres."), "empty"));
}
function intro(m, title, text) {
  let h = el("div", null, "intro");
  h.append(el("h2", title), el("p", text, "muted"));
  m.append(h);
}

/* ---------- Caméras en direct des grandes villes ---------- */
function renderCams(m) {
  intro(m, "🏙️ " + T("Caméras en direct des grandes villes"),
    T("Vues en direct lues dans l’app. Si un flux s’arrête, le suivant prend le relais; « Direct de la chaîne » suit la diffusion en cours."));
  let all = channels.filter((c) => c.cat === "cams");
  for (let [k, t] of Object.entries(camRegions))
    group(m, T(t), all.filter((c) => c.region === k), 0, null, false);
  let mine = all.filter((c) => !c.region);
  group(m, T("Mes caméras ajoutées"), mine);
  let p = el("section", null, "panel");
  p.append(el("h2", T("Ajouter une caméra YouTube")));
  let name = el("input"), url = el("input");
  name.placeholder = T("Nom (ex. Québec · Château Frontenac)");
  url.placeholder = T("Lien YouTube du direct (youtube.com/watch?v=… ou /live/…)");
  p.append(name, url, btn(T("Ajouter"), () => {
    let v = /(?:v=|\/live\/|youtu\.be\/|\/embed\/)([\w-]{11})/.exec(url.value)?.[1] ||
      (/^[\w-]{11}$/.test(url.value.trim()) ? url.value.trim() : "");
    if (!name.value.trim() || !v) return notify(T("Nom ou lien invalide"));
    custom.push(cam(name.value.trim(), "", "", [v]));
    save("custom", custom);
    merge();
    render();
    notify(T("Caméra ajoutée"));
  }));
  p.append(el("p", T("Plus de caméras du monde entier :"), "muted"),
    link("EarthCam ↗", "https://www.earthcam.com/", "extlink"),
    link("SkylineWebcams ↗", "https://www.skylinewebcams.com/", "extlink"),
    link(T("Directs YouTube ↗"), "https://www.youtube.com/results?search_query=live+cam+24%2F7&sp=EgJAAQ%3D%3D", "extlink"));
  m.append(p);
}

/* ---------- Caméras d'autoroute (Amérique du Nord) ---------- */
const caltrans = [
  ["07", "Los Angeles"],
  ["04", "Baie de San Francisco"],
  ["11", "San Diego"],
  ["12", "Orange County"],
  ["03", "Sacramento"],
  ["08", "San Bernardino · Riverside"],
];
const ROADS = [
  {
    k: "qc",
    name: "Québec · Québec 511",
    url: "https://ws.mapserver.transports.gouv.qc.ca/swtq?service=wfs&version=2.0.0&request=getfeature&typename=ms:infos_cameras&outfile=Camera&srsname=EPSG:4326&outputformat=geojson",
    map: "https://www.quebec511.info/fr/Diffusion/EtatReseau/Cameras.aspx",
    parse: (d) =>
      (d.features || []).map((f) => {
        let p = f.properties || {},
          u = safe(p.URL_FLUX_DONNEE || "");
        if (!u) return null;
        let route = +p.NumeroRoute || 0;
        return {
          id: "qc-" + p.IDEcamera,
          name: (prefs.ui === "fr" ? p.DescriptionLocalisationFr : p.DescriptionLocalisationEn) || p.DescriptionLocalisationFr || p.NumeroCamera,
          group: p.NomRegionDiffusion || "Québec",
          sub2: route ? (route < 100 || route > 400 ? "A-" : "R-") + route : "",
          sources: [{ type: "iframe", url: u, label: "Québec 511" }],
        };
      }),
  },
  {
    k: "bc",
    name: "Colombie-Britannique · DriveBC",
    url: "https://www.drivebc.ca/api/webcams/",
    map: "https://www.drivebc.ca/",
    parse: (d) =>
      (Array.isArray(d) ? d : d.results || [])
        .filter((c) => c.is_on !== false && c.should_appear !== false)
        .map((c) => {
          let img = "https://www.drivebc.ca/images/" + c.id + ".jpg";
          return {
            id: "bc-" + c.id,
            name: c.name + (c.caption ? " — " + c.caption : ""),
            group: c.region_name || "BC",
            sub2: c.highway_display || (c.highway ? "Hwy " + c.highway : ""),
            thumb: img,
            sources: [{ type: "img", url: img, label: "Image" }],
          };
        }),
  },
  {
    k: "nyc",
    name: "New York City · NYC DOT",
    url: "https://webcams.nyctmc.org/api/cameras",
    map: "https://webcams.nyctmc.org/",
    parse: (d) =>
      (Array.isArray(d) ? d : [])
        .filter((c) => String(c.isOnline) !== "false" && safe(c.imageUrl || ""))
        .map((c) => ({
          id: "nyc-" + c.id,
          name: c.name,
          group: c.area || "NYC",
          thumb: c.imageUrl,
          sources: [{ type: "img", url: c.imageUrl, label: "Image" }],
        })),
  },
  ...caltrans.map(([n, label]) => ({
    k: "ca" + n,
    name: "Californie · " + label + " · Caltrans",
    url: "https://cwwp2.dot.ca.gov/data/d" + +n + "/cctv/cctvStatusD" + n + ".json",
    map: "https://quickmap.dot.ca.gov/",
    parse: (d) =>
      (d.data || [])
        .map((x) => x.cctv)
        .filter((c) => c && String(c.inService) !== "false")
        .map((c) => {
          let img = safe(c.imageData?.static?.currentImageURL || ""),
            vid = safe(c.imageData?.streamingVideoURL || "");
          return {
            id: "ca" + n + "-" + c.index,
            name: c.location?.locationName || c.location?.nearbyPlace || "Caltrans " + c.index,
            group: c.location?.route || "Caltrans",
            sub2: c.location?.nearbyPlace || "",
            thumb: img,
            sources: [
              ...(vid ? [{ type: "hls", url: vid, label: "Vidéo" }] : []),
              ...(img ? [{ type: "img", url: img, label: "Image" }] : []),
            ],
          };
        })
        .filter((c) => c.sources.length),
  })),
];
// Réseaux sans accès public aux données : ouverture de la carte officielle des caméras.
const ROADS_EXT = [
  ["Ontario · 511ON", "https://511on.ca/cctv"],
  ["Alberta · 511 Alberta", "https://511.alberta.ca/cctv"],
  ["Manitoba · Manitoba 511", "https://www.manitoba511.ca/"],
  ["Saskatchewan · Highway Hotline", "https://hotline.gov.sk.ca/"],
  ["Nouveau-Brunswick · 511 NB", "https://511.gnb.ca/"],
  ["Nouvelle-Écosse · 511 NS", "https://511.novascotia.ca/"],
  ["New York (État) · 511NY", "https://511ny.org/cctv"],
  ["New Jersey · 511NJ", "https://511nj.org/"],
  ["Pennsylvanie · 511PA", "https://www.511pa.com/"],
  ["Massachusetts · Mass511", "https://mass511.com/"],
  ["Floride · FL511", "https://fl511.com/cctv"],
  ["Géorgie · 511GA", "https://511ga.org/cctv"],
  ["Virginie · 511 Virginia", "https://www.511virginia.org/"],
  ["Caroline du Nord · DriveNC", "https://drivenc.gov/"],
  ["Ohio · OHGO", "https://www.ohgo.com/"],
  ["Michigan · MiDrive", "https://mdotjboss.state.mi.us/MiDrive/"],
  ["Illinois · Travel Midwest", "https://www.travelmidwest.com/"],
  ["Wisconsin · 511WI", "https://511wi.gov/cctv"],
  ["Minnesota · 511MN", "https://511mn.org/"],
  ["Texas · DriveTexas", "https://drivetexas.org/"],
  ["Arizona · AZ511", "https://az511.gov/cctv"],
  ["Nevada · NVRoads", "https://nvroads.com/cctv"],
  ["Utah · UDOT Traffic", "https://udottraffic.utah.gov/"],
  ["Colorado · COtrip", "https://www.cotrip.org/"],
  ["Oregon · TripCheck", "https://tripcheck.com/"],
  ["Washington · WSDOT", "https://wsdot.com/travel/real-time/"],
  ["Californie · QuickMap", "https://quickmap.dot.ca.gov/"],
];
let road = { k: "", list: null, err: false, q: "", open: {} },
  roadCache = {};
async function loadRoad(k) {
  road = { k, list: roadCache[k] || null, err: false, q: "", open: {} };
  render();
  if (roadCache[k]) return;
  let def = ROADS.find((x) => x.k === k);
  try {
    let list = def.parse(await fetchVia(def.url, "json", 30000)).filter(Boolean);
    for (let c of list) c.cat = "road";
    roadCache[k] = list;
    if (road.k === k) road.list = list;
  } catch {
    if (road.k === k) road.err = true;
  }
  if (tab === "roads" && road.k === k) render();
}
function renderRoads(m) {
  intro(m, "🛣️ " + T("Caméras d’autoroute · Amérique du Nord"),
    T("Images en direct des ministères des Transports, actualisées automatiquement dans l’app."));
  let row = el("div", null, "chips");
  for (let d of ROADS) row.append(chip(T(d.name), () => loadRoad(d.k), road.k === d.k));
  m.append(row);
  if (!road.k) {
    m.append(el("p", T("Choisissez un réseau ci-dessus."), "empty"));
  } else {
    let def = ROADS.find((x) => x.k === road.k);
    if (road.err) {
      let p = el("div", null, "empty");
      p.append(el("p", T("Ce réseau ne répond pas depuis l’app pour le moment.")),
        btn(T("Réessayer"), () => { delete roadCache[road.k]; loadRoad(road.k); }),
        document.createTextNode(" "),
        link(T("Ouvrir la carte officielle ↗"), def.map, "extlink"));
      m.append(p);
    } else if (!road.list) {
      m.append(el("p", T("Chargement des caméras…"), "empty"));
    } else {
      m.append(searchBox(T("Rechercher une route, une ville…"), road.q, (v) => {
        road.q = v;
        drawRoad();
      }));
      let box = el("div");
      box.id = "roadlist";
      m.append(box);
      drawRoad();
    }
  }
  let p = el("section", null, "panel");
  p.append(el("h2", T("Autres provinces et États")),
    el("p", T("Ces réseaux n’ouvrent pas leurs données : leur carte officielle s’ouvre à l’extérieur."), "muted"));
  let ext = el("div", null, "extgrid");
  for (let [n, u] of ROADS_EXT) ext.append(link(T(n) + " ↗", u, "extlink"));
  p.append(ext);
  m.append(p);
}
function drawRoad() {
  let box = $("roadlist");
  if (!box) return;
  box.replaceChildren();
  let q = norm(road.q),
    list = road.list.filter((c) => !q || norm(c.name + " " + c.group + " " + (c.sub2 || "")).includes(q));
  box.append(el("p", Tf("{n} caméras", { n: list.length }), "muted count"));
  let groups = {};
  for (let c of list) (groups[c.group] ||= []).push(c);
  for (let [g, arr] of Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true })))
    group(box, g, arr, road.open[g] ? 0 : 24,
      [Tf("Tout voir ({n}) ›", { n: arr.length }), () => { road.open[g] = true; drawRoad(); }]);
  if (!list.length) box.append(el("p", T("Aucune caméra ne correspond."), "empty"));
}

/* ---------- Podcasts ---------- */
function renderPodcasts(m) {
  intro(m, "🎙️ " + T("Podcasts populaires"),
    T("Épisodes récents lus dans l’app; « Direct » quand l’émission est en ondes."));
  let all = channels.filter((c) =>
    (c.cat === "podcast" || c.tags?.includes("podcast")) &&
    (prefs.lang === "all" || c.lang === prefs.lang));
  for (let l of LANG_KEYS) group(m, langName(l), all.filter((c) => c.lang === l));
  if (!all.length) m.append(el("p", T("Aucun podcast dans cette langue."), "empty"));
}

/* ---------- Journaux : droite, gauche, religion et persécution ---------- */
const paperRow = ([name, lang, country, site, rss]) => ({ name, lang, country, site, rss,
  logo: "https://www.google.com/s2/favicons?sz=128&domain=" + new URL(site).hostname });
const PAPERS = [
  // Francophones
  ["Le Figaro", "fra", "FR", "https://www.lefigaro.fr/", "https://www.lefigaro.fr/rss/figaro_actualites.xml"],
  ["Le Journal du Dimanche", "fra", "FR", "https://www.lejdd.fr/", "https://www.lejdd.fr/rss.xml"],
  ["Valeurs actuelles", "fra", "FR", "https://www.valeursactuelles.com/", "https://www.valeursactuelles.com/feed"],
  ["Europe 1", "fra", "FR", "https://www.europe1.fr/", "https://www.europe1.fr/rss.xml"],
  ["Le Point", "fra", "FR", "https://www.lepoint.fr/", "https://www.lepoint.fr/rss.xml"],
  ["Causeur", "fra", "FR", "https://www.causeur.fr/", "https://www.causeur.fr/feed"],
  ["Boulevard Voltaire", "fra", "FR", "https://www.bvoltaire.fr/", "https://www.bvoltaire.fr/feed/"],
  ["Front Populaire", "fra", "FR", "https://frontpopulaire.fr/", "https://frontpopulaire.fr/rss"],
  ["L’Incorrect", "fra", "FR", "https://lincorrect.org/", "https://lincorrect.org/feed/"],
  ["Contrepoints", "fra", "FR", "https://www.contrepoints.org/", "https://www.contrepoints.org/feed"],
  ["Epoch Times France", "fra", "FR", "https://www.epochtimes.fr/", "https://www.epochtimes.fr/feed"],
  ["CNews", "fra", "FR", "https://www.cnews.fr/", ""],
  ["Le Journal de Montréal", "fra", "CA", "https://www.journaldemontreal.com/", "https://www.journaldemontreal.com/rss.xml"],
  ["Le Journal de Québec", "fra", "CA", "https://www.journaldequebec.com/", "https://www.journaldequebec.com/rss.xml"],
  ["TVA Nouvelles", "fra", "CA", "https://www.tvanouvelles.ca/", "https://www.tvanouvelles.ca/rss.xml"],
  ["QUB", "fra", "CA", "https://www.qub.ca/", ""],
  // Anglophones
  ["Fox News", "eng", "US", "https://www.foxnews.com/", "https://moxie.foxnews.com/google-publisher/latest.xml"],
  ["New York Post", "eng", "US", "https://nypost.com/", "https://nypost.com/feed/"],
  ["Washington Examiner", "eng", "US", "https://www.washingtonexaminer.com/", "https://www.washingtonexaminer.com/feed/"],
  ["The Washington Times", "eng", "US", "https://www.washingtontimes.com/", "https://www.washingtontimes.com/rss/headlines/news/"],
  ["Wall Street Journal · Opinion", "eng", "US", "https://www.wsj.com/opinion", "https://feeds.a.dj.com/rss/RSSOpinion.xml"],
  ["National Review", "eng", "US", "https://www.nationalreview.com/", "https://www.nationalreview.com/feed/"],
  ["The Federalist", "eng", "US", "https://thefederalist.com/", "https://thefederalist.com/feed/"],
  ["The Daily Wire", "eng", "US", "https://www.dailywire.com/", "https://www.dailywire.com/feeds/rss.xml"],
  ["The Daily Caller", "eng", "US", "https://dailycaller.com/", "https://dailycaller.com/feed/"],
  ["Breitbart", "eng", "US", "https://www.breitbart.com/", "https://feeds.feedburner.com/breitbart"],
  ["Newsmax", "eng", "US", "https://www.newsmax.com/", "https://www.newsmax.com/rss/Newsfront/16/"],
  ["TheBlaze", "eng", "US", "https://www.theblaze.com/", "https://www.theblaze.com/feeds/feed.rss"],
  ["The American Conservative", "eng", "US", "https://www.theamericanconservative.com/", "https://www.theamericanconservative.com/feed/"],
  ["The Epoch Times", "eng", "US", "https://www.theepochtimes.com/", ""],
  ["National Post", "eng", "CA", "https://nationalpost.com/", "https://nationalpost.com/feed"],
  ["Toronto Sun", "eng", "CA", "https://torontosun.com/", "https://torontosun.com/feed"],
  ["Western Standard", "eng", "CA", "https://www.westernstandard.news/", "https://www.westernstandard.news/feed"],
  ["True North", "eng", "CA", "https://tnc.news/", "https://tnc.news/feed/"],
  ["The Post Millennial", "eng", "CA", "https://thepostmillennial.com/", "https://thepostmillennial.com/feed"],
  ["Rebel News", "eng", "CA", "https://www.rebelnews.com/", ""],
  ["The Telegraph", "eng", "GB", "https://www.telegraph.co.uk/", "https://www.telegraph.co.uk/rss.xml"],
  ["Daily Mail", "eng", "GB", "https://www.dailymail.co.uk/", "https://www.dailymail.co.uk/news/index.rss"],
  ["The Spectator", "eng", "GB", "https://www.spectator.co.uk/", "https://www.spectator.co.uk/feed"],
  ["GB News", "eng", "GB", "https://www.gbnews.com/", ""],
  // Hispanophones
  ["El Mundo", "spa", "ES", "https://www.elmundo.es/", "https://e00-elmundo.uecdn.es/elmundo/rss/portada.xml"],
  ["ABC", "spa", "ES", "https://www.abc.es/", "https://www.abc.es/rss/2.0/portada/"],
  ["La Razón", "spa", "ES", "https://www.larazon.es/", "https://www.larazon.es/rss/portada.xml"],
  ["El Debate", "spa", "ES", "https://www.eldebate.com/", "https://www.eldebate.com/rss/home.xml"],
  ["Libertad Digital", "spa", "ES", "https://www.libertaddigital.com/", "https://feeds2.feedburner.com/libertaddigital/portada"],
  ["OKDiario", "spa", "ES", "https://okdiario.com/", "https://okdiario.com/feed"],
  ["The Objective", "spa", "ES", "https://theobjective.com/", "https://theobjective.com/feed/"],
  ["El Español", "spa", "ES", "https://www.elespanol.com/", "https://www.elespanol.com/rss/"],
  ["PanAm Post", "spa", "US", "https://panampost.com/", "https://panampost.com/feed/"],
].map(paperRow);
// Journaux de gauche (même présentation que les journaux de droite).
const PAPERS_LEFT = [
  // Francophones
  ["Le Monde", "fra", "FR", "https://www.lemonde.fr/", "https://www.lemonde.fr/rss/une.xml"],
  ["Libération", "fra", "FR", "https://www.liberation.fr/", "https://www.liberation.fr/arc/outboundfeeds/rss-all/?outputType=xml"],
  ["L’Humanité", "fra", "FR", "https://www.humanite.fr/", "https://www.humanite.fr/feed"],
  ["L’Obs", "fra", "FR", "https://www.nouvelobs.com/", "https://www.nouvelobs.com/a-la-une/rss.xml"],
  ["Mediapart", "fra", "FR", "https://www.mediapart.fr/", "https://www.mediapart.fr/articles/feed"],
  ["Marianne", "fra", "FR", "https://www.marianne.net/", "https://www.marianne.net/rss.xml"],
  ["Le Monde diplomatique", "fra", "FR", "https://www.monde-diplomatique.fr/", "https://www.monde-diplomatique.fr/rss/"],
  ["Reporterre", "fra", "FR", "https://reporterre.net/", "https://reporterre.net/spip.php?page=backend"],
  ["Politis", "fra", "FR", "https://www.politis.fr/", ""],
  ["Blast", "fra", "FR", "https://www.blast-info.fr/", ""],
  ["Le Devoir", "fra", "CA", "https://www.ledevoir.com/", "https://www.ledevoir.com/rss/manchettes.xml"],
  ["La Presse", "fra", "CA", "https://www.lapresse.ca/", "https://www.lapresse.ca/actualites/rss"],
  ["Pivot", "fra", "CA", "https://pivot.quebec/", "https://pivot.quebec/feed/"],
  // Anglophones
  ["The New York Times", "eng", "US", "https://www.nytimes.com/", "https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml"],
  ["The Washington Post", "eng", "US", "https://www.washingtonpost.com/", "https://feeds.washingtonpost.com/rss/national"],
  ["The Atlantic", "eng", "US", "https://www.theatlantic.com/", "https://www.theatlantic.com/feed/all/"],
  ["The New Yorker", "eng", "US", "https://www.newyorker.com/", "https://www.newyorker.com/feed/everything"],
  ["The Nation", "eng", "US", "https://www.thenation.com/", "https://www.thenation.com/feed/?post_type=article"],
  ["Mother Jones", "eng", "US", "https://www.motherjones.com/", "https://www.motherjones.com/feed/"],
  ["Vox", "eng", "US", "https://www.vox.com/", "https://www.vox.com/rss/index.xml"],
  ["HuffPost", "eng", "US", "https://www.huffpost.com/", "https://www.huffpost.com/section/front-page/feed"],
  ["Slate", "eng", "US", "https://slate.com/", "https://slate.com/feeds/all.rss"],
  ["Salon", "eng", "US", "https://www.salon.com/", "https://www.salon.com/feed/"],
  ["The Intercept", "eng", "US", "https://theintercept.com/", "https://theintercept.com/feed/?lang=en"],
  ["Jacobin", "eng", "US", "https://jacobin.com/", "https://jacobin.com/feed/"],
  ["Democracy Now!", "eng", "US", "https://www.democracynow.org/", "https://www.democracynow.org/democracynow.rss"],
  ["MSNBC", "eng", "US", "https://www.msnbc.com/", ""],
  ["Toronto Star", "eng", "CA", "https://www.thestar.com/", ""],
  ["The Tyee", "eng", "CA", "https://thetyee.ca/", "https://thetyee.ca/rss2.xml"],
  ["Canada’s National Observer", "eng", "CA", "https://www.nationalobserver.com/", "https://www.nationalobserver.com/front/rss"],
  ["The Guardian", "eng", "GB", "https://www.theguardian.com/", "https://www.theguardian.com/international/rss"],
  ["The Independent", "eng", "GB", "https://www.independent.co.uk/", "https://www.independent.co.uk/news/rss"],
  ["Daily Mirror", "eng", "GB", "https://www.mirror.co.uk/", "https://www.mirror.co.uk/news/?service=rss"],
  ["New Statesman", "eng", "GB", "https://www.newstatesman.com/", "https://www.newstatesman.com/feed"],
  // Hispanophones
  ["El País", "spa", "ES", "https://elpais.com/", "https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada"],
  ["elDiario.es", "spa", "ES", "https://www.eldiario.es/", "https://www.eldiario.es/rss/"],
  ["Público", "spa", "ES", "https://www.publico.es/", "https://www.publico.es/rss/"],
  ["infoLibre", "spa", "ES", "https://www.infolibre.es/", "https://www.infolibre.es/rss/"],
  ["El Salto", "spa", "ES", "https://www.elsaltodiario.com/", "https://www.elsaltodiario.com/general/feed"],
  ["La Jornada", "spa", "MX", "https://www.jornada.com.mx/", "https://www.jornada.com.mx/rss/edicion.xml"],
  ["Página/12", "spa", "AR", "https://www.pagina12.com.ar/", "https://www.pagina12.com.ar/rss/portada"],
].map(paperRow);
// Religion et persécution : organisations et médias qui documentent la persécution des chrétiens.
const PAPERS_PERSECUTION = [
  // Francophones
  ["Portes Ouvertes France", "fra", "FR", "https://www.portesouvertes.fr/", ""],
  ["Aide à l’Église en Détresse (AED)", "fra", "FR", "https://www.aed-france.org/", "https://www.aed-france.org/feed/"],
  ["L’Œuvre d’Orient", "fra", "FR", "https://oeuvre-orient.fr/", "https://oeuvre-orient.fr/feed/"],
  ["SOS Chrétiens d’Orient", "fra", "FR", "https://soschretiensdorient.fr/", "https://soschretiensdorient.fr/feed/"],
  ["Info Chrétienne", "fra", "FR", "https://www.infochretienne.com/", "https://www.infochretienne.com/feed/"],
  ["Aleteia", "fra", "FR", "https://fr.aleteia.org/", "https://fr.aleteia.org/feed/"],
  ["Zenit", "fra", "IT", "https://fr.zenit.org/", "https://fr.zenit.org/feed/"],
  ["Portes Ouvertes Canada", "fra", "CA", "https://www.portesouvertes.ca/", ""],
  ["La Voix des Martyrs Canada", "fra", "CA", "https://www.lavoixdesmartyrs.ca/", ""],
  // Anglophones
  ["International Christian Concern", "eng", "US", "https://www.persecution.org/", "https://www.persecution.org/feed/"],
  ["Morning Star News", "eng", "US", "https://morningstarnews.org/", "https://morningstarnews.org/feed/"],
  ["Open Doors US · World Watch List", "eng", "US", "https://www.opendoorsus.org/", ""],
  ["The Voice of the Martyrs", "eng", "US", "https://www.persecution.com/", ""],
  ["ChinaAid", "eng", "US", "https://chinaaid.org/", "https://chinaaid.org/feed/"],
  ["Voice of the Martyrs Canada", "eng", "CA", "https://www.vomcanada.com/", ""],
  ["Release International", "eng", "GB", "https://releaseinternational.org/", "https://releaseinternational.org/feed/"],
  ["Christian Solidarity Worldwide", "eng", "GB", "https://www.csw.org.uk/", ""],
  ["Barnabas Aid", "eng", "GB", "https://www.barnabasaid.org/", ""],
  ["Open Doors UK", "eng", "GB", "https://www.opendoorsuk.org/", ""],
  ["Aid to the Church in Need", "eng", "INT", "https://acninternational.org/", "https://acninternational.org/feed/"],
  // Hispanophones
  ["Puertas Abiertas", "spa", "ES", "https://www.puertasabiertas.org/", ""],
  ["Ayuda a la Iglesia Necesitada", "spa", "ES", "https://www.ayudaalaiglesianecesitada.org/", "https://www.ayudaalaiglesianecesitada.org/feed/"],
  ["Aleteia Español", "spa", "ES", "https://es.aleteia.org/", "https://es.aleteia.org/feed/"],
  ["Zenit Español", "spa", "IT", "https://es.zenit.org/", "https://es.zenit.org/feed/"],
].map(paperRow);
// Les trois rubriques du menu qui affichent des titres de journaux.
const PRESS = {
  papers: {
    list: PAPERS,
    title: "📰 Journaux de droite · francophones, anglophones et hispanophones",
    text: "Les derniers titres s’affichent dans l’app, avec un mode lecture. L’article complet reste sur le site du journal (abonnement parfois requis).",
  },
  left: {
    list: PAPERS_LEFT,
    title: "🗞️ Journaux de gauche · francophones, anglophones et hispanophones",
    text: "Les derniers titres s’affichent dans l’app, avec un mode lecture. L’article complet reste sur le site du journal (abonnement parfois requis).",
  },
  persecution: {
    list: PAPERS_PERSECUTION,
    title: "✝️ Religion et persécution · les chrétiens persécutés dans le monde",
    text: "Nouvelles des organisations qui documentent la persécution des chrétiens et viennent en aide aux Églises persécutées, en français, en anglais et en espagnol. « ↗ Site » ouvre l’organisation (rapports, Index mondial, prière).",
  },
};
const ALL_PAPERS = Object.values(PRESS).flatMap((x) => x.list);
const isPress = (t) => Object.hasOwn(PRESS, t);
// État des flux de journaux : {ok: date} ou {down: date} (hors service temporairement).
let pressState = load("press", {});
const paperDown = (p) => !!(p.rss && pressState[p.rss]?.down);
const countryNames = { FR: "France", CA: "Canada", US: "États-Unis", GB: "Royaume-Uni", ES: "Espagne",
  IT: "Italie (Rome)", MX: "Mexique", AR: "Argentine", INT: "International" };
let paper = null, // journal ouvert
  feeds = {}; // titres chargés, par journal
function stripHtml(h) {
  return new DOMParser().parseFromString(String(h || ""), "text/html").body.textContent.replace(/\s+/g, " ").trim();
}
function parseFeed(xml) {
  let d = new DOMParser().parseFromString(xml, "text/xml");
  if (d.querySelector("parsererror")) throw Error("xml");
  let items = [...d.querySelectorAll("item, entry")].slice(0, 40);
  if (!items.length) throw Error("vide");
  return items.map((i) => {
    let get = (n) => i.getElementsByTagName(n)[0];
    let linkEl = get("link"),
      href = linkEl?.getAttribute("href") || linkEl?.textContent || "",
      img = get("media:content")?.getAttribute("url") || get("media:thumbnail")?.getAttribute("url") ||
        [...i.getElementsByTagName("enclosure")].find((e) => /image/.test(e.getAttribute("type") || "image"))?.getAttribute("url") || "";
    return {
      title: stripHtml(get("title")?.textContent),
      link: safe(href.trim()),
      date: Date.parse(get("pubDate")?.textContent || get("published")?.textContent || get("updated")?.textContent || get("dc:date")?.textContent || "") || 0,
      text: stripHtml(get("description")?.textContent || get("summary")?.textContent || get("content")?.textContent).slice(0, 320),
      img: safe(img),
    };
  }).filter((x) => x.title && x.link);
}
async function fetchFeed(p) {
  let items = null;
  try {
    items = parseFeed(await fetchVia(p.rss, "text", 20000));
  } catch {
    if (prefs.publicRelay)
      try {
        let j = await (await fetch("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(p.rss), { signal: timeout(20000) })).json();
        if (j.status === "ok")
          items = (j.items || []).map((x) => ({
            title: stripHtml(x.title),
            link: safe(x.link || ""),
            date: Date.parse(x.pubDate) || 0,
            text: stripHtml(x.description).slice(0, 320),
            img: safe(x.thumbnail || x.enclosure?.link || ""),
          })).filter((x) => x.title && x.link);
      } catch {}
  }
  let ok = !!items?.length;
  feeds[p.name] = ok ? { items, date: Date.now() } : { error: true };
  pressState[p.rss] = ok ? { ok: Date.now() } : { down: Date.now() };
  save("press", pressState);
  return ok;
}
async function loadFeed(p) {
  feeds[p.name] = { loading: true };
  if (paper === p) render();
  await fetchFeed(p);
  if (isPress(tab) && (paper === p || !paper)) render();
}
function renderPapers(m) {
  let set = PRESS[tab];
  if (paper && !set.list.includes(paper)) paper = null;
  if (paper) return renderPaper(m);
  intro(m, T(set.title), T(set.text));
  let list = set.list.filter((p) => prefs.lang === "all" || p.lang === prefs.lang);
  for (let l of LANG_KEYS) {
    let byLang = list.filter((p) => p.lang === l);
    for (let ctry of [...new Set(byLang.map((p) => p.country))]) {
      let arr = byLang.filter((p) => p.country === ctry);
      let head = el("div", null, "section-head");
      head.append(el("h2", langName(l) + " · " + T(countryNames[ctry] || ctry)));
      let g = el("div", null, "grid papers");
      for (let p of [...arr].sort((a, b) => paperDown(a) - paperDown(b))) {
        let t = el("article", null, paperDown(p) ? "tile down" : "tile"),
          b = btn("", () => {
            if (!p.rss) return window.open(p.site, "_blank", "noopener");
            paper = p;
            if (!feeds[p.name]?.items || Date.now() - feeds[p.name].date > 15 * 60e3) loadFeed(p);
            render();
            scrollTo(0, 0);
          });
        b.className = "play";
        b.append(logoBox({ name: p.name, logo: p.logo }), el("span", p.name, "name"),
          el("span", null, "meta"));
        if (paperDown(p)) {
          b.firstChild.append(el("span", T("Hors service"), "offtag"));
          b.lastChild.append(el("span", T("Hors service temporairement"), "badge off"));
        } else b.lastChild.append(el("span", p.rss ? T("▶ Titres") : T("↗ Site"), p.rss ? "badge live" : "badge"));
        t.append(b);
        g.append(t);
      }
      m.append(head, g);
    }
  }
}
function renderPaper(m) {
  let p = paper,
    f = feeds[p.name] || { loading: true },
    bar = el("div", null, "paperbar");
  bar.append(btn("‹ " + T(tab === "persecution" ? "Retour" : "Journaux"), () => { paper = null; render(); }),
    el("strong", p.name),
    btn("↻", () => loadFeed(p)),
    link(T("Site ↗"), p.site, "extlink"));
  m.append(bar);
  if (f.loading) return m.append(el("p", T("Chargement des titres…"), "empty"));
  if (f.error) {
    let e = el("div", null, "empty");
    e.append(el("p", T("Les titres de ce journal ne peuvent pas être chargés ici pour le moment.")),
      link(T("Ouvrir le site du journal ↗"), p.site, "extlink"));
    return m.append(e);
  }
  let list = el("div", null, "news");
  for (let it of f.items) {
    let a = btn("", () => readArticle(it, p));
    a.className = "newsitem";
    let txt = el("span", null, "newstxt");
    txt.append(el("strong", it.title));
    if (it.text) txt.append(el("span", it.text, "newssum"));
    if (it.date) txt.append(el("small", new Date(it.date).toLocaleString(prefs.ui, { dateStyle: "medium", timeStyle: "short" })));
    a.append(txt);
    if (it.img) {
      let im = el("img");
      im.src = it.img;
      im.loading = "lazy";
      im.alt = "";
      im.onerror = () => im.remove();
      a.append(im);
    }
    list.append(a);
  }
  m.append(list);
}
// Mode lecture : texte de l'article extrait de la page (seulement le texte, sans scripts).
async function readArticle(it, p) {
  let box = $("reader"), body = el("div", null, "rbody");
  box.replaceChildren();
  let top = el("div", null, "rtop");
  top.append(btn("✕", () => (box.hidden = true)), el("span", p.name), link(T("Lire sur le site ↗"), it.link, "extlink"));
  body.append(el("h1", it.title));
  if (it.date) body.append(el("p", new Date(it.date).toLocaleString(prefs.ui, { dateStyle: "full", timeStyle: "short" }), "muted"));
  if (it.img) {
    let im = el("img");
    im.src = it.img;
    im.alt = "";
    im.onerror = () => im.remove();
    body.append(im);
  }
  let status = el("p", T("Chargement de l’article…"), "muted");
  body.append(status);
  box.append(top, body);
  box.hidden = false;
  box.scrollTop = 0;
  try {
    let doc = new DOMParser().parseFromString(await fetchVia(it.link, "text", 20000), "text/html");
    doc.querySelectorAll("script,style,noscript,aside,nav,footer,header,form,button,figcaption,[aria-hidden=true]").forEach((e) => e.remove());
    let root = doc.querySelector("[itemprop=articleBody]") || doc.querySelector("article") || doc.querySelector("main") || doc.body,
      seen = new Set(),
      ps = [...root.querySelectorAll("p, h2, h3, blockquote")]
        .map((x) => [x.tagName, x.textContent.replace(/\s+/g, " ").trim()])
        .filter(([tg, t]) => (tg === "P" || tg === "BLOCKQUOTE" ? t.length > 50 : t.length > 3 && t.length < 160) && !seen.has(t) && seen.add(t));
    if (ps.filter(([tg]) => tg === "P").length < 2) throw Error();
    status.remove();
    for (let [tg, t] of ps.slice(0, 120)) body.append(el(tg === "P" ? "p" : tg === "BLOCKQUOTE" ? "blockquote" : "h3", t));
    body.append(el("p", T("Texte extrait automatiquement; mise en page, images et contenu réservé aux abonnés sur le site."), "muted"));
  } catch {
    status.textContent = it.text || "";
    body.append(el("p", T("Le texte complet n’est pas accessible dans l’app pour cet article (site protégé ou réservé aux abonnés)."), "muted"),
      link(T("Lire l’article sur le site ↗"), it.link, "bigopen"));
  }
}

/* ---------- Listes M3U (iptv-org) ---------- */
function parseM3U(text, lang = "und", origin = "custom") {
  let out = [],
    meta = null;
  for (let line of text.split(/\r?\n/)) {
    line = line.trim();
    if (line.startsWith("#EXTINF:")) {
      let attrs = {};
      for (let m of line.matchAll(/([\w-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
      let raw = line.slice(line.lastIndexOf(",") + 1).trim(),
        name = raw
          .replace(/\s*\[[^\]]*\]/g, "")
          .replace(/\s*\((\d{3,4}[pi]|SD|HD|FHD|UHD|4K)\)/gi, "")
          .trim();
      meta = {
        name,
        lang,
        geo: /geo-blocked/i.test(raw),
        country: (
          (attrs["tvg-country"] || "").split(";")[0] ||
          /\.([a-z]{2})(?:@|$)/i.exec(attrs["tvg-id"] || "")?.[1] ||
          ""
        ).toUpperCase(),
        cat:
          String(attrs["group-title"] || "")
            .toLowerCase()
            .split(";")
            .map((x) => x.trim())
            .find((k) => k in cats) || "general",
        logo: safe(attrs["tvg-logo"]),
        tvg: attrs["tvg-id"],
        origin,
      };
    } else if (meta && line && !line.startsWith("#")) {
      let url = safe(line);
      if (url && meta.name)
        out.push({ ...meta, sources: [{ type: "hls", url }] });
      meta = null;
    }
  }
  return out;
}
async function refresh() {
  notify(T("Chargement des listes publiques…"));
  let result = await Promise.allSettled(
    IPTV_LANGS.map(async (l) => {
      let r = await fetch(
        "https://iptv-org.github.io/iptv/languages/" + l + ".m3u",
        { signal: timeout(20000) },
      );
      if (!r.ok) throw Error(r.status);
      return [
        l,
        parseM3U(await r.text(), l, "iptv").filter((c) =>
          [
            "news",
            "business",
            "weather",
            "sports",
            "movies",
            "kids",
            "religious",
            "legislative",
          ].includes(c.cat),
        ),
      ];
    }),
  );
  let ok = result.filter((x) => x.status === "fulfilled");
  for (let x of ok) {
    let [l, a] = x.value;
    remote = remote.filter((c) => c.lang !== l).concat(a);
  }
  remote = remote.filter((c) => LANG_KEYS.includes(c.lang));
  save("remote", remote);
  merge();
  render();
  notify(
    Tf("{ok}/{all} listes actualisées · {n} entrées; disponibilité et droits à vérifier", {
      ok: ok.length,
      all: IPTV_LANGS.length,
      n: remote.length,
    }),
  );
}

/* ---------- Lecteur ---------- */
function mark(c, state) {
  if (c.cat === "road") return;
  checks[c.id] = { state, date: Date.now() };
  save("checks", checks);
}
// Suivi par source : deux échecs (ou une erreur YouTube définitive) = source en panne.
function markSrc(url, ok, definitive = false) {
  if (ok) srcChecks[url] = { ok: Date.now() };
  else srcChecks[url] = { fail: definitive ? 2 : (srcChecks[url]?.fail || 0) + 1, date: Date.now() };
  save("src", srcChecks);
}
function stop() {
  token++;
  clearInterval(imgTimer);
  if (hls) {
    hls.destroy();
    hls = null;
  }
  $("screen").replaceChildren();
}
let gestureAt = 0; // moment du dernier toucher : iOS n'autorise l'ouverture d'un onglet que juste après
function play(c) {
  gestureAt = Date.now();
  current = c;
  if (c.cat !== "road") {
    history = [
      { id: c.id, date: Date.now() },
      ...history.filter((x) => x.id !== c.id),
    ].slice(0, 100);
    save("history", history);
  }
  $("player").hidden = false;
  $("playing").textContent = title(c);
  $("star").hidden = c.cat === "road";
  $("star").textContent = fav.includes(c.id) ? "★" : "☆";
  let rank = { pluto: 0, youtube: 0, hls: 1, iframe: 1, img: 2, web: 3 },
    ordered = [...c.sources];
  if (prefs.auto) ordered.sort((a, b) => rank[a.type] - rank[b.type]);
  ordered.sort((a, b) => broken(a.url) - broken(b.url));
  current = { ...c, sources: ordered };
  sourceIndex = 0;
  openSource(0);
}
// Ouverture externe : directe si on est encore dans le geste de l'utilisateur, sinon bouton bien visible.
function openExternal(url, why) {
  let status = $("playerstatus"),
    a = link(T("Ouvrir à l’extérieur ↗"), url, "bigopen");
  $("screen").replaceChildren(a);
  status.textContent = why || T("Lecture intégrée impossible : ouverture externe.");
  if (Date.now() - gestureAt < 1500 && window.open(url, "_blank", "noopener")) {
    status.textContent = (why || "") + " " + T("Ouverture dans un nouvel onglet ou l’app.");
  }
}
let ytReady = null;
function ensureYT() {
  if (window.YT?.Player) return Promise.resolve();
  if (ytReady) return ytReady;
  ytReady = new Promise((res, rej) => {
    let prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      res();
    };
    let s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => {
      ytReady = null;
      rej();
    };
    document.head.append(s);
  });
  return ytReady;
}
function playVideo(url, c, t, fail, okText) {
  let status = $("playerstatus"),
    v = el("video"),
    blocked = false;
  v.controls = true;
  v.playsInline = true;
  v.autoplay = true;
  v.setAttribute("playsinline", "");
  v.setAttribute("webkit-playsinline", "");
  v.setAttribute("x-webkit-airplay", "allow");
  $("screen").replaceChildren(v);
  v.onplaying = () => {
    if (t === token) {
      mark(c, "ok");
      status.textContent = okText || T("En lecture");
    }
  };
  v.onerror = fail;
  const go = () => {
    let p = v.play();
    if (p)
      p.catch((e) => {
        if (t === token && e.name === "NotAllowedError") {
          blocked = true;
          status.textContent = T("Appuyez sur ▶ pour lancer la lecture");
        }
      });
  };
  if (v.canPlayType("application/vnd.apple.mpegurl")) {
    v.src = url;
    go();
  } else if (window.Hls?.isSupported()) {
    hls = new Hls();
    hls.on(Hls.Events.ERROR, (_, d) => {
      if (d.fatal) fail();
    });
    hls.on(Hls.Events.MANIFEST_PARSED, go);
    hls.loadSource(url);
    hls.attachMedia(v);
  } else return fail();
  setTimeout(() => {
    if (t === token && !blocked && v.readyState < 2) fail();
  }, 20000);
  updateAirplay();
}
// Image de caméra rafraîchie automatiquement (caméras d'autoroute).
function playImage(url, c, t, fail) {
  let im = el("img", null, "camimg"),
    status = $("playerstatus"),
    loaded = false;
  im.alt = c.name;
  const bust = () => url + (url.includes("?") ? "&" : "?") + "_t=" + Date.now();
  im.onload = () => {
    if (t !== token) return;
    loaded = true;
    status.textContent = Tf("Image en direct · actualisée à {h}", {
      h: new Date().toLocaleTimeString(prefs.ui, { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
    });
  };
  im.onerror = () => {
    if (t === token && !loaded) fail();
  };
  im.src = bust();
  $("screen").replaceChildren(im);
  imgTimer = setInterval(() => {
    if (t === token) im.src = bust();
  }, 15000);
}
function openSource(i, retried = false) {
  stop();
  sourceIndex = i;
  let c = current,
    s = c.sources[i],
    t = token;
  if (!s) return;
  let ext = s.external || s.url;
  $("external").href = ext;
  $("sources").replaceChildren(
    ...c.sources.map((x, j) =>
      btn(x.label ? tLabel(x.label) : x.type.toUpperCase() + " " + (j + 1), () => {
        gestureAt = Date.now();
        openSource(j);
      }, i === j),
    ),
    btn(T("Réessayer"), () => {
      gestureAt = Date.now();
      openSource(i);
    }),
  );
  let status = $("playerstatus");
  status.textContent = T("Chargement…");
  function fail(definitive = false) {
    if (t !== token) return;
    if (s.type === "pluto" && !retried) {
      // Jeton expiré ou refusé : on en redemande un, une seule fois.
      plutoSession = null;
      return openSource(i, true);
    }
    mark(c, "fail");
    // Le « Direct » d'une chaîne hors antenne n'est pas une panne.
    if ((s.type === "youtube" && !/live_stream/.test(s.url)) || s.type === "hls") markSrc(s.url, false, definitive);
    if (prefs.auto && i + 1 < c.sources.length) return openSource(i + 1);
    stop();
    openExternal(ext, T("Lecture intégrée impossible."));
  }
  if (s.type === "web") {
    openExternal(s.url, T("Ce diffuseur ne permet pas la lecture dans l’app."));
    return;
  }
  if (s.type === "img") return playImage(s.url, c, t, fail);
  if (s.type === "iframe") {
    let f = el("iframe");
    f.src = s.url;
    f.title = c.name;
    f.referrerPolicy = "no-referrer-when-downgrade";
    f.allow = "autoplay; fullscreen";
    $("screen").append(f);
    status.textContent = T("Vidéo du ministère des Transports. Si l’écran reste vide, touchez « Ouvrir ↗ ».");
    return;
  }
  if (s.type === "pluto") {
    let start = (sess) => {
      if (t !== token) return;
      playVideo(
        plutoStreamUrl(s.id, sess),
        c,
        t,
        fail,
        T("En direct sur Pluto TV (publicités incluses)"),
      );
    };
    if (plutoSessionValid()) return start(plutoSession);
    status.textContent = T("Connexion à Pluto TV…");
    getPlutoSession(retried).then(start, () => {
      if (t !== token) return;
      mark(c, "fail");
      openExternal(ext, T("Pluto TV refuse la lecture intégrée ici."));
    });
    return;
  }
  if (s.type === "youtube") {
    let f = el("iframe"),
      u = new URL(s.url);
    u.searchParams.set("enablejsapi", "1");
    u.searchParams.set("playsinline", "1");
    u.searchParams.set("autoplay", "1");
    u.searchParams.set("rel", "0");
    u.searchParams.set("origin", location.origin);
    f.src = u.href;
    f.allow =
      "autoplay; encrypted-media; picture-in-picture; fullscreen; web-share";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.title = c.name;
    $("screen").append(f);
    status.textContent =
      s.label === "Direct"
        ? T("Direct YouTube. Hors direct ? Touchez « Vidéos récentes ».")
        : c.cat === "cams"
          ? T("Caméra en direct. Si elle est hors ligne, touchez un autre flux.")
          : T("Vidéos YouTube de la chaîne.");
    ensureYT()
      .then(() => {
        if (t !== token) return;
        new YT.Player(f, {
          events: {
            onStateChange: (e) => {
              if (t === token && e.data === 1) {
                mark(c, "ok");
                markSrc(s.url, true);
                status.textContent = T("En lecture");
              }
            },
            // 2, 5, 100, 101, 150, 153 : vidéo absente, hors direct ou intégration interdite
            onError: (e) => fail([100, 101, 150].includes(e.data)),
          },
        });
      })
      .catch(() => {});
    updateAirplay();
    return;
  }
  playVideo(s.url, c, t, fail);
}
function fullscreen() {
  let v = $("screen").querySelector("video"),
    target = v || $("screen");
  if (target.requestFullscreen && document.fullscreenEnabled)
    return target.requestFullscreen().catch(() => {});
  if (target.webkitRequestFullscreen) return target.webkitRequestFullscreen();
  if (v?.webkitEnterFullscreen) return v.webkitEnterFullscreen(); // iPhone
  $("player").classList.add("big");
  notify(T("Plein écran : touchez ⛶ dans le lecteur YouTube, ou tournez l’iPhone à l’horizontale."));
}
function updateAirplay() {
  $("airplay").hidden = !window.WebKitPlaybackTargetAvailabilityEvent;
}
function airplay() {
  let v = $("screen").querySelector("video");
  if (v?.webkitShowPlaybackTargetPicker) return v.webkitShowPlaybackTargetPicker();
  notify(T("YouTube : passez en plein écran puis touchez l’icône AirPlay, ou utilisez Recopie de l’écran (Centre de contrôle)."));
}
$("close").onclick = () => {
  stop();
  current = null;
  $("player").hidden = true;
  $("player").classList.remove("big");
  render();
};
$("expand").onclick = () => $("player").classList.toggle("big");
$("fs").onclick = fullscreen;
$("airplay").onclick = airplay;
updateAirplay();
$("star").onclick = () => current && toggle(current.id);
$("help").onclick = () => tour(0);
$("update").onclick = () => {
  if (verifying) {
    verifying.stop = true;
    return notify(T("Arrêt de la mise à jour…"));
  }
  verifyAll(tab === "options" ? $("main").querySelector(".updateout") : null);
};
updateButton();
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!$("tour").hidden) return closeTour();
  if (!$("reader").hidden) return ($("reader").hidden = true);
  if (current) {
    if ($("player").classList.contains("big"))
      $("player").classList.remove("big");
    else $("close").click();
  }
});
document.querySelectorAll("nav button").forEach(
  (b) =>
    (b.onclick = () => {
      if (b.dataset.tab === "home") category = "";
      go(b.dataset.tab);
    }),
);

/* ---------- Vérification des chaînes sur l'appareil ----------
   Chaque source YouTube est chargée dans un petit lecteur caché. Une erreur YouTube
   définitive (vidéo supprimée, chaîne inexistante, intégration interdite) retire la source;
   une chaîne sans source restante est retirée de l'app. Le « Direct » ne fait qu'indiquer
   si la chaîne est en ondes maintenant. */
function probe(url) {
  return new Promise((res) => {
    let box = el("div"),
      f = el("iframe"),
      u = new URL(url),
      player,
      tm;
    u.searchParams.set("enablejsapi", "1");
    u.searchParams.set("mute", "1");
    u.searchParams.set("autoplay", "0");
    u.searchParams.set("playsinline", "1");
    u.searchParams.set("origin", location.origin);
    f.src = u.href;
    f.width = 240;
    f.height = 135;
    f.allow = "autoplay; encrypted-media";
    box.append(f);
    $("probe").append(box);
    let done = (v) => {
      if (done.x) return;
      done.x = true;
      clearTimeout(tm);
      try {
        player?.destroy();
      } catch {}
      box.remove();
      res(v);
    };
    tm = setTimeout(() => done("unknown"), 15000);
    player = new YT.Player(f, {
      events: {
        onReady: () =>
          setTimeout(() => {
            let ok = false;
            try {
              ok = !!(player.getVideoData?.()?.video_id || player.getPlaylist?.()?.length);
            } catch {}
            done(ok ? "ok" : "unknown");
          }, 4000),
        onError: (e) => done([100, 101, 150, 153].includes(e.data) ? "fail" : "unknown"),
      },
    });
  });
}
// Flux HLS : on lit la liste de lecture. Une erreur HTTP = hors service; un blocage réseau
// (CORS, hors ligne) ne dit rien de l'état du flux et ne change rien.
async function probeHls(url) {
  try {
    let r = await fetch(url, { signal: timeout(10000), cache: "no-store" });
    if (!r.ok) return "fail";
    return /#EXTM3U/.test(await r.text()) ? "ok" : "fail";
  } catch {
    return "unknown";
  }
}
// Bouton « Mise à jour » : vérifie les chaînes YouTube, les flux vidéo et les journaux.
// Ce qui ne répond pas est affiché « Hors service temporairement » (logo grisé), et
// redevient normal dès qu'une mise à jour le retrouve en service.
function updateButton() {
  let b = $("update");
  if (!b) return;
  b.classList.toggle("busy", !!verifying);
  b.dataset.pct = verifying ? Math.round((verifying.n / Math.max(verifying.total, 1)) * 100) + "%" : "";
  let label = verifying ? T("Arrêter la mise à jour") : T("Mise à jour : vérifier les chaînes et les journaux");
  b.setAttribute("aria-label", label);
  b.title = label;
}
async function verifyAll(out) {
  if (verifying) return;
  if (!navigator.onLine) return notify(T("Pas de connexion Internet : mise à jour impossible."));
  verifying = { n: 0, total: 0, fail: 0, live: 0, stop: false };
  updateButton();
  notify(T("Mise à jour en cours… touchez ⟳ pour arrêter."));
  let ytOk = true;
  try {
    await ensureYT();
  } catch {
    ytOk = false;
  }
  // On vérifie le catalogue complet, y compris les sources déjà masquées.
  let saveHide = prefs.hideBroken;
  prefs.hideBroken = false;
  merge();
  prefs.hideBroken = saveHide;
  // Listes iptv-org (des milliers de flux) : seulement les favoris et les chaînes déjà regardées.
  let remoteUrls = new Set(remote.flatMap((c) => c.sources.map((s) => s.url))),
    mine = new Set([...fav, ...history.map((h) => h.id)]),
    seen = new Set(),
    yt = [],
    net = [];
  for (let c of channels)
    for (let s of c.sources) {
      if (seen.has(s.url)) continue;
      if (s.type === "youtube" && ytOk) yt.push({ c, s });
      else if (s.type === "hls" && (!remoteUrls.has(s.url) || mine.has(c.id))) net.push({ c, s });
      else continue;
      seen.add(s.url);
    }
  for (let p of ALL_PAPERS) if (p.rss && !seen.has(p.rss)) (seen.add(p.rss), net.push({ p }));
  verifying.total = yt.length + net.length;
  let before = { src: JSON.stringify(srcChecks), press: JSON.stringify(pressState) },
    answered = 0;
  const show = () => {
    let t = Tf("Mise à jour : {n}/{total} · {fail} hors service · {live} en direct", verifying);
    if (out?.isConnected) out.textContent = t;
    updateButton();
  };
  show();
  async function ytWorker() {
    while (yt.length && !verifying.stop) {
      let { c, s } = yt.shift(),
        r = await probe(s.url);
      if (/live_stream/.test(s.url)) {
        if (r === "ok") {
          liveNow[c.id] = Date.now();
          verifying.live++;
        } else delete liveNow[c.id];
      } else if (r === "ok") markSrc(s.url, true);
      else if (r === "fail") {
        markSrc(s.url, false, true);
        verifying.fail++;
      }
      if (r === "ok") answered++;
      verifying.n++;
      show();
    }
  }
  async function netWorker() {
    while (net.length && !verifying.stop) {
      let { c, s, p } = net.shift();
      if (p) {
        if (await fetchFeed(p)) answered++;
        else verifying.fail++;
      } else {
        let r = await probeHls(s.url);
        if (r === "ok") (answered++, markSrc(s.url, true));
        else if (r === "fail") {
          markSrc(s.url, false, true);
          verifying.fail++;
        }
      }
      verifying.n++;
      show();
    }
  }
  await Promise.all([ytWorker(), ytWorker(), ytWorker(), netWorker(), netWorker(), netWorker(), netWorker()]);
  save("liveNow", liveNow);
  let v = verifying;
  verifying = null;
  // Rien n'a répondu : c'est la connexion qui est en cause, pas les chaînes. On ne garde rien.
  if (!answered && v.n >= 5) {
    srcChecks = JSON.parse(before.src);
    pressState = JSON.parse(before.press);
    save("src", srcChecks);
    save("press", pressState);
    merge();
    render();
    updateButton();
    return notify(T("Aucune réponse : la connexion semble coupée. Rien n’a été marqué hors service."));
  }
  if (!v.stop) save("lastUpdate", Date.now());
  merge();
  render();
  updateButton();
  notify(Tf(v.stop ? "Mise à jour arrêtée : {fail} hors service, {live} chaînes en direct." :
    "Mise à jour terminée : {fail} hors service temporairement, {live} chaînes en direct.", v));
}

/* ---------- Présentation (première ouverture) ---------- */
const TOUR = [
  ["👋", "Bienvenue dans GéoDirect", "Télé en direct, caméras du monde, podcasts et journaux, réunis dans une seule app. Choisissez la langue de l’interface :"],
  ["📺", "La télé en direct", "Chaînes d’information, Pluto TV et chaînes YouTube. « ▶ Dans l’app » se lit ici; « ↗ Externe » s’ouvre chez le diffuseur. Les puces du haut filtrent par langue : français, anglais ou espagnol."],
  ["🏙️", "Caméras en direct", "Le menu du haut donne accès aux caméras des grandes villes et aux caméras d’autoroute du Québec, de la Colombie-Britannique, de New York et de la Californie, lues dans l’app."],
  ["🎙️", "Podcasts et journaux", "Les podcasts populaires (Joe Rogan, Tucker Carlson, Thinkerview…) se lisent dans l’app. « Journaux de droite », « Journaux de gauche » et « Religion et persécution » affichent les derniers titres en français, en anglais et en espagnol, avec un mode lecture."],
  ["💡", "Astuces", "★ ajoute aux favoris. ⛶ Plein écran et AirPlay sont dans le lecteur. Le bouton ⟳ en haut fait une mise à jour : les chaînes et journaux qui ne répondent pas s’affichent avec un logo grisé « Hors service temporairement ». Le bouton ? rouvre cette présentation."],
];
let tourStep = 0;
function tour(i = 0) {
  tourStep = i;
  let box = $("tour"),
    [ic, title, text] = TOUR[i],
    card = el("div", null, "tourcard");
  card.setAttribute("role", "dialog");
  card.setAttribute("aria-modal", "true");
  card.append(el("div", ic, "tourico"), el("h2", T(title)), el("p", T(text)));
  if (i === 0) {
    let row = el("div", null, "tourlangs");
    for (let [k, t] of [["fr", "Français"], ["en", "English"], ["es", "Español"]])
      row.append(chip(t, () => {
        prefs.ui = k;
        save("prefs", prefs);
        document.documentElement.lang = k;
        render();
        tour(0);
      }, prefs.ui === k));
    card.append(row);
  }
  let dots = el("div", null, "tourdots");
  TOUR.forEach((_, j) => dots.append(el("span", null, j === i ? "on" : "")));
  let nav = el("div", null, "tournav");
  nav.append(btn(T("Passer"), closeTour));
  if (i > 0) nav.append(btn(T("Précédent"), () => tour(i - 1)));
  let next = btn(i < TOUR.length - 1 ? T("Suivant") : T("Commencer"), () =>
    i < TOUR.length - 1 ? tour(i + 1) : closeTour());
  next.className = "primary";
  nav.append(next);
  card.append(dots, nav);
  box.replaceChildren(card);
  box.hidden = false;
  next.focus();
}
function closeTour() {
  $("tour").hidden = true;
  save("tourDone", 1);
}

/* ---------- Options ---------- */
function options(m) {
  function panel(title) {
    let p = el("section", null, "panel");
    p.append(el("h2", title));
    m.append(p);
    return p;
  }
  function check(p, label, k) {
    let l = el("label"),
      i = el("input");
    i.type = "checkbox";
    i.checked = prefs[k];
    i.onchange = () => pref(k, i.checked);
    l.append(i, document.createTextNode(" " + label));
    p.append(l);
  }
  function field(p, placeholder) {
    let i = el("input");
    i.placeholder = placeholder;
    p.append(i);
    return i;
  }
  let p = panel(T("Langue de l’interface"));
  p.append(
    select(
      [
        ["fr", "Français"],
        ["en", "English"],
        ["es", "Español"],
      ],
      prefs.ui,
      (v) => {
        document.documentElement.lang = v;
        pref("ui", v);
      },
    ),
    el("p", T("Les chaînes, podcasts et journaux se filtrent aussi par langue avec les puces du haut : français, anglais ou espagnol."), "muted"),
  );
  p = panel(T("Aide"));
  p.append(
    btn(T("Revoir la présentation"), () => tour(0)),
    el("p", T("▶ Dans l’app : lecture ici. ↗ Externe : ouverture chez le diffuseur. Si une chaîne YouTube n’est pas en direct, touchez « Vidéos récentes ». Pour une caméra hors ligne, essayez un autre flux."), "muted"),
    el("p", T("Plein écran : bouton ⛶ du lecteur. AirPlay : bouton AirPlay (vidéos Pluto et caméras) ou Recopie de l’écran pour YouTube."), "muted"),
  );
  p = panel(T("Mise à jour des chaînes et journaux"));
  let out = el("p", "", "muted updateout");
  p.append(
    btn(verifying ? T("Arrêter la mise à jour") : "⟳ " + T("Mettre à jour maintenant"), () => {
      if (verifying) {
        verifying.stop = true;
        return;
      }
      verifyAll(out);
      render();
    }),
  );
  check(p, T("Masquer les chaînes hors service (au lieu de griser leur logo)"), "hideBroken");
  let last = load("lastUpdate", 0);
  p.append(
    out,
    el("p", Tf("Le bouton ⟳ en haut (ou celui-ci) teste les chaînes YouTube, les flux vidéo et les journaux sur cet appareil (quelques minutes). Ce qui ne répond pas garde sa place avec un logo grisé « Hors service temporairement », et redevient normal à la prochaine mise à jour s’il fonctionne. « ● En direct » s’affiche sur les chaînes qui diffusent. Hors service actuellement : {n} chaînes, {p} journaux.",
      { n: channels.filter((c) => c.down).length + hiddenCount, p: ALL_PAPERS.filter(paperDown).length }), "muted"),
    el("p", last ? Tf("Dernière mise à jour : {d}", { d: new Date(last).toLocaleString(prefs.ui, { dateStyle: "medium", timeStyle: "short" }) }) : T("Aucune mise à jour faite sur cet appareil."), "muted"),
    btn(T("Tout remettre en service"), () => {
      srcChecks = {};
      save("src", srcChecks);
      pressState = {};
      save("press", pressState);
      merge();
      render();
      notify(T("Toutes les chaînes et tous les journaux sont remis en service"));
    }),
  );
  p = panel(T("Apparence et lecture"));
  p.append(
    select(
      [
        ["auto", T("Automatique")],
        ["light", T("Clair")],
        ["dark", T("Sombre")],
      ],
      prefs.theme,
      (v) => pref("theme", v),
    ),
  );
  check(p, T("Afficher les chaînes iptv-org (français, anglais, espagnol)"), "iptv");
  check(p, T("Choisir automatiquement une source de lecture"), "auto");
  p.append(btn(T("Actualiser les listes IPTV"), refresh));
  p.append(
    el(
      "p",
      T("Les flux publics peuvent être géobloqués, indisponibles ou soumis à des droits. Aucun contournement des restrictions."),
      "muted",
    ),
  );
  p = panel("Pluto TV");
  check(p, T("Afficher les chaînes Pluto TV"), "pluto");
  p.append(
    el(
      "p",
      (plutoLive?.list?.length
        ? Tf("{n} chaînes · grille du {d}", { n: plutoLive.list.length, d: new Date(plutoLive.date).toLocaleString(prefs.ui) })
        : Tf("Liste intégrée ({n} chaînes) en attendant la grille en direct", { n: plutoFix.size })) +
        " · " + T("lecteur intégré :") + " " +
        (plutoSessionValid()
          ? T("actif") + (plutoVia ? " (" + T(plutoVia) + ")" : "")
          : plutoBlocked
            ? T("refusé, ouverture externe")
            : T("non testé")),
      "muted",
    ),
    btn(T("Actualiser la grille Pluto TV"), () => refreshPluto()),
    btn(T("Tester la lecture intégrée"), async () => {
      try {
        await getPlutoSession(true);
        notify(T("Pluto TV : lecture intégrée disponible"));
      } catch {
        notify(T("Pluto TV refuse la connexion : les chaînes s’ouvriront dans Pluto"));
      }
      render();
    }),
    el("p", T("Les chaînes Pluto se lisent directement dans l’app, sans passer par l’écran d’accueil de Pluto qui propose de créer un compte. Si la lecture intégrée est refusée, la chaîne s’ouvre sur pluto.tv : cet écran d’accueil appartient au site de Pluto et l’app ne peut pas le retirer (« Continuer » suffit; avec l’app Pluto TV installée, l’iPhone l’ouvre souvent directement)."), "muted"),
  );
  p = panel(T("Relais réseau"));
  check(p, T("Utiliser des relais publics gratuits si un site bloque l’accès (journaux, caméras, Pluto)"), "publicRelay");
  let relay = field(p, T("Votre relais Cloudflare facultatif (https://…workers.dev)"));
  relay.value = prefs.plutoRelay;
  p.append(
    btn(T("Enregistrer le relais"), () => {
      let v = relay.value.trim();
      if (v && !safe(v)) return notify(T("Adresse HTTPS invalide"));
      plutoSession = null;
      save("plutoSession", null);
      roadCache = {};
      feeds = {};
      pref("plutoRelay", v);
      notify(v ? T("Relais enregistré") : T("Relais retiré"));
    }),
    el(
      "p",
      T("Votre propre relais (fichier geodirect-relais-worker.js du ZIP, Cloudflare gratuit) est le plus fiable : il sert à Pluto TV, aux caméras d’autoroute et aux journaux. Les relais publics (allorigins, codetabs, rss2json) dépannent sans installation."),
      "muted",
    ),
  );
  p = panel(T("Ajouter une chaîne YouTube"));
  let name = field(p, T("Nom de la chaîne")),
    id = field(p, T("Identifiant UC… ou identifiant vidéo (11 caractères)")),
    l = select(
      LANG_KEYS.map((k) => [k, langs[k]]),
      "fra",
      () => {},
    );
  p.append(
    l,
    btn(T("Ajouter"), () => {
      let v = id.value.trim(),
        isChannel = /^UC[\w-]{22}$/.test(v);
      if (!name.value.trim() || (!isChannel && !/^[\w-]{11}$/.test(v)))
        return notify(T("Nom ou identifiant invalide"));
      custom.push({
        name: name.value.trim(),
        lang: l.value,
        cat: "news",
        sources: [
          {
            type: "youtube",
            url: isChannel
              ? "https://www.youtube.com/embed/live_stream?channel=" + v
              : "https://www.youtube.com/embed/" + v,
            external: isChannel
              ? "https://www.youtube.com/channel/" + v + "/live"
              : "https://www.youtube.com/watch?v=" + v,
          },
        ],
      });
      save("custom", custom);
      merge();
      render();
      notify(T("Chaîne ajoutée, lecture à vérifier"));
    }),
  );
  p = panel(T("Importer une liste M3U"));
  let lang = select(
      LANG_KEYS.map((k) => [k, langs[k]]),
      "fra",
      () => {},
    ),
    file = el("input");
  file.type = "file";
  file.accept = ".m3u,.m3u8,text/plain";
  let url = field(p, T("Adresse HTTPS de la liste"));
  p.append(lang, file);
  async function add(text) {
    let a = parseM3U(text, lang.value);
    custom.push(...a);
    save("custom", custom);
    merge();
    render();
    notify(Tf("{n} entrées importées", { n: a.length }));
  }
  file.onchange = async () => {
    if (file.files[0]) await add(await file.files[0].text());
  };
  p.append(
    btn(T("Importer depuis URL"), async () => {
      let u = safe(url.value.trim());
      if (!u) return notify(T("Entrez une adresse HTTPS valide"));
      try {
        let r = await fetch(u, { signal: timeout(20000) });
        if (!r.ok) throw Error();
        await add(await r.text());
      } catch {
        notify(T("Import impossible : adresse, réseau ou CORS"));
      }
    }),
  );
  p = panel(T("Guide des programmes XMLTV"));
  let xml = el("input");
  xml.type = "file";
  xml.accept = ".xml";
  p.append(
    el(
      "p",
      T("Importer un guide XMLTV non compressé correspondant aux identifiants tvg-id des chaînes."),
    ),
    xml,
  );
  xml.onchange = async () => {
    if (!xml.files[0]) return;
    try {
      let doc = new DOMParser().parseFromString(
        await xml.files[0].text(),
        "application/xml",
      );
      if (doc.querySelector("parsererror")) throw Error();
      let date = (s) => {
        let m =
          /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})\s*([+-]\d{4})?/.exec(
            s || "",
          );
        return m
          ? Date.parse(
              `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}${m[7] ? m[7].slice(0, 3) + ":" + m[7].slice(3) : "Z"}`,
            )
          : NaN;
      };
      epg = {};
      for (let x of doc.querySelectorAll("programme"))
        if (
          date(x.getAttribute("start")) <= Date.now() &&
          date(x.getAttribute("stop")) > Date.now()
        )
          epg[x.getAttribute("channel")] =
            x.querySelector("title")?.textContent || "";
      notify(Tf("{n} programmes en cours", { n: Object.keys(epg).length }));
    } catch {
      notify(T("Guide XMLTV invalide"));
    }
  };
  p = panel(T("Historique"));
  for (let h of history.slice(0, 20)) {
    let c = channels.find((c) => c.id === h.id);
    if (c)
      p.append(
        btn(title(c) + " · " + new Date(h.date).toLocaleDateString(prefs.ui), () =>
          play(c),
        ),
      );
  }
  p.append(
    btn(T("Effacer historique"), () => {
      history = [];
      save("history", history);
      render();
    }),
  );
  p = panel(T("Sauvegarde et restauration"));
  p.append(
    btn(T("Exporter"), () => {
      let a = el("a");
      a.href = URL.createObjectURL(
        new Blob([JSON.stringify({ prefs, fav, history, custom }, null, 2)], {
          type: "application/json",
        }),
      );
      a.download = "geodirect-sauvegarde.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }),
  );
  let restore = el("input");
  restore.type = "file";
  restore.accept = ".json";
  p.append(restore);
  restore.onchange = async () => {
    if (!restore.files[0]) return;
    try {
      let d = JSON.parse(await restore.files[0].text());
      if (
        !Array.isArray(d.fav) ||
        !Array.isArray(d.custom) ||
        !d.custom.every(
          (c) =>
            typeof c.name === "string" &&
            typeof c.lang === "string" &&
            Array.isArray(c.sources) &&
            c.sources.every(
              (s) =>
                safe(s.url) && ["web", "hls", "youtube", "pluto", "img", "iframe"].includes(s.type),
            ),
        )
      )
        throw Error();
      fav = d.fav;
      custom = d.custom;
      history = Array.isArray(d.history) ? d.history : [];
      prefs = {
        ...prefs,
        ...Object.fromEntries(
          Object.entries(
            d.prefs && typeof d.prefs === "object" ? d.prefs : {},
          ).filter(([k, v]) => k in prefs && typeof v === typeof prefs[k]),
        ),
      };
      for (let [k, v] of Object.entries({ fav, custom, history, prefs }))
        save(k, v);
      theme();
      merge();
      render();
      notify(T("Sauvegarde restaurée"));
    } catch {
      notify(T("Sauvegarde invalide"));
    }
  };
  p = panel(T("Installation"));
  p.append(
    el(
      "p",
      T("Sur iPhone : Safari → Partager → Sur l’écran d’accueil. Les réglages restent locaux. Les vidéos nécessitent Internet."),
    ),
  );
  p.append(
    el(
      "p",
      T("GéoDirect 3.0 — reconstruction indépendante. Les flux appartiennent à leurs diffuseurs; disponibilité variable selon la région."),
      "muted",
    ),
  );
}
merge();
theme();
render();
if (!load("tourDone", 0)) tour(0);
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", theme);
if (prefs.iptv && !remote.length) refresh();
if (prefs.pluto) {
  if (!plutoLive || Date.now() - plutoLive.date > 6 * 3600e3)
    refreshPluto(true);
  // Préparation du jeton : au toucher d'une chaîne, on sait déjà si la lecture intégrée est possible.
  getPlutoSession().catch(() => {});
}
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => {});
