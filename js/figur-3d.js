// Kompi in 3D — wird von figur.js nur auf leistungsfähigen Geräten nachgeladen.
// Zeichnet die Figur in eine kleine Leinwand und liefert Befehle für das Verhalten zurück.
import * as THREE from './vendor/three.module.js';
import { buildKompi } from './figur-modell.js?v=20261113a';

export function starte(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const szene = new THREE.Scene();
  const kamera = new THREE.PerspectiveCamera(24, 1, 0.1, 30);
  kamera.position.set(0, 1.02, 5.5);
  kamera.lookAt(0, 0.9, 0);

  szene.add(new THREE.HemisphereLight(0xdde9ff, 0x3a2c14, 1.7));
  const sonne = new THREE.DirectionalLight(0xfff1d6, 2.6);
  sonne.position.set(2.5, 4, 3.5);
  szene.add(sonne);
  const kante = new THREE.DirectionalLight(0x4d9be8, 1.6);
  kante.position.set(-3, 2, -2.5);
  szene.add(kante);

  const k = buildKompi();
  szene.add(k.figur);

  const z = { blickX: 0, blickY: 0, akt: null, start: 0, dauer: 0, richtung: 0, drehung: 0, nadel: 0.6, pause: false, ende: false };

  function groesse() {
    const w = canvas.clientWidth || 132, h = canvas.clientHeight || 168;
    renderer.setSize(w, h, false);
    kamera.aspect = w / h;
    kamera.updateProjectionMatrix();
  }
  groesse();

  let vorher = performance.now();
  function bild(jetzt) {
    if (z.ende) return;
    requestAnimationFrame(bild);
    if (z.pause || document.hidden) { vorher = jetzt; return; }
    const dt = Math.min((jetzt - vorher) / 1000, 0.05);
    vorher = jetzt;
    const t = jetzt / 1000;
    const seit = (jetzt - z.start) / 1000;

    k.rumpf.position.y = 0.78 + Math.sin(t * 2.2) * 0.012;
    const blinzel = (t % 4.2) < 0.13 ? 0.12 : 1;
    k.augen.forEach((a) => { a.scale.y += (blinzel - a.scale.y) * 0.4; });
    k.nadel.rotation.z += ((z.nadel + Math.sin(t * 1.3) * 0.12) - k.nadel.rotation.z) * 0.06;
    k.antenne.rotation.x = Math.sin(t * 3.1) * 0.08;

    let kopfY = z.blickX * 0.7, kopfX = z.blickY * 0.3, armR = 0.5, armL = -0.5, drehZiel = 0, neigung = 0;

    if (z.akt === 'fahren') {
      drehZiel = z.richtung * 1.15;
      neigung = -z.richtung * 0.06;
      k.raeder.forEach((r) => { r.rotation.x += z.richtung * dt * 7; });
      kopfY = 0;
      if (seit * 1000 > z.dauer) z.akt = null;
    } else if (z.akt === 'winken') {
      armR = 2.4 + Math.sin(seit * 11) * 0.35;
      if (seit > 1.8) z.akt = null;
    } else if (z.akt === 'zeigen') {
      armL = -1.55; kopfY = -0.45;
      if (seit > 2.4) { z.akt = null; z.nadel = 0.6; }
    }

    z.drehung += (drehZiel - z.drehung) * 0.1;
    k.figur.rotation.y = z.drehung;
    k.rumpf.rotation.z += (neigung - k.rumpf.rotation.z) * 0.12;
    k.kopf.rotation.y += (kopfY - k.kopf.rotation.y) * 0.1;
    k.kopf.rotation.x += (kopfX - k.kopf.rotation.x) * 0.1;
    k.kopf.rotation.z = Math.sin(t * 0.9) * 0.05;
    k.armRechts.rotation.z += (armR - k.armRechts.rotation.z) * 0.18;
    k.armLinks.rotation.z += (armL - k.armLinks.rotation.z) * 0.18;

    renderer.render(szene, kamera);
  }
  requestAnimationFrame(bild);

  const aktion = (name) => { z.akt = name; z.start = performance.now(); };
  return {
    blick(x, y) { z.blickX = Math.max(-1, Math.min(1, x)); z.blickY = Math.max(-1, Math.min(1, y)); },
    winken() { aktion('winken'); },
    zeigen() { z.nadel = Math.PI / 2; aktion('zeigen'); },
    fahren(richtung, ms) { z.richtung = richtung; z.dauer = ms; aktion('fahren'); },
    pause(an) { z.pause = !!an; },
    groesse,
    beenden() { z.ende = true; renderer.dispose(); },
  };
}
