/* =====================================================================
   1) TES COORDONNÉES
   ===================================================================== */
const CONFIG = {
  tel:   "+237 6 87 27 94 32",
  wa:    "237687279432",
  email: "brightandtouchservice@gmail.com"
};

/* =====================================================================
   2) TES RÉALISATIONS (photos avant/après + explications)
   Fichiers attendus dans images/ :
   - sol-avant.jpg / sol-apres.jpg
   - canape-avant.jpg / canape-apres.jpg
   - immobilier.jpg
   ===================================================================== */
const REAL = {

  sol: {
    label: { fr: "🧼 Sol", en: "🧼 Floor" },
    service: "Nettoyage sols, douches, salles de bain",
    cas: [
      {
        avant: "sol-avant", apres: "sol-apres",
        titre:    { fr: "Sol de WC : du terni au net",
                    en: "Toilet floor: from dull to spotless" },
        probleme: { fr: "Le carrelage était terni : traces brunes, saleté incrustée dans les joints et surface sans éclat.",
                    en: "The tiles were dull, with brown marks, dirt stuck in the grout lines and no shine." },
        travail:  { fr: "Nous avons décollé la saleté avec un produit adapté, frotté les carreaux et les joints, puis rincé et séché le sol.",
                    en: "We loosened the dirt with a suitable product, scrubbed the tiles and grout lines, then rinsed and dried the floor." },
        resultat: { fr: "Un sol net, des joints propres et une pièce beaucoup plus agréable à utiliser.",
                    en: "A clean floor, tidy grout lines and a much more pleasant room." }
      }
    ]
  },

  canape: {
    label: { fr: "🛋️ Canapé", en: "🛋️ Sofa" },
    service: "Nettoyage canapés, matelas, tapis",
    cas: [
      {
        avant: "canape-avant", apres: "canape-apres",
        titre:    { fr: "Canapé : taches et saleté éliminées",
                    en: "Sofa: stains and dirt removed" },
        probleme: { fr: "Taches, auréoles et poussière accumulée sur l'assise et les accoudoirs.",
                    en: "Stains, marks and dust built up on the seat and armrests." },
        travail:  { fr: "Aspiration en profondeur, détachage ciblé, nettoyage doux du revêtement puis séchage soigné.",
                    en: "Deep vacuuming, targeted stain removal, gentle upholstery cleaning and careful drying." },
        resultat: { fr: "Un canapé propre, frais et ravivé pour le quotidien et les invités.",
                    en: "A clean, fresh and revived sofa for everyday comfort and guests." }
      }
    ]
  },

  douche: {
    label: { fr: "🚿 Douche", en: "🚿 Shower" },
    service: "Nettoyage sols, douches, salles de bain",
    cas: []
  },

  immo: {
    label: { fr: "🏠 Immobilier", en: "🏠 Real estate" },
    service: "Innovation immobilière",
    cas: [
      {
        avant: "immobilier", apres: "immobilier",
        titre:    { fr: "Innovation immobilière : valorisation et modernité",
                    en: "Real estate innovation: value and modern touch" },
        probleme: { fr: "Un espace à repenser ou à moderniser pour mieux correspondre aux besoins actuels.",
                    en: "A space to rethink or modernise to better fit current needs." },
        travail:  { fr: "Accompagnement, conseils d'aménagement et solutions modernes adaptées à votre bien.",
                    en: "Project support, layout advice and modern solutions tailored to your property." },
        resultat: { fr: "Un bien immobilier plus attractif, fonctionnel et valorisé.",
                    en: "A more attractive, functional and higher-value property." }
      }
    ]
  }
};

/* ===================================================================== */

const $  = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
let lang = "fr", m = 0;

// Liens contact
$$("[data-tel]").forEach(e => e.href = "tel:" + CONFIG.tel.replace(/\s/g, ""));
$$("[data-wa]").forEach(e => e.href = "https://wa.me/" + CONFIG.wa);
$$("[data-email]").forEach(e => e.href = "mailto:" + CONFIG.email);
$$(".t-tel").forEach(e => e.textContent = CONFIG.tel);

// Menu téléphone
$("#burger").onclick = () => $("#menu").classList.toggle("open");
$$("#menu a").forEach(a => a.onclick = () => $("#menu").classList.remove("open"));

/* ===== RÉALISATIONS ===== */
const cats = () => Object.keys(REAL).filter(k => REAL[k].cas.length);
const has = cats().length > 0;
let cat = cats()[0], idx = 0;
const tr = o => o[lang] || o.fr;

function ui() {
  if (!has) return;
  const box = $("#tabs"), ks = cats();
  box.innerHTML = "";
  box.style.display = ks.length > 1 ? "flex" : "none";
  ks.forEach(k => {
    const b = document.createElement("button");
    b.className = "tab" + (k === cat ? " on" : "");
    b.textContent = tr(REAL[k].label);
    b.onclick = () => { cat = k; idx = 0; ui(); demo(); };
    box.appendChild(b);
  });

  const cs = $("#cases"), n = REAL[cat].cas.length;
  cs.innerHTML = "";
  cs.style.display = n > 1 ? "flex" : "none";
  for (let i = 0; i < n; i++) {
    const c = document.createElement("button");
    c.className = "chip" + (i === idx ? " on" : "");
    c.textContent = i + 1;
    c.onclick = () => { idx = i; ui(); demo(); };
    cs.appendChild(c);
  }

  const c = REAL[cat].cas[idx];
  $("#la").style.backgroundImage = `url(images/${c.avant}.jpg)`;
  $("#lb").style.backgroundImage = `url(images/${c.apres}.jpg)`;
  $("#st-titre").textContent = tr(c.titre);
  $("#st-pb").textContent = tr(c.probleme);
  $("#st-wk").textContent = tr(c.travail);
  $("#st-rs").textContent = tr(c.resultat);
  const s = $("#story");
  s.classList.remove("anim"); void s.offsetWidth; s.classList.add("anim");
}

function cocherService(val) {
  if (!val) return;
  $$("#choix input").forEach(i => {
    if (i.value === val) i.checked = true;
  });
  $("#erreur").textContent = "";
}

$("#st-cta").addEventListener("click", () => {
  if (has && REAL[cat]) cocherService(REAL[cat].service);
});

/* ===== AFFICHAGE IMMOBILIER AU CLIC PARTOUT ===== */
function afficherImmobilier({ versResultats = false } = {}) {
  cocherService("Innovation immobilière");
  const box = $("#immo-apercu");
  if (box) {
    box.classList.remove("pulse");
    void box.offsetWidth;
    box.classList.add("pulse");
  }
  if (versResultats && has && REAL.immo && REAL.immo.cas.length) {
    cat = "immo";
    idx = 0;
    ui();
    $("#resultats").scrollIntoView({ behavior: "smooth" });
    demo();
    return;
  }
  if (box) box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

$$(".is-immo").forEach(el => {
  el.addEventListener("click", () => afficherImmobilier({ versResultats: false }));
});

$("#immo-ba-btn").addEventListener("click", () => {
  afficherImmobilier({ versResultats: true });
});

$("#immo-quote-btn").addEventListener("click", () => {
  cocherService("Innovation immobilière");
});

/* ===== CURSEUR AVANT / APRÈS ===== */
let stop = false;
const setP = v => { $("#ba").style.setProperty("--p", v + "%"); $("#sl").value = v; };
function tween(a, b, ms, done) {
  const t0 = performance.now();
  (function f(t) {
    if (stop) return;
    const k = Math.min((t - t0) / ms, 1);
    const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    setP(a + (b - a) * e);
    k < 1 ? requestAnimationFrame(f) : done && done();
  })(t0);
}
function demo() {
  stop = false;
  tween(50, 12, 900, () => tween(12, 88, 1400, () => tween(88, 50, 900)));
}
$("#sl").addEventListener("pointerdown", () => stop = true);
$("#sl").oninput = e => { stop = true; setP(e.target.value); };
if (has) {
  new IntersectionObserver((es, o) => {
    if (es[0].isIntersecting) { demo(); o.disconnect(); }
  }, { threshold: .6 }).observe($("#ba"));
}

/* ===== TRADUCTION FR / EN ===== */
const EN = {
  nav1:"Projects", nav2:"Services", nav3:"FAQ", nav4:"Free quote",
  kicker:"Painting · Carpentry · Cleaning · Real estate",
  h1a:"We take care of your",
  lead:"Cleaning, painting, carpentry and real estate innovation: one team to build, fit out and maintain your home.",
  cta1:"Free quote on WhatsApp", cta2:"See our work",
  tr1:"Free quote", tr2:"Careful work", tr3:"A team that listens",
  b1:"Cleaning", b2:"Painting", b3:"Carpentry and furniture", b4:"Real estate innovation",
  r0:"Before / After", r1:"Our work",
  r2:"Choose a service, then drag the slider to see the transformation.",
  tg1:"Before", tg2:"After",
  lb1:"The problem", lb2:"Our work", lb3:"The result", lb4:"Request a quote for this service",
  s0:"Our services",
  s1:"Click a service or Real estate to display its image and prepare your quote.",
  c1:"Home cleaning",
  l1:"<li>Sofas and armchairs</li><li>Mattresses</li><li>Rugs and carpets</li><li>Floors</li><li>Showers and bathrooms</li><li>Curtains</li>",
  c2:"Painting",
  l2:"<li>Interior painting</li><li>Exterior painting</li><li>Facade renovation</li><li>Decorative finishes</li>",
  c3:"Carpentry and furniture",
  l3:"<li>Custom furniture</li><li>Doors and windows</li><li>Wardrobes and kitchens</li><li>Furniture ideas and design</li>",
  c4:"Real estate innovation",
  l4:"<li>Support for your project</li><li>Modern housing solutions</li><li>Layout and design ideas</li>",
  immoBadge:"Show real estate image →",
  immoTag:"Real estate division",
  immoTitle:"Real estate innovation & property value",
  immoDesc:"We support you in modernising, restructuring and enhancing your properties with durable and refined solutions.",
  immoBaBtn:"View in Before / After",
  immoQuoteBtn:"Request a real estate quote",
  y0:"Why choose us?", y1:"Careful work", y2:"Free quote", y3:"We come to you", y4:"Satisfaction guaranteed",
  e0:"How it works",
  e1:"<b>You write to us</b> and describe your need (a photo helps).",
  e2:"<b>You get a quote</b>, free and with no surprises.",
  e3:"<b>We come to your home</b> with all the equipment.",
  f0:"Frequently asked questions",
  q1:"Where do you work?", a1:"At your home, in your city and nearby areas. Send us your neighbourhood to confirm.",
  q2:"How do I get a price?", a2:"Send us a photo or a description of your project on WhatsApp or by e-mail: the quote is free.",
  q3:"What services do you offer?", a3:"Cleaning, painting, carpentry and furniture, and real estate innovation. Tell us what you need, even if it covers several areas.",
  q4:"How long does a job take?", a4:"It depends on the service and the size of the project. We give you a timeframe with the quote.",
  k0:"Request a quote", k1:"💬 WhatsApp: write to us", k2:"🕖 Monday – Saturday: 7am – 6pm",
  p1:"Your name", p2:"Your neighbourhood", p3:"Details (optional)",
  lg:"Which service do you need? (tick one or more)",
  o1:"Cleaning: sofas, mattresses, rugs", o2:"Cleaning: floors, showers, bathrooms",
  o3:"Painting", o4:"Carpentry and furniture", o5:"Real estate innovation",
  k3:"Send on WhatsApp", k4:"Send by e-mail",
  hint:"You will be taken to WhatsApp: just press Send.",
  ft:"Bring the shine back to your space",
  bar1:"📞 Call"
};
const MOTS = {
  fr: ["maison", "chantier", "mobilier", "espace", "projet"],
  en: ["home", "building site", "furniture", "space", "project"]
};
const TITRE = {
  fr: document.title,
  en: "Bright and Touch Service – Cleaning, painting, carpentry and real estate"
};

$$("[data-i18n]").forEach(e => e.dataset.fr = e.innerHTML);
$$("[data-ph]").forEach(e => e.dataset.frph = e.placeholder);
const sw = $("#swap");

function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.title = TITRE[l];
  $$("[data-i18n]").forEach(e => e.innerHTML = l === "en" ? (EN[e.dataset.i18n] ?? e.dataset.fr) : e.dataset.fr);
  $$("[data-ph]").forEach(e => e.placeholder = l === "en" ? EN[e.dataset.ph] : e.dataset.frph);
  $("#lang").textContent = l === "en" ? "🌐 FR" : "🌐 EN";
  m = 0;
  sw.textContent = MOTS[l][0];
  if (has) ui();
  try { localStorage.setItem("lang", l); } catch (e) {}
}
$("#lang").onclick = () => setLang(lang === "fr" ? "en" : "fr");

setInterval(() => {
  sw.classList.add("out");
  setTimeout(() => { m = (m + 1) % MOTS[lang].length; sw.textContent = MOTS[lang][m]; sw.classList.remove("out"); }, 350);
}, 2600);

// Démarrage
if (has) ui();
else {
  $("#resultats").style.display = "none";
  $$('a[href="#resultats"]').forEach(a => a.style.display = "none");
}
try { if (localStorage.getItem("lang") === "en") setLang("en"); } catch (e) {}

// Barre de progression, menu, bouton "haut de page"
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  $("#nav").classList.toggle("scrolled", h.scrollTop > 30);
  $("#totop").classList.toggle("show", h.scrollTop > 600);
}, { passive: true });
$("#totop").onclick = () => scrollTo({ top: 0, behavior: "smooth" });

/* ===== FORMULAIRE ===== */
const services = () => [...$$("#choix input:checked")].map(c => c.value);

const ERR = {
  fr: { nom: "Merci d'indiquer votre nom.", quartier: "Merci d'indiquer votre quartier.", service: "Merci de cocher au moins un service." },
  en: { nom: "Please enter your name.", quartier: "Please enter your neighbourhood.", service: "Please tick at least one service." }
};
function valider() {
  let e = "";
  if (!$("#nom").value.trim()) { e = ERR[lang].nom; $("#nom").focus(); }
  else if (!$("#quartier").value.trim()) { e = ERR[lang].quartier; $("#quartier").focus(); }
  else if (!services().length) { e = ERR[lang].service; }
  $("#erreur").textContent = e;
  return !e;
}
["input", "change"].forEach(ev => $("#form").addEventListener(ev, () => $("#erreur").textContent = ""));
$("#lang").addEventListener("click", () => $("#erreur").textContent = "");

const texte = () =>
  `Bonjour, je suis ${$("#nom").value.trim()} (${$("#quartier").value.trim()}). Je souhaite un devis pour : ${services().join(", ")}. ${$("#msg").value}\n(Langue du client : ${lang === "en" ? "anglais" : "français"})`;

$("#form").onsubmit = e => {
  e.preventDefault();
  if (!valider()) return;
  window.open("https://wa.me/" + CONFIG.wa + "?text=" + encodeURIComponent(texte()), "_blank");
};
$("#mailbtn").onclick = () => {
  if (!valider()) return;
  location.href = "mailto:" + CONFIG.email +
    "?subject=" + encodeURIComponent("Demande de devis – " + services().join(", ")) +
    "&body=" + encodeURIComponent(texte());
};

/* ===== Apparition au défilement ===== */
const items = $$(".card, .why div, .steps li, details, .ba, form, .infos a, h2");
items.forEach((el, i) => { el.classList.add("reveal"); el.style.transitionDelay = (i % 3) * 0.12 + "s"; });
const obs = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("show"); obs.unobserve(en.target); }
}), { threshold: .12 });
items.forEach(el => obs.observe(el));
