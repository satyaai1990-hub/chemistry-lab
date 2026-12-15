let canvas, ctx;
let panX = 0, panY = 0;
let zoom = 1;
let renderStyle = 'ballstick';
let currentMol = null;

const canvasContainer = document.querySelector('.main');
const molName = document.getElementById('molName');
const molFormula = document.getElementById('molFormula');
const molDesc = document.getElementById('molDesc');
const propAngle = document.getElementById('propAngle');
const propMass = document.getElementById('propMass');
const propState = document.getElementById('propState');
const propPolarity = document.getElementById('propPolarity');

const ELEMENT_COLORS = {
  'H': '#ffffff',
  'C': '#333333',
  'N': '#7c3aed',
  'O': '#ff0000',
  'P': '#f59e0b',
  'S': '#ef4444'
};

function init() {
  canvas = document.getElementById('labCanvas');
  ctx = canvas.getContext('2d');

  resizeCanvas();

  canvas.addEventListener('mousedown', onMouseDown);
  canvas.addEventListener('mousemove', onMouseMove);
  canvas.addEventListener('mouseup', onMouseUp);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('dblclick', resetView);

  window.addEventListener('resize', onWindowResize);
  draw();
}

let isDragging = false;
let lastMouseX = 0, lastMouseY = 0;

function onMouseDown(e) {
  isDragging = true;
  lastMouseX = e.clientX;
  lastMouseY = e.clientY;
  canvas.style.cursor = 'grabbing';
}

function onMouseMove(e) {
  if (!isDragging) return;
  const dx = e.clientX - lastMouseX;
  const dy = e.clientY - lastMouseY;
  panX += dx / zoom;
  panY += dy / zoom;
  lastMouseX = e.clientX;
  lastMouseY = e.clientY;
  draw();
}

function onMouseUp() {
  isDragging = false;
  canvas.style.cursor = 'default';
}

function onWheel(e) {
  e.preventDefault();
  const delta = e.deltaY > 0 ? 0.9 : 1.1;
  const rect = canvas.getBoundingClientRect();
  const mouseX = (e.clientX - rect.left - canvas.width / 2) / zoom - panX;
  const mouseY = (e.clientY - rect.top - canvas.height / 2) / zoom - panY;
  const oldZoom = zoom;
  zoom = Math.min(Math.max(zoom * delta, 0.1), 10);
  panX = panX + mouseX * (1 - oldZoom / zoom);
  panY = panY + mouseY * (1 - oldZoom / zoom);
  draw();
}

function resizeCanvas() {
  const rect = canvasContainer.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  draw();
}

function worldToScreen(x, y) {
  return {
    sx: canvas.width / 2 + (x + panX) * zoom,
    sy: canvas.height / 2 + (y + panY) * zoom
  };
}

function elementRadius(el) {
  const sizes = { 'H': 16, 'C': 22, 'N': 20, 'O': 21, 'P': 24, 'S': 26 };
  return sizes[el] || 18;
}

function elementColor(atom) {
  if (atom.color) return atom.color;
  return ELEMENT_COLORS[atom.el] || '#94a3b8';
}

function drawAtom(atom) {
  const { sx, sy } = worldToScreen(atom.pos[0], atom.pos[1]);
  const r = elementRadius(atom.el) * zoom;
  if (r < 2) return;

  const color = elementColor(atom);

  if (renderStyle === 'wireframe') {
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, 2 * zoom);
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 2 * zoom;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = `${Math.max(10, 12 * zoom)}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(atom.el, sx, sy);
  }
}

function drawBond(a, b) {
  const p1 = worldToScreen(a.pos[0], a.pos[1]);
  const p2 = worldToScreen(b.pos[0], b.pos[1]);

  ctx.strokeStyle = '#4b5563';
  ctx.lineWidth = renderStyle === 'wireframe' ? 1.5 * zoom : 5 * zoom;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(p1.sx, p1.sy);
  ctx.lineTo(p2.sx, p2.sy);
  ctx.stroke();
}

function fitToMolecule(atoms) {
  if (!atoms || atoms.length === 0) return;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  atoms.forEach(a => {
    minX = Math.min(minX, a.pos[0]);
    maxX = Math.max(maxX, a.pos[0]);
    minY = Math.min(minY, a.pos[1]);
    maxY = Math.max(maxY, a.pos[1]);
  });
  const width = maxX - minX;
  const height = maxY - minY;
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;
  const scale = Math.min(canvas.width, canvas.height) / Math.max(width, height, 1) * 0.55;
  zoom = Math.min(Math.max(scale, 0.3), 6);
  panX = -centerX;
  panY = -centerY;
}

function loadMolecule(id) {
  const mol = MOLECULES.find(m => m.id === id);
  if (!mol) return;
  currentMol = mol;

  molName.textContent = mol.name;
  molFormula.innerHTML = mol.formula;
  molDesc.textContent = mol.desc;
  propAngle.textContent = mol.angle;
  propMass.textContent = mol.mass;
  propState.textContent = mol.state;
  propPolarity.textContent = mol.polarity;

  fitToMolecule(mol.atoms);
  draw();

  document.querySelectorAll('.molecule-item').forEach(el => {
    el.classList.toggle('active', el.dataset.id === id);
  });
}

function setRenderStyle(style) {
  renderStyle = style;
  draw();
}

function setBackground(type) {
  draw();
}

function resetView() {
  if (currentMol) {
    fitToMolecule(currentMol.atoms);
  } else {
    panX = 0;
    panY = 0;
    zoom = 1;
  }
  draw();
}

function onWindowResize() {
  resizeCanvas();
}

function draw() {
  const rect = canvasContainer.getBoundingClientRect();
  if (canvas.width !== rect.width || canvas.height !== rect.height) {
    resizeCanvas();
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (currentMol) {
    currentMol.bonds.forEach(([a, b]) => {
      drawBond(currentMol.atoms[a], currentMol.atoms[b]);
    });
    currentMol.atoms.forEach(atom => drawAtom(atom));
  }
}

window.ViewerAPI = {
  init,
  loadMolecule,
  setRenderStyle,
  setBackground,
  resetView,
  setRotationSpeed: () => {}
};
