/* ============================================================
   Kompi — die Begleit-Figur von Helvetia Digital (seit 13.11.2026)
   Sitzt unten rechts, schaut dem Mauszeiger nach, sagt pro Abschnitt
   einen kurzen Satz und öffnet auf Klick einen kleinen Wegweiser.
   - 3D (js/figur-3d.js + three.js) nur auf leistungsfähigen Geräten,
     sonst die gezeichnete Fassung (SVG) — gleiche Figur, gleiche Texte.
   - Ausblenden wird gemerkt (localStorage „hd-figur“). Keine Daten an Dritte.
   - Ohne JavaScript erscheint nichts.
   ============================================================ */
(function(){
  "use strict";

  var T = window.T || function(s){ return s; };
  var G = window.Geraet || {};
  var SKRIPT = document.currentScript ? document.currentScript.src : "";
  var VERSION = "20261113a";

  function lesen(k){ try { return localStorage.getItem(k); } catch (e) { return null; } }
  function schreiben(k, v){ try { localStorage.setItem(k, v); } catch (e) {} }

  var seite = location.pathname.split("/").pop() || "index.html";

  /* Pro Seite: [Abschnitt (CSS-Auswahl), Satz]. Jeder Satz erscheint einmal pro Seitenbesuch. */
  var HINWEISE = {
    "index.html": [
      ["#top", T("Grüezi! Ich bin Kompi und zeige Ihnen den Weg.")],
      ["#leistungen", T("Drei Wege zu mehr Anfragen.")],
      ["#betriebe", T("Ob Salon, Werkstatt oder Café.")],
      ["#showcase", T("So sieht Ihre Seite auf dem Handy aus.")],
      ["#beispiele", T("Vier Beispiele – blättern Sie ruhig durch.")],
      ["#vorgehen", T("In vier Schritten sind Sie online.")],
      ["#vertrauen", T("Ihre Daten sind bei uns gut aufgehoben.")],
      [".check-teaser", T("Tipp: Der Website-Check ist kostenlos.")],
      [".cta-band", T("Bereit? Ein Klick, und wir reden.")]
    ],
    "leistungen.html": [
      [".page-hero", T("Hier sehen Sie, was wir für Sie tun.")],
      ["#webseiten", T("Ihre Website: Der erste Eindruck zählt.")],
      ["#sichtbarkeit", T("Gefunden werden, wo Ihre Kunden suchen.")],
      ["#automatisierung", T("Für Anfragen, die keinen Feierabend kennen.")]
    ],
    "produkte.html": [
      [".page-hero", T("Alle Produkte auf einen Blick.")],
      ['.kp-band[data-nische="gefunden"]', T("Klein anfangen: Hier steigen die meisten ein.")],
      ['.kp-band[data-nische="bilder"]', T("Bilder und Videos, ganz ohne Fotoshooting.")],
      ['.kp-band[data-nische="individuell"]', T("Ab hier sparen Sie Zeit, nicht nur Klicks.")],
      ['.kp-band[data-nische="beratung"]', T("Unsicher? Fragen kostet nichts.")]
    ],
    "produkt.html": [
      [".kp-fokus", T("Kurz gesagt: links das Problem, rechts das Ergebnis.")],
      [".kp-wandel", T("So ändert sich Ihr Alltag.")],
      ["#demoZiel", T("Probieren Sie es aus – drücken Sie Start.")],
      [".kp-preisfelder", T("Das Erstgespräch ist kostenlos.")]
    ],
    "preise.html": [
      [".page-hero", T("Klare Preise, kein Kleingedrucktes.")],
      ["#faq", T("Noch Fragen? Hier stehen die häufigsten.")]
    ],
    "website-check.html": [
      [".page-hero", T("Kostenlos: Wir prüfen Ihre Website.")],
      ["#pruefpunkte", T("Diese fünf Punkte schauen wir an.")],
      ["#check", T("Zwei Minuten ausfüllen, wir melden uns.")]
    ],
    "ueber-uns.html": [
      [".page-hero", T("Das sind die Menschen hinter Helvetia Digital.")]
    ],
    "termin.html": [
      [".page-hero", T("Suchen Sie sich einfach einen freien Termin aus.")]
    ],
    "kontakt.html": [
      [".page-hero", T("Schreiben Sie uns – wir antworten innert 24 Stunden.")]
    ]
  };

  var ZIELE = [
    ["produkte.html", T("Produkte ansehen")],
    ["website-check.html", T("Website prüfen lassen")],
    ["termin.html", T("Termin buchen")],
    ["kontakt.html", T("Kontakt")]
  ];

  /* Gezeichnete Fassung (Variante «Taschenuhr») — auch Ersatz, solange oder falls 3D nicht läuft */
  var ZEICHNUNG =
    '<svg viewBox="270 62 140 216" aria-hidden="true" focusable="false">' +
      '<line x1="366" y1="102" x2="380" y2="79" stroke="#9c733d" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="382" cy="75" r="5" fill="#d8232a"/>' +
      '<line x1="298" y1="200" x2="284" y2="224" stroke="#9c733d" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="283" cy="227" r="6" fill="#d9ae63"/>' +
      '<line x1="382" y1="200" x2="396" y2="224" stroke="#9c733d" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="397" cy="227" r="6" fill="#d9ae63"/>' +
      '<circle cx="306" cy="250" r="18" fill="#2b3547"/><circle cx="306" cy="250" r="6" fill="#d9ae63"/>' +
      '<circle cx="374" cy="250" r="18" fill="#2b3547"/><circle cx="374" cy="250" r="6" fill="#d9ae63"/>' +
      '<rect x="331" y="134" width="18" height="18" rx="3" fill="#9c733d"/>' +
      '<circle cx="340" cy="196" r="46" fill="#d9ae63"/>' +
      '<circle cx="340" cy="196" r="38" fill="#9c733d"/>' +
      '<circle cx="340" cy="196" r="33" fill="#f0e6cc"/>' +
      '<g class="figur-nadel"><polygon points="340,169 346,196 334,196" fill="#d8232a"/>' +
        '<polygon points="340,223 346,196 334,196" fill="#1a2233"/></g>' +
      '<circle cx="340" cy="196" r="4" fill="#d9ae63"/>' +
      '<path d="M296,136 a44,44 0 0 1 88,0 z" fill="#d9ae63"/>' +
      '<rect x="306" y="106" width="68" height="24" rx="12" fill="#0b1220"/>' +
      '<g class="figur-augen"><rect x="322" y="111" width="8" height="14" rx="4" fill="#bfe0ff"/>' +
        '<rect x="350" y="111" width="8" height="14" rx="4" fill="#bfe0ff"/></g>' +
    '</svg>';

  var MINI =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
    '<path d="M15.5 8.5l-2 5-5 2 2-5z" fill="currentColor"/></svg>';

  function baue(){
    var wurzel = document.createElement("div");
    wurzel.className = "figur";
    wurzel.id = "figur";
    wurzel.setAttribute("data-seite", "rechts");
    wurzel.innerHTML =
      '<div class="figur-blase" aria-hidden="true"></div>' +
      '<div class="figur-menu" id="figurMenu" hidden>' +
        '<b>' + T("Wohin möchten Sie?") + '</b>' +
        ZIELE.map(function(z){ return '<a href="' + z[0] + '">' + z[1] + '</a>'; }).join("") +
        '<button type="button" class="figur-aus">' + T("Kompi ausblenden") + '</button>' +
      '</div>' +
      '<button type="button" class="figur-knopf" aria-expanded="false" aria-controls="figurMenu" aria-label="' + T("Wegweiser öffnen") + '">' +
        '<span class="figur-bild">' + ZEICHNUNG + '</span>' +
        '<canvas class="figur-3d" hidden></canvas>' +
      '</button>';

    var zurueck = document.createElement("button");
    zurueck.type = "button";
    zurueck.className = "figur-zurueck";
    zurueck.hidden = true;
    zurueck.setAttribute("aria-label", T("Kompi einblenden"));
    zurueck.innerHTML = MINI;

    document.body.appendChild(wurzel);
    document.body.appendChild(zurueck);
    return { wurzel: wurzel, zurueck: zurueck };
  }

  function start(){
    if (!document.body) return;
    var teile = baue();
    var wurzel = teile.wurzel, zurueck = teile.zurueck;
    var blase = wurzel.querySelector(".figur-blase");
    var menu = wurzel.querySelector(".figur-menu");
    var knopf = wurzel.querySelector(".figur-knopf");
    var leinwand = wurzel.querySelector(".figur-3d");
    var bild = wurzel.querySelector(".figur-bild");
    var api = null;            /* 3D-Befehle, sobald geladen */
    var blaseUhr = 0, faehrt = false, tippt = false;
    var ruhig = !!G.reduzierteBewegung || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

    /* ————— Ein- und Ausblenden ————— */
    function zeige(an){
      wurzel.hidden = !an;
      zurueck.hidden = an;
      if (api) api.pause(!an);
      schreiben("hd-figur", an ? "an" : "aus");
    }
    if (lesen("hd-figur") === "aus"){ wurzel.hidden = true; zurueck.hidden = false; }
    zurueck.addEventListener("click", function(){ zeige(true); sage(T("Da bin ich wieder.")); });
    wurzel.querySelector(".figur-aus").addEventListener("click", function(){ menuZu(); zeige(false); zurueck.focus(); });

    /* ————— Sprechblase ————— */
    function sage(text, dauer){
      if (wurzel.hidden || tippt || faehrt || !menu.hidden) return;
      clearTimeout(blaseUhr);
      blase.textContent = text;
      blase.classList.add("an");
      blaseUhr = setTimeout(function(){ blase.classList.remove("an"); }, dauer || (G.istHandy ? 4200 : 5600));
    }
    function schweige(){ clearTimeout(blaseUhr); blase.classList.remove("an"); }

    /* ————— Wegweiser (Menü) ————— */
    function menuAuf(){
      schweige();
      menu.hidden = false;
      knopf.setAttribute("aria-expanded", "true");
      if (api) api.zeigen();
    }
    function menuZu(){
      menu.hidden = true;
      knopf.setAttribute("aria-expanded", "false");
    }
    knopf.addEventListener("click", function(){ if (menu.hidden) menuAuf(); else menuZu(); });
    document.addEventListener("keydown", function(e){
      if (e.key === "Escape" && !menu.hidden){ menuZu(); knopf.focus(); }
    });
    document.addEventListener("click", function(e){
      if (!menu.hidden && !wurzel.contains(e.target)) menuZu();
    });

    /* ————— Still sein, während jemand ein Formular ausfüllt ————— */
    document.addEventListener("focusin", function(e){
      var t = e.target;
      if (t && t.matches && t.matches("input, textarea, select") && !wurzel.contains(t)){ tippt = true; schweige(); }
    });
    document.addEventListener("focusout", function(){ tippt = false; });

    /* ————— Sätze pro Abschnitt ————— */
    var liste = HINWEISE[seite] || [];
    function beobachte(){
      if (!liste.length || !window.IntersectionObserver) return;
      var gesagt = {};
      var beob = new IntersectionObserver(function(eintraege){
        eintraege.forEach(function(e){
          if (!e.isIntersecting) return;
          var nr = e.target.getAttribute("data-figur-nr");
          if (gesagt[nr]) return;
          gesagt[nr] = true;
          sage(liste[nr][1]);
          if (api && nr === "0") api.winken();
        });
      }, { rootMargin: "-42% 0px -42% 0px" });
      liste.forEach(function(paar, i){
        var el = document.querySelector(paar[0]);
        if (!el) return;
        el.setAttribute("data-figur-nr", String(i));
        beob.observe(el);
      });
    }
    /* Produktseiten bauen ihren Inhalt erst nach dem Laden auf */
    setTimeout(beobachte, 700);

    /* ————— Blick folgt dem Mauszeiger ————— */
    var blickOffen = false, mx = 0, my = 0;
    if (!G.istTouch){
      window.addEventListener("pointermove", function(e){
        mx = e.clientX; my = e.clientY;
        if (blickOffen || !api) return;
        blickOffen = true;
        requestAnimationFrame(function(){
          blickOffen = false;
          var r = knopf.getBoundingClientRect();
          api.blick((mx - (r.left + r.width / 2)) / (window.innerWidth * 0.5),
                    (my - (r.top + r.height * 0.3)) / (window.innerHeight * 0.6));
        });
      }, { passive: true });
    }

    /* ————— Gelegentlich auf die andere Seite fahren (nur grosse Bildschirme mit Maus) ————— */
    var fahrten = 0;
    function fahre(nachLinks){
      if (faehrt || wurzel.hidden || tippt || !menu.hidden || ruhig) return;
      if (G.istTouch || window.innerWidth < 1100) return;
      var weg = window.innerWidth - wurzel.offsetWidth - 36;
      var ms = Math.max(2400, Math.min(5200, weg / 0.26));
      faehrt = true; fahrten++;
      schweige();
      wurzel.style.transitionDuration = ms + "ms";
      wurzel.style.transform = nachLinks ? "translateX(" + (-weg) + "px)" : "translateX(0)";
      if (api) api.fahren(nachLinks ? -1 : 1, ms);
      wurzel.classList.add("faehrt");
      setTimeout(function(){
        faehrt = false;
        wurzel.classList.remove("faehrt");
        wurzel.setAttribute("data-seite", nachLinks ? "links" : "rechts");
      }, ms + 80);
    }
    var scrollOffen = false;
    window.addEventListener("scroll", function(){
      if (scrollOffen) return;
      scrollOffen = true;
      requestAnimationFrame(function(){
        scrollOffen = false;
        var hoehe = document.documentElement.scrollHeight - window.innerHeight;
        if (hoehe < 1400) return;
        var anteil = window.scrollY / hoehe;
        if (fahrten === 0 && anteil > 0.38) fahre(true);
        else if (fahrten === 1 && anteil > 0.78) fahre(false);
      });
    }, { passive: true });
    window.addEventListener("resize", function(){
      if (wurzel.getAttribute("data-seite") === "links" && !faehrt){
        wurzel.style.transitionDuration = "0ms";
        wurzel.style.transform = "translateX(" + (-(window.innerWidth - wurzel.offsetWidth - 36)) + "px)";
      }
      if (api) api.groesse();
    }, { passive: true });

    /* ————— 3D nachladen, wenn das Gerät es gut verträgt ————— */
    function kannDrei(){
      if (ruhig || G.leistung === "schwach" || G.netz === "langsam") return false;
      try {
        var probe = document.createElement("canvas");
        return !!(window.WebGLRenderingContext && (probe.getContext("webgl2") || probe.getContext("webgl")));
      } catch (e) { return false; }
    }
    function ladeDrei(){
      if (!kannDrei() || wurzel.hidden || !SKRIPT) return;
      var adresse = new URL("figur-3d.js?v=" + VERSION, SKRIPT).href;
      import(adresse).then(function(modul){
        leinwand.hidden = false;
        api = modul.starte(leinwand);
        bild.hidden = true;
        wurzel.classList.add("drei");
      }).catch(function(){ leinwand.hidden = true; bild.hidden = false; });
    }
    function spaeter(){
      if (window.requestIdleCallback) requestIdleCallback(ladeDrei, { timeout: 2500 });
      else setTimeout(ladeDrei, 1200);
    }
    if (document.readyState === "complete") spaeter();
    else window.addEventListener("load", spaeter);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
