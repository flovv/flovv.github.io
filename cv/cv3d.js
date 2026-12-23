import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const START_YEAR = 2005;
const END_YEAR = 2026.95;
const SPAN_YEARS = END_YEAR - START_YEAR;
const WORLD_WIDTH = 28;

const TRACKS = [
  { id: 'projects', label: 'Projects', color: 0x0ea5e9, hex: '#0ea5e9', z: 3.9 },
  { id: 'work', label: 'Work', color: 0xf43f5e, hex: '#f43f5e', z: 1.3 },
  { id: 'education', label: 'Education', color: 0x10b981, hex: '#10b981', z: -1.3 },
  { id: 'stack', label: 'Stack', color: 0x8b5cf6, hex: '#8b5cf6', z: -3.9 }
];

const ITEMS = [
  // Projects & Initiatives (Track 0)
  { id: 'm2t', track: 'projects', lane: 0, label: 'Meet2Trade', title: 'Meet2Trade', period: '2006 – 2008', start: 2006.0, end: 2008.2, desc: 'Implemented a research trading platform in Java.' },
  { id: 'stoccer', track: 'projects', lane: 1, label: 'Stoccer', title: 'Stoccer', period: '2008', start: 2008.0, end: 2008.9, desc: 'Implemented a prediction market for UEFA EURO 2008.' },
  { id: 'akx', track: 'projects', lane: 0, label: 'AKX', title: 'Australian Knowledge Exchange', period: '2008 – 2009', start: 2008.4, end: 2009.9, desc: 'Implemented and analyzed a prediction market for Australian water dam levels with CSIRO.' },
  { id: 'eix', track: 'projects', lane: 1, label: 'EIX', title: 'Economic Indicator Exchange', period: '2009 – 2013', start: 2009.2, end: 2013.6, desc: 'Implemented, maintained, and analyzed an online prediction market forecasting the German economy.' },
  { id: 'kurspiloten', track: 'projects', lane: 0, label: 'Kurspiloten', title: 'Handelsblatt Kurspiloten', period: '2011', start: 2011.1, end: 2012.0, desc: 'Implemented and analyzed an online stock-market forecasting game with Handelsblatt.' },
  { id: 'henkel', track: 'projects', lane: 0, label: 'Henkel', title: 'Henkel Cosmetics', period: '2012 – 2013', start: 2012.6, end: 2013.9, desc: 'Built statistical models to forecast raw-material and cost developments.' },
  { id: 'dcd', track: 'projects', lane: 1, label: 'Data Clean Up', title: 'Data Clean Up Day', period: '2015', start: 2015.0, end: 2015.95, desc: 'Created a tool and initiative to audit websites for integrated tracking technology.', url: 'http://www.datacleanupday.com' },
  { id: 'website', track: 'projects', lane: 0, label: 'flovv.github.io', title: 'flovv.github.io', period: '2015 – Present', start: 2015.2, end: 2026.95, desc: 'Writing on marketing science, advertising measurement, attribution, and AI evaluation.' },
  { id: 'kids', track: 'projects', lane: 1, label: 'Kids!', title: 'Kids!', period: '2018 – Present', start: 2018.1, end: 2026.95, desc: 'Big family project.' },
  { id: 'haiq', track: 'projects', lane: 2, label: 'HAI-Q', title: 'Havas AI Media Quality Index (HAI-Q)', period: '2025 – Present', start: 2025.0, end: 2026.95, desc: 'Author of the German media-planning benchmark evaluating frontier LLMs on reach, GRP, and budget strategy.', url: 'https://havasmedia.de/hqai/#benchmark' },
  { id: 'adtech', track: 'projects', lane: 3, label: 'AdTech Suite', title: 'Open-Core AdTech Suite', period: '2026 – Present', start: 2025.8, end: 2026.95, desc: 'Five open-core Python packages & AI agent skills: SpotLift, DV360 BidKit, TubeSentry, Ad Sentry, and AMZ AdLift.', url: '/software/' },

  // Work (Track 1)
  { id: 'vialog', track: 'work', lane: 0, label: 'Vialog', title: 'Freelance Software Engineer', period: '2005 – 2007', start: 2005.2, end: 2007.3, desc: 'Vialog Logistik, Gütersloh — custom software development.' },
  { id: 'amadeus', track: 'work', lane: 1, label: 'Amadeus', title: 'Development Intern', period: '2007 – 2008', start: 2007.4, end: 2008.4, desc: 'Amadeus (Nice, France) — software engineering internship.' },
  { id: 'ra', track: 'work', lane: 0, label: 'Research Asst.', title: 'Research Assistant', period: '2007 – 2010', start: 2007.5, end: 2010.2, desc: 'Institute of Information Systems and Management, Karlsruhe.' },
  { id: 'promo1', track: 'work', lane: 0, label: 'Doctoral Student', title: 'Research Assistant & Doctoral Candidate', period: '2010 – 2012', start: 2010.2, end: 2012.7, desc: 'Research on electronic markets and prediction markets at Karlsruhe Institute of Technology.' },
  { id: 'postpromo1', track: 'work', lane: 0, label: 'Postdoc', title: 'Post-Doctoral Researcher', period: '2012 – 2013', start: 2012.7, end: 2013.95, desc: 'Research on electronic markets, predictive systems, and crowdsourcing at KIT.' },
  { id: 'um', track: 'work', lane: 0, label: 'Universal McCann', title: 'Director Data Science', period: '2014 – 2017', start: 2014.0, end: 2017.15, desc: 'Leading and scaling the data science department across the D.A.CH region.' },
  { id: 'havas', track: 'work', lane: 0, label: 'Havas / CSA', title: 'Head of Data & AI / Data Scientist', period: '2017 – Present', start: 2017.15, end: 2026.95, desc: 'Marketing science, advertising measurement, and AI evaluation at Havas Media / CSA, Germany.' },

  // Education & Research Visits (Track 2)
  { id: 'th', track: 'education', lane: 0, label: 'Uni Karlsruhe (TH)', title: 'Universität Karlsruhe (TH)', period: '2005 – 2009', start: 2005.0, end: 2009.8, desc: 'Diploma (Master equivalent) in Industrial Engineering and Management.' },
  { id: 'kth', track: 'education', lane: 1, label: 'KTH', title: 'Royal Institute of Technology (KTH)', period: '2006 – 2007', start: 2006.6, end: 2007.5, desc: 'Exchange student in Stockholm for two semesters.' },
  { id: 'csiro', track: 'education', lane: 1, label: 'CSIRO', title: 'CSIRO (Australia)', period: '2008 – 2009', start: 2008.2, end: 2009.2, desc: 'Visiting Research Assistant — Commonwealth Scientific and Industrial Research Organisation.' },
  { id: 'promo', track: 'education', lane: 0, label: 'KIT (Dr. rer. pol.)', title: 'Karlsruhe Institute of Technology', period: '2010 – 2012', start: 2010.2, end: 2012.7, desc: 'Dr. in Economics — thesis on design, performance, and learning in prediction markets.' },
  { id: 'yahoo', track: 'education', lane: 1, label: 'Yahoo! Research', title: 'Yahoo! Research (NYC)', period: '2011', start: 2011.5, end: 2012.1, desc: 'Visiting Scholar in New York — designed and tested market interfaces in JavaScript and R.' },
  { id: 'postpromo', track: 'education', lane: 0, label: 'KIT Postdoc', title: 'Karlsruhe Institute of Technology', period: '2012 – 2013', start: 2012.7, end: 2013.95, desc: 'Post-doctoral research in collective intelligence and market design.' },
  { id: 'msr', track: 'education', lane: 1, label: 'Microsoft Research', title: 'Microsoft Research (NYC)', period: '2013', start: 2013.5, end: 2014.0, desc: 'Visiting Scholar at Microsoft Research, New York.' },

  // Stack & Coding (Track 3)
  { id: 'php', track: 'stack', lane: 2, label: 'PHP / C++', title: 'PHP & C++', period: '2005 – 2009', start: 2005.0, end: 2009.3, desc: 'Early web and systems experimentation.' },
  { id: 'java', track: 'stack', lane: 1, label: 'Java', title: 'Java', period: '2006 – 2012', start: 2006.0, end: 2012.0, desc: 'Built Meet2Trade and research data pipelines.' },
  { id: 'grails', track: 'stack', lane: 2, label: 'Grails', title: 'Grails', period: '2009 – 2014', start: 2009.6, end: 2014.9, desc: 'Built web platforms and market experiments including EIX.' },
  { id: 'sas', track: 'stack', lane: 3, label: 'SAS', title: 'SAS', period: '2010 – 2012', start: 2010.3, end: 2012.7, desc: 'Statistical analysis for doctoral thesis.' },
  { id: 'sql', track: 'stack', lane: 0, label: 'SQL', title: 'SQL', period: '2006 – Present', start: 2006.0, end: 2026.95, desc: 'Production analytics and data modeling across engineering and agency roles.' },
  { id: 'r', track: 'stack', lane: 1, label: 'R', title: 'R & Tidyverse', period: '2012 – Present', start: 2012.2, end: 2026.95, desc: 'Statistical modeling, simulations, Shiny apps, and vitals LLM evaluations.' },
  { id: 'python', track: 'stack', lane: 2, label: 'Python', title: 'Python', period: '2015 – Present', start: 2015.2, end: 2026.95, desc: 'Attribution engines, deterministic CLIs, and open-core PyPI packages.' },
  { id: 'keras', track: 'stack', lane: 3, label: 'Keras / DL', title: 'Deep Learning & Keras', period: '2017 – 2021', start: 2017.2, end: 2021.5, desc: 'Logo detection, transfer learning, and neural embeddings.' },
  { id: 'agents', track: 'stack', lane: 3, label: 'LLMs & Agents', title: 'LLMs, Evals & Agent Tooling', period: '2024 – Present', start: 2024.0, end: 2026.95, desc: 'HAI-Q media benchmarks, MCP servers, and skills.sh agent workflows.' }
];

const TRACK_MAP = {};
TRACKS.forEach((t) => { TRACK_MAP[t.id] = t; });

function yearToX(year) {
  return ((year - START_YEAR) / SPAN_YEARS - 0.5) * WORLD_WIDTH;
}

// Match texture aspect ratio to the 3D bar's actual (width / depth) so text is never stretched
function makeLabelTexture(text, bgHex, worldWidth, worldDepth) {
  const aspect = Math.max(1.2, worldWidth / worldDepth);
  const canvasH = 64;
  const canvasW = Math.min(2048, Math.max(128, Math.round(canvasH * aspect)));

  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, canvasW, canvasH);

  const grad = ctx.createLinearGradient(0, 0, 0, canvasH);
  grad.addColorStop(0, 'rgba(255,255,255,0.22)');
  grad.addColorStop(1, 'rgba(0,0,0,0.06)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvasW, canvasH);

  ctx.fillStyle = '#ffffff';
  ctx.font = '600 30px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillText(text, canvasW / 2, canvasH / 2 + 1, canvasW - 20);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeYearTexture(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 48;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#64748b';
  ctx.font = '600 26px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 64, 24);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeTrackLabelTexture(text, colorHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = colorHex;
  ctx.font = '700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(text.toUpperCase(), 246, 32);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function renderListView(container, trackFilter, eraFilter) {
  const filtered = ITEMS
    .filter((item) => {
      if (trackFilter !== 'all' && item.track !== trackFilter) return false;
      if (eraFilter === 'early' && item.start > 2013.99) return false;
      if (eraFilter === 'mid' && (item.end < 2014 || item.start > 2020.99)) return false;
      if (eraFilter === 'recent' && item.end < 2021) return false;
      return true;
    })
    .slice()
    .sort((a, b) => (b.end - a.end) || (b.start - a.start));

  if (!filtered.length) {
    container.innerHTML = '<div class="cv2d-empty">No entries in this filter.</div>';
    return;
  }

  container.innerHTML = filtered.map((item) => {
    const track = TRACK_MAP[item.track];
    const linkHtml = item.url
      ? ' <a class="cv3d-card-link" href="' + item.url + '"' + (item.url.startsWith('http') ? ' target="_blank" rel="noopener"' : '') + '>Explore &rarr;</a>'
      : '';
    return (
      '<div class="cv2d-item" style="--track-color:' + track.hex + '">' +
        '<div class="cv2d-meta">' +
          '<span class="cv2d-badge"><span class="cv3d-dot" style="background:' + track.hex + '"></span>' + track.label + '</span>' +
          '<span class="cv2d-period">' + item.period + '</span>' +
        '</div>' +
        '<div class="cv2d-title">' + item.title + '</div>' +
        '<div class="cv2d-desc">' + item.desc + linkHtml + '</div>' +
      '</div>'
    );
  }).join('');
}

function initCV() {
  const stage3D = document.getElementById('cv3d-stage');
  const mount = document.getElementById('cv3d-canvas-wrap');
  const card = document.getElementById('cv3d-card');
  const listWrap = document.getElementById('cv2d-list');
  const eraGroup = document.getElementById('cv3d-era-group');
  if (!stage3D || !mount || !card || !listWrap) return;

  let activeTrack = 'all';
  let activeEra = 'all';
  let currentMode = window.innerWidth <= 768 ? 'list' : '3d';
  let sceneInitialized = false;
  let threeApi = null;

  function syncButtons() {
    document.querySelectorAll('[data-cv3d-track]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-cv3d-track') === activeTrack);
    });
    document.querySelectorAll('[data-cv3d-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-cv3d-mode') === currentMode);
    });
    document.querySelectorAll('[data-cv3d-era]').forEach((btn) => {
      const era = btn.getAttribute('data-cv3d-era');
      btn.classList.toggle('is-active', currentMode === 'list' && era === activeEra && era !== 'reset');
    });
  }

  function setMode(mode) {
    currentMode = mode;
    const is3D = mode === '3d';
    stage3D.hidden = !is3D;
    listWrap.hidden = is3D;
    if (eraGroup) eraGroup.classList.toggle('is-list-mode', !is3D);

    if (is3D) {
      if (!sceneInitialized) {
        threeApi = initThreeScene(mount, card);
        sceneInitialized = true;
      }
      if (threeApi) {
        threeApi.resize();
        threeApi.applyTrackFilter(activeTrack);
      }
    } else {
      renderListView(listWrap, activeTrack, activeEra);
    }
    syncButtons();
  }

  document.querySelectorAll('[data-cv3d-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMode(btn.getAttribute('data-cv3d-mode'));
    });
  });

  document.querySelectorAll('[data-cv3d-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTrack = btn.getAttribute('data-cv3d-track');
      if (currentMode === '3d' && threeApi) {
        threeApi.applyTrackFilter(activeTrack);
      } else {
        renderListView(listWrap, activeTrack, activeEra);
      }
      syncButtons();
    });
  });

  document.querySelectorAll('[data-cv3d-era]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const era = btn.getAttribute('data-cv3d-era');
      if (era === 'reset') {
        activeTrack = 'all';
        activeEra = 'all';
      } else {
        activeEra = (activeEra === era && currentMode === 'list') ? 'all' : era;
      }
      if (currentMode === '3d' && threeApi) {
        threeApi.flyToEra(era);
      } else {
        renderListView(listWrap, activeTrack, activeEra);
      }
      syncButtons();
    });
  });

  setMode(currentMode);
}

function initThreeScene(mount, card) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    mount.innerHTML = '<div class="cv3d-fallback">WebGL is not available in this browser. Switch to List view above.</div>';
    return null;
  }

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xf8fafc, 30, 68);

  const width = mount.clientWidth || 960;
  const height = mount.clientHeight || 460;
  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 120);

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  mount.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(0xffffff, 0.88);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffffff, 0.8);
  keyLight.position.set(10, 22, 16);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 55;
  keyLight.shadow.camera.left = -20;
  keyLight.shadow.camera.right = 20;
  keyLight.shadow.camera.top = 12;
  keyLight.shadow.camera.bottom = -12;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.45);
  fillLight.position.set(-14, 10, -10);
  scene.add(fillLight);

  const floorGeo = new THREE.PlaneGeometry(WORLD_WIDTH + 6, 12);
  const floorMat = new THREE.ShadowMaterial({ opacity: 0.08 });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.05;
  floor.receiveShadow = true;
  scene.add(floor);

  TRACKS.forEach((t) => {
    const shelfGeo = new THREE.PlaneGeometry(WORLD_WIDTH + 1.2, 2.05);
    const shelfMat = new THREE.MeshBasicMaterial({
      color: t.color,
      transparent: true,
      opacity: 0.06,
      side: THREE.DoubleSide
    });
    const shelf = new THREE.Mesh(shelfGeo, shelfMat);
    shelf.rotation.x = -Math.PI / 2;
    shelf.position.set(0, 0, t.z);
    scene.add(shelf);

    const linePts = [
      new THREE.Vector3(-WORLD_WIDTH / 2 - 0.6, 0.01, t.z + 1.02),
      new THREE.Vector3(WORLD_WIDTH / 2 + 0.6, 0.01, t.z + 1.02)
    ];
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePts);
    const lineMat = new THREE.LineBasicMaterial({ color: t.color, transparent: true, opacity: 0.25 });
    scene.add(new THREE.Line(lineGeo, lineMat));

    const labelGeo = new THREE.PlaneGeometry(2.6, 0.65);
    const labelMat = new THREE.MeshBasicMaterial({
      map: makeTrackLabelTexture(t.label, t.hex),
      transparent: true,
      depthWrite: false
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.rotation.x = -Math.PI / 2;
    labelMesh.position.set(-WORLD_WIDTH / 2 - 2.1, 0.03, t.z);
    scene.add(labelMesh);
  });

  for (let yr = 2006; yr <= 2026; yr += 2) {
    const x = yearToX(yr);
    const gridPts = [
      new THREE.Vector3(x, 0.005, -5.2),
      new THREE.Vector3(x, 0.005, 5.2)
    ];
    const gridGeo = new THREE.BufferGeometry().setFromPoints(gridPts);
    const gridMat = new THREE.LineBasicMaterial({
      color: yr === 2026 ? 0x0ea5e9 : 0xcbd5e1,
      transparent: true,
      opacity: yr === 2026 ? 0.55 : 0.45
    });
    scene.add(new THREE.Line(gridGeo, gridMat));

    const yrGeo = new THREE.PlaneGeometry(1.3, 0.48);
    const yrMat = new THREE.MeshBasicMaterial({
      map: makeYearTexture(String(yr)),
      transparent: true,
      depthWrite: false
    });
    const yrMesh = new THREE.Mesh(yrGeo, yrMat);
    yrMesh.rotation.x = -Math.PI / 2;
    yrMesh.position.set(x, 0.02, 5.75);
    scene.add(yrMesh);
  }

  const particleCount = 80;
  const pPositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    pPositions[i * 3] = (Math.random() - 0.5) * 38;
    pPositions[i * 3 + 1] = 0.8 + Math.random() * 8;
    pPositions[i * 3 + 2] = (Math.random() - 0.5) * 18;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const pMat = new THREE.PointsMaterial({ color: 0x94a3b8, size: 0.09, transparent: true, opacity: 0.4 });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  const barMeshes = [];
  const laneSpacing = 0.48;
  const barDepth = 0.40;
  const barHeight = 0.34;

  ITEMS.forEach((item) => {
    const track = TRACK_MAP[item.track];
    const x1 = yearToX(item.start);
    const x2 = yearToX(item.end);
    const w = Math.max(x2 - x1 - 0.12, 0.58);
    const cx = (x1 + x2) / 2;
    const cz = track.z - 0.65 + item.lane * laneSpacing;

    const geo = new THREE.BoxGeometry(w, barHeight, barDepth);
    const sideMat = new THREE.MeshStandardMaterial({
      color: track.color,
      roughness: 0.32,
      metalness: 0.08,
      transparent: true,
      opacity: 0.92
    });
    const topMat = new THREE.MeshStandardMaterial({
      map: makeLabelTexture(item.label, track.hex, w, barDepth),
      roughness: 0.35,
      metalness: 0.05,
      transparent: true,
      opacity: 0.96
    });

    const mesh = new THREE.Mesh(geo, [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
    mesh.position.set(cx, barHeight / 2 + 0.02, cz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = {
      item,
      track,
      baseY: barHeight / 2 + 0.02,
      targetOpacity: 0.94,
      sideMat,
      topMat
    };

    scene.add(mesh);
    barMeshes.push(mesh);
  });

  const defaultRig = {
    target: new THREE.Vector3(0.5, 0.3, 0.2),
    theta: 0.12,
    phi: 0.86,
    radius: 23.5
  };

  const camState = {
    target: defaultRig.target.clone(),
    goalTarget: defaultRig.target.clone(),
    theta: defaultRig.theta,
    goalTheta: defaultRig.theta,
    phi: defaultRig.phi,
    goalPhi: defaultRig.phi,
    radius: defaultRig.radius,
    goalRadius: defaultRig.radius
  };

  let selectedMesh = null;
  let hoveredMesh = null;

  function updateCard(item, track) {
    if (!item) {
      card.innerHTML =
        '<div class="cv3d-card-kicker">Interactive 3D Timeline · 2005–2026</div>' +
        '<div class="cv3d-card-title">Florian Teschner</div>' +
        '<div class="cv3d-card-desc">Drag to orbit, scroll to zoom, or click any bar to inspect details.</div>';
      return;
    }
    const linkHtml = item.url
      ? ' <a class="cv3d-card-link" href="' + item.url + '"' + (item.url.startsWith('http') ? ' target="_blank" rel="noopener"' : '') + '>Explore &rarr;</a>'
      : '';
    card.innerHTML =
      '<div class="cv3d-card-kicker">' +
      '<span class="cv3d-dot" style="background:' + track.hex + '"></span>' +
      track.label + ' &middot; ' + item.period +
      '</div>' +
      '<div class="cv3d-card-title">' + item.title + '</div>' +
      '<div class="cv3d-card-desc">' + item.desc + linkHtml + '</div>';
  }
  updateCard(null, null);

  function applyTrackFilter(trackId) {
    barMeshes.forEach((m) => {
      const match = trackId === 'all' || m.userData.item.track === trackId;
      m.userData.targetOpacity = match ? 0.95 : 0.14;
    });
    if (trackId === 'all') {
      camState.goalTarget.copy(defaultRig.target);
      camState.goalTheta = defaultRig.theta;
      camState.goalPhi = defaultRig.phi;
      camState.goalRadius = defaultRig.radius;
    } else {
      const t = TRACK_MAP[trackId];
      camState.goalTarget.set(1.5, 0.3, t.z);
      camState.goalTheta = 0.08;
      camState.goalPhi = 0.80;
      camState.goalRadius = 17;
    }
  }

  function flyToEra(era) {
    barMeshes.forEach((m) => { m.userData.targetOpacity = 0.95; });
    if (era === 'early') {
      camState.goalTarget.set(yearToX(2009.5), 0.3, 0.2);
      camState.goalTheta = -0.14;
      camState.goalPhi = 0.84;
      camState.goalRadius = 16.5;
    } else if (era === 'mid') {
      camState.goalTarget.set(yearToX(2016.5), 0.3, 0.2);
      camState.goalTheta = 0.08;
      camState.goalPhi = 0.84;
      camState.goalRadius = 16.5;
    } else if (era === 'recent') {
      camState.goalTarget.set(yearToX(2023.5), 0.3, 0.4);
      camState.goalTheta = 0.18;
      camState.goalPhi = 0.80;
      camState.goalRadius = 15.5;
    } else {
      camState.goalTarget.copy(defaultRig.target);
      camState.goalTheta = defaultRig.theta;
      camState.goalPhi = defaultRig.phi;
      camState.goalRadius = defaultRig.radius;
      selectedMesh = null;
      updateCard(null, null);
    }
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const dom = renderer.domElement;

  let isDragging = false;
  let dragDistance = 0;
  let prevX = 0;
  let prevY = 0;
  let pinchDist = 0;

  function pickMesh(clientX, clientY) {
    const rect = dom.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(barMeshes, false);
    if (!hits.length) return null;
    for (let i = 0; i < hits.length; i++) {
      if (hits[i].object.userData.targetOpacity > 0.3) return hits[i].object;
    }
    return hits[0].object;
  }

  dom.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragDistance = 0;
    prevX = e.clientX;
    prevY = e.clientY;
    dom.setPointerCapture(e.pointerId);
  });

  dom.addEventListener('pointermove', (e) => {
    if (isDragging) {
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      dragDistance += Math.hypot(dx, dy);
      prevX = e.clientX;
      prevY = e.clientY;

      camState.goalTheta = Math.max(-0.95, Math.min(0.95, camState.goalTheta - dx * 0.005));
      camState.goalPhi = Math.max(0.38, Math.min(1.25, camState.goalPhi - dy * 0.0045));
      return;
    }

    if (e.pointerType === 'mouse') {
      const hit = pickMesh(e.clientX, e.clientY);
      hoveredMesh = hit;
      dom.style.cursor = hit ? 'pointer' : 'grab';
      if (hit && !selectedMesh) {
        updateCard(hit.userData.item, hit.userData.track);
      } else if (!hit && !selectedMesh) {
        updateCard(null, null);
      }
    }
  });

  dom.addEventListener('pointerup', (e) => {
    const wasTap = dragDistance < 8;
    isDragging = false;
    try { dom.releasePointerCapture(e.pointerId); } catch (_) {}

    if (wasTap) {
      const hit = pickMesh(e.clientX, e.clientY);
      if (hit) {
        selectedMesh = hit;
        updateCard(hit.userData.item, hit.userData.track);
        camState.goalTarget.set(hit.position.x, 0.3, hit.position.z);
        camState.goalRadius = Math.min(camState.goalRadius, 15);
      } else {
        selectedMesh = null;
        updateCard(null, null);
      }
    }
  });

  dom.addEventListener('wheel', (e) => {
    e.preventDefault();
    camState.goalRadius = Math.max(9, Math.min(34, camState.goalRadius + e.deltaY * 0.015));
  }, { passive: false });

  dom.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
      isDragging = false;
      pinchDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
    }
  }, { passive: true });

  dom.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2) {
      const d = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      if (pinchDist > 0) {
        camState.goalRadius = Math.max(9, Math.min(34, camState.goalRadius + (pinchDist - d) * 0.05));
      }
      pinchDist = d;
    }
  }, { passive: true });

  function resize() {
    const w = mount.clientWidth;
    const h = mount.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', resize);

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (mount.offsetParent === null) return;
    const t = clock.getElapsedTime();

    particles.rotation.y = t * 0.015;

    camState.target.lerp(camState.goalTarget, 0.08);
    camState.theta += (camState.goalTheta - camState.theta) * 0.08;
    camState.phi += (camState.goalPhi - camState.phi) * 0.08;
    camState.radius += (camState.goalRadius - camState.radius) * 0.08;

    const sinPhi = Math.sin(camState.phi);
    camera.position.set(
      camState.target.x + camState.radius * sinPhi * Math.sin(camState.theta),
      camState.target.y + camState.radius * Math.cos(camState.phi),
      camState.target.z + camState.radius * sinPhi * Math.cos(camState.theta)
    );
    camera.lookAt(camState.target);

    for (let i = 0; i < barMeshes.length; i++) {
      const m = barMeshes[i];
      const u = m.userData;
      const isHighlighted = m === selectedMesh || m === hoveredMesh;
      const desiredY = u.baseY + (isHighlighted ? 0.42 : 0);
      m.position.y += (desiredY - m.position.y) * 0.14;

      const desiredOpacity = isHighlighted ? 1.0 : u.targetOpacity;
      u.sideMat.opacity += (desiredOpacity - u.sideMat.opacity) * 0.12;
      u.topMat.opacity += (desiredOpacity - u.topMat.opacity) * 0.12;

      const emissiveTarget = m === selectedMesh ? 0.28 : (m === hoveredMesh ? 0.16 : 0);
      u.sideMat.emissive.setHex(emissiveTarget > 0 ? u.track.color : 0x000000);
      u.sideMat.emissiveIntensity += (emissiveTarget - u.sideMat.emissiveIntensity) * 0.15;
    }

    renderer.render(scene, camera);
  }
  animate();

  return { applyTrackFilter, flyToEra, resize };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCV);
} else {
  initCV();
}
