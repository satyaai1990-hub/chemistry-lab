let canvas, ctx;
let spawned = [];
let dragging = null;
let dragOffset = { x: 0, y: 0 };
let currentReaction = null;
let particles = [];
let reactionFlash = 0;
let reactantGlow = new Set();
let productPulse = [];
let scale = 1;
let lastPinchDist = 0;

const reactionName = document.getElementById('reactionName');
const equationDisplay = document.getElementById('equationDisplay');
const mediumDisplay = document.getElementById('mediumDisplay');
const lawsDisplay = document.getElementById('lawsDisplay');
const balanceStatus = document.getElementById('balanceStatus');

const ELEMENT_COLORS = {
  'H': '#ffffff', 'He': '#d8ffff', 'Li': '#cc80ff', 'Be': '#c2ff00', 'B': '#ffb5b5',
  'C': '#333333', 'N': '#7c3aed', 'O': '#ff0000', 'F': '#ccff00', 'Ne': '#b3e3f5',
  'Na': '#ffffff', 'Mg': '#a855f7', 'Al': '#bfa6d9', 'Si': '#f0c8a0', 'P': '#f59e0b',
  'S': '#f59e0b', 'Cl': '#a855f7', 'Ar': '#80d1e3', 'K': '#8f40d4', 'Ca': '#ffffff',
  'Sc': '#e6e6e6', 'Ti': '#bfc2c7', 'V': '#a6a6ab', 'Cr': '#8a3ffc', 'Mn': '#9c7acc',
  'Fe': '#b45309', 'Co': '#f300a9', 'Ni': '#5a5a5e', 'Cu': '#b8860b', 'Zn': '#7d80b0',
  'Ga': '#c28f8f', 'Ge': '#668f8f', 'As': '#bd80e3', 'Se': '#ffa100', 'Br': '#a62929',
  'Kr': '#5cb8d1', 'Rb': '#702ff0', 'Sr': '#008000', 'Y': '#94ffff', 'Zr': '#94e0e0',
  'Nb': '#73c2f9', 'Mo': '#54b5b5', 'Tc': '#3b9e9e', 'Ru': '#248f8f', 'Rh': '#00ddb6',
  'Pd': '#00a7a7', 'Ag': '#c0c0c0', 'Cd': '#ffd98a', 'In': '#a67573', 'Sn': '#9e9ea7',
  'Sb': '#9e63b5', 'Te': '#d47a00', 'I': '#940094', 'Xe': '#429eb0', 'Cs': '#57178f',
  'Ba': '#00c9ff', 'La': '#70d4ff', 'Ce': '#ffffc7', 'Pr': '#d9ffc7', 'Nd': '#c7ffc7',
  'Pm': '#a3ffc7', 'Sm': '#8fffc7', 'Eu': '#61ffc7', 'Gd': '#45ffc7', 'Tb': '#30ffc7',
  'Dy': '#1fffc7', 'Ho': '#00ff9c', 'Er': '#00e675', 'Tm': '#00d452', 'Yb': '#00bf38',
  'Lu': '#00ab24', 'Hf': '#4dc2ff', 'Ta': '#4da6ff', 'W': '#2194d6', 'Re': '#267dab',
  'Os': '#266696', 'Ir': '#175487', 'Pt': '#d0d0e0', 'Au': '#ffd700', 'Hg': '#b8b8d0',
  'Tl': '#a6544d', 'Pb': '#575961', 'Bi': '#9e4fb5', 'Po': '#ab5c00', 'At': '#754f45',
  'Rn': '#428296', 'Fr': '#420066', 'Ra': '#007dff', 'Ac': '#70abfa', 'Th': '#00baff',
  'Pa': '#00a1ff', 'U': '#008fff', 'Np': '#0080ff', 'Pu': '#006bff', 'Am': '#545cf2',
  'Cm': '#785ce3', 'Bk': '#8a4fe3', 'Cf': '#a136d4', 'Es': '#a31d5d', 'Fm': '#a31a52',
  'Md': '#880361', 'No': '#8a0366', 'Lr': '#8f037d', 'Rf': '#cc0059', 'Db': '#d1004f',
  'Sg': '#d1004b', 'Bh': '#d10046', 'Hs': '#b50050', 'Mt': '#a9005a', 'Ds': '#a90065',
  'Rg': '#a90073', 'Cn': '#a90099', 'Nh': '#a900b5', 'Fl': '#a900d1', 'Mc': '#a900c7',
  'Lv': '#a900ac', 'Ts': '#a9007e', 'Og': '#a9009b'
};

function init() {
  canvas = document.getElementById('reactionCanvas');
  ctx = canvas.getContext('2d');

  canvas.style.touchAction = 'none';

  resizeCanvas();

  canvas.addEventListener('mousedown', onMouseDown);
  canvas.addEventListener('mousemove', onMouseMove);
  canvas.addEventListener('mouseup', onMouseUp);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('dblclick', onDoubleClick);
  canvas.addEventListener('touchstart', onTouchStart, { passive: false });
  canvas.addEventListener('touchmove', onTouchMove, { passive: false });
  canvas.addEventListener('touchend', onTouchEnd);
  canvas.addEventListener('touchcancel', onTouchCancel);

  window.addEventListener('resize', onWindowResize);

  initOverlayDrag();

  animate();
}

function initOverlayDrag() {
  const overlay = document.getElementById('reactionOverlay');
  if (!overlay) return;

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  function clampToViewport(x, y) {
    const maxX = window.innerWidth - overlay.offsetWidth;
    const maxY = window.innerHeight - overlay.offsetHeight;
    return {
      x: Math.min(Math.max(0, x), Math.max(0, maxX)),
      y: Math.min(Math.max(0, y), Math.max(0, maxY))
    };
  }

  overlay.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const rect = overlay.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    isDragging = true;
    overlay.style.position = 'fixed';
    overlay.style.left = rect.left + 'px';
    overlay.style.top = rect.top + 'px';
    overlay.style.margin = '0';
    overlay.setPointerCapture(e.pointerId);
    overlay.classList.add('dragging');
    e.preventDefault();
  });

  overlay.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const pos = clampToViewport(e.clientX - offsetX, e.clientY - offsetY);
    overlay.style.left = pos.x + 'px';
    overlay.style.top = pos.y + 'px';
  });

  function endDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    overlay.classList.remove('dragging');
    if (overlay.hasPointerCapture(e.pointerId)) {
      overlay.releasePointerCapture(e.pointerId);
    }
  }

  overlay.addEventListener('pointerup', endDrag);
  overlay.addEventListener('pointercancel', endDrag);

  window.addEventListener('resize', () => {
    if (!isDragging) {
      if (!overlay.style.left) return;
      const pos = clampToViewport(overlay.offsetLeft, overlay.offsetTop);
      overlay.style.left = pos.x + 'px';
      overlay.style.top = pos.y + 'px';
    }
  });
}

function resizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
}

function worldToScreen(x, y) {
  return {
    sx: canvas.width / 2 + x,
    sy: canvas.height / 2 + y
  };
}

function elementColor(el) {
  return ELEMENT_COLORS[el] || '#94a3b8';
}

function elementRadius(el) {
  const sizes = { 'H': 16, 'He': 20, 'Li': 21, 'Be': 21, 'B': 20, 'C': 22, 'N': 20, 'O': 21, 'F': 20, 'Ne': 20, 'Na': 22, 'Mg': 23, 'Al': 22, 'Si': 22, 'P': 21, 'S': 21, 'Cl': 20, 'Ar': 21, 'K': 22, 'Ca': 23, 'Sc': 22, 'Ti': 22, 'V': 22, 'Cr': 22, 'Mn': 22, 'Fe': 24, 'Co': 22, 'Ni': 22, 'Cu': 23, 'Zn': 23, 'Ga': 22, 'Ge': 22, 'As': 22, 'Se': 22, 'Br': 20, 'Kr': 20, 'Rb': 22, 'Sr': 22, 'Y': 22, 'Zr': 22, 'Nb': 22, 'Mo': 22, 'Tc': 22, 'Ru': 23, 'Rh': 23, 'Pd': 23, 'Ag': 23, 'Cd': 23, 'In': 23, 'Sn': 23, 'Sb': 22, 'Te': 22, 'I': 21, 'Xe': 20, 'Cs': 22, 'Ba': 23, 'La': 23, 'Ce': 23, 'Pr': 23, 'Nd': 23, 'Pm': 23, 'Sm': 23, 'Eu': 23, 'Gd': 23, 'Tb': 23, 'Dy': 23, 'Ho': 23, 'Er': 23, 'Tm': 23, 'Yb': 23, 'Lu': 23, 'Hf': 23, 'Ta': 23, 'W': 23, 'Re': 23, 'Os': 23, 'Ir': 23, 'Pt': 24, 'Au': 24, 'Hg': 24, 'Tl': 23, 'Pb': 24, 'Bi': 24, 'Po': 23, 'At': 23, 'Rn': 20, 'Fr': 22, 'Ra': 23, 'Ac': 23, 'Th': 23, 'Pa': 23, 'U': 23, 'Np': 23, 'Pu': 23, 'Am': 23, 'Cm': 23, 'Bk': 23, 'Cf': 23, 'Es': 23, 'Fm': 23, 'Md': 23, 'No': 23, 'Lr': 23, 'Rf': 23, 'Db': 23, 'Sg': 23, 'Bh': 23, 'Hs': 23, 'Mt': 23, 'Ds': 23, 'Rg': 23, 'Cn': 23, 'Nh': 23, 'Fl': 23, 'Mc': 23, 'Lv': 23, 'Ts': 23, 'Og': 20 };
  return sizes[el] || 18;
}

function moleculeRadius(mol) {
  if (!mol.atoms || mol.atoms.length === 0) return 20;
  let maxR = 0;
  mol.atoms.forEach(a => {
    const r = elementRadius(a.el);
    const d = Math.sqrt(a.pos[0] * a.pos[0] + a.pos[1] * a.pos[1]);
    maxR = Math.max(maxR, d + r);
  });
  return maxR * 1.1;
}

function spawnMolecule(molId, x, y) {
  const mol = MOLECULES.find(m => m.id === molId);
  if (!mol) return null;

  const item = {
    id: mol.id,
    name: mol.name,
    formula: mol.formula,
    x: x,
    y: y,
    atoms: mol.atoms.map(a => ({
      el: a.el,
      pos: [...a.pos],
      color: a.color || elementColor(a.el),
      radius: elementRadius(a.el)
    })),
    bonds: mol.bonds,
    locked: false
  };

  spawned.push(item);
  checkBalance();
  return item;
}

function spawnMoleculeAt(molId, x, y) {
  const mol = MOLECULES.find(m => m.id === molId);
  if (!mol) return null;
  const item = {
    id: mol.id,
    name: mol.name,
    formula: mol.formula,
    x: x,
    y: y,
    atoms: mol.atoms.map(a => ({
      el: a.el,
      pos: [...a.pos],
      color: a.color || elementColor(a.el),
      radius: elementRadius(a.el)
    })),
    bonds: mol.bonds,
    locked: false
  };
  spawned.push(item);
  return item;
}

function getMoleculeAt(screenX, screenY) {
  for (let i = spawned.length - 1; i >= 0; i--) {
    const m = spawned[i];
    const r = moleculeRadius(MOLECULES.find(mo => mo.id === m.id));
    const dx = screenX - (canvas.width / 2 + m.x);
    const dy = screenY - (canvas.height / 2 + m.y);
    if (dx * dx + dy * dy <= r * r) return i;
  }
  return -1;
}

function onMouseDown(e) {
  const rect = canvas.getBoundingClientRect();
  const sx = e.clientX - rect.left;
  const sy = e.clientY - rect.top;
  const idx = getMoleculeAt(sx, sy);
  if (idx >= 0) {
    dragging = idx;
    dragOffset = { x: sx - (canvas.width / 2 + spawned[idx].x), y: sy - (canvas.height / 2 + spawned[idx].y) };
    canvas.style.cursor = 'grabbing';
  } else {
    canvas.style.cursor = 'default';
  }
}

function onMouseMove(e) {
  if (dragging === null) {
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const idx = getMoleculeAtScreen(sx, sy);
    hoveredMol = idx >= 0 ? spawned[idx] : null;
    canvas.style.cursor = hoveredMol ? 'pointer' : 'default';
    return;
  }
  const rect = canvas.getBoundingClientRect();
  const sx = e.clientX - rect.left;
  const sy = e.clientY - rect.top;
  spawned[dragging].x = sx - canvas.width / 2 - dragOffset.x;
  spawned[dragging].y = sy - canvas.height / 2 - dragOffset.y;
  checkCollisionsAndReact();
}

function onMouseUp() {
  dragging = null;
  canvas.style.cursor = 'default';
}

function onTouchStart(e) {
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();

  if (e.touches.length >= 2) {
    dragging = null;
    lastPinchDist = getPinchDist(e);
    return;
  }

  const touch = e.touches[0];
  const sx = touch.clientX - rect.left;
  const sy = touch.clientY - rect.top;
  const idx = getMoleculeAt(sx, sy);
  if (idx >= 0) {
    dragging = idx;
    dragOffset = { x: sx - (canvas.width / 2 + spawned[idx].x), y: sy - (canvas.height / 2 + spawned[idx].y) };
    canvas.style.cursor = 'grabbing';
  } else {
    dragging = null;
    canvas.style.cursor = 'default';
  }
}

function onTouchMove(e) {
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();

  if (e.touches.length >= 2) {
    const dist = getPinchDist(e);
    if (lastPinchDist > 0) {
      const s = dist / lastPinchDist;
      scale = Math.min(3, Math.max(0.5, scale * s));
    }
    lastPinchDist = dist;
    dragging = null;
    return;
  }

  const touch = e.touches[0];
  const sx = touch.clientX - rect.left;
  const sy = touch.clientY - rect.top;

  if (dragging === null) {
    const idx = getMoleculeAtScreen(sx, sy);
    hoveredMol = idx >= 0 ? spawned[idx] : null;
    return;
  }

  spawned[dragging].x = sx - canvas.width / 2 - dragOffset.x;
  spawned[dragging].y = sy - canvas.height / 2 - dragOffset.y;
  checkCollisionsAndReact();
}

function onTouchEnd() {
  dragging = null;
  lastPinchDist = 0;
  canvas.style.cursor = 'default';
}

function onTouchCancel() {
  dragging = null;
  lastPinchDist = 0;
  canvas.style.cursor = 'default';
}

function getPinchDist(e) {
  const t0 = e.touches[0];
  const t1 = e.touches[1];
  const dx = t1.clientX - t0.clientX;
  const dy = t1.clientY - t0.clientY;
  return Math.sqrt(dx * dx + dy * dy);
}

function onWheel(e) {
  e.preventDefault();
}

function onDoubleClick() {
  dragging = null;
}

function onWindowResize() {
  resizeCanvas();
}

function createParticles(x, y, color, count = 12) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 1 + Math.random() * 3;
    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1.0,
      color: color
    });
  }
}

function updateParticles() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life -= 0.02;
    if (p.life <= 0) particles.splice(i, 1);
  }
}

function updateProductPulse() {
  for (let i = productPulse.length - 1; i >= 0; i--) {
    productPulse[i].life -= 0.03;
    if (productPulse[i].life <= 0) productPulse.splice(i, 1);
  }
}

function drawParticles() {
  particles.forEach(p => {
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(canvas.width / 2 + p.x, canvas.height / 2 + p.y, 3 * p.life, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  });
}

function drawProductPulse() {
  productPulse.forEach(p => {
    const r = 50 * (1 - p.life) + 20;
    ctx.strokeStyle = `rgba(34, 197, 94, ${p.life * 0.8})`;
    ctx.lineWidth = 3 * p.life;
    ctx.beginPath();
    ctx.arc(canvas.width / 2 + p.x, canvas.height / 2 + p.y, r, 0, Math.PI * 2);
    ctx.stroke();
  });
}

function checkCollisionsAndReact() {
  reactantGlow.clear();

  for (let i = 0; i < spawned.length; i++) {
    for (let j = i + 1; j < spawned.length; j++) {
      const a = spawned[i];
      const b = spawned[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const ra = moleculeRadius(MOLECULES.find(mo => mo.id === a.id));
      const rb = moleculeRadius(MOLECULES.find(mo => mo.id === b.id));
      if (dx * dx + dy * dy < (ra + rb) * (ra + rb) * 0.45) {
        reactantGlow.add(i);
        reactantGlow.add(j);

        for (const rxn of REACTIONS) {
          const reactantIds = rxn.reactants.map(r => r.id);
          if (reactantIds.includes(a.id) && reactantIds.includes(b.id)) {
            executeReaction(rxn, a, b);
            return;
          }
        }
      }
    }
  }
}

function executeReaction(rxn, m1, m2) {
  const cx = (m1.x + m2.x) / 2;
  const cy = (m1.y + m2.y) / 2;

  const color1 = m1.atoms[0] ? elementColor(m1.atoms[0].el) : '#3b82f6';
  const color2 = m2.atoms[0] ? elementColor(m2.atoms[0].el) : '#3b82f6';

  createParticles(cx, cy, color1, 14);
  createParticles(cx, cy, color2, 14);
  createParticles(cx, cy, '#60a5fa', 20);
  reactionFlash = 1.0;

  spawned = spawned.filter(m => m !== m1 && m !== m2);

  let offset = -40;
  rxn.products.forEach(p => {
    const mol = MOLECULES.find(mo => mo.id === p.id);
    if (mol) {
      spawnMoleculeAt(mol.id, cx + offset, cy);
      productPulse.push({ x: cx + offset, y: cy, life: 1.0 });
      offset += 80;
    }
  });

  currentReaction = rxn;
  updateEquationDisplay();
}

function loadPreset(rxnId) {
  clearLab();
  const rxn = REACTIONS.find(r => r.id === rxnId);
  if (!rxn) return;
  currentReaction = rxn;

  let startX = -180;
  rxn.reactants.forEach(r => {
    for (let i = 0; i < r.count; i++) {
      spawnMoleculeAt(r.id, startX, 0);
      startX += 70;
    }
  });

  updateEquationDisplay();
}

function clearLab() {
  spawned = [];
  particles = [];
  productPulse = [];
  currentReaction = null;
  reactionFlash = 0;
  reactantGlow.clear();
  equationDisplay.textContent = 'Drag reactants onto the canvas';
  balanceStatus.textContent = '—';
  balanceStatus.className = 'balance-status waiting';
  reactionName.textContent = 'Reaction Lab';
}

function countAtoms(mol) {
  const counts = {};
  mol.atoms.forEach(a => {
    counts[a.el] = (counts[a.el] || 0) + 1;
  });
  return counts;
}

function checkBalance() {
  if (!currentReaction) {
    balanceStatus.textContent = '—';
    balanceStatus.className = 'balance-status waiting';
    return false;
  }

  const left = {};
  currentReaction.reactants.forEach(r => {
    const mol = MOLECULES.find(m => m.id === r.id);
    if (mol) {
      const c = countAtoms(mol);
      for (const el in c) {
        left[el] = (left[el] || 0) + c[el] * r.count;
      }
    }
  });

  const right = {};
  currentReaction.products.forEach(p => {
    const mol = MOLECULES.find(m => m.id === p.id);
    if (mol) {
      const c = countAtoms(mol);
      for (const el in c) {
        right[el] = (right[el] || 0) + c[el] * p.count;
      }
    }
  });

  let balanced = true;
  const allEls = new Set([...Object.keys(left), ...Object.keys(right)]);
  for (const el of allEls) {
    if ((left[el] || 0) !== (right[el] || 0)) {
      balanced = false;
      break;
    }
  }

  balanceStatus.textContent = balanced ? 'Balanced ✅' : 'Unbalanced ⚠️';
  balanceStatus.className = `balance-status ${balanced ? 'balanced' : 'unbalanced'}`;
  return balanced;
}

function updateEquationDisplay() {
  if (!currentReaction) {
    equationDisplay.textContent = 'Drag reactants onto the canvas';
    reactionName.textContent = 'Reaction Lab';
    mediumDisplay.textContent = '';
    lawsDisplay.textContent = '';
    return;
  }
  reactionName.textContent = currentReaction.name;
  equationDisplay.textContent = currentReaction.equation;
  mediumDisplay.textContent = currentReaction.medium ? 'Conditions: ' + currentReaction.medium : '';
  if (currentReaction.laws && currentReaction.laws.length > 0) {
    lawsDisplay.innerHTML = '<strong>Chemistry Laws Applied:</strong> ' + currentReaction.laws.join(', ');
  } else {
    lawsDisplay.textContent = '';
  }
  checkBalance();
}

function runReaction() {
  if (!currentReaction) return;

  const balanced = checkBalance();
  if (!balanced) {
    equationDisplay.textContent = '⚠️ Equation not balanced - cannot run';
    setTimeout(() => {
      if (currentReaction) equationDisplay.textContent = currentReaction.equation;
    }, 2000);
    return;
  }

  const cx = 0;
  const cy = 0;
  createParticles(cx, cy, '#22d3ee', 30);
  reactionFlash = 1.0;

  spawned = [];
  let offset = -120;
  currentReaction.products.forEach(p => {
    const mol = MOLECULES.find(mo => mo.id === p.id);
    if (mol) {
      for (let i = 0; i < p.count; i++) {
        spawnMoleculeAt(mol.id, cx + offset, cy);
        productPulse.push({ x: cx + offset, y: cy, life: 1.0 });
        offset += 90;
      }
    }
  });

  equationDisplay.textContent = currentReaction.equation + '  ✅ COMPLETE';
  balanceStatus.textContent = 'Reaction Complete';
  balanceStatus.className = 'balance-status balanced';
}

function drawMoleculeLabel(mol, cx, cy) {
  // Compute bounding box of atoms to position label above the molecule
  let minY = Infinity;
  let maxX = -Infinity;
  let minX = Infinity;
  mol.atoms.forEach(a => {
    const sx = cx + a.pos[0];
    const sy = cy + a.pos[1];
    if (sy < minY) minY = sy;
    if (sx < minX) minX = sx;
    if (sx > maxX) maxX = sx;
  });

  const labelY = minY - 30;
  const badgeWidth = Math.max(140, mol.name.length * 7 + 40);
  const badgeX = cx - badgeWidth / 2;

  // Badge background
  ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
  ctx.strokeStyle = '#60a5fa';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(badgeX, labelY - 18, badgeWidth, 40, 8);
  ctx.fill();
  ctx.stroke();

  // Element color dot
  const firstEl = mol.atoms[0] ? mol.atoms[0].el : '?';
  const dotColor = elementColor(firstEl);
  ctx.fillStyle = dotColor;
  ctx.beginPath();
  ctx.arc(badgeX + 14, labelY + 2, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Name label
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 14px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'start';
  ctx.textBaseline = 'middle';
  ctx.fillText(mol.name, badgeX + 30, labelY + 2);

  // Formula label
  ctx.fillStyle = '#60a5fa';
  ctx.font = '12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText(mol.formula.replace(/<sub>(.*?)<\/sub>/g, '$1'), badgeX + 30, labelY + 20);
}

let hoveredMol = null;

function getMoleculeAtScreen(screenX, screenY) {
  for (let i = spawned.length - 1; i >= 0; i--) {
    const m = spawned[i];
    const r = moleculeRadius(MOLECULES.find(mo => mo.id === m.id));
    const dx = screenX - (canvas.width / 2 + m.x);
    const dy = screenY - (canvas.height / 2 + m.y);
    if (dx * dx + dy * dy <= r * r) return i;
  }
  return -1;
}

function drawHoverTooltip() {
  if (!hoveredMol) return;

  const mol = MOLECULES.find(m => m.id === hoveredMol.id);
  if (!mol) return;

  const cx = canvas.width / 2 + hoveredMol.x;
  const cy = canvas.height / 2 + hoveredMol.y - moleculeRadius(mol) - 45;

  const lines = [
    { text: mol.name, color: '#ffffff', size: '15px', bold: true },
    { text: mol.formula.replace(/<sub>(.*?)<\/sub>/g, '$1'), color: '#60a5fa', size: '12px', bold: false },
    { text: mol.category + ' · ' + mol.state, color: '#94a3b8', size: '11px', bold: false },
    { text: mol.desc, color: '#e2e8f0', size: '11px', bold: false }
  ];

  const maxWidth = Math.max(...lines.map(l => ctx.measureText(l.text).width)) + 24;
  const lineHeight = 18;
  const tooltipH = lines.length * lineHeight + 16;
  const tooltipW = Math.max(maxWidth, 180);
  const tooltipX = cx - tooltipW / 2;
  const tooltipY = cy - tooltipH - 10;

  // Tooltip background
  ctx.fillStyle = 'rgba(15, 23, 42, 0.97)';
  ctx.strokeStyle = '#60a5fa';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(tooltipX, tooltipY, tooltipW, tooltipH, 10);
  ctx.fill();
  ctx.stroke();

  // Arrow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.97)';
  ctx.beginPath();
  ctx.moveTo(cx - 8, tooltipY + tooltipH);
  ctx.lineTo(cx + 8, tooltipY + tooltipH);
  ctx.lineTo(cx, tooltipY + tooltipH + 10);
  ctx.fill();

  lines.forEach((l, i) => {
    ctx.fillStyle = l.color;
    ctx.font = (l.bold ? 'bold ' : '') + l.size + ' -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(l.text, cx, tooltipY + 12 + i * lineHeight);
  });
}

function drawAtom(atom, sx, sy) {
  const r = atom.radius;
  if (r < 2) return;

  const color = atom.color;

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(sx, sy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(atom.el, sx, sy);
}

function draw() {
  const rect = canvas.parentElement.getBoundingClientRect();
  if (canvas.width !== rect.width || canvas.height !== rect.height) {
    resizeCanvas();
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (reactionFlash > 0) {
    ctx.fillStyle = `rgba(255, 255, 255, ${reactionFlash * 0.3})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    reactionFlash -= 0.05;
  }

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.scale(scale, scale);
  ctx.translate(-canvas.width / 2, -canvas.height / 2);

  spawned.forEach((mol, idx) => {
    const cx = canvas.width / 2 + mol.x;
    const cy = canvas.height / 2 + mol.y;
    const isGlow = reactantGlow.has(idx);

    if (isGlow) {
      ctx.shadowColor = '#60a5fa';
      ctx.shadowBlur = 20;
    }

    mol.bonds.forEach(([a, b]) => {
      const pa = worldToScreen(mol.atoms[a].pos[0] + mol.x, mol.atoms[a].pos[1] + mol.y);
      const pb = worldToScreen(mol.atoms[b].pos[0] + mol.x, mol.atoms[b].pos[1] + mol.y);
      ctx.strokeStyle = '#4b5563';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pa.sx, pa.sy);
      ctx.lineTo(pb.sx, pb.sy);
      ctx.stroke();
    });

    mol.atoms.forEach(atom => {
      const pos = worldToScreen(mol.atoms[0].pos[0] + mol.x - mol.atoms[0].pos[0] + atom.pos[0],
                                 mol.atoms[0].pos[1] + mol.y - mol.atoms[0].pos[1] + atom.pos[1]);
      drawAtom(atom, pos.sx, pos.sy);
    });

    drawMoleculeLabel(mol, cx, cy);

    ctx.shadowBlur = 0;
  });

  drawParticles();
  drawProductPulse();
  drawHoverTooltip();

  ctx.restore();
}

function animate() {
  requestAnimationFrame(animate);
  updateParticles();
  updateProductPulse();
  draw();
}

window.ReactionLab = {
  init,
  spawnMolecule,
  loadPreset,
  clearLab,
  checkBalance,
  updateEquationDisplay,
  draw,
  runReaction,
  get currentReaction() { return currentReaction; }
};
