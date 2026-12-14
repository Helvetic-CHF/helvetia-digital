/* Erzeugt die <noscript>-Produktliste für produkte.html aus js/produkte-daten.js
   und setzt sie zwischen die Marken <!-- NOSCRIPT-LISTE:START --> und <!-- NOSCRIPT-LISTE:ENDE -->.
   Aufruf nach jeder Änderung an Produkten oder Preisen:  node tools/noscript-produkte.mjs
   (danach wie immer python3 tools/sprachen-bauen.py) */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const datei = path.join(wurzel, "produkte.html");
const { NISCHEN, PRODUKTE } = vm.runInNewContext(
  fs.readFileSync(path.join(wurzel, "js/produkte-daten.js"), "utf8") + "\n;({ NISCHEN, PRODUKTE })");

const ohnePreisMarke = (s) => String(s).replace(/\{\{preis:[\w-]+\|([^}]*)\}\}/g, "$1");
const esc = (s) => ohnePreisMarke(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const linkTeil = (s) => encodeURIComponent(ohnePreisMarke(s)).replace(/'/g, "%27");

let html = "";
for (const ni of NISCHEN) {
  const liste = PRODUKTE.filter((p) => p.nische === ni.id);
  if (!liste.length) continue;
  html += `      <section class="ohne-js-bereich">
        <h2 style="margin:8px 0 6px">${esc(ni.name)}</h2>
        <p style="color:var(--muted);max-width:640px;margin-bottom:18px">${esc(ni.ziel)}</p>
        <ul class="ohne-js-liste">
${liste.map((p) => `          <li><b>${esc(p.name)}</b> <span class="preis">${esc(p.preis)}</span><br><span>${esc(p.kurz)}</span> <a href="kontakt.html?produkt=${linkTeil(p.name)}">Angebot anfragen</a></li>`).join("\n")}
        </ul>
      </section>
`;
}
const start = "<!-- NOSCRIPT-LISTE:START -->", ende = "<!-- NOSCRIPT-LISTE:ENDE -->";
let seite = fs.readFileSync(datei, "utf8");
const a = seite.indexOf(start), b = seite.indexOf(ende);
if (a < 0 || b < a) { console.error("Marken in produkte.html fehlen"); process.exit(1); }
seite = seite.slice(0, a + start.length) + "\n" + html + "      " + seite.slice(b);
fs.writeFileSync(datei, seite);
console.log("noscript-Liste geschrieben:", PRODUKTE.length, "Produkte");
