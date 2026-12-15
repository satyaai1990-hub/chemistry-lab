const moleculeList = document.getElementById('reactionMoleculeList');
const searchInput = document.getElementById('searchInput');
const presetList = document.getElementById('presetList');

const LIST_ELEMENT_COLORS = {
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

function elementColor(el) {
  return LIST_ELEMENT_COLORS[el] || '#94a3b8';
}

function renderMoleculeList(filter = '') {
  moleculeList.innerHTML = '';
  MOLECULES.filter(m => m.name.toLowerCase().includes(filter.toLowerCase())).forEach(mol => {
    const item = document.createElement('div');
    item.className = 'molecule-item';
    item.dataset.id = mol.id;
    item.innerHTML = `
      <div class="mol-icon" style="background: ${mol.color}22; color: ${mol.color}">${mol.icon}</div>
      <div class="mol-info">
        <h3>${mol.name}</h3>
        <p>${mol.category} · ${mol.state}</p>
        <div class="mol-elements" style="font-size:0.7rem; color:#9ca3af; margin-top:4px;">
          ${mol.atoms.map(a => `<span style="color:${elementColor(a.el)};font-weight:600;">${a.el}</span>`).join(' ')}
        </div>
      </div>
    `;
    item.addEventListener('click', () => {
      document.querySelectorAll('.molecule-item').forEach(el => el.classList.remove('active'));
      item.classList.add('active');
      const cx = -80 + (Math.random() * 160);
      const cy = -80 + (Math.random() * 160);
      window.ReactionLab.spawnMolecule(mol.id, cx, cy);
    });
    moleculeList.appendChild(item);
  });
}

function renderPresets() {
  presetList.innerHTML = '';
  REACTIONS.forEach(rxn => {
    const item = document.createElement('div');
    item.className = 'preset-item';
    item.dataset.id = rxn.id;
    item.innerHTML = `
      <div class="preset-name">${rxn.name}</div>
      <div class="preset-equation">${rxn.equation}</div>
      <div class="preset-medium" style="font-size:0.7rem; color:#60a5fa; font-family:monospace; margin-top:2px;">${rxn.medium ? '⚙ ' + rxn.medium : ''}</div>
      <div style="font-size:0.7rem; color:#9ca3af; margin-top:4px;">${rxn.desc}</div>
    `;
    item.addEventListener('click', () => {
      document.querySelectorAll('.preset-item').forEach(el => el.classList.remove('active'));
      item.classList.add('active');
      window.ReactionLab.loadPreset(rxn.id);
    });
    presetList.appendChild(item);
  });
}

function renderElementLegend() {
  const legend = document.getElementById('elementLegend');
  if (!legend) return;
  const elements = [
    { el: 'H', name: 'Hydrogen', color: '#ffffff' },
    { el: 'He', name: 'Helium', color: '#d8ffff' },
    { el: 'Li', name: 'Lithium', color: '#cc80ff' },
    { el: 'Be', name: 'Beryllium', color: '#c2ff00' },
    { el: 'B', name: 'Boron', color: '#ffb5b5' },
    { el: 'C', name: 'Carbon', color: '#333333' },
    { el: 'N', name: 'Nitrogen', color: '#7c3aed' },
    { el: 'O', name: 'Oxygen', color: '#ff0000' },
    { el: 'F', name: 'Fluorine', color: '#ccff00' },
    { el: 'Ne', name: 'Neon', color: '#b3e3f5' },
    { el: 'Na', name: 'Sodium', color: '#ffffff' },
    { el: 'Mg', name: 'Magnesium', color: '#a855f7' },
    { el: 'Al', name: 'Aluminium', color: '#bfa6d9' },
    { el: 'Si', name: 'Silicon', color: '#f0c8a0' },
    { el: 'P', name: 'Phosphorus', color: '#f59e0b' },
    { el: 'S', name: 'Sulfur', color: '#f59e0b' },
    { el: 'Cl', name: 'Chlorine', color: '#a855f7' },
    { el: 'Ar', name: 'Argon', color: '#80d1e3' },
    { el: 'K', name: 'Potassium', color: '#8f40d4' },
    { el: 'Ca', name: 'Calcium', color: '#ffffff' },
    { el: 'Sc', name: 'Scandium', color: '#e6e6e6' },
    { el: 'Ti', name: 'Titanium', color: '#bfc2c7' },
    { el: 'V', name: 'Vanadium', color: '#a6a6ab' },
    { el: 'Cr', name: 'Chromium', color: '#8a3ffc' },
    { el: 'Mn', name: 'Manganese', color: '#9c7acc' },
    { el: 'Fe', name: 'Iron', color: '#b45309' },
    { el: 'Co', name: 'Cobalt', color: '#f300a9' },
    { el: 'Ni', name: 'Nickel', color: '#5a5a5e' },
    { el: 'Cu', name: 'Copper', color: '#b8860b' },
    { el: 'Zn', name: 'Zinc', color: '#7d80b0' },
    { el: 'Ga', name: 'Gallium', color: '#c28f8f' },
    { el: 'Ge', name: 'Germanium', color: '#668f8f' },
    { el: 'As', name: 'Arsenic', color: '#bd80e3' },
    { el: 'Se', name: 'Selenium', color: '#ffa100' },
    { el: 'Br', name: 'Bromine', color: '#a62929' },
    { el: 'Kr', name: 'Krypton', color: '#5cb8d1' },
    { el: 'Rb', name: 'Rubidium', color: '#702ff0' },
    { el: 'Sr', name: 'Strontium', color: '#008000' },
    { el: 'Y', name: 'Yttrium', color: '#94ffff' },
    { el: 'Zr', name: 'Zirconium', color: '#94e0e0' },
    { el: 'Nb', name: 'Niobium', color: '#73c2f9' },
    { el: 'Mo', name: 'Molybdenum', color: '#54b5b5' },
    { el: 'Tc', name: 'Technetium', color: '#3b9e9e' },
    { el: 'Ru', name: 'Ruthenium', color: '#248f8f' },
    { el: 'Rh', name: 'Rhodium', color: '#00ddb6' },
    { el: 'Pd', name: 'Palladium', color: '#00a7a7' },
    { el: 'Ag', name: 'Silver', color: '#c0c0c0' },
    { el: 'Cd', name: 'Cadmium', color: '#ffd98a' },
    { el: 'In', name: 'Indium', color: '#a67573' },
    { el: 'Sn', name: 'Tin', color: '#9e9ea7' },
    { el: 'Sb', name: 'Antimony', color: '#9e63b5' },
    { el: 'Te', name: 'Tellurium', color: '#d47a00' },
    { el: 'I', name: 'Iodine', color: '#940094' },
    { el: 'Xe', name: 'Xenon', color: '#429eb0' },
    { el: 'Cs', name: 'Caesium', color: '#57178f' },
    { el: 'Ba', name: 'Barium', color: '#00c9ff' },
    { el: 'La', name: 'Lanthanum', color: '#70d4ff' },
    { el: 'Ce', name: 'Cerium', color: '#ffffc7' },
    { el: 'Pr', name: 'Praseodymium', color: '#d9ffc7' },
    { el: 'Nd', name: 'Neodymium', color: '#c7ffc7' },
    { el: 'Pm', name: 'Promethium', color: '#a3ffc7' },
    { el: 'Sm', name: 'Samarium', color: '#8fffc7' },
    { el: 'Eu', name: 'Europium', color: '#61ffc7' },
    { el: 'Gd', name: 'Gadolinium', color: '#45ffc7' },
    { el: 'Tb', name: 'Terbium', color: '#30ffc7' },
    { el: 'Dy', name: 'Dysprosium', color: '#1fffc7' },
    { el: 'Ho', name: 'Holmium', color: '#00ff9c' },
    { el: 'Er', name: 'Erbium', color: '#00e675' },
    { el: 'Tm', name: 'Thulium', color: '#00d452' },
    { el: 'Yb', name: 'Ytterbium', color: '#00bf38' },
    { el: 'Lu', name: 'Lutetium', color: '#00ab24' },
    { el: 'Hf', name: 'Hafnium', color: '#4dc2ff' },
    { el: 'Ta', name: 'Tantalum', color: '#4da6ff' },
    { el: 'W', name: 'Tungsten', color: '#2194d6' },
    { el: 'Re', name: 'Rhenium', color: '#267dab' },
    { el: 'Os', name: 'Osmium', color: '#266696' },
    { el: 'Ir', name: 'Iridium', color: '#175487' },
    { el: 'Pt', name: 'Platinum', color: '#d0d0e0' },
    { el: 'Au', name: 'Gold', color: '#ffd700' },
    { el: 'Hg', name: 'Mercury', color: '#b8b8d0' },
    { el: 'Tl', name: 'Thallium', color: '#a6544d' },
    { el: 'Pb', name: 'Lead', color: '#575961' },
    { el: 'Bi', name: 'Bismuth', color: '#9e4fb5' },
    { el: 'Po', name: 'Polonium', color: '#ab5c00' },
    { el: 'At', name: 'Astatine', color: '#754f45' },
    { el: 'Rn', name: 'Radon', color: '#428296' },
    { el: 'Fr', name: 'Francium', color: '#420066' },
    { el: 'Ra', name: 'Radium', color: '#007dff' },
    { el: 'Ac', name: 'Actinium', color: '#70abfa' },
    { el: 'Th', name: 'Thorium', color: '#00baff' },
    { el: 'Pa', name: 'Protactinium', color: '#00a1ff' },
    { el: 'U', name: 'Uranium', color: '#008fff' },
    { el: 'Np', name: 'Neptunium', color: '#0080ff' },
    { el: 'Pu', name: 'Plutonium', color: '#006bff' },
    { el: 'Am', name: 'Americium', color: '#545cf2' },
    { el: 'Cm', name: 'Curium', color: '#785ce3' },
    { el: 'Bk', name: 'Berkelium', color: '#8a4fe3' },
    { el: 'Cf', name: 'Californium', color: '#a136d4' },
    { el: 'Es', name: 'Einsteinium', color: '#a31d5d' },
    { el: 'Fm', name: 'Fermium', color: '#a31a52' },
    { el: 'Md', name: 'Mendelevium', color: '#880361' },
    { el: 'No', name: 'Nobelium', color: '#8a0366' },
    { el: 'Lr', name: 'Lawrencium', color: '#8f037d' },
    { el: 'Rf', name: 'Rutherfordium', color: '#cc0059' },
    { el: 'Db', name: 'Dubnium', color: '#d1004f' },
    { el: 'Sg', name: 'Seaborgium', color: '#d1004b' },
    { el: 'Bh', name: 'Bohrium', color: '#d10046' },
    { el: 'Hs', name: 'Hassium', color: '#b50050' },
    { el: 'Mt', name: 'Meitnerium', color: '#a9005a' },
    { el: 'Ds', name: 'Darmstadtium', color: '#a90065' },
    { el: 'Rg', name: 'Roentgenium', color: '#a90073' },
    { el: 'Cn', name: 'Copernicium', color: '#a90099' },
    { el: 'Nh', name: 'Nihonium', color: '#a900b5' },
    { el: 'Fl', name: 'Flerovium', color: '#a900d1' },
    { el: 'Mc', name: 'Moscovium', color: '#a900c7' },
    { el: 'Lv', name: 'Livermorium', color: '#a900ac' },
    { el: 'Ts', name: 'Tennessine', color: '#a9007e' },
    { el: 'Og', name: 'Oganesson', color: '#a9009b' }
  ];
  legend.innerHTML = elements.map(e => `
    <div class="element-item" style="display:flex;align-items:center;gap:8px;padding:6px 12px;font-size:0.85rem;border-bottom:1px solid #1f2937;">
      <div style="width:16px;height:16px;border-radius:50%;background:${e.color};border:2px solid rgba(255,255,255,0.3);flex-shrink:0;"></div>
      <span style="color:#e2e8f0;"><strong>${e.el}</strong> — ${e.name}</span>
    </div>
  `).join('');
}

function setupControls() {
  searchInput.addEventListener('input', (e) => renderMoleculeList(e.target.value));

  document.getElementById('clearLab').addEventListener('click', () => {
    window.ReactionLab.clearLab();
  });

  document.getElementById('balanceEq').addEventListener('click', () => {
    window.ReactionLab.checkBalance();
  });

  document.getElementById('runReaction').addEventListener('click', () => {
    if (window.ReactionLab.currentReaction) {
      // Attempt auto-reaction if balanced
      window.ReactionLab.draw();
    }
  });

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const sidebar = document.getElementById('sidebar');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  const presetsPanel = document.querySelector('.presets-panel');
  if (mobileMenuBtn && presetsPanel) {
    mobileMenuBtn.addEventListener('click', () => {
      presetsPanel.classList.toggle('open');
    });
  }

  // Quiz panel controls
  const quizToggleBtn = document.getElementById('quizToggleBtn') || document.querySelector('.quiz-toggle-btn');
  const quizPanel = document.getElementById('quizPanel');
  const quizCloseBtn = document.getElementById('quizCloseBtn');
  const quizNextBtn = document.getElementById('quizNextBtn');
  const quizPrevBtn = document.getElementById('quizPrevBtn');
  const quizClassModal = document.getElementById('quizClassModal');
  const quizClassBackdrop = document.getElementById('quizClassBackdrop');
  const quizClassCloseBtn = document.getElementById('quizClassCloseBtn');

  if (quizToggleBtn && quizClassModal) {
    quizToggleBtn.addEventListener('click', () => {
      quizClassModal.classList.add('open');
    });
  }

  if (quizClassCloseBtn && quizClassModal) {
    quizClassCloseBtn.addEventListener('click', () => {
      quizClassModal.classList.remove('open');
    });
  }

  if (quizClassBackdrop && quizClassModal) {
    quizClassBackdrop.addEventListener('click', () => {
      quizClassModal.classList.remove('open');
    });
  }

  // Class selection buttons
  document.querySelectorAll('.quiz-class-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const classNum = parseInt(btn.dataset.class, 10);
      window.QuizAPI.setClassLevel(classNum);
      quizClassModal.classList.remove('open');
      if (quizPanel) quizPanel.classList.add('open');
    });
  });

  if (quizCloseBtn && quizPanel) {
    quizCloseBtn.addEventListener('click', () => {
      quizPanel.classList.remove('open');
    });
  }

  if (quizNextBtn) {
    quizNextBtn.addEventListener('click', () => {
      window.QuizAPI.nextQuestion();
    });
  }

  if (quizPrevBtn) {
    quizPrevBtn.addEventListener('click', () => {
      window.QuizAPI.prevQuestion();
    });
  }

  // Quiz filter buttons
  document.querySelectorAll('.quiz-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.quiz-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      window.QuizAPI.setFilter(btn.dataset.type);
    });
  });
}

window.UIAPI = {
  renderMoleculeList,
  renderPresets,
  renderElementLegend,
  setupControls
};
