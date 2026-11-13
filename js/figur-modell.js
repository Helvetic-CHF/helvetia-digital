// «Kompi» — Begleit-Figur von Helvetia Digital (Variante B «Taschenuhr»), eigenes Design.
// Baut das 3D-Modell aus Grundformen (three.js). Alle beweglichen Teile werden zurückgegeben,
// damit das Verhalten (figur.js / Vorschau) sie einzeln bewegen kann.
// Einheiten: Figur ist rund 1.5 hoch, steht auf y = 0, schaut nach +z.
import * as THREE from './vendor/three.module.js';

export function buildKompi() {
  const M = {
    brass: new THREE.MeshStandardMaterial({ color: 0xd9ae63, metalness: 0.35, roughness: 0.34 }),
    brassDark: new THREE.MeshStandardMaterial({ color: 0x9c733d, metalness: 0.35, roughness: 0.5 }),
    paper: new THREE.MeshStandardMaterial({ color: 0xf0e6cc, metalness: 0, roughness: 0.9 }),
    ink: new THREE.MeshStandardMaterial({ color: 0x1a2233, metalness: 0.1, roughness: 0.5 }),
    red: new THREE.MeshStandardMaterial({ color: 0xd8232a, metalness: 0.1, roughness: 0.45, emissive: 0x4a0508 }),
    visor: new THREE.MeshStandardMaterial({ color: 0x0b1220, metalness: 0.3, roughness: 0.18 }),
    eye: new THREE.MeshStandardMaterial({ color: 0xbfe0ff, emissive: 0x6db4ff, emissiveIntensity: 1.6, roughness: 0.4 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x2b3547, metalness: 0, roughness: 0.8 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xdde8ee, metalness: 0.1, roughness: 0.05, transparent: true, opacity: 0.16 }),
  };
  const mesh = (geo, mat) => new THREE.Mesh(geo, mat);

  const figur = new THREE.Group();
  figur.name = 'kompi';

  // Alles ausser den Rädern wippt gemeinsam.
  const rumpf = new THREE.Group();
  rumpf.position.y = 0.78;
  figur.add(rumpf);

  // ---- Körper: Kompassgehäuse (stehende Scheibe, Zifferblatt nach vorn) ----
  const gehaeuse = mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.24, 64), M.brass);
  gehaeuse.rotation.x = Math.PI / 2;
  rumpf.add(gehaeuse);

  const wulstV = mesh(new THREE.TorusGeometry(0.42, 0.045, 20, 72), M.brass);
  wulstV.position.z = 0.12;
  rumpf.add(wulstV);
  const wulstH = wulstV.clone();
  wulstH.position.z = -0.12;
  rumpf.add(wulstH);

  const ringInnen = mesh(new THREE.RingGeometry(0.335, 0.385, 64), M.brassDark);
  ringInnen.position.z = 0.123;
  rumpf.add(ringInnen);

  const blatt = mesh(new THREE.CircleGeometry(0.335, 64), M.paper);
  blatt.position.z = 0.122;
  rumpf.add(blatt);

  // Striche auf dem Zifferblatt
  for (let i = 0; i < 12; i++) {
    const lang = i % 3 === 0;
    const strich = mesh(new THREE.PlaneGeometry(lang ? 0.018 : 0.01, lang ? 0.06 : 0.035), M.brassDark);
    const w = (i / 12) * Math.PI * 2;
    const r = lang ? 0.285 : 0.297;
    strich.position.set(Math.sin(w) * r, Math.cos(w) * r, 0.1235);
    strich.rotation.z = -w;
    rumpf.add(strich);
  }

  // Nadel (dreht um z)
  const nadel = new THREE.Group();
  nadel.position.z = 0.135;
  const spitze = (mat, richtung) => {
    const f = new THREE.Shape();
    f.moveTo(0, 0.25 * richtung);
    f.lineTo(0.048, 0);
    f.lineTo(-0.048, 0);
    f.closePath();
    return mesh(new THREE.ExtrudeGeometry(f, { depth: 0.012, bevelEnabled: false }), mat);
  };
  nadel.add(spitze(M.red, 1), spitze(M.ink, -1));
  const stift = mesh(new THREE.SphereGeometry(0.035, 20, 16), M.brass);
  stift.position.z = 0.016;
  nadel.add(stift);
  rumpf.add(nadel);

  const glas = mesh(new THREE.CircleGeometry(0.385, 64), M.glass);
  glas.position.z = 0.16;
  rumpf.add(glas);

  // ---- Krone (Hals) ----
  const krone = mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.12, 24), M.brassDark);
  krone.position.y = 0.5;
  rumpf.add(krone);

  // ---- Kopf: Kuppel mit Visier ----
  const kopf = new THREE.Group();
  kopf.position.y = 0.55;
  rumpf.add(kopf);

  const kuppel = mesh(new THREE.SphereGeometry(0.4, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), M.brass);
  kopf.add(kuppel);
  const boden = mesh(new THREE.CircleGeometry(0.4, 48), M.brassDark);
  boden.rotation.x = Math.PI / 2;
  kopf.add(boden);
  const kragen = mesh(new THREE.TorusGeometry(0.4, 0.028, 14, 64), M.brassDark);
  kragen.rotation.x = Math.PI / 2;
  kopf.add(kragen);

  // Visier: dunkles, abgerundetes Band, das vorn leicht aus der Kuppel schaut
  const visier = mesh(new THREE.SphereGeometry(0.4, 40, 24), M.visor);
  visier.scale.set(0.8, 0.36, 0.62);
  visier.position.set(0, 0.17, 0.17);
  kopf.add(visier);

  // Augen: zwei leuchtende Pillen
  const augen = [];
  for (const x of [-0.115, 0.115]) {
    const auge = mesh(new THREE.CapsuleGeometry(0.036, 0.062, 8, 16), M.eye);
    auge.position.set(x, 0.175, 0.405);
    auge.scale.z = 0.55;
    kopf.add(auge);
    augen.push(auge);
  }

  // Antenne mit rotem Punkt
  const antenne = new THREE.Group();
  antenne.position.set(0.2, 0.33, -0.02);
  antenne.rotation.z = -0.5;
  const stab = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 10), M.brassDark);
  stab.position.y = 0.12;
  const punkt = mesh(new THREE.SphereGeometry(0.048, 20, 16), M.red);
  punkt.position.y = 0.26;
  antenne.add(stab, punkt);
  kopf.add(antenne);

  // ---- Arme ----
  const arm = (seite) => {
    const g = new THREE.Group();
    g.position.set(0.45 * seite, 0.02, 0);
    const stange = mesh(new THREE.CapsuleGeometry(0.036, 0.2, 6, 12), M.brassDark);
    stange.position.y = -0.13;
    const hand = mesh(new THREE.SphereGeometry(0.062, 20, 16), M.brass);
    hand.position.y = -0.28;
    g.add(stange, hand);
    g.rotation.z = 0.5 * seite;
    rumpf.add(g);
    return g;
  };
  const armLinks = arm(-1);
  const armRechts = arm(1);

  // ---- Fahrwerk: Achse + zwei grosse Räder ----
  const achse = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.8, 12), M.brassDark);
  achse.rotation.z = Math.PI / 2;
  achse.position.y = 0.2;
  figur.add(achse);
  const stuetze = mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.16, 16), M.brassDark);
  stuetze.position.y = 0.27;
  figur.add(stuetze);

  const raeder = [];
  for (const seite of [-1, 1]) {
    const rad = new THREE.Group();
    rad.position.set(0.43 * seite, 0.2, 0);
    const reifen = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.13, 40), M.rubber);
    reifen.rotation.z = Math.PI / 2;
    const kappe = mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.15, 24), M.brass);
    kappe.rotation.z = Math.PI / 2;
    rad.add(reifen, kappe);
    for (const kante of [-0.066, 0.066]) {
      const felge = mesh(new THREE.TorusGeometry(0.2, 0.012, 10, 48), M.brass);
      felge.rotation.y = Math.PI / 2;
      felge.position.x = kante;
      rad.add(felge);
    }
    // Speichen-Marken, damit man die Drehung sieht
    for (let i = 0; i < 3; i++) {
      const marke = mesh(new THREE.BoxGeometry(0.135, 0.03, 0.05), M.brassDark);
      const w = (i / 3) * Math.PI * 2;
      marke.position.set(0, Math.cos(w) * 0.14, Math.sin(w) * 0.14);
      marke.rotation.x = w;
      rad.add(marke);
    }
    figur.add(rad);
    raeder.push(rad);
  }

  figur.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

  return { figur, rumpf, kopf, augen, nadel, antenne, armLinks, armRechts, raeder };
}
