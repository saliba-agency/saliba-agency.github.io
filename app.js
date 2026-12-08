/* Saliba Agency : comportements.
   Principes appliqués : état d'appui immédiat (1), glissement 1:1 à la souris (2), animations interruptibles (3),
   ressorts (4), transfert de vitesse (5), projection d'inertie (6), ouverture depuis l'élément touché (7),
   indice de carte suivante (8), rebond élastique (9), snap tactile (10), transform et opacity seulement (11),
   retour visuel des confirmations (13), mouvements réduits (14). */
"use strict";

/* ===================== Textes FR / EN / ES ===================== */
const I18N = {
  fr: {
    skip:"Aller au contenu",
    meta_title:"Saliba Agency, création de sites internet pour restaurants et commerces",
    meta_desc:"Création de sites internet et conseils web et réseaux sociaux pour restaurants et commerces. Tout se fait à distance, par e-mail. Prix fixes, site à votre nom.",
    nav_services:"Services", nav_method:"Méthode", nav_pricing:"Formules", nav_about:"À propos", nav_faq:"FAQ", nav_contact:"Contact",
    cta_quote:"Demander un devis",
    hero_eyebrow:"Restaurants et commerces",
    hero_title:"Un site qui se trouve, des clients qui viennent.",
    hero_sub:"Création de sites internet et conseils web pour restaurants et commerces. Tout se fait à distance, par e-mail.",
    hero_btn1:"Voir les formules", hero_btn2:"Demander un devis",
    proof1:"Tout par e-mail", proof2:"Prix fixes", proof3:"Site à votre nom",
    gbp_flag:"Exemple de fiche Google", gbp_type:"Restaurant · Cuisine française, viandes maturées", gbp_reviews:"Google · Tripadvisor",
    gbp_site:"Site Web", gbp_route:"Itinéraire", gbp_call:"Appeler", gbp_book:"Réserver",
    gbp_note:"Informations publiques d'un restaurant, à titre d'illustration de ce que peut afficher une fiche complète.",
    chip_online:"En ligne",
    st_open:"Ouvert", st_closed:"Fermé", st_closes:"ferme à {t}", st_opens_today:"ouvre à {t}", st_opens_tomorrow:"ouvre demain à {t}", st_opens_monday:"ouvre lundi à {t}",
    services_eyebrow:"Services", services_title:"Trois façons de vous aider.",
    srv1_title:"Création de site", srv1_text:"Un site clair et rapide, à votre nom. Pages, carte ou menu, photos, contact.",
    srv2_title:"Conseils internet", srv2_text:"Fiche Google à jour. Méthode simple pour demander des avis. Présence locale.",
    srv3_title:"Réseaux sociaux et vidéo", srv3_text:"Conseils pour vos réseaux. Idées de publications. Vidéos courtes.",
    method_eyebrow:"Méthode", method_title:"Quatre étapes, par e-mail.",
    step1_title:"E-mail", step1_text:"Vous écrivez. Vous décrivez votre activité et vos besoins.",
    step2_title:"Devis et commande", step2_text:"Vous recevez un devis clair. Vous validez pour lancer le travail.",
    step3_title:"Création et validation", step3_text:"Je crée le site. Vous validez par un procès-verbal de recette.",
    step4_title:"Mise en ligne et guides", step4_text:"Le site est publié. Vous recevez des guides simples.",
    pricing_eyebrow:"Formules", pricing_title:"Des prix fixes, hors taxes.",
    pricing_sub:"TVA 20 % en sus. Le nom de domaine est enregistré à votre nom, son coût figure sur la facture finale.",
    ht:"HT", once:"En une fois", per_month:"/mois HT", price_cta:"Demander un devis", detail_btn:"Voir le détail",
    swipe_hint:"Faites glisser pour voir les autres formules.",
    f1_tag:"Pour démarrer", f1_l1:"Création du site", f1_l2:"Conseils internet", f1_l3:"Site à votre nom",
    f2_flag:"Suivi mensuel", f2_tag:"Avec suivi", f2_l1:"Tout le contenu de la formule 1", f2_l2:"Mise à jour mensuelle", f2_l3:"Thèmes saisonniers", f2_l4:"Engagement 12 mois",
    f3_tag:"Réseaux et vidéo", f3_l1:"Tout le contenu des formules 1 et 2", f3_l2:"Conseils pour attirer des clients", f3_l3:"Conseils pour vos vidéos",
    notes_title:"Paiement et conditions",
    note1_k:"Paiement en une fois", note1_v:" : 5 % de remise sur la création.",
    note2_k:"Paiement en 3 fois", note2_v:" : 40 %, 30 %, 30 %.",
    note3_k:"Nom de domaine", note3_v:" : à votre nom, son coût s'ajoute à la facture finale.",
    note4_k:"TVA", note4_v:" : 20 % en sus des prix affichés.",
    notes_cgv:"Lire les CGV (PDF)",
    about_eyebrow:"À propos", about_title:"Vous parlez à la personne qui fait le site.",
    about_text:"Pas d'intermédiaire. Vous échangez avec Alexandre Saliba, du devis à la mise en ligne. Un seul contact, des réponses claires.",
    fiche_status:"Statut", fiche_status_v:"Entrepreneur individuel", fiche_city:"Ville", fiche_contact:"Contact", fiche_contact_v:"Par e-mail",
    faq_eyebrow:"FAQ", faq_title:"Questions fréquentes.",
    q1:"À qui appartient le site ?", a1:"Au client. Le nom de domaine est à votre nom, et les droits sur le site vous sont cédés une fois la création payée en totalité.",
    q2:"Garantissez-vous la première place sur Google ?", a2:"Non. Personne ne peut garantir une place sur Google. Je pose les bases et je vous guide pour votre fiche Google et vos avis.",
    q3:"Pourquoi tout par e-mail ?", a3:"Pour garder une trace écrite claire. Vous avancez à votre rythme, sans rendez-vous.",
    q4:"Quelle formule choisir ?", a4:"La formule 1 pour démarrer. La 2 pour une mise à jour chaque mois. La 3 pour les conseils clients, réseaux et vidéo.",
    q5:"Puis-je modifier le site après la mise en ligne ?", a5:"Oui. Les formules 2 et 3 incluent des mises à jour mensuelles. Sinon, sur devis.",
    rev_eyebrow:"Ils m'ont fait confiance", rev_title:"Ce qu'en disent mes clients.", rev_note:"Témoignages publiés avec l'accord de chaque client.", rev_google:"Voir les avis Google",
    contact_eyebrow:"Contact", contact_title:"Demander un devis.",
    contact_text:"Écrivez par e-mail. Vous recevez une réponse claire et un devis.",
    contact_email_label:"Adresse e-mail", copy_btn:"Copier", copied_btn:"Copié ✓",
    form_name:"Nom", form_biz:"Votre activité ou commerce", form_email:"Votre e-mail",
    form_formule:"Formule souhaitée", form_choose:"Je ne sais pas encore", form_msg:"Votre message",
    form_submit:"Préparer l'e-mail", form_hint:"Ce bouton ouvre votre messagerie avec un e-mail déjà rempli. Rien n'est envoyé tant que vous n'avez pas cliqué sur « Envoyer ».",
    footer_tag:"Sites internet pour restaurants et commerces. À distance, par e-mail.",
    footer_legal:"Mentions légales", footer_cgv:"CGV (PDF)", footer_rights:"Alexandre Saliba, entrepreneur individuel. La Madeleine (Nord).",
    mail_subject:"Demande de devis, site internet", toast_copied:"Adresse copiée.", toast_fill:"Indiquez votre nom et votre e-mail.",
    close:"Fermer", sheet_cta:"Demander un devis, formule {n}", formule:"Formule"
  },
  en: {
    skip:"Skip to content",
    meta_title:"Saliba Agency, websites for restaurants and local shops",
    meta_desc:"Websites and web and social media advice for restaurants and local shops. Everything is done remotely, by email. Fixed prices, a site in your name.",
    nav_services:"Services", nav_method:"Method", nav_pricing:"Plans", nav_about:"About", nav_faq:"FAQ", nav_contact:"Contact",
    cta_quote:"Request a quote",
    hero_eyebrow:"Restaurants and shops",
    hero_title:"A site people find, customers who come in.",
    hero_sub:"Websites and web advice for restaurants and local shops. Everything is done remotely, by email.",
    hero_btn1:"See the plans", hero_btn2:"Request a quote",
    proof1:"All by email", proof2:"Fixed prices", proof3:"A site in your name",
    gbp_flag:"Example of a Google profile", gbp_type:"Restaurant · French cuisine, dry aged beef", gbp_reviews:"Google · Tripadvisor",
    gbp_site:"Website", gbp_route:"Directions", gbp_call:"Call", gbp_book:"Book",
    gbp_note:"Public information about a restaurant, shown as an illustration of what a complete profile can display.",
    chip_online:"Online",
    st_open:"Open", st_closed:"Closed", st_closes:"closes at {t}", st_opens_today:"opens at {t}", st_opens_tomorrow:"opens tomorrow at {t}", st_opens_monday:"opens Monday at {t}",
    services_eyebrow:"Services", services_title:"Three ways to help you.",
    srv1_title:"Website creation", srv1_text:"A clear, fast site in your name. Pages, menu, photos, contact.",
    srv2_title:"Web advice", srv2_text:"An up to date Google profile. A simple way to ask for reviews. Local presence.",
    srv3_title:"Social media and video", srv3_text:"Advice for your social media. Post ideas. Short videos.",
    method_eyebrow:"Method", method_title:"Four steps, by email.",
    step1_title:"Email", step1_text:"You write. You describe your business and your needs.",
    step2_title:"Quote and order", step2_text:"You get a clear quote. You approve it to start the work.",
    step3_title:"Build and approval", step3_text:"I build the site. You approve it with an acceptance report.",
    step4_title:"Go live and guides", step4_text:"The site goes online. You receive simple guides.",
    pricing_eyebrow:"Plans", pricing_title:"Fixed prices, before tax.",
    pricing_sub:"VAT 20% on top. The domain name is registered in your name, and its cost appears on the final invoice.",
    ht:"excl. tax", once:"One payment", per_month:"/month excl. tax", price_cta:"Request a quote", detail_btn:"See details",
    swipe_hint:"Swipe to see the other plans.",
    f1_tag:"To start", f1_l1:"Website creation", f1_l2:"Web advice", f1_l3:"A site in your name",
    f2_flag:"Monthly follow up", f2_tag:"With follow up", f2_l1:"Everything in plan 1", f2_l2:"Monthly update", f2_l3:"Seasonal themes", f2_l4:"12 month term",
    f3_tag:"Social and video", f3_l1:"Everything in plans 1 and 2", f3_l2:"Advice to attract customers", f3_l3:"Advice for your videos",
    notes_title:"Payment and terms",
    note1_k:"Single payment", note1_v:": 5% off the creation price.",
    note2_k:"Payment in 3 parts", note2_v:": 40%, 30%, 30%.",
    note3_k:"Domain name", note3_v:": in your name, its cost is added to the final invoice.",
    note4_k:"VAT", note4_v:": 20% on top of listed prices.",
    notes_cgv:"Read the terms (PDF, French)",
    about_eyebrow:"About", about_title:"You talk to the person who builds the site.",
    about_text:"No middle man. You deal with Alexandre Saliba, from quote to go live. One contact, clear answers.",
    fiche_status:"Status", fiche_status_v:"Sole trader", fiche_city:"City", fiche_contact:"Contact", fiche_contact_v:"By email",
    faq_eyebrow:"FAQ", faq_title:"Common questions.",
    q1:"Who owns the site?", a1:"The client does. The domain name is in your name, and the rights to the site are transferred to you once the creation is paid in full.",
    q2:"Do you guarantee first place on Google?", a2:"No. Nobody can guarantee a position on Google. I set up the basics and guide you on your Google profile and reviews.",
    q3:"Why everything by email?", a3:"To keep a clear written record. You move at your own pace, with no meetings.",
    q4:"Which plan should I choose?", a4:"Plan 1 to start. Plan 2 for a monthly update. Plan 3 for customer advice, social media and video.",
    q5:"Can I change the site after it goes live?", a5:"Yes. Plans 2 and 3 include monthly updates. Otherwise, on quote.",
    rev_eyebrow:"They trusted me", rev_title:"What my clients say.", rev_note:"Testimonials published with each client's agreement.", rev_google:"See Google reviews",
    contact_eyebrow:"Contact", contact_title:"Request a quote.",
    contact_text:"Write by email. You get a clear answer and a quote.",
    contact_email_label:"Email address", copy_btn:"Copy", copied_btn:"Copied ✓",
    form_name:"Name", form_biz:"Your business or shop", form_email:"Your email",
    form_formule:"Plan you want", form_choose:"I am not sure yet", form_msg:"Your message",
    form_submit:"Prepare the email", form_hint:"This button opens your mail app with an email already filled in. Nothing is sent until you press Send.",
    footer_tag:"Websites for restaurants and local shops. Remote, by email.",
    footer_legal:"Legal notice", footer_cgv:"Terms (PDF, French)", footer_rights:"Alexandre Saliba, sole trader. La Madeleine, France.",
    mail_subject:"Quote request, website", toast_copied:"Address copied.", toast_fill:"Please add your name and email.",
    close:"Close", sheet_cta:"Request a quote, plan {n}", formule:"Plan"
  },
  es: {
    skip:"Ir al contenido",
    meta_title:"Saliba Agency, sitios web para restaurantes y comercios",
    meta_desc:"Creación de sitios web y asesoría web y de redes sociales para restaurantes y comercios. Todo se hace a distancia, por correo. Precios fijos, un sitio a su nombre.",
    nav_services:"Servicios", nav_method:"Método", nav_pricing:"Planes", nav_about:"Acerca", nav_faq:"FAQ", nav_contact:"Contacto",
    cta_quote:"Pedir presupuesto",
    hero_eyebrow:"Restaurantes y comercios",
    hero_title:"Un sitio que se encuentra, clientes que llegan.",
    hero_sub:"Creación de sitios web y asesoría web para restaurantes y comercios. Todo se hace a distancia, por correo.",
    hero_btn1:"Ver los planes", hero_btn2:"Pedir presupuesto",
    proof1:"Todo por correo", proof2:"Precios fijos", proof3:"Un sitio a su nombre",
    gbp_flag:"Ejemplo de ficha de Google", gbp_type:"Restaurante · Cocina francesa, carnes maduradas", gbp_reviews:"Google · Tripadvisor",
    gbp_site:"Sitio web", gbp_route:"Cómo llegar", gbp_call:"Llamar", gbp_book:"Reservar",
    gbp_note:"Información pública de un restaurante, como ilustración de lo que puede mostrar una ficha completa.",
    chip_online:"En línea",
    st_open:"Abierto", st_closed:"Cerrado", st_closes:"cierra a las {t}", st_opens_today:"abre a las {t}", st_opens_tomorrow:"abre mañana a las {t}", st_opens_monday:"abre el lunes a las {t}",
    services_eyebrow:"Servicios", services_title:"Tres formas de ayudarle.",
    srv1_title:"Creación del sitio", srv1_text:"Un sitio claro y rápido, a su nombre. Páginas, carta o menú, fotos, contacto.",
    srv2_title:"Asesoría web", srv2_text:"Ficha de Google al día. Un método simple para pedir reseñas. Presencia local.",
    srv3_title:"Redes sociales y vídeo", srv3_text:"Consejos para sus redes. Ideas de publicaciones. Vídeos cortos.",
    method_eyebrow:"Método", method_title:"Cuatro pasos, por correo.",
    step1_title:"Correo", step1_text:"Usted escribe. Describe su actividad y sus necesidades.",
    step2_title:"Presupuesto y pedido", step2_text:"Recibe un presupuesto claro. Lo valida para empezar el trabajo.",
    step3_title:"Creación y validación", step3_text:"Yo creo el sitio. Usted lo valida con un acta de recepción.",
    step4_title:"Publicación y guías", step4_text:"El sitio se publica. Usted recibe guías sencillas.",
    pricing_eyebrow:"Planes", pricing_title:"Precios fijos, sin impuestos.",
    pricing_sub:"IVA del 20% aparte. El nombre de dominio se registra a su nombre y su coste figura en la factura final.",
    ht:"sin IVA", once:"Un solo pago", per_month:"/mes sin IVA", price_cta:"Pedir presupuesto", detail_btn:"Ver el detalle",
    swipe_hint:"Deslice para ver los otros planes.",
    f1_tag:"Para empezar", f1_l1:"Creación del sitio", f1_l2:"Asesoría web", f1_l3:"Un sitio a su nombre",
    f2_flag:"Seguimiento mensual", f2_tag:"Con seguimiento", f2_l1:"Todo el plan 1", f2_l2:"Actualización mensual", f2_l3:"Temas de temporada", f2_l4:"Compromiso de 12 meses",
    f3_tag:"Redes y vídeo", f3_l1:"Todo los planes 1 y 2", f3_l2:"Consejos para atraer clientes", f3_l3:"Consejos para sus vídeos",
    notes_title:"Pago y condiciones",
    note1_k:"Pago único", note1_v:": 5% de descuento sobre la creación.",
    note2_k:"Pago en 3 veces", note2_v:": 40%, 30%, 30%.",
    note3_k:"Nombre de dominio", note3_v:": a su nombre, su coste se suma a la factura final.",
    note4_k:"IVA", note4_v:": 20% aparte de los precios indicados.",
    notes_cgv:"Leer las condiciones (PDF, francés)",
    about_eyebrow:"Acerca", about_title:"Habla con la persona que hace el sitio.",
    about_text:"Sin intermediarios. Usted trata con Alexandre Saliba, del presupuesto a la publicación. Un solo contacto, respuestas claras.",
    fiche_status:"Estatus", fiche_status_v:"Empresario individual", fiche_city:"Ciudad", fiche_contact:"Contacto", fiche_contact_v:"Por correo",
    faq_eyebrow:"FAQ", faq_title:"Preguntas frecuentes.",
    q1:"¿De quién es el sitio?", a1:"Del cliente. El nombre de dominio queda a su nombre, y los derechos sobre el sitio se le ceden una vez pagada la creación por completo.",
    q2:"¿Garantiza el primer puesto en Google?", a2:"No. Nadie puede garantizar un puesto en Google. Preparo las bases y le guío con su ficha de Google y sus reseñas.",
    q3:"¿Por qué todo por correo?", a3:"Para guardar un registro escrito claro. Usted avanza a su ritmo, sin citas.",
    q4:"¿Qué plan elegir?", a4:"El plan 1 para empezar. El 2 para una actualización cada mes. El 3 para consejos a clientes, redes y vídeo.",
    q5:"¿Puedo modificar el sitio tras la publicación?", a5:"Sí. Los planes 2 y 3 incluyen actualizaciones mensuales. Si no, con presupuesto.",
    rev_eyebrow:"Confiaron en mí", rev_title:"Lo que dicen mis clientes.", rev_note:"Testimonios publicados con el acuerdo de cada cliente.", rev_google:"Ver las reseñas de Google",
    contact_eyebrow:"Contacto", contact_title:"Pedir presupuesto.",
    contact_text:"Escriba por correo. Recibe una respuesta clara y un presupuesto.",
    contact_email_label:"Correo electrónico", copy_btn:"Copiar", copied_btn:"Copiado ✓",
    form_name:"Nombre", form_biz:"Su actividad o comercio", form_email:"Su correo",
    form_formule:"Plan deseado", form_choose:"Todavía no lo sé", form_msg:"Su mensaje",
    form_submit:"Preparar el correo", form_hint:"Este botón abre su correo con un mensaje ya escrito. No se envía nada hasta que pulse Enviar.",
    footer_tag:"Sitios web para restaurantes y comercios. A distancia, por correo.",
    footer_legal:"Aviso legal", footer_cgv:"Condiciones (PDF, francés)", footer_rights:"Alexandre Saliba, empresario individual. La Madeleine (Francia).",
    mail_subject:"Solicitud de presupuesto, sitio web", toast_copied:"Dirección copiada.", toast_fill:"Indique su nombre y su correo.",
    close:"Cerrar", sheet_cta:"Pedir presupuesto, plan {n}", formule:"Plan"
  }
};
const LOCALE_TAG = { fr:"fr_FR", en:"en_GB", es:"es_ES" };
const EMAIL = "alexandre.saliba2007@gmail.com";
let lang = "fr";
const $ = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => [].slice.call((c || document).querySelectorAll(s));
const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* TÉMOIGNAGES : ajoutez ici uniquement de vrais avis, avec l'accord écrit du client.
   Modèle : {texte:"Le message du client", nom:"Prénom", etablissement:"Nom de l'établissement", date:"Décembre 2026", lien:"https://site-du-client.fr"}
   Tant que la liste est vide et que GOOGLE_AVIS_URL est vide, la section reste cachée. */
const TEMOIGNAGES = [];
const GOOGLE_AVIS_URL = "";

/* ===================== Langue ===================== */
function applyLang(l) {
  const d = I18N[l] || I18N.fr;
  lang = l;
  document.documentElement.lang = l;
  $$("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (!(k in d)) return;
    if (el.tagName === "META") el.setAttribute("content", d[k]);
    else el.textContent = d[k];
  });
  $$(".price-card").forEach(c => { c.querySelector("h3").textContent = d.formule + " " + PLANS[c.dataset.plan].n; });
  $$("#f-formule option[value^=F]").forEach(o => { o.textContent = d.formule + " " + o.value.slice(1); });
  const og = $('meta[property="og:locale"]'); if (og) og.setAttribute("content", LOCALE_TAG[l]);
  $$(".lang-switch button").forEach(b => b.classList.toggle("is-active", b.dataset.lang === l));
  $("#sheetClose").setAttribute("aria-label", d.close);
  try { localStorage.setItem("saliba-lang", l); } catch (e) {}
  updateStatus();
  if (sheetOpenPlan) fillSheet(sheetOpenPlan);
}

/* ===================== Ouvert maintenant (heures de Paris) ===================== */
const SLOTS = { 0: [], 1: [[720, 840]], 2: [[720, 840]], 3: [[720, 840]], 4: [[720, 840]], 5: [[720, 840], [1140, 1305]], 6: [[720, 840]] };
function fmtTime(m) {
  const h = Math.floor(m / 60), mm = m % 60;
  if (lang === "fr") return mm ? h + " h " + String(mm).padStart(2, "0") : h + " h";
  return String(h).padStart(2, "0") + ":" + String(mm).padStart(2, "0");
}
function updateStatus() {
  const d = I18N[lang];
  const P = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const day = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[P.weekday];
  const mins = +P.hour * 60 + +P.minute;
  const dot = $("#gbpDot"), txt = $("#gbpStatus");
  const cur = SLOTS[day].find(s => mins >= s[0] && mins < s[1]);
  if (cur) { dot.className = "dot on"; txt.textContent = d.st_open + " · " + d.st_closes.replace("{t}", fmtTime(cur[1])); return; }
  dot.className = "dot off";
  const next = SLOTS[day].find(s => s[0] > mins);
  let msg;
  if (next) msg = d.st_opens_today.replace("{t}", fmtTime(next[0]));
  else if (day === 6) msg = d.st_opens_monday.replace("{t}", fmtTime(SLOTS[1][0][0]));
  else if (day === 0) msg = d.st_opens_tomorrow.replace("{t}", fmtTime(SLOTS[1][0][0]));
  else msg = d.st_opens_tomorrow.replace("{t}", fmtTime(SLOTS[(day + 1) % 7][0][0]));
  txt.textContent = d.st_closed + " · " + msg;
}

/* ===================== Thème, notification, retour visuel ===================== */
function applyTheme(t) { document.documentElement.setAttribute("data-theme", t); try { localStorage.setItem("saliba-theme", t); } catch (e) {} }
let toastTimer;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

/* ===================== Ressort physique (interruptible, garde la vitesse) ===================== */
class Spring {
  constructor(x, k, c) { this.x = x; this.v = 0; this.t = x; this.k = k || 260; this.c = c || 26; this.raf = 0; this.on = null; this.done = null; }
  set(x) { cancelAnimationFrame(this.raf); this.raf = 0; this.x = x; this.t = x; this.v = 0; if (this.on) this.on(x); }
  to(t, v0) {
    this.t = t; if (typeof v0 === "number") this.v = v0;
    if (reduce()) { this.set(t); if (this.done) this.done(); return; }
    if (this.raf) return;
    let last = performance.now();
    const step = now => {
      const dt = Math.min(.032, (now - last) / 1000); last = now;
      this.v += (-this.k * (this.x - this.t) - this.c * this.v) * dt;
      this.x += this.v * dt;
      if (this.on) this.on(this.x);
      if (Math.abs(this.v) < .002 && Math.abs(this.x - this.t) < .0008) { this.x = this.t; this.v = 0; this.raf = 0; if (this.on) this.on(this.x); if (this.done) this.done(); return; }
      this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }
}

/* ===================== Feuille de détail : s'ouvre depuis la carte touchée ===================== */
const PLANS = {
  f1: { n: 1, price: "500 €", extra: false, items: ["f1_l1", "f1_l2", "f1_l3"], tag: "f1_tag" },
  f2: { n: 2, price: "500 €", extra: true, items: ["f2_l1", "f2_l2", "f2_l3", "f2_l4"], tag: "f2_tag" },
  f3: { n: 3, price: "750 €", extra: true, items: ["f3_l1", "f3_l2", "f3_l3", "f2_l4"], tag: "f3_tag" }
};
let sheetOpenPlan = null, sheetTrigger = null, sheetOrigin = { x: 0, y: 0 }, lastFocus = null, openToken = 0;
const sheetWrap = $("#sheetWrap"), sheet = $("#sheet"), scrim = $("#scrim");
const sp = new Spring(0, 240, 25);   // progression d'ouverture 0..1
const sd = new Spring(0, 300, 30);   // déplacement vertical du geste
function paintSheet() {
  const p = sp.x, dy = sd.x;
  const e = 1 - p;
  scrim.style.opacity = String(clamp(p, 0, 1) * (1 - clamp(dy / 500, 0, .5)));
  sheet.style.opacity = String(clamp(p * 1.5, 0, 1));
  sheet.style.transformOrigin = "50% 50%";
  sheet.style.transform = "translate3d(" + (e * sheetOrigin.x) + "px," + (dy + e * sheetOrigin.y) + "px,0) scale(" + (.62 + .38 * p) + ")";
}
sp.on = paintSheet; sd.on = paintSheet;
function fillSheet(key) {
  const d = I18N[lang], pl = PLANS[key];
  $("#sheetTitle").textContent = d.formule + " " + pl.n;
  $("#sheetTag").textContent = d[pl.tag];
  const pr = $("#sheetPrice");
  pr.innerHTML = "";
  const a = document.createElement("span"); a.className = "amount"; a.textContent = pl.price;
  const u = document.createElement("span"); u.className = "price-unit"; u.textContent = " " + d.ht;
  pr.appendChild(a); pr.appendChild(u);
  if (pl.extra) { const x = document.createElement("div"); x.className = "price-extra"; x.textContent = "+ 29,99 € " + d.per_month; pr.appendChild(x); }
  const ul = $("#sheetList"); ul.innerHTML = "";
  pl.items.forEach(k => { const li = document.createElement("li"); li.textContent = d[k]; ul.appendChild(li); });
  const nt = $("#sheetNotes"); nt.innerHTML = "";
  ["note1", "note2", "note3", "note4"].forEach(k => {
    const p = document.createElement("div"); const s = document.createElement("strong"); s.textContent = d[k + "_k"];
    p.appendChild(s); p.appendChild(document.createTextNode(d[k + "_v"])); nt.appendChild(p);
  });
  const cta = $("#sheetCta"); cta.textContent = d.sheet_cta.replace("{n}", pl.n); cta.dataset.planPick = "F" + pl.n;
}
function openSheet(key, trigger) {
  openToken++;
  sheetOpenPlan = key; sheetTrigger = trigger; lastFocus = document.activeElement;
  fillSheet(key);
  const wasHidden = sheetWrap.hidden;
  sheetWrap.hidden = false;
  document.body.style.overflow = "hidden";
  if (wasHidden) {
    sheet.style.transform = "none"; sheet.style.opacity = "0";
    const r = sheet.getBoundingClientRect(), t = trigger.getBoundingClientRect();
    sheetOrigin = { x: (t.left + t.width / 2 - (r.left + r.width / 2)) * .55, y: (t.top + t.height / 2 - (r.top + r.height / 2)) * .55 };
    sp.set(0); sd.set(0);
  }
  sp.done = null; sd.done = null;
  sd.to(0); sp.to(1);
  setTimeout(() => $("#sheetClose").focus({ preventScroll: true }), 30);
}
function closeSheet(vy) {
  if (sheetWrap.hidden) return;
  const my = ++openToken;
  const finish = () => {
    if (my !== openToken) return;               // rouvert entre-temps : on ne cache pas
    if (sp.x > .02 || sd.x > 1 && vy) { return; }
    sheetWrap.hidden = true; document.body.style.overflow = "";
    sheetOpenPlan = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };
  sp.done = finish; sd.done = finish;
  if (typeof vy === "number" && vy > 0) { sd.to(window.innerHeight, vy); sp.to(0); }
  else { sd.to(0); sp.to(0); }
}
function initSheet() {
  $$("[data-open]").forEach(b => b.addEventListener("click", () => openSheet(b.dataset.open, b.closest(".price-card") || b)));
  $("#sheetClose").addEventListener("click", () => closeSheet());
  scrim.addEventListener("click", () => closeSheet());
  $("#sheetCta").addEventListener("click", () => { closeSheet(); });
  document.addEventListener("keydown", e => {
    if (sheetWrap.hidden) return;
    if (e.key === "Escape") closeSheet();
    if (e.key === "Tab") {
      const f = $$("button, a[href]", sheet).filter(x => !x.hidden && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  /* glisser la poignée vers le bas : suivi 1:1, vitesse transmise au ressort, résistance vers le haut */
  const grab = $("#grab"); let drag = false, y0 = 0, hist = [];
  grab.addEventListener("pointerdown", e => { drag = true; y0 = e.clientY; hist = [{ t: e.timeStamp, y: e.clientY }]; sd.set(sd.x); grab.setPointerCapture(e.pointerId); });
  grab.addEventListener("pointermove", e => {
    if (!drag) return;
    let dy = e.clientY - y0;
    if (dy < 0) dy = -(1 - 1 / (-dy * .55 / 300 + 1)) * 300;   // rebond élastique
    sd.set(dy); hist.push({ t: e.timeStamp, y: e.clientY }); if (hist.length > 6) hist.shift();
  });
  const end = e => {
    if (!drag) return; drag = false;
    const a = hist[0], b = hist[hist.length - 1];
    const v = b.t > a.t ? (b.y - a.y) / (b.t - a.t) * 1000 : 0;   // px par seconde
    if (sd.x > 110 || v > 700) closeSheet(Math.max(v, 400)); else sd.to(0, v);
  };
  grab.addEventListener("pointerup", end); grab.addEventListener("pointercancel", end);
}

/* ===================== Carrousel : tactile natif, souris avec inertie et rebond ===================== */
function initDeck(deck) {
  const track = $(".deck-track", deck);
  let pending = false, dragging = false, sx = 0, s0 = 0, hist = [], pid = null, moved = false;
  const max = () => deck.scrollWidth - deck.clientWidth;
  const rub = x => (1 - 1 / (x * .55 / deck.clientWidth + 1)) * deck.clientWidth;
  deck.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0 || max() <= 2) return;
    pending = true; moved = false; sx = e.clientX; s0 = deck.scrollLeft; pid = e.pointerId; hist = [{ t: e.timeStamp, x: e.clientX }];
  });
  deck.addEventListener("pointermove", e => {
    if (!pending) return;
    const dx = e.clientX - sx;
    if (!dragging) {
      if (Math.abs(dx) < 6) return;
      dragging = true; moved = true; deck.classList.add("is-drag"); deck.setPointerCapture(pid);
    }
    track.style.transition = "none";
    const raw = s0 - dx;
    if (raw < 0) { deck.scrollLeft = 0; track.style.transform = "translate3d(" + rub(-raw) + "px,0,0)"; }
    else if (raw > max()) { deck.scrollLeft = max(); track.style.transform = "translate3d(" + (-rub(raw - max())) + "px,0,0)"; }
    else { deck.scrollLeft = raw; track.style.transform = ""; }
    hist.push({ t: e.timeStamp, x: e.clientX }); if (hist.length > 6) hist.shift();
  });
  const up = e => {
    if (!pending) return;
    pending = false;
    if (!dragging) return;
    dragging = false;
    const a = hist[0], b = hist[hist.length - 1];
    const v = b.t > a.t ? (b.x - a.x) / (b.t - a.t) : 0;           // px/ms du pointeur
    track.style.transition = ""; track.style.transform = "";        // retour élastique par ressort CSS
    const pad = parseFloat(getComputedStyle(deck).scrollPaddingInlineStart) || 0;
    const kids = [].slice.call(track.children);
    const proj = deck.scrollLeft - v * 240;                         // projection de l'élan
    let best = 0, bd = Infinity;
    kids.forEach((k, i) => { const d = Math.abs(k.offsetLeft - pad - proj); if (d < bd) { bd = d; best = i; } });
    deck.classList.remove("is-drag");
    deck.scrollTo({ left: clamp(kids[best].offsetLeft - pad, 0, max()), behavior: reduce() ? "auto" : "smooth" });
  };
  deck.addEventListener("pointerup", up); deck.addEventListener("pointercancel", up);
  deck.addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  deck.addEventListener("dragstart", e => e.preventDefault());
}

/* ===================== Initialisation ===================== */
document.addEventListener("DOMContentLoaded", () => {
  let sl = "fr";
  try { sl = localStorage.getItem("saliba-lang") || (navigator.language || "fr").slice(0, 2); } catch (e) {}
  if (!I18N[sl]) sl = "fr";
  $$(".lang-switch button").forEach(b => b.addEventListener("click", () => applyLang(b.dataset.lang)));

  let st = "light";
  try { st = localStorage.getItem("saliba-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } catch (e) {}
  applyTheme(st);
  $("#theme-toggle").addEventListener("click", () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));

  /* menu mobile */
  const burger = $("#burger");
  burger.addEventListener("click", () => { const o = document.body.classList.toggle("nav-open"); burger.setAttribute("aria-expanded", String(o)); });
  $$("#main-nav a").forEach(a => a.addEventListener("click", () => { document.body.classList.remove("nav-open"); burger.setAttribute("aria-expanded", "false"); }));

  /* état d'appui immédiat dès le contact (principe 1) */
  document.addEventListener("pointerdown", e => { const b = e.target.closest && e.target.closest(".btn"); if (b) b.classList.add("is-down"); }, { passive: true });
  ["pointerup", "pointercancel", "pointerleave"].forEach(ev => document.addEventListener(ev, () => $$(".btn.is-down").forEach(b => b.classList.remove("is-down")), { passive: true }));

  /* témoignages */
  const grid = $("#tgrid");
  TEMOIGNAGES.forEach(t => {
    const c = document.createElement("figure"); c.className = "tcard card-3d reveal";
    const q = document.createElement("blockquote"); q.textContent = "« " + t.texte + " »";
    const f = document.createElement("figcaption"); const b = document.createElement("b"); b.textContent = t.nom + (t.etablissement ? ", " + t.etablissement : ""); f.appendChild(b);
    if (t.date) f.appendChild(document.createTextNode(t.date + (t.lien ? " · " : "")));
    if (t.lien) { const a = document.createElement("a"); a.href = t.lien; a.target = "_blank"; a.rel = "noopener"; a.textContent = "→"; f.appendChild(a); }
    c.appendChild(q); c.appendChild(f); grid.appendChild(c);
  });
  const g = $("#gAvis");
  if (GOOGLE_AVIS_URL) { g.href = GOOGLE_AVIS_URL; g.hidden = false; }
  if (TEMOIGNAGES.length || GOOGLE_AVIS_URL) $("#avis").hidden = false;

  applyLang(sl);
  initSheet();
  $$(".deck").forEach(initDeck);

  /* choix de formule : préremplit le formulaire */
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("[data-plan-pick]");
    if (a) $("#f-formule").value = a.dataset.planPick;
  });

  /* copie : confirmation visuelle + texte (principe 13) */
  $("#copy-email").addEventListener("click", async function () {
    const btn = this, d = I18N[lang];
    try { await navigator.clipboard.writeText(EMAIL); } catch (e) {
      const r = document.createRange(); r.selectNode($("#email-link")); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    }
    btn.textContent = d.copied_btn; btn.classList.remove("pop"); void btn.offsetWidth; btn.classList.add("pop");
    toast(d.toast_copied);
    setTimeout(() => { btn.textContent = I18N[lang].copy_btn; btn.classList.remove("pop"); }, 1800);
  });

  /* formulaire : prépare un e-mail */
  $("#quote-form").addEventListener("submit", e => {
    e.preventDefault();
    const d = I18N[lang];
    const name = $("#f-name").value.trim(), email = $("#f-email").value.trim();
    if (!name || !email) { toast(d.toast_fill); (name ? $("#f-email") : $("#f-name")).focus(); return; }
    const biz = $("#f-biz").value.trim(), f = $("#f-formule").value, msg = $("#f-msg").value.trim();
    const L = { fr: ["Nom", "Activité", "E-mail", "Formule", "Message"], en: ["Name", "Business", "Email", "Plan", "Message"], es: ["Nombre", "Actividad", "Correo", "Plan", "Mensaje"] }[lang];
    const body = L[0] + " : " + name + "\n" + L[1] + " : " + (biz || "-") + "\n" + L[2] + " : " + email + "\n" + L[3] + " : " + (f || "-") + "\n\n" + L[4] + " :\n" + (msg || "-");
    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(d.mail_subject) + "&body=" + encodeURIComponent(body);
  });

  $("#year").textContent = new Date().getFullYear();

  /* inclinaison 3D de la fiche (souris uniquement, transform seul) */
  const zone = $("#tiltZone"), card = $("#gbpCard");
  if (matchMedia("(pointer:fine)").matches && !reduce()) {
    zone.addEventListener("pointermove", ev => {
      const r = zone.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width - .5, py = (ev.clientY - r.top) / r.height - .5;
      card.style.transition = "transform .12s ease-out";
      card.style.transform = "rotateX(" + (py * -8) + "deg) rotateY(" + (px * 10) + "deg) translateZ(14px)";
    });
    zone.addEventListener("pointerleave", () => { card.style.transition = ""; card.style.transform = ""; });
  }

  /* apparition douce : tout est visible au repos, l'animation ne joue qu'à l'entrée */
  if ("IntersectionObserver" in window && !reduce()) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .15 });
    $$(".card-3d, .section-head").forEach(el => { el.classList.add("reveal"); io.observe(el); });
  }
  setInterval(updateStatus, 60000);
});
