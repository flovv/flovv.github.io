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

function yearToX(year) {
  return ((year - START_YEAR) / SPAN_YEARS - 0.5) * WORLD_WIDTH;
}

function makeLabelTexture(text, bgHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle top highlight
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, 'rgba(255,255,255,0.22)');
  grad.addColorStop(1, 'rgba(0,0,0,0.06)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#ffffff';
  ctx.font = '600 36px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 1, canvas.width - 28);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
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

function initCV3D() {
  const mount = document.getElementById('cv3d-canvas-wrap');
  const card = document.getElementById('cv3d-card');
  if (!mount || !card) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    mount.innerHTML = '<div class="cv3d-fallback">WebGL is not available in this browser.</div>';
    return;
  }

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xf8fafc, 26, 62);

  const width = mount.clientWidth || 800;
  const height = mount.clientHeight || 460;

  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 120);

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  mount.appendChild(renderer.domElement);

  // Studio Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffffff, 0.85);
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

  // Subtle translucent base floor
  const floorGeo = new THREE.PlaneGeometry(WORLD_WIDTH + 6, 12);
  const floorMat = new THREE.ShadowMaterial({ opacity: 0.08 });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.05;
  floor.receiveShadow = true;
  scene.add(floor);

  // Track shelves + subtle track labels
  const trackMap = {};
  TRACKS.forEach((t) => {
    trackMap[t.id] = t;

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

    // Subtle front edge line
    const linePts = [
      new THREE.Vector3(-WORLD_WIDTH / 2 - 0.6, 0.01, t.z + 1.02),
      new THREE.Vector3(WORLD_WIDTH / 2 + 0.6, 0.01, t.z + 1.02)
    ];
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePts);
    const lineMat = new THREE.LineBasicMaterial({ color: t.color, transparent: true, opacity: 0.25 });
    scene.add(new THREE.Line(lineGeo, lineMat));

    // Track label on left side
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

  // Year grid lines + labels along front rail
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

  // Ambient floating data points in background depth
  const particleCount = 90;
  const pPositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    pPositions[i * 3] = (Math.random() - 0.5) * 38;
    pPositions[i * 3 + 1] = 0.8 + Math.random() * 8;
    pPositions[i * 3 + 2] = (Math.random() - 0.5) * 18;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x94a3b8,
    size: 0.09,
    transparent: true,
    opacity: 0.45
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Build 3D Career Bars
  const barMeshes = [];
  const laneSpacing = 0.48;
  const barDepth = 0.40;
  const barHeight = 0.34;

  ITEMS.forEach((item) => {
    const track = trackMap[item.track];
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
      map: makeLabelTexture(item.label, track.hex),
      roughness: 0.35,
      metalness: 0.05,
      transparent: true,
      opacity: 0.96
    });

    // BoxGeometry face order: +x, -x, +y (top), -y, +z, -z
    const mesh = new THREE.Mesh(geo, [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
    mesh.position.set(cx, barHeight / 2 + 0.02, cz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = {
      item,
      track,
      baseY: barHeight / 2 + 0.02,
      targetY: barHeight / 2 + 0.02,
      targetOpacity: 0.94,
      sideMat,
      topMat
    };

    scene.add(mesh);
    barMeshes.push(mesh);
  });

  // Smooth Camera Rig (spherical orbit around target)
  const isMobileInit = width < 640;
  const defaultRig = {
    target: new THREE.Vector3(isMobileInit ? 2.5 : 1.0, 0.3, 0.2),
    theta: 0.22,
    phi: 0.96,
    radius: isMobileInit ? 27 : 22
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

  let activeTrackFilter = 'all';
  let selectedMesh = null;
  let hoveredMesh = null;

  function updateCard(item, track) {
    if (!item) {
      card.innerHTML =
        '<div class="cv3d-card-kicker">Interactive 3D Timeline · 2005–2026</div>' +
        '<div class="cv3d-card-title">Florian Teschner</div>' +
        '<div class="cv3d-card-desc">Drag to orbit, scroll to zoom, or tap any 3D bar to explore eras and milestones.</div>';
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
    activeTrackFilter = trackId;
    barMeshes.forEach((m) => {
      const match = trackId === 'all' || m.userData.item.track === trackId;
      m.userData.targetOpacity = match ? 0.95 : 0.15;
    });

    if (trackId === 'all') {
      camState.goalTarget.copy(defaultRig.target);
      camState.goalTheta = defaultRig.theta;
      camState.goalPhi = defaultRig.phi;
      camState.goalRadius = width < 640 ? 27 : 22;
    } else {
      const t = trackMap[trackId];
      camState.goalTarget.set(2.0, 0.3, t.z);
      camState.goalTheta = 0.14;
      camState.goalPhi = 0.88;
      camState.goalRadius = width < 640 ? 21 : 16.5;
    }
  }

  function flyToEra(era) {
    activeTrackFilter = 'all';
    barMeshes.forEach((m) => { m.userData.targetOpacity = 0.95; });
    syncTrackButtons('all');

    if (era === 'early') {
      camState.goalTarget.set(yearToX(2009.5), 0.3, 0.2);
      camState.goalTheta = -0.18;
      camState.goalPhi = 0.92;
      camState.goalRadius = width < 640 ? 20 : 16;
    } else if (era === 'mid') {
      camState.goalTarget.set(yearToX(2016.5), 0.3, 0.2);
      camState.goalTheta = 0.10;
      camState.goalPhi = 0.92;
      camState.goalRadius = width < 640 ? 20 : 16;
    } else if (era === 'recent') {
      camState.goalTarget.set(yearToX(2023.5), 0.3, 0.5);
      camState.goalTheta = 0.28;
      camState.goalPhi = 0.88;
      camState.goalRadius = width < 640 ? 19 : 15;
    } else {
      camState.goalTarget.copy(defaultRig.target);
      camState.goalTheta = defaultRig.theta;
      camState.goalPhi = defaultRig.phi;
      camState.goalRadius = width < 640 ? 27 : 22;
      selectedMesh = null;
      updateCard(null, null);
    }
  }

  function syncTrackButtons(id) {
    document.querySelectorAll('[data-cv3d-track]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-cv3d-track') === id);
    });
  }

  document.querySelectorAll('[data-cv3d-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-cv3d-track');
      syncTrackButtons(id);
      applyTrackFilter(id);
    });
  });

  document.querySelectorAll('[data-cv3d-era]').forEach((btn) => {
    btn.addEventListener('click', () => {
      flyToEra(btn.getAttribute('data-cv3d-era'));
    });
  });

  // Pointer Orbit + Raycasting (works for Mouse & Touch)
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const dom = renderer.domElement;

  let isDragging = false;
  let dragDistance = 0;
  let prevX = 0;
  let prevY = 0;
  let pinchDist = 0;

  function setPointerFromEvent(clientX, clientY) {
    const rect = dom.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  }

  function pickMesh(clientX, clientY) {
    setPointerFromEvent(clientX, clientY);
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

      // Drag horizontally pans along timeline if shift/mostly horizontal, or orbits smoothly
      camState.goalTheta -= dx * 0.0055;
      camState.goalTheta = Math.max(-1.05, Math.min(1.05, camState.goalTheta));
      camState.goalPhi -= dy * 0.0045;
      camState.goalPhi = Math.max(0.42, Math.min(1.32, camState.goalPhi));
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
        camState.goalRadius = Math.min(camState.goalRadius, width < 640 ? 18 : 14.5);
      } else {
        selectedMesh = null;
        updateCard(null, null);
      }
    }
  });

  dom.addEventListener('wheel', (e) => {
    e.preventDefault();
    camState.goalRadius += e.deltaY * 0.015;
    camState.goalRadius = Math.max(9, Math.min(34, camState.goalRadius));
  }, { passive: false });

  // Touch pinch-to-zoom support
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
        camState.goalRadius += (pinchDist - d) * 0.05;
        camState.goalRadius = Math.max(9, Math.min(34, camState.goalRadius));
      }
      pinchDist = d;
    }
  }, { passive: true });

  // Resize handling
  function handleResize() {
    const w = mount.clientWidth;
    const h = mount.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', handleResize);

  // Animation loop
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Gentle particle drift
    particles.rotation.y = t * 0.015;

    // Smooth camera damping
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

    // Smooth bar lift + emissive highlight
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
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCV3D);
} else {
  initCV3D();
}
