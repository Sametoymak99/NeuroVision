// =========================================================================
// THEME & PRESENTATION FULLSCREEN CONTROLS
// =========================================================================
const themeBtn = document.getElementById('themeToggleBtn');
const themeIcon = document.getElementById('themeIcon');
const fullscreenBtn = document.getElementById('fullscreenBtn');

themeBtn.addEventListener('click', () => {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
});

fullscreenBtn.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
});

// =========================================================================
// PART 1: HIGH-DETAIL 3D ANATOMICAL HEAD + SMART GLASSES + V1 CORTEX
// =========================================================================
const headCanvas = document.getElementById('head3d');
const hCtx = headCanvas.getContext('2d');

const COMPONENTS = {
  camera: {
    category: 'OPTİK ALGILAMA',
    stage: 'Aşama 1 & 6',
    name: '1. Stereo / RGB Kamera Modülü',
    summary: 'Gözlük köprüsü ve sağ çerçeve köşesine entegre kamera; çevreyi gerçek zamanlı tarar. Nesne tanıma, segmentasyon, derinlik tahmini ve hareket vektörleri için temel veri kaynağıdır.',
    tags: ['OpenCV', 'YOLOv8/v11', 'Monocular/Stereo Depth', 'Optical Flow'],
    note: 'Mühendislik Notu: İlk prototipte telefon kamerası veya mini USB kamera ile başlanabilir; metrik mesafe hassasiyeti için ileride stereo kamera veya derinlik sensörü eklenebilir.'
  },
  compute: {
    category: 'İŞLEM & SİNYAL KODLAMA',
    stage: 'Aşama 4, 5 & 6',
    name: '2. İşlem Birimi & Kablosuz Aktarım',
    summary: 'Ortak Sahne Modelini oluşturur; görsel öznitelikleri Neural Encoder ile elektrot uyarım örüntülerine dönüştürürken anlamsal veriyi sesli asistana yönlendirir.',
    tags: ['PyTorch', 'Ortak Sahne Modeli', 'Neural Encoder', 'Wi-Fi / BLE Aktarım'],
    note: 'Mühendislik Notu: Gözlüğün ısınmaması ve hafif kalması için ağır GPU modelleri ilk prototipte harici bilgisayar veya akıllı telefon üzerinde koşturulur.'
  },
  mic: {
    category: 'DOĞAL DİL GİRİŞİ',
    stage: 'Aşama 3 & 6',
    name: '3. Yönlü Mikrofon (ASR Girişi)',
    summary: 'Kullanıcının doğal dildeki sorularını ("Önümde ne var?", "Bardağımı bul", "İkinci paragrafı oku") ortam gürültüsünden ayıklayarak konuşma tanıma sistemine aktarır.',
    tags: ['Whisper ASR', 'Sesli Komut', 'Gürültü Filtreleme'],
    note: 'Mühendislik Notu: Eller serbest (hands-free) etkileşim sağlar; görme engelli bireyin ekran veya fiziksel tuş arama ihtiyacını ortadan kaldırır.'
  },
  speaker: {
    category: 'İŞİTSEL DESTEK KANALI',
    stage: 'Aşama 3 & 6',
    name: '4. Açık Kulak (Open-Ear) Hoparlör',
    summary: 'Dış ortam seslerini (trafik, ayak sesi) kapatmadan yapay zekâ asistanının yönlendirmelerini ve proaktif tehlike uyarılarını kullanıcıya seslendirir.',
    tags: ['Text-to-Speech (TTS)', 'Proaktif Uyarı', 'Açık Kulak Ergonomisi'],
    note: 'Kritik Ayrım: Kulak çevresindeki ses bileşenleri görsel korteksi uyarmaz; yalnızca işitsel asistan kanalını taşır.'
  },
  power: {
    category: 'ENERJİ YÖNETİMİ',
    stage: 'Aşama 6',
    name: '5. Dengeli Güç ve Batarya Modülü',
    summary: 'Sol gözlük sapının arka kısmına yerleştirilerek ön kamera ağırlığını dengeler. Sensör ve kablosuz iletişim modüllerini besler.',
    tags: ['Ağırlık Dengesi', 'Düşük Güç Tüketimi', 'Ergonomik Dağılım'],
    note: 'Mühendislik Notu: Gün boyu konforlu kullanım için hesaplama yükünü harici birime devretmek pil ömrünü ciddi ölçüde uzatır.'
  },
  cortex: {
    category: 'NÖROPROTEZ HEDEFİ (SİMÜLASYON)',
    stage: 'Aşama 4',
    name: '6. V1 Görsel Korteks & 96-Elektrot Matrisi',
    summary: 'Başın arka (oksipital) bölgesindeki birincil görsel korteksi temsil eder. Neural Encoder tarafından üretilen uzamsal-zamansal kodların oluşturduğu fosfen algısı burada simüle edilir.',
    tags: ['Dynaphos', 'BionicVisionXR', '96-Kanal Elektrot', 'Fosfen Modeli'],
    note: 'Etik & Klinik Not: Bilgisayar mühendisliği prototipi gerçek beyin uyarımı yapmaz; kortikal uyarım bilimsel literatürdeki matematiksel modellerle bilgisayar ortamında simüle edilir.'
  }
};

let activeComp = 'camera';
function selectComponent(key) {
  activeComp = key;
  const c = COMPONENTS[key];
  document.getElementById('compCategory').textContent = c.category;
  document.getElementById('compStage').textContent = c.stage;
  document.getElementById('compName').textContent = c.name;
  document.getElementById('compSummary').textContent = c.summary;
  document.getElementById('compEngineeringNote').textContent = c.note;
  document.getElementById('compTechTags').innerHTML = c.tags
    .map(t => `<span class="tech-chip">${t}</span>`)
    .join('');
  document.querySelectorAll('.comp-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.comp === key);
  });
}
document.querySelectorAll('.comp-btn').forEach(b => {
  b.addEventListener('click', () => selectComponent(b.dataset.comp));
});
selectComponent('camera');

// High-resolution anatomical head + neck/shoulders silhouette mesh
const headMeshTris = [];
(function buildHighResHead() {
  const rings = [
    { y: -128, rx: 78, rz: 48, zOff: -12 }, // upper shoulder base
    { y: -108, rx: 46, rz: 42, zOff: -10 }, // lower neck
    { y: -88,  rx: 40, rz: 42, zOff: -8 },  // mid neck
    { y: -68,  rx: 45, rz: 52, zOff: 2 },   // under chin
    { y: -50,  rx: 53, rz: 65, zOff: 12 },  // jawline
    { y: -30,  rx: 60, rz: 75, zOff: 13 },  // mouth
    { y: -10,  rx: 65, rz: 80, zOff: 11 },  // cheekbones
    { y: 12,   rx: 68, rz: 84, zOff: 7 },   // eyes & nose bridge
    { y: 34,   rx: 70, rz: 86, zOff: 3 },   // brow ridge
    { y: 58,   rx: 67, rz: 84, zOff: -1 },  // forehead
    { y: 80,   rx: 57, rz: 74, zOff: -4 },  // upper cranium
    { y: 98,   rx: 40, rz: 52, zOff: -6 },  // dome
    { y: 110,  rx: 20, rz: 26, zOff: -6 },  // crown
    { y: 114,  rx: 4,  rz: 5,  zOff: -6 }   // apex
  ];
  const segs = 36;
  const grid = rings.map(r => {
    const row = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      let x = Math.sin(a) * r.rx;
      let z = Math.cos(a) * r.rz + r.zOff;

      // Sculpted nose bridge & tip
      const frontness = Math.max(0, Math.cos(a));
      if (r.y >= -12 && r.y <= 24 && frontness > 0.87) {
        const nf = (frontness - 0.87) / 0.13;
        z += nf * (r.y === -10 ? 18 : 13);
      }
      // Subtle eye socket contour
      if (r.y === 12 && Math.abs(Math.sin(a)) > 0.22 && Math.abs(Math.sin(a)) < 0.62 && Math.cos(a) > 0.72) {
        z -= 5.5;
      }
      // Subtle ear contour on sides
      if ((r.y === -10 || r.y === 12) && Math.abs(Math.abs(Math.sin(a)) - 0.98) < 0.06 && Math.abs(z) < 18) {
        x += Math.sign(x) * 5.5;
      }
      row.push([x, r.y, z]);
    }
    return row;
  });

  for (let r = 0; r < grid.length - 1; r++) {
    for (let i = 0; i < segs; i++) {
      const ni = (i + 1) % segs;
      const p0 = grid[r][i], p1 = grid[r][ni], p2 = grid[r + 1][ni], p3 = grid[r + 1][i];
      headMeshTris.push([p0, p1, p2]);
      headMeshTris.push([p0, p2, p3]);
    }
  }
})();

// Volumetric Brain Gyri Points + V1 Occipital Lobe
const brainNodes = [];
for (let lat = -0.55; lat <= 1.25; lat += 0.24) {
  for (let lon = 0; lon < Math.PI * 2; lon += 0.24) {
    const r = 51;
    const fold = 1 + 0.055 * Math.sin(lon * 7) * Math.cos(lat * 6);
    const x = Math.sin(lon) * Math.cos(lat) * r * 0.90 * fold;
    const y = 39 + Math.sin(lat) * r * 0.80 * fold;
    const z = -5 + Math.cos(lon) * Math.cos(lat) * r * 1.15 * fold;
    const v1 = z < -36 && y > 10 && y < 60;
    brainNodes.push({ p: [x, y, z], v1 });
  }
}

// 96-Channel Microelectrode Array on V1
const v1Electrodes = [];
for (let r = 0; r < 8; r++) {
  for (let c = 0; c < 12; c++) {
    const u = (c - 5.5) * 5.1;
    const v = 18 + r * 4.7;
    const z = -66 + (u * u) * 0.009 + Math.abs(v - 36) * 0.11;
    v1Electrodes.push({ p: [u, v, z], idx: r * 12 + c });
  }
}

let targetRotY = 0.56, targetRotX = 0.13;
let curRotY = 0.56, curRotX = 0.13;
let camZoom = 1.02;
let dragging3d = false, prevX = 0, prevY = 0;
let autoSpin = true;
let show3dLabels = true;
let xrayFactor = 0.64;
let clock3d = 0;
let clickablePins = [];

document.getElementById('xrayRange').addEventListener('input', e => xrayFactor = e.target.value / 100);
document.getElementById('spinCheck').addEventListener('change', e => autoSpin = e.target.checked);
document.getElementById('pinLabelsCheck').addEventListener('change', e => show3dLabels = e.target.checked);

const CAM_ANGLES = {
  iso:   { rx: 0.13, ry: 0.56 },
  front: { rx: 0.05, ry: 0.0 },
  side:  { rx: 0.07, ry: 1.54 },
  back:  { rx: 0.14, ry: 3.14 }
};
document.querySelectorAll('.cam-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const a = CAM_ANGLES[btn.dataset.cam];
    targetRotX = a.rx;
    targetRotY = a.ry;
    autoSpin = false;
    document.getElementById('spinCheck').checked = false;
    document.querySelectorAll('.cam-btn').forEach(b => b.classList.toggle('active', b === btn));
  });
});

headCanvas.addEventListener('pointerdown', e => {
  dragging3d = true;
  prevX = e.clientX;
  prevY = e.clientY;
  const rect = headCanvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  for (const pin of clickablePins) {
    if ((mx - pin.x) ** 2 + (my - pin.y) ** 2 < 280) {
      selectComponent(pin.key);
      break;
    }
  }
});
window.addEventListener('pointermove', e => {
  if (!dragging3d) return;
  targetRotY += (e.clientX - prevX) * 0.008;
  targetRotX = Math.max(-0.95, Math.min(0.95, targetRotX + (e.clientY - prevY) * 0.008));
  prevX = e.clientX;
  prevY = e.clientY;
});
window.addEventListener('pointerup', () => dragging3d = false);
headCanvas.addEventListener('wheel', e => {
  e.preventDefault();
  camZoom = Math.max(0.74, Math.min(1.65, camZoom - e.deltaY * 0.001));
}, { passive: false });

function proj3D(pt, w, h) {
  const cy = Math.cos(curRotY), sy = Math.sin(curRotY);
  const cx = Math.cos(curRotX), sx = Math.sin(curRotX);
  const x1 = pt[0] * cy - pt[2] * sy;
  const z1 = pt[0] * sy + pt[2] * cy;
  const y2 = pt[1] * cx - z1 * sx;
  const z2 = pt[1] * sx + z1 * cx;
  const fov = 475 * camZoom;
  const dist = 430;
  const s = fov / (dist - z2);
  return { x: w * 0.5 + x1 * s, y: h * 0.50 - y2 * s, z: z2, s, rx: x1, ry: y2, rz: z2 };
}

function render3DHead() {
  const dpr = window.devicePixelRatio || 1;
  const rect = headCanvas.getBoundingClientRect();
  if (headCanvas.width !== Math.floor(rect.width * dpr) || headCanvas.height !== Math.floor(rect.height * dpr)) {
    headCanvas.width = Math.floor(rect.width * dpr);
    headCanvas.height = Math.floor(rect.height * dpr);
  }
  const w = rect.width, h = rect.height;
  hCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  hCtx.clearRect(0, 0, w, h);

  if (autoSpin && !dragging3d) targetRotY += 0.0038;
  curRotY += (targetRotY - curRotY) * 0.11;
  curRotX += (targetRotX - curRotX) * 0.11;
  clock3d += 0.035;

  // Subtle floor reference halo
  hCtx.beginPath();
  for (let i = 0; i <= 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const pr = proj3D([Math.sin(a) * 95, -132, Math.cos(a) * 95 - 8], w, h);
    if (i === 0) hCtx.moveTo(pr.x, pr.y);
    else hCtx.lineTo(pr.x, pr.y);
  }
  hCtx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
  hCtx.lineWidth = 1;
  hCtx.stroke();

  // 1. Internal Brain Nodes
  for (const bn of brainNodes) {
    const p = proj3D(bn.p, w, h);
    const depthAlpha = Math.max(0.16, Math.min(1, (p.z + 110) / 190));
    hCtx.beginPath();
    hCtx.arc(p.x, p.y, bn.v1 ? 2.7 * p.s * 0.85 : 1.85 * p.s * 0.8, 0, Math.PI * 2);
    hCtx.fillStyle = bn.v1
      ? `rgba(52, 211, 153, ${(0.36 + xrayFactor * 0.56) * depthAlpha})`
      : `rgba(125, 211, 252, ${(0.10 + xrayFactor * 0.25) * depthAlpha})`;
    hCtx.fill();
  }

  // 2. 96-Channel V1 Microelectrode Array
  for (const el of v1Electrodes) {
    const p = proj3D(el.p, w, h);
    const lit = Math.sin(clock3d * 3.2 - el.idx * 0.24) > 0.36;
    hCtx.beginPath();
    hCtx.arc(p.x, p.y, lit ? 2.5 * p.s * 0.92 : 1.25, 0, Math.PI * 2);
    hCtx.fillStyle = lit ? 'rgba(110, 231, 183, 0.96)' : 'rgba(52, 211, 153, 0.26)';
    hCtx.fill();
  }

  // 3. Phong/Rim Shaded Translucent Anatomical Shell
  const skinOpacity = Math.max(0.08, (1 - xrayFactor * 0.78) * 0.76);
  const sortedTris = [];
  for (const tri of headMeshTris) {
    const a = proj3D(tri[0], w, h);
    const b = proj3D(tri[1], w, h);
    const c = proj3D(tri[2], w, h);
    const crossZ = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    if (crossZ > 0) continue;
    const ux = b.rx - a.rx, uy = b.ry - a.ry, uz = b.rz - a.rz;
    const vx = c.rx - a.rx, vy = c.ry - a.ry, vz = c.rz - a.rz;
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    const light = Math.max(0.14, nx * 0.36 + ny * 0.46 + nz * 0.81);
    const rim = Math.pow(1 - Math.abs(nz), 2.4);
    sortedTris.push({ a, b, c, z: (a.z + b.z + c.z) / 3, light, rim });
  }
  sortedTris.sort((t1, t2) => t1.z - t2.z);

  for (const t of sortedTris) {
    hCtx.beginPath();
    hCtx.moveTo(t.a.x, t.a.y);
    hCtx.lineTo(t.b.x, t.b.y);
    hCtx.lineTo(t.c.x, t.c.y);
    hCtx.closePath();
    const r = Math.round(24 + t.light * 72 + t.rim * 58);
    const g = Math.round(46 + t.light * 102 + t.rim * 96);
    const b = Math.round(78 + t.light * 136 + t.rim * 120);
    hCtx.fillStyle = `rgba(${r},${g},${b},${skinOpacity})`;
    hCtx.fill();
    hCtx.strokeStyle = `rgba(148, 163, 184, ${skinOpacity * 0.20})`;
    hCtx.lineWidth = 0.5;
    hCtx.stroke();
  }

  // 4. Industrial-Design Smart Glasses (Lenses + Specular Glint + Sculpted Arms)
  const leftLens = [[-10, 23, 90], [-54, 25, 84], [-57, 6, 82], [-13, 6, 88]];
  const rightLens = [[10, 23, 90], [54, 25, 84], [57, 6, 82], [13, 6, 88]];
  [leftLens, rightLens].forEach(poly => {
    hCtx.beginPath();
    poly.forEach((pt, idx) => {
      const p = proj3D(pt, w, h);
      if (idx === 0) hCtx.moveTo(p.x, p.y);
      else hCtx.lineTo(p.x, p.y);
    });
    hCtx.closePath();
    hCtx.fillStyle = 'rgba(56, 189, 248, 0.22)';
    hCtx.fill();
    hCtx.strokeStyle = '#38bdf8';
    hCtx.lineWidth = 2.8;
    hCtx.stroke();
  });

  // Metallic Frame & Temple Arms
  const frameStrokes = [
    [[-54, 25, 84], [-10, 23, 90], [0, 24, 93], [10, 23, 90], [54, 25, 84]],
    [[-55, 21, 83], [-69, 20, 38], [-68, 17, -26], [-60, 6, -42]],
    [[55, 21, 83], [69, 20, 38], [68, 17, -26], [60, 6, -42]]
  ];
  hCtx.lineCap = 'round';
  hCtx.lineJoin = 'round';
  for (const s of frameStrokes) {
    hCtx.beginPath();
    s.forEach((pt, i) => {
      const p = proj3D(pt, w, h);
      if (i === 0) hCtx.moveTo(p.x, p.y);
      else hCtx.lineTo(p.x, p.y);
    });
    hCtx.strokeStyle = '#f1f5f9';
    hCtx.lineWidth = 3.8;
    hCtx.stroke();
  }

  // Stereo Camera Lens Rings on Frame Corners
  [[-50, 22, 86], [50, 22, 86]].forEach(camL => {
    const pc = proj3D(camL, w, h);
    hCtx.beginPath();
    hCtx.arc(pc.x, pc.y, 4.2 * pc.s * 0.85, 0, Math.PI * 2);
    hCtx.fillStyle = '#020617';
    hCtx.fill();
    hCtx.strokeStyle = '#38bdf8';
    hCtx.lineWidth = 1.8;
    hCtx.stroke();
  });

  // 5. Camera FOV Scanning Frustum
  const camPt = [50, 22, 86];
  const coneCorners = [[90, 50, 196], [14, 50, 196], [14, -10, 196], [90, -10, 196]];
  const pCam = proj3D(camPt, w, h);
  hCtx.lineWidth = 1;
  coneCorners.forEach(cc => {
    const pc = proj3D(cc, w, h);
    hCtx.beginPath();
    hCtx.moveTo(pCam.x, pCam.y);
    hCtx.lineTo(pc.x, pc.y);
    hCtx.strokeStyle = 'rgba(56, 189, 248, 0.30)';
    hCtx.stroke();
  });
  hCtx.beginPath();
  coneCorners.forEach((cc, i) => {
    const pc = proj3D(cc, w, h);
    if (i === 0) hCtx.moveTo(pc.x, pc.y);
    else hCtx.lineTo(pc.x, pc.y);
  });
  hCtx.closePath();
  hCtx.fillStyle = 'rgba(56, 189, 248, 0.07)';
  hCtx.fill();
  hCtx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
  hCtx.stroke();

  // 6. Dual Signal Pathways
  function drawSignalLine(pts, color, speed) {
    hCtx.beginPath();
    pts.forEach((pt, i) => {
      const p = proj3D(pt, w, h);
      if (i === 0) hCtx.moveTo(p.x, p.y);
      else hCtx.lineTo(p.x, p.y);
    });
    hCtx.strokeStyle = color;
    hCtx.lineWidth = 1.8;
    hCtx.setLineDash([5, 4]);
    hCtx.stroke();
    hCtx.setLineDash([]);

    for (const offset of [0, 0.5]) {
      const prog = ((clock3d * speed * 0.25 + offset) % 1) * (pts.length - 1);
      const idx = Math.floor(prog);
      const f = prog - idx;
      const a = pts[idx], b = pts[idx + 1];
      const pk = proj3D([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f], w, h);
      hCtx.beginPath();
      hCtx.arc(pk.x, pk.y, 4.2, 0, Math.PI * 2);
      hCtx.fillStyle = color;
      hCtx.fill();
    }
  }

  drawSignalLine([[50, 22, 86], [69, 20, 38], [56, 26, -12], [28, 34, -48], [0, 36, -66]], '#38bdf8', 1.2);
  drawSignalLine([[69, 20, 38], [68, 16, -6], [66, 10, -24]], '#f59e0b', 1.6);

  // Open-ear acoustic waves
  const earP = proj3D([66, 10, -24], w, h);
  for (let k = 0; k < 2; k++) {
    const rad = 6 + ((clock3d * 12 + k * 9) % 18);
    hCtx.beginPath();
    hCtx.arc(earP.x, earP.y, rad, -0.8, 0.8);
    hCtx.strokeStyle = `rgba(245, 158, 11, ${1 - (rad - 6) / 18})`;
    hCtx.lineWidth = 1.6;
    hCtx.stroke();
  }

  // 7. Clean Callout Leader Pins
  const pinDefs = [
    { key: 'camera',  label: '1. Kamera',     p: [50, 24, 87],  col: '#38bdf8', dx: 18, dy: -16 },
    { key: 'compute', label: '2. İşlemci',    p: [69, 21, 36],  col: '#38bdf8', dx: 20, dy: -14 },
    { key: 'mic',     label: '3. Mikrofon',   p: [62, 11, 64],  col: '#f59e0b', dx: 18, dy: 16 },
    { key: 'speaker', label: '4. Hoparlör',   p: [66, 10, -24], col: '#f59e0b', dx: 18, dy: 14 },
    { key: 'power',   label: '5. Batarya',    p: [-68, 19, 18], col: '#94a3b8', dx: -86, dy: -14 },
    { key: 'cortex',  label: '6. V1 Korteks', p: [0, 38, -68],  col: '#34d399', dx: 20, dy: -18 }
  ];

  clickablePins = pinDefs.map(d => ({ ...d, ...proj3D(d.p, w, h) }));
  for (const pin of clickablePins) {
    const sel = pin.key === activeComp;
    if (sel) {
      hCtx.beginPath();
      hCtx.arc(pin.x, pin.y, 12 + Math.sin(clock3d * 4) * 2, 0, Math.PI * 2);
      hCtx.strokeStyle = pin.col;
      hCtx.lineWidth = 1.5;
      hCtx.stroke();
    }
    hCtx.beginPath();
    hCtx.arc(pin.x, pin.y, sel ? 6 : 4.6, 0, Math.PI * 2);
    hCtx.fillStyle = sel ? pin.col : '#060b16';
    hCtx.fill();
    hCtx.lineWidth = 2;
    hCtx.strokeStyle = pin.col;
    hCtx.stroke();

    if (show3dLabels || sel) {
      hCtx.font = sel ? '700 11.5px Plus Jakarta Sans, sans-serif' : '600 11px Inter, sans-serif';
      const tw = hCtx.measureText(pin.label).width;
      const lx = pin.x + pin.dx;
      const ly = pin.y + pin.dy;

      // Leader line
      hCtx.beginPath();
      hCtx.moveTo(pin.x, pin.y);
      hCtx.lineTo(pin.dx < 0 ? lx + tw + 14 : lx, ly + 10);
      hCtx.strokeStyle = sel ? pin.col : 'rgba(148, 163, 184, 0.45)';
      hCtx.lineWidth = 1;
      hCtx.stroke();

      hCtx.fillStyle = sel ? 'rgba(8, 14, 28, 0.96)' : 'rgba(8, 14, 28, 0.80)';
      hCtx.strokeStyle = sel ? pin.col : 'rgba(148, 163, 184, 0.32)';
      hCtx.beginPath();
      hCtx.roundRect(lx, ly, tw + 14, 21, 6);
      hCtx.fill();
      hCtx.stroke();
      hCtx.fillStyle = '#f8fafc';
      hCtx.fillText(pin.label, lx + 7, ly + 14.5);
    }
  }

  requestAnimationFrame(render3DHead);
}

// =========================================================================
// PART 2: LIVE INTERACTIVE DAILY LIFE CONSOLE + WEBCAM + TTS EQUALIZER
// =========================================================================
const povCanvas = document.getElementById('povCanvas');
const povCtx = povCanvas.getContext('2d', { willReadFrequently: true });
const phosCanvas = document.getElementById('phosSimCanvas');
const phosCtx = phosCanvas.getContext('2d');
const hiddenVideo = document.getElementById('hiddenWebcam');
const eqIndicator = document.getElementById('eqIndicator');

let currentScene = 'kitchen';
let currentPromptIdx = 0;
let webcamActive = false;
let webcamStream = null;
let prevWebcamGray = null;

let cupPos = { x: 0.68, y: 0.56, dragging: false };

const SCENE_CONFIGS = {
  kitchen: {
    hint: 'İpucu: Mavi bardağı fareyle sürükleyin!',
    prompts: [
      { q: '"Bardağımı bul."', mode: 'cup' },
      { q: '"Tezgâhta tehlikeli bir şey var mı?"', mode: 'knife' },
      { q: '"Önümdeki eşyaları say."', mode: 'all' }
    ]
  },
  street: {
    hint: 'Canlı Hareket: Araç hızı & TTC hesaplanıyor',
    prompts: [
      { q: '"Karşıya geçebilir miyim?"', mode: 'cross' },
      { q: '"Araç hangi yönden geliyor?"', mode: 'vector' },
      { q: '"Yaya geçidi nerede?"', mode: 'zebra' }
    ]
  },
  document: {
    hint: 'Canlı OCR: Lazer tarayıcı satırları okuyor',
    prompts: [
      { q: '"2. paragrafı oku."', mode: 'p2' },
      { q: '"İlaç dozu nedir?"', mode: 'dose' },
      { q: '"Kontrol tarihi ne zaman?"', mode: 'date' }
    ]
  },
  room: {
    hint: '3B SLAM: Sol üstte canlı oda radarı oluşuyor',
    prompts: [
      { q: '"Bu odada neler var?"', mode: 'overview' },
      { q: '"Açık kapıya nasıl yürürüm?"', mode: 'door' },
      { q: '"Önümde engel var mı?"', mode: 'obstacle' }
    ]
  }
};

function renderPromptButtons() {
  const wrap = document.getElementById('quickPrompts');
  if (webcamActive) {
    wrap.innerHTML = `<span class="prompt-btn active">Canlı Kamera Aktif — Elinizi veya bir nesneyi kameraya gösterin!</span>`;
    return;
  }
  const cfg = SCENE_CONFIGS[currentScene];
  document.getElementById('interactionHint').textContent = cfg.hint;
  wrap.innerHTML = cfg.prompts.map((p, idx) => `
    <button data-pidx="${idx}" class="prompt-pill prompt-btn ${idx === currentPromptIdx ? 'active' : ''}">
      ${p.q}
    </button>
  `).join('');
  wrap.querySelectorAll('.prompt-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      currentPromptIdx = Number(btn.dataset.pidx);
      renderPromptButtons();
      updateAssistantText();
    });
  });
  updateAssistantText();
}

function getCupSpeech() {
  const side = cupPos.x < 0.38 ? 'sol tarafında' : (cupPos.x > 0.62 ? 'sağ tarafında' : 'tam karşınızda');
  const distCm = Math.round(45 + (1 - cupPos.y) * 55);
  return {
    side,
    distM: (distCm / 100).toFixed(2),
    text: `Mavi bardak mutfak tezgâhının ${side}, yaklaşık ${distCm} santimetre mesafede. Elinizi ${cupPos.x < 0.38 ? 'hafif sola' : (cupPos.x > 0.62 ? 'sağa doğru' : 'düz ileri')} uzatabilirsiniz.`
  };
}

function updateAssistantText() {
  if (webcamActive) {
    document.getElementById('liveUserUtterance').textContent = '[Canlı Kamera Modu Aktif]';
    document.getElementById('liveAssistantSpeech').textContent = 'Gerçek kamera görüntüsü işleniyor. Kenar, kontrast ve hareket yoğunluğu gerçek zamanlı olarak kortikal fosfen matrisine kodlanıyor.';
    document.getElementById('metricDistance').textContent = 'Canlı Akış';
    document.getElementById('metricRisk').textContent = 'İzleniyor';
    document.getElementById('metricRetention').textContent = '92%';
    return;
  }

  const cfg = SCENE_CONFIGS[currentScene];
  const activeP = cfg.prompts[currentPromptIdx];
  document.getElementById('liveUserUtterance').textContent = activeP.q;

  let reply = '';
  let dist = '0.65 m', risk = 'Düşük', retention = '89%';
  let sceneObj = {};

  if (currentScene === 'kitchen') {
    const cupInfo = getCupSpeech();
    dist = `${cupInfo.distM} m`;
    if (activeP.mode === 'cup') {
      reply = cupInfo.text;
    } else if (activeP.mode === 'knife') {
      reply = 'Dikkat: Tezgâhın sol ön kısmında, 48 cm mesafede keskin bir mutfak bıçağı bulunuyor. Bardağa uzanırken sol kenardan kaçının.';
      risk = 'Orta (Kesici Eşya)';
    } else {
      reply = `Tezgâh üzerinde 3 nesne algılandı: Sol önde bıçak, ortada sıcak kupa (80 cm) ve ${cupInfo.side} mavi su bardağı (${cupInfo.distM} m).`;
    }
    sceneObj = {
      scene: 'mutfak_tezgahi',
      bardak: { konum: cupInfo.side, derinlik_m: Number(cupInfo.distM), guven: 0.96 },
      uyari: 'sol_onde_bicak_0.48m'
    };
  } else if (currentScene === 'street') {
    dist = '8.4 m (Azalıyor)';
    risk = 'YÜKSEK (TTC 2.6 sn)';
    retention = '93%';
    if (activeP.mode === 'cross') {
      reply = 'Hayır, lütfen bekleyin! Sol taraftan yaklaşık 34 km/s hızla bir araç yaklaşıyor. Tahmini varış süresi 2.6 saniye.';
    } else if (activeP.mode === 'vector') {
      reply = 'Araç sol şeritten sağa doğru ilerliyor. Hız vektörü yaya geçidiyle kesişiyor; araç geçene kadar kaldırımda kalın.';
    } else {
      reply = 'Yaya geçidi tam önünüzde, 1.2 metre mesafede başlıyor; ancak trafik akışı nedeniyle geçiş şu an güvenli değil.';
    }
    sceneObj = {
      scene: 'yaya_gecidi',
      arac: { hiz_kmh: 34, yon: 'soldan_yaklasiyor', ttc_sn: 2.6 },
      alarm: 'PROAKTIF_DUR_UYARISI'
    };
  } else if (currentScene === 'document') {
    dist = '0.38 m';
    risk = 'Yok';
    retention = '86%';
    if (activeP.mode === 'p2') {
      reply = 'İkinci paragraf okunuyor: "Göz polikliniği kontrol randevunuz 14 Aralık Pazartesi saat 10:30\'da B Blok 2. katta yapılacaktır."';
    } else if (activeP.mode === 'dose') {
      reply = 'Üçüncü satırdaki dozaj bilgisi: "Günde 2 defa, sabah ve akşam yemeklerden sonra 1 damla uygulanacaktır."';
    } else {
      reply = 'Belgede belirtilen kontrol tarihi: 14 Aralık Pazartesi, saat 10:30.';
    }
    sceneObj = {
      scene: 'belge_ocr',
      satir_sayisi: 3,
      secili_bolge: activeP.mode,
      ocr_guven: 0.98
    };
  } else if (currentScene === 'room') {
    dist = '1.45 m';
    risk = 'Sol Ön Sandalye';
    retention = '91%';
    if (activeP.mode === 'overview') {
      reply = 'Geniş bir çalışma odasındasınız. Sol önünüzde 1.4 metrede sandalye, ortada çalışma masası ve sağ karşıda 3.1 metrede açık kapı var.';
    } else if (activeP.mode === 'door') {
      reply = 'Açık kapıya ulaşmak için hafifçe saat 2 yönüne dönüp 3 metre düz ilerleyebilirsiniz; bu koridorda engel yok.';
    } else {
      reply = 'Evet, sol önünüzde 1.45 metre mesafede bir ofis sandalyesi var. Sağından dolaşmanız önerilir.';
    }
    sceneObj = {
      scene: 'oda_3d_slam',
      nesneler: ['sandalye (1.45m)', 'masa (2.1m)', 'acik_kapi (3.1m)'],
      serbest_koridor: 'saat_2_yonu'
    };
  }

  document.getElementById('liveAssistantSpeech').textContent = reply;
  document.getElementById('metricDistance').textContent = dist;
  document.getElementById('metricRisk').textContent = risk;
  document.getElementById('metricRetention').textContent = retention;
  document.getElementById('liveSceneModel').textContent = JSON.stringify(sceneObj, null, 2);
}

document.querySelectorAll('.scene-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (webcamActive) stopWebcam();
    currentScene = tab.dataset.scene;
    currentPromptIdx = 0;
    document.querySelectorAll('.scene-tab').forEach(t => t.classList.toggle('active', t === tab));
    renderPromptButtons();
  });
});

povCanvas.addEventListener('pointerdown', e => {
  if (webcamActive || currentScene !== 'kitchen') return;
  const r = povCanvas.getBoundingClientRect();
  const nx = (e.clientX - r.left) / r.width;
  const ny = (e.clientY - r.top) / r.height;
  if (Math.hypot(nx - cupPos.x, ny - cupPos.y) < 0.16) {
    cupPos.dragging = true;
  } else {
    cupPos.x = Math.max(0.18, Math.min(0.86, nx));
    cupPos.y = Math.max(0.42, Math.min(0.76, ny));
    updateAssistantText();
  }
});
window.addEventListener('pointermove', e => {
  if (!cupPos.dragging) return;
  const r = povCanvas.getBoundingClientRect();
  cupPos.x = Math.max(0.18, Math.min(0.86, (e.clientX - r.left) / r.width));
  cupPos.y = Math.max(0.42, Math.min(0.76, (e.clientY - r.top) / r.height));
  updateAssistantText();
});
window.addEventListener('pointerup', () => cupPos.dragging = false);

// Turkish Speech Synthesis + Equalizer Indicator
document.getElementById('speakBtn').addEventListener('click', () => {
  const text = document.getElementById('liveAssistantSpeech').textContent;
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'tr-TR';
    utter.rate = 1.02;
    eqIndicator.classList.add('speaking');
    utter.onend = () => eqIndicator.classList.remove('speaking');
    utter.onerror = () => eqIndicator.classList.remove('speaking');
    window.speechSynthesis.speak(utter);
  }
});

function stopWebcam() {
  webcamActive = false;
  if (webcamStream) {
    webcamStream.getTracks().forEach(t => t.stop());
    webcamStream = null;
  }
  document.getElementById('webcamBtnText').textContent = 'Gerçek Kamerayı Aç (Canlı Test)';
  renderPromptButtons();
}

document.getElementById('webcamBtn').addEventListener('click', async () => {
  if (webcamActive) {
    stopWebcam();
    return;
  }
  try {
    webcamStream = await navigator.mediaDevices.getUserMedia({ video: { width: 480, height: 360 } });
    hiddenVideo.srcObject = webcamStream;
    await hiddenVideo.play();
    webcamActive = true;
    document.getElementById('webcamBtnText').textContent = 'Kamerayı Kapat (Senaryolara Dön)';
    renderPromptButtons();
  } catch (err) {
    document.getElementById('interactionHint').textContent = 'Kamera izni verilemedi — Simülasyon modu aktif.';
  }
});

// Section 4 Tabs
document.querySelectorAll('.plan-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.plan;
    document.querySelectorAll('.plan-btn').forEach(b => b.classList.toggle('active', b === btn));
    document.getElementById('plan-stack').classList.toggle('hidden', target !== 'stack');
    document.getElementById('plan-roadmap').classList.toggle('hidden', target !== 'roadmap');
    document.getElementById('plan-budget').classList.toggle('hidden', target !== 'budget');
  });
});

// =========================================================================
// LIVE POV SCENE RENDERER + CORTICAL PHOSPHENE MATRIX
// =========================================================================
let labTime = 0;

function drawBoundingBox(ctx, x, y, w, h, label, color, priority) {
  ctx.strokeStyle = color;
  ctx.lineWidth = priority ? 2.2 : 1.4;
  ctx.strokeRect(x, y, w, h);

  const cLen = 10;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y + cLen); ctx.lineTo(x, y); ctx.lineTo(x + cLen, y);
  ctx.moveTo(x + w - cLen, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + cLen);
  ctx.moveTo(x, y + h - cLen); ctx.lineTo(x, y + h); ctx.lineTo(x + cLen, y + h);
  ctx.moveTo(x + w - cLen, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - cLen);
  ctx.stroke();

  ctx.font = '600 11px JetBrains Mono, monospace';
  const tw = ctx.measureText(label).width;
  ctx.fillStyle = 'rgba(6, 11, 22, 0.90)';
  ctx.fillRect(x, y - 20, tw + 12, 18);
  ctx.fillStyle = color;
  ctx.fillText(label, x + 6, y - 7);
}

function runLiveLabFrame() {
  labTime += 0.035;
  const W = povCanvas.width, H = povCanvas.height;
  const cols = Number(document.getElementById('gridResSelect').value);
  const rows = Math.round(cols * 0.75);
  const encMode = document.getElementById('encoderModeSelect').value;

  const intensity = Array.from({ length: rows }, () => Array(cols).fill(0));

  if (webcamActive && hiddenVideo.readyState >= 2) {
    povCtx.save();
    povCtx.scale(-1, 1);
    povCtx.drawImage(hiddenVideo, -W, 0, W, H);
    povCtx.restore();

    const img = povCtx.getImageData(0, 0, W, H).data;
    const cellW = Math.floor(W / cols), cellH = Math.floor(H / rows);
    const curGray = new Float32Array(rows * cols);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let sumLum = 0, edgeAcc = 0, count = 0;
        for (let yy = r * cellH; yy < (r + 1) * cellH - 2; yy += 4) {
          for (let xx = c * cellW; xx < (c + 1) * cellW - 2; xx += 4) {
            const i = (yy * W + xx) * 4;
            const iRight = (yy * W + xx + 2) * 4;
            const iDown = ((yy + 2) * W + xx) * 4;
            const lum = (img[i] * 0.299 + img[i + 1] * 0.587 + img[i + 2] * 0.114) / 255;
            const lumR = (img[iRight] * 0.299 + img[iRight + 1] * 0.587 + img[iRight + 2] * 0.114) / 255;
            const lumD = (img[iDown] * 0.299 + img[iDown + 1] * 0.587 + img[iDown + 2] * 0.114) / 255;
            sumLum += lum;
            edgeAcc += Math.hypot(lum - lumR, lum - lumD);
            count++;
          }
        }
        const avgLum = sumLum / (count || 1);
        const avgEdge = Math.min(1, (edgeAcc / (count || 1)) * 4.2);
        const idx = r * cols + c;
        curGray[idx] = avgLum;
        const motion = prevWebcamGray ? Math.min(1, Math.abs(avgLum - prevWebcamGray[idx]) * 5.5) : 0;

        let val = 0;
        if (encMode === 'edge') val = avgEdge;
        else if (encMode === 'motion') val = Math.max(motion, avgEdge * 0.35);
        else if (encMode === 'saliency') val = Math.min(1, avgEdge * 0.7 + avgLum * 0.4);
        else val = Math.min(1, avgEdge * 0.65 + motion * 0.55 + avgLum * 0.2);

        intensity[r][c] = val > 0.18 ? val : 0;
      }
    }
    prevWebcamGray = curGray;

    povCtx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
    povCtx.strokeRect(12, 12, W - 24, H - 24);
    povCtx.fillStyle = 'rgba(6, 11, 22, 0.85)';
    povCtx.fillRect(18, 18, 228, 24);
    povCtx.fillStyle = '#34d399';
    povCtx.font = '600 11px JetBrains Mono, monospace';
    povCtx.fillText('● CANLI WEBCAM -> NEURAL ENCODER', 26, 34);
  }
  else if (currentScene === 'kitchen') {
    const wallGrad = povCtx.createLinearGradient(0, 0, 0, H * 0.52);
    wallGrad.addColorStop(0, '#09101f');
    wallGrad.addColorStop(1, '#162338');
    povCtx.fillStyle = wallGrad;
    povCtx.fillRect(0, 0, W, H * 0.52);

    const counterGrad = povCtx.createLinearGradient(0, H * 0.52, 0, H);
    counterGrad.addColorStop(0, '#2a3950');
    counterGrad.addColorStop(1, '#141e30');
    povCtx.fillStyle = counterGrad;
    povCtx.fillRect(0, H * 0.52, W, H * 0.48);

    povCtx.strokeStyle = '#475569';
    povCtx.lineWidth = 2;
    povCtx.beginPath();
    povCtx.moveTo(0, H * 0.52);
    povCtx.lineTo(W, H * 0.52);
    povCtx.stroke();

    // Knife Hazard
    povCtx.fillStyle = '#94a3b8';
    povCtx.beginPath();
    povCtx.moveTo(78, 250); povCtx.lineTo(132, 236); povCtx.lineTo(126, 246); povCtx.closePath();
    povCtx.fill();
    povCtx.fillStyle = '#09101f';
    povCtx.fillRect(52, 247, 28, 8);
    drawBoundingBox(povCtx, 46, 228, 94, 34, 'bicak 0.48m [DIKKAT]', '#f59e0b', currentPromptIdx === 1);

    // Hot Steaming Mug
    povCtx.fillStyle = '#e2e8f0';
    povCtx.fillRect(210, 152, 34, 40);
    for (let s = 0; s < 3; s++) {
      const sy = 142 - ((labTime * 18 + s * 10) % 26);
      const sx = 218 + s * 8 + Math.sin(labTime * 2 + s) * 3;
      povCtx.fillStyle = `rgba(226, 232, 240, ${0.5 - (142 - sy) / 55})`;
      povCtx.beginPath(); povCtx.arc(sx, sy, 3, 0, Math.PI * 2); povCtx.fill();
    }
    drawBoundingBox(povCtx, 202, 144, 50, 54, 'sicak_kupa 0.80m', '#94a3b8', false);

    // Draggable Blue Cup
    const cx = cupPos.x * W;
    const cy = cupPos.y * H;
    const scale = 0.75 + cupPos.y * 0.55;
    const cw = 44 * scale, ch = 62 * scale;

    const cupGrad = povCtx.createLinearGradient(cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2);
    cupGrad.addColorStop(0, '#38bdf8');
    cupGrad.addColorStop(1, '#0284c7');
    povCtx.fillStyle = cupGrad;
    povCtx.beginPath();
    povCtx.roundRect(cx - cw / 2, cy - ch / 2, cw, ch, 6);
    povCtx.fill();
    povCtx.strokeStyle = '#bae6fd';
    povCtx.lineWidth = 1.5;
    povCtx.stroke();

    const distM = ((45 + (1 - cupPos.y) * 55) / 100).toFixed(2);
    drawBoundingBox(povCtx, cx - cw / 2 - 8, cy - ch / 2 - 8, cw + 16, ch + 16, `HEDEF: bardak ${distM}m`, '#34d399', true);

    povCtx.beginPath();
    povCtx.moveTo(W * 0.5, H - 12);
    povCtx.lineTo(cx, cy + ch * 0.35);
    povCtx.strokeStyle = 'rgba(52, 211, 153, 0.75)';
    povCtx.setLineDash([6, 4]);
    povCtx.lineWidth = 2;
    povCtx.stroke();
    povCtx.setLineDash([]);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const nx = (c + 0.5) / cols;
        const ny = (r + 0.5) / rows;
        const dCup = Math.hypot((nx - cupPos.x) * 1.2, (ny - cupPos.y));
        const dKnife = Math.hypot((nx - 0.19) * 1.2, (ny - 0.68));
        const isHorizon = Math.abs(ny - 0.52) < 0.04;

        if (dCup < 0.11 * scale) {
          const edgeCup = dCup > 0.065 * scale;
          intensity[r][c] = encMode === 'edge' ? (edgeCup ? 0.95 : 0.25) : 0.98;
        } else if (dKnife < 0.08) {
          intensity[r][c] = currentPromptIdx === 1 ? 0.92 : 0.55;
        } else if (isHorizon && encMode !== 'saliency') {
          intensity[r][c] = 0.28;
        }
      }
    }
  }
  else if (currentScene === 'street') {
    povCtx.fillStyle = '#09101f';
    povCtx.fillRect(0, 0, W, H * 0.44);
    povCtx.fillStyle = '#182438';
    povCtx.fillRect(0, H * 0.44, W, H * 0.56);

    povCtx.fillStyle = 'rgba(226, 232, 240, 0.65)';
    for (let i = 0; i < 6; i++) {
      povCtx.beginPath();
      const sx = 65 + i * 64;
      povCtx.moveTo(sx, 245);
      povCtx.lineTo(sx + 36, 245);
      povCtx.lineTo(sx + 52, 335);
      povCtx.lineTo(sx - 12, 335);
      povCtx.closePath();
      povCtx.fill();
    }

    const cycle = (labTime * 0.38) % 1;
    const carX = 35 + cycle * 270;
    const carY = 148 + cycle * 32;
    const carW = 86 + cycle * 42;
    const carH = 48 + cycle * 24;

    povCtx.fillStyle = '#e11d48';
    povCtx.beginPath();
    povCtx.roundRect(carX, carY, carW, carH, 8);
    povCtx.fill();
    povCtx.fillStyle = '#fef08a';
    povCtx.fillRect(carX + carW - 14, carY + carH * 0.45, 12, 10);

    povCtx.strokeStyle = '#38bdf8';
    povCtx.lineWidth = 2.2;
    for (let vy = carY + 12; vy < carY + carH - 6; vy += 16) {
      povCtx.beginPath();
      povCtx.moveTo(carX + carW * 0.6, vy);
      povCtx.lineTo(carX + carW + 38, vy + 4);
      povCtx.stroke();
    }

    drawBoundingBox(povCtx, carX - 6, carY - 8, carW + 12, carH + 16, 'ARAC 34km/s · TTC 2.6s', '#ef4444', true);

    povCtx.fillStyle = 'rgba(220, 38, 38, 0.90)';
    povCtx.beginPath();
    povCtx.roundRect(14, 14, 268, 26, 6);
    povCtx.fill();
    povCtx.fillStyle = '#ffffff';
    povCtx.font = '700 11px Inter, sans-serif';
    povCtx.fillText('⚠ PROAKTİF UYARI: YAKLAŞAN ARAÇ!', 24, 31);

    const normCarX = (carX + carW * 0.5) / W;
    const normCarY = (carY + carH * 0.5) / H;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const nx = (c + 0.5) / cols, ny = (r + 0.5) / rows;
        const inCar = Math.abs(nx - normCarX) < (carW / W) * 0.55 && Math.abs(ny - normCarY) < (carH / H) * 0.58;
        const inCrosswalk = ny > 0.68 && ny < 0.92 && (c % 2 === 0);
        if (inCar) {
          intensity[r][c] = 0.75 + 0.25 * Math.sin(labTime * 8);
        } else if (inCrosswalk && encMode !== 'motion') {
          intensity[r][c] = 0.32;
        }
      }
    }
  }
  else if (currentScene === 'document') {
    povCtx.fillStyle = '#09101f';
    povCtx.fillRect(0, 0, W, H);

    const px = 95, py = 28, pw = 290, ph = 304;
    povCtx.fillStyle = '#f8fafc';
    povCtx.beginPath();
    povCtx.roundRect(px, py, pw, ph, 6);
    povCtx.fill();

    const blocks = [
      { y: 54, h: 48, title: '1. HASTA BİLGİSİ', active: false },
      { y: 122, h: 74, title: '2. RANDEVU: 14 Aralık 10:30 · B Blok', active: currentPromptIdx === 0 || currentPromptIdx === 2 },
      { y: 216, h: 68, title: '3. DOZAJ: Günde 2x1 Damla', active: currentPromptIdx === 1 }
    ];

    blocks.forEach(b => {
      if (b.active) {
        povCtx.fillStyle = 'rgba(56, 189, 248, 0.20)';
        povCtx.fillRect(px + 14, b.y - 6, pw - 28, b.h + 10);
        drawBoundingBox(povCtx, px + 12, b.y - 6, pw - 24, b.h + 10, `OCR OKUNUYOR: ${b.title}`, '#0284c7', true);
      }
      povCtx.fillStyle = '#334155';
      for (let ly = b.y + 8; ly < b.y + b.h - 6; ly += 14) {
        povCtx.fillRect(px + 22, ly, pw - 52 - ((ly * 13) % 40), 5);
      }
    });

    const scanY = py + 16 + ((labTime * 48) % (ph - 32));
    povCtx.strokeStyle = 'rgba(52, 211, 153, 0.85)';
    povCtx.lineWidth = 2;
    povCtx.beginPath();
    povCtx.moveTo(px + 8, scanY);
    povCtx.lineTo(px + pw - 8, scanY);
    povCtx.stroke();

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const nx = (c + 0.5) / cols, ny = (r + 0.5) / rows;
        const inDoc = nx > 0.20 && nx < 0.80 && ny > 0.08 && ny < 0.92;
        const docBorder = inDoc && (nx < 0.26 || nx > 0.74 || ny < 0.14 || ny > 0.86);
        const activeBandY = currentPromptIdx === 1 ? 0.68 : 0.44;
        const inActivePara = nx > 0.26 && nx < 0.74 && Math.abs(ny - activeBandY) < 0.09;
        if (inActivePara) intensity[r][c] = 0.92;
        else if (docBorder) intensity[r][c] = 0.52;
      }
    }
  }
  else if (currentScene === 'room') {
    povCtx.fillStyle = '#09101f';
    povCtx.fillRect(0, 0, W, H);

    povCtx.fillStyle = '#182438';
    povCtx.beginPath();
    povCtx.moveTo(0, H); povCtx.lineTo(95, 210); povCtx.lineTo(385, 210); povCtx.lineTo(W, H);
    povCtx.closePath();
    povCtx.fill();

    povCtx.fillStyle = 'rgba(52, 211, 153, 0.22)';
    povCtx.beginPath();
    povCtx.moveTo(190, H); povCtx.lineTo(325, 212); povCtx.lineTo(378, 212); povCtx.lineTo(310, H);
    povCtx.closePath();
    povCtx.fill();

    povCtx.fillStyle = '#064e3b';
    povCtx.fillRect(322, 74, 58, 138);
    drawBoundingBox(povCtx, 318, 70, 66, 144, 'ACIK KAPI 3.1m [HEDEF]', '#34d399', true);

    povCtx.fillStyle = '#475569';
    povCtx.fillRect(185, 162, 108, 58);
    drawBoundingBox(povCtx, 180, 156, 118, 68, 'masa 2.1m', '#38bdf8', false);

    povCtx.fillStyle = '#64748b';
    povCtx.fillRect(68, 182, 72, 92);
    drawBoundingBox(povCtx, 62, 176, 84, 104, 'ENGEL: sandalye 1.45m', '#f59e0b', true);

    // Top-Left Live 2D SLAM Radar Mini-Map
    povCtx.fillStyle = 'rgba(4, 8, 18, 0.90)';
    povCtx.strokeStyle = '#334155';
    povCtx.lineWidth = 1.2;
    povCtx.beginPath();
    povCtx.roundRect(14, 14, 118, 104, 8);
    povCtx.fill();
    povCtx.stroke();
    povCtx.fillStyle = '#94a3b8';
    povCtx.font = '600 9px JetBrains Mono, monospace';
    povCtx.fillText('3B SLAM HARİTASI', 22, 28);
    povCtx.fillStyle = 'rgba(56, 189, 248, 0.20)';
    povCtx.beginPath();
    povCtx.moveTo(73, 106); povCtx.lineTo(28, 36); povCtx.lineTo(118, 36); povCtx.closePath();
    povCtx.fill();
    povCtx.fillStyle = '#f59e0b'; povCtx.fillRect(42, 74, 14, 14);
    povCtx.fillStyle = '#38bdf8'; povCtx.fillRect(64, 58, 22, 10);
    povCtx.fillStyle = '#34d399'; povCtx.fillRect(98, 40, 14, 6);
    povCtx.fillStyle = '#ffffff'; povCtx.beginPath(); povCtx.arc(73, 106, 3.5, 0, Math.PI * 2); povCtx.fill();

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const nx = (c + 0.5) / cols, ny = (r + 0.5) / rows;
        const inChair = nx > 0.13 && nx < 0.31 && ny > 0.50 && ny < 0.78;
        const inDesk = nx > 0.38 && nx < 0.62 && ny > 0.44 && ny < 0.62;
        const inDoorBorder = nx > 0.66 && nx < 0.81 && ny > 0.20 && ny < 0.60 &&
                             (nx < 0.71 || nx > 0.76 || ny < 0.26);
        if (inChair) intensity[r][c] = 0.94;
        else if (inDoorBorder) intensity[r][c] = 0.82;
        else if (inDesk) intensity[r][c] = 0.48;
      }
    }
  }

  // Render Cortical Phosphene Canvas
  const pw = phosCanvas.width, ph = phosCanvas.height;
  phosCtx.fillStyle = '#02050d';
  phosCtx.fillRect(0, 0, pw, ph);

  const cw = pw / cols, ch = ph / rows;
  let activeCount = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const val = intensity[r][c];
      const jx = ((r * 17 + c * 31) % 7 - 3) * 0.6;
      const jy = ((r * 23 + c * 13) % 7 - 3) * 0.6;
      const x = (c + 0.5) * cw + jx;
      const y = (r + 0.5) * ch + jy;

      if (val <= 0.08) {
        phosCtx.fillStyle = 'rgba(148, 163, 184, 0.08)';
        phosCtx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
        continue;
      }

      activeCount++;
      const eccentricity = Math.hypot((c / cols) - 0.5, (r / rows) - 0.5);
      const spread = (cw * 0.52) * (0.75 + val * 0.65 + eccentricity * 0.45);

      const g = phosCtx.createRadialGradient(x, y, 0.5, x, y, spread);
      g.addColorStop(0, `rgba(255, 255, 240, ${Math.min(1, val * 1.05)})`);
      g.addColorStop(0.42, `rgba(110, 231, 183, ${val * 0.62})`);
      g.addColorStop(1, 'rgba(16, 185, 129, 0)');

      phosCtx.fillStyle = g;
      phosCtx.beginPath();
      phosCtx.arc(x, y, spread, 0, Math.PI * 2);
      phosCtx.fill();
    }
  }

  document.getElementById('activeChannelReadout').textContent = `Aktif: ${activeCount}/${rows * cols} kanal`;
  requestAnimationFrame(runLiveLabFrame);
}

renderPromptButtons();
requestAnimationFrame(render3DHead);
requestAnimationFrame(runLiveLabFrame);
