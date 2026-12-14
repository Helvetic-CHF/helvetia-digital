/* ============================================================
   Produktkatalog — baut Übersicht und Detailseite aus produkte-daten.js
   Braucht: produkte-daten.js, produkte-3d.js, produkte-demos.js
   ============================================================ */
(function(){
  "use strict";

  var ICONS = {
    auge:    'M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z|M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    fenster: 'M3 4h18v16H3zM3 9h18M7 6.5h.01',
    chat:    'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
    bild:    'M3 3h18v18H3zM8.5 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm12.5 6.5-5-5L5 21',
    sprache: 'M4 5h11M9 3v2c0 5-2 8-6 9|M6 12c1.5 3 4 5 8 6M12 21l4-9 4 9M13.7 18h4.6',
    wuerfel: 'M12 3l9 5v8l-9 5-9-5V8z|M12 12l9-4M12 12v9M12 12L3 8',
    telefon: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
    balken:  'M4 20h16M8 16V9M12 16V5M16 16v-4',
    schild:  'M20.8 11.5a9 9 0 1 1-3.3-6.4|M22 4l-9 9-3-3',
    film:    'M2 5h20v14H2z|m10 9 5 3-5 3z',
    knoten:  'M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z|M6 15V9a3 3 0 0 1 3-3h6M18 9v3a3 3 0 0 1-3 3H9',
    beleg:   'M6 2h12v20l-3-2-3 2-3-2-3 2z|M9 8h6M9 12h6',
    offerte: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z|M14 2v6h6M9 15l2 2 4-4',
    buch:    'M4 19.5V5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2.5z|M9 8h7M9 12h5',
    handy:   'M6 2h12v20H6z|M11 18h2',
    daten:   'M12 2c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3z|M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    raster:  'M3 3h18v18H3z|M3 9h18M9 9v12',
    stern:   'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
    hirn:    'M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5.2A3 3 0 0 0 6 17a3 3 0 0 0 3 4V3z|M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5.2A3 3 0 0 1 18 17a3 3 0 0 1-3 4V3z',
    agent:   'M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z|M12 8V4M9 13h.01M15 13h.01M9.5 17h5',
    paragraf:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z|M12 8v5M12 16h.01',
    kappe:   'M22 9 12 5 2 9l10 4z|M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5',
    schere:  'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z|M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12',
    uhr:     'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z|M12 7v5l3 2',
    person:  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2|M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM22 21v-2a4 4 0 0 0-3-3.9',
    haken:   'M20 6 9 17l-5-5',
    kreuz:   'M18 6 6 18M6 6l12 12',
    pfeil:   'M5 12h14M13 6l6 6-6 6',
    zurueck: 'M19 12H5M11 18l-6-6 6-6'
  };

  function icon(name){
    var d = ICONS[name] || ICONS.raster;
    var pfade = d.split("|").map(function(p){ return '<path d="' + p + '"/>'; }).join("");
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + pfade + '</svg>';
  }

  /* Übersetzung + Preise in der aktiven Währung (js/sprache.js, js/waehrung.js) */
  var T = window.T || function(s){ return s; };
  function tx(s){
    return window.HD ? window.HD.text(s) : String(s).replace(/\{\{preis:[\w-]+\|([^}]*)\}\}/g, "$1");
  }

  /* „Nettopreis, zzgl. allfälliger MwSt“ bei EUR/GBP/USD (js/waehrung.js), bei CHF leer */
  function mwstHinweis(){
    return window.HDPreis && window.HDPreis.mwstHinweis ? window.HDPreis.mwstHinweis() : "";
  }

  function esc(t){
    return String(t).replace(/[&<>"]/g, function(z){
      return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[z];
    });
  }

  function nischeVon(id){
    for (var i = 0; i < NISCHEN.length; i++) if (NISCHEN[i].id === id) return NISCHEN[i];
    return NISCHEN[0];
  }
  function produktVon(id){
    if (typeof ALIAS !== "undefined" && ALIAS[id]) id = ALIAS[id];   /* zusammengelegte Produkte */
    for (var i = 0; i < PRODUKTE.length; i++) if (PRODUKTE[i].id === id) return PRODUKTE[i];
    return null;
  }
  /* Ordnet jedes Produkt einer Auswahl im Kontaktformular zu */
  var SICHTBAR = T("Digitale Sichtbarkeit"), WEB = T("Webseiten-Entwicklung"),
      CHAT = T("Chat & Call-Automatisierung"), BERATUNG = T("Sonstiges / Beratung");
  var KATEGORIE = {
    "google-profil":SICHTBAR, "website-basis":WEB, "website-premium":WEB,
    "betreuungs-abo":WEB, "chatbot-basis":CHAT, "telefonassistent":CHAT,
    "ki-bilder":SICHTBAR, "uebersetzung":SICHTBAR, "content-betreuung":SICHTBAR, "werbevideos":SICHTBAR, "clipping":SICHTBAR,
    "ki-pruefung":BERATUNG, "schulung":BERATUNG
  };
  /* Geld-zurück-Garantie je Produktart (Feld garantie in produkte-daten.js); Übersicht auf produkte.html#garantie */
  var GARANTIE = {
    entwurf: { kurz: T("14 Tage Geld-zurück-Garantie ab erstem Entwurf"),
      lang: T("Gefällt Ihnen der erste Entwurf nicht, melden Sie sich innert 14 Tagen nach der Übergabe – Sie erhalten Ihr Geld zurück. Mit Ihrer Freigabe des Entwurfs endet die Garantie.") },
    abo: { kurz: T("Erster Monat mit Geld-zurück-Garantie"),
      lang: T("Sind Sie im ersten Monat nicht zufrieden, melden Sie sich innert 14 Tagen nach dem Start – Sie erhalten die erste Monatsgebühr zurück. Danach ist das Abo monatlich kündbar.") },
    material: { kurz: T("14 Tage Geld-zurück-Garantie, solange nicht verwendet"),
      lang: T("Korrekturrunden sind inklusive. Gefällt Ihnen das Ergebnis trotzdem nicht, melden Sie sich innert 14 Tagen nach der Übergabe – Sie erhalten Ihr Geld zurück, sofern Sie das Material noch nicht verwendet haben.") },
    anfrage: { kurz: T("Erst Klarheit, dann Ihre Entscheidung"),
      lang: T("Bei Vorhaben auf Anfrage klären wir zuerst gemeinsam Umfang und Preis. Erst danach entscheiden Sie, ob und wie es weitergeht.") }
  };

  function anfrageLink(p){
    var kat = KATEGORIE[p.id] || T("Individuelle Lösungen & Apps");
    return "kontakt.html?leistung=" + encodeURIComponent(kat) + "&produkt=" + encodeURIComponent(tx(p.name));
  }

  /* ============================================================
     Übersicht
     ============================================================ */
  /* verweis = true: kleine Karte in einer zweiten Kategorie („Passt auch hierher“) */
  function karteHtml(p, verweis){
    var ton = nischeVon(p.nische).ton;
    var badge = p.badge ? tx(p.badge) : (p.einstieg ? T("Einstieg") : "");
    return '<a class="kp-karte' + (verweis ? ' kp-verweis' : '') + '" href="produkt.html?p=' + encodeURIComponent(p.id) + '">' +
      '<span class="kp-karte-kopf">' +
        '<span class="kp-icon" data-ton="' + ton + '">' + icon(p.icon) + '</span>' +
        (verweis ? '<span class="kp-verweis-label">' + T("Passt auch hierher") + '</span>'
                 : badge ? '<span class="kp-badge"' + (p.badge ? '' : ' data-art="einstieg"') + '>' + esc(badge) + '</span>' : '') +
      '</span>' +
      '<span class="kp-name">' + esc(tx(p.name)) + '</span>' +
      '<span class="kp-kurz">' + esc(tx(p.kurz)) + '</span>' +
      '<span class="kp-preis">' +
        '<span class="kp-preis-zahl" data-ton="' + ton + '">' + esc(tx(p.preis)) + '</span>' +
        (p.preisZusatz ? '<span class="kp-preis-alt">' + esc(tx(p.preisZusatz)) + '</span>' : '') +
      '</span>' +
      (!verweis && p.garantie && p.garantie !== "anfrage" ?
        '<span class="kp-karte-garantie">' + icon("schild") + T("Geld-zurück-Garantie") + '</span>' : '') +
    '</a>';
  }

  /* Spaltenzahl der Kartenreihe nach Anzahl Karten */
  function spaltenFuer(n){
    if (n >= 6) return "3";
    if (n === 5) return "5";
    if (n === 4) return "4";
    if (n <= 2) return "2";
    return "3";
  }

  function baueUebersicht(ziel){
    var html = "";
    var leiste = [];
    NISCHEN.forEach(function(ni){
      /* Kategorie mit eigenem Abschnitt (z. B. Agenten-Werkstatt #agenten): nur Sprung-Knopf, kein Band */
      if (ni.anker){
        if (document.getElementById(ni.anker))
          leiste.push('<a class="kp-chip" href="#' + ni.anker + '" data-ton="' + ni.ton + '">' +
            '<span class="kp-chip-icon">' + icon(ni.icon) + '</span>' + esc(tx(ni.name)) + '</a>');
        return;
      }
      var liste = PRODUKTE.filter(function(p){ return p.nische === ni.id; });
      var verweise = PRODUKTE.filter(function(p){ return p.auch && p.auch.indexOf(ni.id) >= 0; });
      if (!liste.length) return;
      leiste.push('<a class="kp-chip" href="#bereich-' + ni.id + '" data-ton="' + ni.ton + '">' +
        '<span class="kp-chip-icon">' + icon(ni.icon) + '</span>' + esc(tx(ni.name)) + '</a>');
      var zu = !!ni.zugeklappt;
      html +=
        '<section class="kp-band reveal' + (zu ? ' kp-klappbar kp-zu' : '') + '" id="bereich-' + ni.id + '" data-nische="' + ni.id + '" data-ton="' + ni.ton + '">' +
          '<div class="kp-marker">' +
            '<div class="kp-marker-kopf">' +
              '<div class="kp-nr" data-ton="' + ni.ton + '">' + icon(ni.icon) + '</div>' +
              '<div>' +
                '<h2 class="kp-stufe-name">' + esc(tx(ni.name)) + '</h2>' +
                '<div class="kp-spanne" style="color:' + (ni.ton === "gold" ? "var(--gold)" : "var(--blue-bright)") + '">' +
                  esc((liste.length === 1 ? T("1 Produkt") : T("{anzahl} Produkte").replace("{anzahl}", liste.length))) + '</div>' +
              '</div>' +
            '</div>' +
            '<p class="kp-stufe-ziel">' + esc(tx(ni.ziel)) + '</p>' +
            (zu ? '<button type="button" class="kp-aufklapp" aria-expanded="false" aria-controls="karten-' + ni.id + '">' +
                    '<span>' + T("Produkte anzeigen") + '</span>' + icon("pfeil") + '</button>' : '') +
          '</div>' +
          '<div class="kp-karten" id="karten-' + ni.id + '" data-spalten="' + spaltenFuer(liste.length + verweise.length) + '"' + (zu ? ' hidden' : '') + '>' +
            liste.map(function(p){ return karteHtml(p, false); }).join("") +
            verweise.map(function(p){ return karteHtml(p, true); }).join("") +
          '</div>' +
        '</section>';
    });
    var mwst = mwstHinweis();
    if (mwst) html += '<p class="kp-mwst-hinweis">' + esc(mwst) + '</p>';
    ziel.innerHTML = html;
    var leisteZiel = document.getElementById("produkteLeiste");
    if (leisteZiel){
      leisteZiel.innerHTML = leiste.join("");
      leisteZiel.hidden = false;
    }
    klappbarMachen(ziel);
    einblenden();
  }

  /* Bänder mit „zugeklappt“: Knopf oder Kopf antippen öffnet/schliesst die Karten.
     Ein Sprung dorthin (Kategorie-Leiste, Link mit #bereich-…) öffnet das Band automatisch. */
  function klappbarMachen(ziel){
    function setze(band, offen){
      var knopf = band.querySelector(".kp-aufklapp");
      var karten = band.querySelector(".kp-karten");
      if (!knopf || !karten) return;
      karten.hidden = !offen;
      band.classList.toggle("kp-zu", !offen);
      band.classList.toggle("kp-offen", offen);
      knopf.setAttribute("aria-expanded", offen ? "true" : "false");
      knopf.querySelector("span").textContent = offen ? T("Produkte ausblenden") : T("Produkte anzeigen");
    }
    Array.prototype.forEach.call(ziel.querySelectorAll(".kp-klappbar"), function(band){
      var knopf = band.querySelector(".kp-aufklapp");
      knopf.addEventListener("click", function(){ setze(band, knopf.getAttribute("aria-expanded") !== "true"); });
      var kopf = band.querySelector(".kp-marker-kopf");
      if (kopf) kopf.addEventListener("click", function(){ setze(band, knopf.getAttribute("aria-expanded") !== "true"); });
    });
    function oeffneZiel(){
      var id = decodeURIComponent((location.hash || "").slice(1));
      var band = id && document.getElementById(id);
      if (band && band.classList.contains("kp-klappbar")) setze(band, true);
    }
    window.addEventListener("hashchange", oeffneZiel);
    document.addEventListener("click", function(e){
      var a = e.target.closest && e.target.closest('a[href^="#bereich-"]');
      if (!a) return;
      var band = document.getElementById(a.getAttribute("href").slice(1));
      if (band && band.classList.contains("kp-klappbar")) setze(band, true);
    });
    oeffneZiel();
  }

  /* ============================================================
     Detailseite
     ============================================================ */
  function abschnitt(eyebrow, inhalt){
    return '<section class="reveal"><div class="eyebrow">' + esc(eyebrow) + '</div>' + inhalt + '</section>';
  }

  function baueDetail(p){
    var st = nischeVon(p.nische);
    document.title = tx(p.name) + " – Helvetia Digital";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", tx(p.einzeiler));

    document.getElementById("produktKopf").innerHTML =
      '<div class="container">' +
        '<a class="kp-zurueck" href="produkte.html">' + icon("zurueck") + T("Alle Produkte") + '</a>' +
        '<div class="kp-produkt-kopf-inner">' +
          '<div class="kp-produkt-kopf-text">' +
            '<div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;flex-wrap:wrap">' +
              '<a class="kp-stufe-pille" data-ton="' + st.ton + '" href="produkte.html#' + (st.anker || "bereich-" + st.id) + '">' + esc(tx(st.name)) + '</a>' +
              (p.badge ? '<span class="kp-badge">' + esc(tx(p.badge)) + '</span>' : '') +
            '</div>' +
            '<h1 style="font-size:clamp(1.9rem,4vw,2.5rem);line-height:1.12;margin-bottom:16px">' + esc(tx(p.name)) + '</h1>' +
            '<p style="font-size:1.05rem;line-height:1.65;color:var(--muted);font-weight:350;max-width:460px;margin-bottom:26px">' + esc(tx(p.einzeiler)) + '</p>' +
            '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">' +
              '<a class="btn-primary" href="' + anfrageLink(p) + '">' + T("Angebot anfragen") + icon("pfeil") + '</a>' +
              '<span style="font-family:var(--font-display);font-size:1.25rem;font-weight:700;letter-spacing:-.02em;color:' + (st.ton === "gold" ? "var(--gold)" : "var(--blue-bright)") + '">' + esc(tx(p.preis)) +
                (p.preisZusatz ? ' <span style="font-size:.85rem;font-weight:500;color:var(--muted)">' + esc(tx(p.preisZusatz)) + '</span>' : '') +
              '</span>' +
            '</div>' +
            (p.garantie && GARANTIE[p.garantie] ?
              '<a class="kp-garantie-zeile" href="produkte.html#garantie">' + icon("schild") + esc(GARANTIE[p.garantie].kurz) + '</a>' : '') +
          '</div>' +
          '<div class="kp-produkt-visual" id="produktVisual"></div>' +
        '</div>' +
      '</div>';

    if (window.KompassObjekt){
      try { window.KompassObjekt(document.getElementById("produktVisual"), p.objekt); } catch (e) {}
    }

    var h = "";

    /* — Darum geht es: Problem und Ergebnis in je einer Zeile — */
    if (p.problem && p.ergebnis){
      h += abschnitt(T("Darum geht es"),
        '<div class="kp-fokus">' +
          '<div class="kp-fokus-feld" data-art="problem"><div class="kp-fokus-label">' + T("Das Problem") + '</div>' +
            '<p>' + esc(tx(p.problem)) + '</p></div>' +
          '<div class="kp-fokus-pfeil" aria-hidden="true">' + icon("pfeil") + '</div>' +
          '<div class="kp-fokus-feld" data-art="ergebnis"><div class="kp-fokus-label">' + T("Das Ergebnis") + '</div>' +
            '<p>' + esc(tx(p.ergebnis)) + '</p></div>' +
        '</div>');
    }

    /* — Vorher → Nachher — */
    if (p.wandel && p.wandel.length){
      h += abschnitt(T("Was sich für Sie ändert"),
        '<div class="kp-wandel">' +
          '<div class="kp-wandel-kopf" aria-hidden="true"><span>' + T("Vorher") + '</span><span></span><span>' + T("Nachher") + '</span></div>' +
          p.wandel.map(function(w){
            return '<div class="kp-wandel-zeile">' +
              '<div class="kp-wandel-feld" data-art="vorher">' + icon("kreuz") + '<span><span class="kp-nur-vorlesen">' + T("Vorher") + ': </span>' + esc(tx(w[0])) + '</span></div>' +
              '<div class="kp-wandel-pfeil" aria-hidden="true">' + icon("pfeil") + '</div>' +
              '<div class="kp-wandel-feld" data-art="nachher">' + icon("haken") + '<span><span class="kp-nur-vorlesen">' + T("Nachher") + ': </span>' + esc(tx(w[1])) + '</span></div>' +
            '</div>';
          }).join("") +
        '</div>' +
        (p.passt && p.passt.length ?
          '<div class="kp-passt">' +
            '<div class="kp-passt-titel">' + T("Passt zu Ihnen, wenn …") + '</div>' +
            '<ul>' + p.passt.map(function(t){ return '<li>' + esc(tx(t)) + '</li>'; }).join("") + '</ul>' +
            (p.hinweis ? '<p class="kp-hinweis"><b>' + T("Ehrlich gesagt:") + '</b> ' + esc(tx(p.hinweis)) + '</p>' : '') +
          '</div>' : ''));
    }

    h += abschnitt(T("So läuft es ab"),
      '<div class="kp-schritte">' + p.schritte.map(function(s, i){
        return '<div class="kp-schritt"><div class="kp-schritt-nr">' + (i + 1) + '</div>' +
               '<h3>' + esc(tx(s[0])) + '</h3><p>' + esc(tx(s[1])) + '</p></div>';
      }).join("") + '</div>');

    if (p.demo){
      h += abschnitt(T("Live ausprobieren"),
        '<h2 style="font-size:1.5rem;margin-bottom:8px">' + T("Kein Video — der Ablauf läuft wirklich durch") + '</h2>' +
        '<p style="font-size:.95rem;line-height:1.65;color:var(--muted);font-weight:350;max-width:700px;margin-bottom:22px">' +
        T("Drücken Sie auf Start und sehen Sie in zwanzig Sekunden, was passiert.") + '</p>' +
        '<div id="demoZiel"></div>');
    }

    /* — Der ausführliche Text bleibt erhalten, aber eingeklappt — */
    h += '<section class="reveal"><details class="kp-genauer">' +
        '<summary><span>' + T("Genauer erklärt") + '</span>' + icon("pfeil") + '</summary>' +
        '<div class="kp-genauer-inhalt">' +
          '<div><div class="kp-res-titel">' + T("Was das ist") + '</div>' +
            '<p>' + esc(tx(p.wasIstDas)) + '</p></div>' +
          '<div><div class="kp-res-titel">' + T("Ihr Nutzen") + '</div>' +
            '<div class="kp-punkte">' + p.nutzen.map(function(t){
              return '<div class="kp-punkt-zeile">' + icon("haken") + '<span>' + esc(tx(t)) + '</span></div>';
            }).join("") + '</div></div>' +
        '</div>' +
      '</details></section>';

    if (p.varianten && p.varianten.length){
      h += abschnitt(T("Zwei Wege, ein Produkt"),
        '<div class="kp-varianten">' + p.varianten.map(function(v){
          return '<div class="kp-variante">' +
            '<h3>' + esc(tx(v.name)) + '</h3>' +
            '<p>' + esc(tx(v.text)) + '</p>' +
            '<div class="kp-variante-preis" data-ton="' + st.ton + '">' + esc(tx(v.preis)) +
              (v.zusatz ? ' <span>' + esc(tx(v.zusatz)) + '</span>' : '') + '</div>' +
          '</div>';
        }).join("") + '</div>');
    }

    h += abschnitt(T("Preis"),
      '<div class="kp-preisfelder">' +
        '<div class="kp-preisfeld" data-art="ziel">' +
          '<div class="kp-preisfeld-label">' + (p.anfrage || p.varianten ? T("Preis") : T("Festpreis")) + '</div>' +
          '<div class="kp-preisfeld-zahl">' + esc(tx(p.preis)) + '</div>' +
          '<div class="kp-preisfeld-note">' + esc(p.anfrage ? T("Wir erstellen Ihnen ein persönliches Angebot — kostenlos und unverbindlich.") : p.preisZusatz ? tx(p.preisZusatz) : T("Inklusive Einführung und Support. Ratenzahlung möglich.")) + '</div>' +
          (!p.anfrage && mwstHinweis() ? '<div class="kp-preisfeld-note">' + esc(mwstHinweis()) + '</div>' : '') +
        '</div>' +
        '<div class="kp-preisfeld" style="display:flex;flex-direction:column;justify-content:center;gap:12px">' +
          '<p style="font-size:.95rem;line-height:1.6;color:var(--muted);font-weight:350;margin:0">' + T("Im kostenlosen Erstgespräch klären wir, ob dieses Produkt zu Ihrem Vorhaben passt — ehrlich und ohne Verkaufsdruck.") + '</p>' +
          '<a class="btn-ghost" href="termin.html" style="width:fit-content">' + T("Erstgespräch buchen") + '</a>' +
        '</div>' +
      '</div>' +
      (p.garantie && GARANTIE[p.garantie] ?
        '<div class="kp-garantie-feld">' + icon("schild") +
          '<div><div class="kp-preisfeld-label">' + T("Ihre Sicherheit") + '</div>' +
          '<p>' + esc(GARANTIE[p.garantie].lang) + '</p>' +
          '<a href="produkte.html#garantie">' + T("Alle Garantie-Bedingungen") + '</a></div>' +
        '</div>' : ''));

    var naechstes = produktVon(p.danach[0]);
    if (naechstes){
      h += '<section class="kp-danach reveal">' +
             '<div style="max-width:620px">' +
               '<div class="kp-res-titel" style="color:var(--gold)">' + T("Und danach?") + '</div>' +
               '<h2 style="font-size:1.5rem;margin-bottom:8px">' + esc(tx(naechstes.name)) + '</h2>' +
               '<p style="font-size:.95rem;line-height:1.65;color:var(--muted);font-weight:350">' + esc(tx(p.danach[1])) + '</p>' +
             '</div>' +
             '<a class="btn-primary" href="produkt.html?p=' + encodeURIComponent(naechstes.id) + '">' + T("Ansehen") + icon("pfeil") + '</a>' +
           '</section>';
    }

    document.getElementById("produktAbschnitte").innerHTML = h;

    if (p.demo && window.KompassDemo){
      var dz = document.getElementById("demoZiel");
      if (dz){ try { window.KompassDemo(dz, p.demo); } catch (e) { dz.remove(); } }
    }
    einblenden();
  }

  /* Nutzt den Einblend-Mechanismus der Website; Sicherheitsnetz falls er nicht greift */
  function einblenden(){
    var alle = document.querySelectorAll(".reveal:not(.in)");
    if (!alle.length) return;
    if (window.IntersectionObserver){
      var beob = new IntersectionObserver(function(eintraege){
        eintraege.forEach(function(e){
          if (e.isIntersecting){ e.target.classList.add("in"); beob.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -6% 0px" });
      alle.forEach(function(el){ beob.observe(el); });
      /* Sicherheitsnetz: alles, was im Bild ist, wird spätestens nach 0,9 s sichtbar —
         und beim Scrollen alles, was über die Bildunterkante gewandert ist. */
      function nachziehen(){
        document.querySelectorAll(".reveal:not(.in)").forEach(function(el){
          if (el.getBoundingClientRect().top < window.innerHeight + 40) el.classList.add("in");
        });
      }
      setTimeout(nachziehen, 900);
      window.addEventListener("scroll", nachziehen, { passive: true });
      window.addEventListener("resize", nachziehen, { passive: true });
    } else {
      alle.forEach(function(el){ el.classList.add("in"); });
    }
  }

  document.addEventListener("DOMContentLoaded", function(){
    if (typeof PRODUKTE === "undefined" || typeof NISCHEN === "undefined") return;

    var uebersicht = document.getElementById("produkteBaender");
    if (uebersicht){ baueUebersicht(uebersicht); return; }

    var detail = document.getElementById("produktAbschnitte");
    if (detail){
      var id = new URLSearchParams(location.search).get("p");
      var p = id ? produktVon(id) : null;
      if (!p){
        document.getElementById("produktKopf").innerHTML =
          '<div class="container">' +
            '<a class="kp-zurueck" href="produkte.html">' + icon("zurueck") + T("Alle Produkte") + '</a>' +
            '<h1 style="font-size:2rem;margin-bottom:12px">' + T("Produkt nicht gefunden") + '</h1>' +
            '<p style="color:var(--muted)">' + T("Diesen Eintrag gibt es nicht. In der Übersicht finden Sie alle {anzahl} Produkte.").replace("{anzahl}", PRODUKTE.length) + '</p>' +
          '</div>';
        return;
      }
      baueDetail(p);
    }
  });
})();
