/* Agenten-Bereich auf produkte.html (#agenten)
   1. Profilbilder: Kompi im Kostüm vor passendem Hintergrund (alles gezeichnet, keine Fotos).
      Ein Klick auf ein Profil mit mehreren Outfits wechselt das Outfit.
   2. „Interesse melden“-Links: führen aufs Kontaktformular, Leistung + Produkt vorausgefüllt
      (gleicher Weg wie „Angebot anfragen“ in js/produkte.js). Ohne JavaScript: kontakt.html ohne Vorauswahl. */
(function(){
  var bereich = document.getElementById("agenten");
  if (!bereich) return;
  var T = window.T || function(s){ return s; };

  var KOSTUEM = {
    sommer: {
      hinter:
        '<rect x="230" y="40" width="220" height="260" fill="#ffe7b3"/>' +
        '<circle cx="400" cy="92" r="22" fill="#ffc95c"/>' +
        '<rect x="230" y="232" width="220" height="70" fill="#7cc4d8"/>' +
        '<path d="M230 240 q27 -8 55 0 t55 0 t55 0 t55 0 v8 h-220z" fill="#a6dcea"/>' +
        '<rect x="230" y="262" width="220" height="40" fill="#f1d9a7"/>',
      vorne:
        '<ellipse cx="340" cy="103" rx="66" ry="11" fill="#c98a3a"/>' +
        '<path d="M312 103 q4 -40 28 -40 q24 0 28 40 z" fill="#e0a24e"/>' +
        '<rect x="313" y="92" width="54" height="7" fill="#d8232a"/>' +
        '<ellipse cx="340" cy="103" rx="66" ry="11" fill="none" stroke="#a96f28" stroke-width="2"/>' +
        '<rect x="314" y="110" width="22" height="15" rx="6" fill="#141414" stroke="#d9ae63" stroke-width="2"/>' +
        '<rect x="344" y="110" width="22" height="15" rx="6" fill="#141414" stroke="#d9ae63" stroke-width="2"/>' +
        '<line x1="336" y1="116" x2="344" y2="116" stroke="#d9ae63" stroke-width="2"/>' +
        '<line x1="318" y1="114" x2="324" y2="114" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
        '<polygon points="398,212 416,212 407,224" fill="#ff8a65" opacity=".9"/>' +
        '<line x1="407" y1="224" x2="407" y2="234" stroke="#9c733d" stroke-width="2"/>'
    },
    winter: {
      hinter:
        '<rect x="230" y="40" width="220" height="260" fill="#dcecf7"/>' +
        '<polygon points="230,230 300,130 350,190 395,120 450,220 450,302 230,302" fill="#fff"/>' +
        '<polygon points="300,130 285,152 315,152" fill="#c9dcea"/><polygon points="395,120 380,142 410,142" fill="#c9dcea"/>' +
        '<circle cx="262" cy="80" r="3" fill="#fff"/><circle cx="420" cy="70" r="3" fill="#fff"/>' +
        '<circle cx="440" cy="110" r="2" fill="#fff"/><circle cx="250" cy="140" r="2" fill="#fff"/>',
      vorne:
        '<path d="M298 112 q0 -46 42 -46 q42 0 42 46 z" fill="#d8232a"/>' +
        '<rect x="296" y="102" width="88" height="12" rx="6" fill="#fff"/>' +
        '<circle cx="340" cy="64" r="9" fill="#fff"/>' +
        '<rect x="300" y="108" width="80" height="22" rx="11" fill="#ff9f43" stroke="#141414" stroke-width="3"/>' +
        '<path d="M308 112 q30 -4 64 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>' +
        '<line x1="283" y1="227" x2="270" y2="290" stroke="#141414" stroke-width="3"/>' +
        '<line x1="397" y1="227" x2="410" y2="290" stroke="#141414" stroke-width="3"/>'
    },
    werkstatt: {
      grau: true,
      hinter: (function(){
        var s = '<rect x="230" y="40" width="220" height="260" fill="#ece8df"/><g stroke="#d6d0c2" stroke-width="2">';
        for (var i = 0; i < 9; i++) s += '<line x1="' + (230 + i * 28) + '" y1="40" x2="' + (230 + i * 28) + '" y2="300"/>';
        return s + '</g>';
      })(),
      vorne:
        '<path d="M300 110 q0 -44 40 -44 q40 0 40 44 z" fill="#f2b51d"/>' +
        '<rect x="292" y="104" width="96" height="9" rx="4.5" fill="#d99c0c"/>' +
        '<rect x="336" y="68" width="8" height="38" rx="3" fill="#ffd25c"/>' +
        '<g transform="rotate(-30 405 215)"><rect x="401" y="205" width="8" height="34" rx="3" fill="#7b7974"/>' +
        '<circle cx="405" cy="203" r="9" fill="#7b7974"/><circle cx="405" cy="199" r="4" fill="#ece8df"/></g>'
    },
    idee: {
      grau: true,
      hinter: '<rect x="230" y="40" width="220" height="260" fill="#ece8df"/>' +
        '<circle cx="270" cy="90" r="40" fill="#e3ddd0"/><circle cx="420" cy="260" r="50" fill="#e3ddd0"/>',
      vorne:
        '<path d="M300 110 q0 -44 40 -44 q40 0 40 44 z" fill="#f2b51d"/>' +
        '<rect x="292" y="104" width="96" height="9" rx="4.5" fill="#d99c0c"/>' +
        '<rect x="384" y="150" width="44" height="44" rx="8" fill="#fff" stroke="#9c9a92" stroke-width="2"/>' +
        '<path d="M398 164 q8 -9 16 0 q0 7 -8 9 v5" fill="none" stroke="#9c733d" stroke-width="3.5" stroke-linecap="round"/>' +
        '<circle cx="406" cy="185" r="2.4" fill="#9c733d"/>'
    }
  };

  function zeichne(el){
    var liste = el.getAttribute("data-outfits").split(",");
    var k = KOSTUEM[liste[+(el.getAttribute("data-aktiv") || 0)]];
    if (!k) return;
    el.innerHTML = '<svg viewBox="250 50 180 210" aria-hidden="true" focusable="false">' + k.hinter +
      '<g' + (k.grau ? ' opacity=".55" style="filter:grayscale(1)"' : '') + '><use href="#ag-kompi"/></g>' +
      k.vorne + '</svg>';
  }
  Array.prototype.forEach.call(bereich.querySelectorAll("[data-outfits]"), function(el){
    zeichne(el);
    if (el.tagName !== "BUTTON") return;
    el.addEventListener("click", function(){
      var n = el.getAttribute("data-outfits").split(",").length;
      el.setAttribute("data-aktiv", (+(el.getAttribute("data-aktiv") || 0) + 1) % n);
      zeichne(el);
    });
  });

  /* Kontakt-Links (Texte über T(), damit sie in allen Sprachen zum Formular passen) */
  var LEISTUNG = { individuell: T("Individuelle Lösungen & Apps"), beratung: T("Sonstiges / Beratung") };
  var PRODUKT = {
    reise: T("Reise-Agent"),
    "reise-kauf": T("Reise-Agent kaufen"),
    kauf: T("KI-Agent kaufen"),
    idee: T("Idee für einen neuen KI-Agenten"),
    allgemein: T("KI-Agents mieten")
  };
  Array.prototype.forEach.call(bereich.querySelectorAll("[data-interesse]"), function(a){
    var teile = a.getAttribute("data-interesse").split(":");
    var leistung = LEISTUNG[teile[0]], produkt = PRODUKT[teile[1]];
    if (!leistung || !produkt) return;
    a.href = "kontakt.html?leistung=" + encodeURIComponent(leistung) + "&produkt=" + encodeURIComponent(produkt);
  });
})();
