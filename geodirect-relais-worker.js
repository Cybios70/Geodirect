// Relais GéoDirect (Cloudflare Workers, offre gratuite) — facultatif mais le plus fiable.
// Sert à : Pluto TV (jeton + grille), caméras d'autoroute (données publiques) et journaux (flux RSS, mode lecture).
// 1. dash.cloudflare.com → Workers & Pages → Créer → Worker → coller ce code → Déployer.
// 2. Copier l'adresse https://….workers.dev dans GéoDirect → Options → Relais réseau.
// Le relais ne lit que des pages publiques (sans connexion à un compte) et seulement sur les sites de la liste.
const ROUTES = {
  "/boot": "https://boot.pluto.tv/v4/start",
  "/channels": "https://api.pluto.tv/v2/channels",
};
// Sites autorisés pour /proxy?url=… (le domaine et ses sous-domaines).
const ALLOW = [
  "pluto.tv",
  "ws.mapserver.transports.gouv.qc.ca", "quebec511.info",
  "drivebc.ca", "nyctmc.org", "dot.ca.gov",
  // Journaux
  "lefigaro.fr", "lejdd.fr", "valeursactuelles.com", "europe1.fr", "lepoint.fr", "causeur.fr",
  "bvoltaire.fr", "frontpopulaire.fr", "lincorrect.org", "contrepoints.org", "epochtimes.fr",
  "journaldemontreal.com", "journaldequebec.com", "tvanouvelles.ca",
  "foxnews.com", "nypost.com", "washingtonexaminer.com", "washingtontimes.com", "dj.com", "wsj.com",
  "nationalreview.com", "thefederalist.com", "dailywire.com", "dailycaller.com", "breitbart.com",
  "feedburner.com", "newsmax.com", "theblaze.com", "theamericanconservative.com",
  "nationalpost.com", "torontosun.com", "westernstandard.news", "tnc.news", "thepostmillennial.com",
  "telegraph.co.uk", "dailymail.co.uk", "spectator.co.uk",
  "elmundo.es", "uecdn.es", "abc.es", "larazon.es", "eldebate.com", "libertaddigital.com",
  "okdiario.com", "theobjective.com", "elespanol.com", "panampost.com",
  // 3.0 : journaux de gauche, religion et persécution
  "acninternational.org", "aed-france.org", "aleteia.org", "ayudaalaiglesianecesitada.org",
  "barnabasaid.org", "blast-info.fr", "chinaaid.org", "democracynow.org", "eldiario.es",
  "elpais.com", "elsaltodiario.com", "huffpost.com", "humanite.fr", "independent.co.uk",
  "infochretienne.com", "infolibre.es", "jacobin.com", "jornada.com.mx", "lapresse.ca",
  "lavoixdesmartyrs.ca", "ledevoir.com", "lemonde.fr", "liberation.fr", "marianne.net",
  "mediapart.fr", "mirror.co.uk", "monde-diplomatique.fr", "morningstarnews.org",
  "motherjones.com", "msnbc.com", "nationalobserver.com", "newstatesman.com", "newyorker.com",
  "nouvelobs.com", "nytimes.com", "oeuvre-orient.fr", "opendoorsuk.org", "opendoorsus.org",
  "csw.org.uk", "pagina12.com.ar", "persecution.com", "persecution.org", "pivot.quebec", "politis.fr",
  "portesouvertes.ca", "portesouvertes.fr", "publico.es", "puertasabiertas.org",
  "releaseinternational.org", "reporterre.net", "salon.com", "slate.com", "soschretiensdorient.fr",
  "theatlantic.com", "theguardian.com", "theintercept.com", "thenation.com", "thestar.com",
  "thetyee.ca", "vomcanada.com", "vox.com", "washingtonpost.com", "zenit.org",
];
const allowed = (host) => ALLOW.some((d) => host === d || host.endsWith("." + d));
export default {
  async fetch(req) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Authorization",
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "GET") return new Response("Method not allowed", { status: 405, headers: cors });
    const u = new URL(req.url);
    let target = ROUTES[u.pathname] ? ROUTES[u.pathname] + u.search : null;
    if (u.pathname === "/proxy") {
      try {
        const t = new URL(u.searchParams.get("url") || "");
        if (t.protocol === "https:" && allowed(t.hostname)) target = t.href;
      } catch {}
    }
    if (!target) return new Response("Not found", { status: 404, headers: cors });
    const r = await fetch(target, {
      headers: {
        "User-Agent": req.headers.get("User-Agent") || "Mozilla/5.0",
        Accept: "application/json, application/rss+xml, application/xml, text/html;q=0.9, */*;q=0.8",
      },
      cf: { cacheTtl: u.pathname === "/boot" ? 0 : 300 },
    });
    const h = new Headers(cors);
    h.set("Content-Type", r.headers.get("Content-Type") || "application/octet-stream");
    h.set("Cache-Control", u.pathname === "/boot" ? "no-store" : "public, max-age=300");
    return new Response(r.body, { status: r.status, headers: h });
  },
};
