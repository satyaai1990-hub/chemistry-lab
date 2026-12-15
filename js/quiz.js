const QUIZ_QUESTIONS = [
  {
    id: 'q-combustion-methane-1',
    reactionId: 'combustion-methane',
    type: 'equation',
    classLevel: 8,
    question: 'What is the balanced equation for the combustion of methane?',
    options: [
      'CH₄ + O₂ → CO₂ + H₂O',
      'CH₄ + 2O₂ → CO₂ + 2H₂O',
      '2CH₄ + O₂ → 2CO₂ + 2H₂O',
      'CH₄ + 3O₂ → CO₂ + 2H₂O'
    ],
    answer: 1,
    explanation: 'Methane burns completely in oxygen: CH₄ + 2O₂ → CO₂ + 2H₂O'
  },
  {
    id: 'q-combustion-methane-2',
    reactionId: 'combustion-methane',
    type: 'product',
    classLevel: 8,
    question: 'Which two products are formed when methane burns completely in oxygen?',
    options: [
      'Carbon dioxide and water',
      'Carbon monoxide and water',
      'Carbon and oxygen',
      'Methanol and oxygen'
    ],
    answer: 0,
    explanation: 'Complete combustion of methane produces carbon dioxide (CO₂) and water (H₂O).'
  },
  {
    id: 'q-carbon-combustion-1',
    reactionId: 'carbon-combustion',
    type: 'equation',
    classLevel: 6,
    question: 'What is the balanced equation for the combustion of carbon?',
    options: [
      'C + O₂ → CO₂',
      'C + O → CO',
      '2C + O₂ → 2CO₂',
      'C + 2O₂ → CO₂'
    ],
    answer: 0,
    explanation: 'Carbon burns in oxygen to form carbon dioxide: C + O₂ → CO₂'
  },
  {
    id: 'q-hydrogen-combustion-1',
    reactionId: 'hydrogen-combustion',
    type: 'equation',
    classLevel: 6,
    question: 'What is the balanced equation for the combustion of hydrogen?',
    options: [
      'H₂ + O₂ → H₂O',
      '2H₂ + O₂ → 2H₂O',
      'H₂ + 2O₂ → 2H₂O',
      '2H₂ + 2O₂ → 2H₂O'
    ],
    answer: 1,
    explanation: 'Hydrogen burns in oxygen with a pop sound: 2H₂ + O₂ → 2H₂O'
  },
  {
    id: 'q-pentane-combustion-1',
    reactionId: 'pentane-combustion',
    type: 'equation',
    classLevel: 8,
    question: 'What is the balanced equation for combustion of pentane?',
    options: [
      'C₅H₁₂ + O₂ → CO₂ + H₂O',
      'C₅H₁₂ + 8O₂ → 5CO₂ + 6H₂O',
      'C₅H₁₂ + 5O₂ → 5CO₂ + 6H₂O',
      '2C₅H₁₂ + 8O₂ → 5CO₂ + 6H₂O'
    ],
    answer: 1,
    explanation: 'Pentane undergoes complete combustion: C₅H₁₂ + 8O₂ → 5CO₂ + 6H₂O'
  },
  {
    id: 'q-neutralization-1',
    reactionId: 'neutralization',
    type: 'equation',
    classLevel: 7,
    question: 'What is the balanced equation for acid-base neutralization (HCl + NaOH)?',
    options: [
      'HCl + NaOH → NaCl + H₂O',
      '2HCl + NaOH → NaCl + 2H₂O',
      'HCl + 2NaOH → NaCl + H₂O',
      'HCl + NaOH → NaOH + HCl'
    ],
    answer: 0,
    explanation: 'Hydrochloric acid reacts with sodium hydroxide to form sodium chloride and water.'
  },
  {
    id: 'q-neutralization-2',
    reactionId: 'neutralization',
    type: 'product',
    classLevel: 7,
    question: 'Acid-base neutralization always produces a salt and what else?',
    options: ['Oxygen', 'Water', 'Hydrogen gas', 'Carbon dioxide'],
    answer: 1,
    explanation: 'Neutralization between an acid and a base produces a salt and water.'
  },
  {
    id: 'q-vinegar-baking-soda-1',
    reactionId: 'vinegar-baking-soda',
    type: 'equation',
    classLevel: 7,
    question: 'What is the balanced equation for vinegar + baking soda?',
    options: [
      'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂',
      'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O',
      '2CH₃COOH + NaHCO₃ → 2CH₃COONa + CO₂',
      'CH₃COOH + NaHCO₃ → CH₃COONa + O₂'
    ],
    answer: 0,
    explanation: 'Acetic acid reacts with sodium bicarbonate to form sodium acetate, water, and carbon dioxide.'
  },
  {
    id: 'q-vinegar-baking-soda-2',
    reactionId: 'vinegar-baking-soda',
    type: 'type',
    classLevel: 7,
    question: 'Vinegar + baking soda is an example of which reaction type?',
    options: ['Combustion', 'Neutralization', 'Displacement', 'Decomposition'],
    answer: 1,
    explanation: 'An acid (vinegar) reacting with a base (baking soda) is a neutralization reaction.'
  },
  {
    id: 'q-bicarbonate-acid-1',
    reactionId: 'bicarbonate-acid',
    type: 'equation',
    classLevel: 7,
    question: 'What is the balanced equation for sodium bicarbonate + hydrochloric acid?',
    options: [
      'NaHCO₃ + HCl → NaCl + H₂O + CO₂',
      'NaHCO₃ + HCl → NaCl + CO₂',
      '2NaHCO₃ + HCl → 2NaCl + H₂O + CO₂',
      'NaHCO₃ + 2HCl → NaCl + H₂O + CO₂'
    ],
    answer: 0,
    explanation: 'Sodium bicarbonate reacts with hydrochloric acid: NaHCO₃ + HCl → NaCl + H₂O + CO₂'
  },
  {
    id: 'q-rusting-1',
    reactionId: 'rusting',
    type: 'equation',
    classLevel: 10,
    question: 'What is the balanced equation for rusting of iron?',
    options: [
      'Fe + O₂ → FeO',
      '2Fe + O₂ → 2FeO',
      '4Fe + 3O₂ → 2Fe₂O₃',
      '3Fe + 2O₂ → Fe₃O₄'
    ],
    answer: 2,
    explanation: 'Iron reacts with oxygen to form iron(III) oxide: 4Fe + 3O₂ → 2Fe₂O₃'
  },
  {
    id: 'q-rusting-2',
    reactionId: 'rusting',
    type: 'type',
    classLevel: 10,
    question: 'Rusting of iron is an example of which type of reaction?',
    options: ['Combustion', 'Corrosion', 'Neutralization', 'Displacement'],
    answer: 1,
    explanation: 'Rusting is the slow oxidation (corrosion) of iron in the presence of oxygen and moisture.'
  },
  {
    id: 'q-chlor-alkali-1',
    reactionId: 'chlor-alkali',
    type: 'equation',
    classLevel: 10,
    question: 'What is the balanced equation for the chlor-alkali process?',
    options: [
      'NaCl + H₂O → NaOH + Cl₂ + H₂',
      '2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂',
      'NaCl + 2H₂O → NaOH + Cl₂ + 2H₂',
      '2NaCl + H₂O → 2NaOH + Cl₂'
    ],
    answer: 1,
    explanation: 'Electrolysis of brine: 2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂'
  },
  {
    id: 'q-chlor-alkali-2',
    reactionId: 'chlor-alkali',
    type: 'product',
    classLevel: 10,
    question: 'Which three products are formed in the chlor-alkali process?',
    options: ['NaOH, Cl₂, H₂', 'NaCl, O₂, H₂', 'NaOH, O₂, Cl₂', 'Na, Cl₂, H₂O'],
    answer: 0,
    explanation: 'Electrolysis of brine produces sodium hydroxide, chlorine gas, and hydrogen gas.'
  },
  {
    id: 'q-limewater-test-1',
    reactionId: 'limewater-test',
    type: 'product',
    classLevel: 10,
    question: 'What happens when CO₂ is bubbled through limewater?',
    options: ['It turns milky', 'It turns blue', 'It evaporates', 'It burns'],
    answer: 0,
    explanation: 'CO₂ reacts with calcium hydroxide to form insoluble calcium carbonate, turning limewater milky.'
  },
  {
    id: 'q-limewater-test-2',
    reactionId: 'limewater-test',
    type: 'equation',
    classLevel: 10,
    question: 'What is the equation for the limewater test?',
    options: [
      'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O',
      'CaO + CO₂ → CaCO₃',
      'Ca(OH)₂ + CO₂ → CaO + H₂O',
      'CaCO₃ + H₂O → Ca(OH)₂ + CO₂'
    ],
    answer: 0,
    explanation: 'Calcium hydroxide reacts with carbon dioxide to form calcium carbonate and water.'
  },
  {
    id: 'q-carbonate-acid-1',
    reactionId: 'carbonate-acid',
    type: 'equation',
    classLevel: 10,
    question: 'What is the balanced equation for calcium carbonate + hydrochloric acid?',
    options: [
      'CaCO₃ + HCl → CaCl₂ + H₂O + CO₂',
      'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂',
      'CaCO₃ + HCl → CaCl₂ + CO₂',
      '2CaCO₃ + HCl → CaCl₂ + H₂O + CO₂'
    ],
    answer: 1,
    explanation: 'Calcium carbonate reacts with hydrochloric acid: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂'
  },
  {
    id: 'q-esterification-1',
    reactionId: 'esterification',
    type: 'equation',
    classLevel: 10,
    question: 'What is the balanced equation for esterification (acetic acid + ethanol)?',
    options: [
      'CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O',
      'CH₃COOH + C₂H₅OH → CH₃COOC₂H₅',
      'CH₃COOH + C₂H₅OH → CH₃COOH + C₂H₅OH',
      'CH₃COOH + C₂H₅OH → C₂H₅COOCH₃ + H₂O'
    ],
    answer: 0,
    explanation: 'Carboxylic acid reacts with alcohol to form an ester and water: CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O'
  },
  {
    id: 'q-esterification-2',
    reactionId: 'esterification',
    type: 'product',
    classLevel: 10,
    question: 'Esterification produces an ester and what else?',
    options: ['Oxygen', 'Water', 'Hydrogen', 'Carbon dioxide'],
    answer: 1,
    explanation: 'Esterification is a condensation reaction that produces an ester and water.'
  },
  {
    id: 'q-displacement-copper-1',
    reactionId: 'displacement-copper',
    type: 'equation',
    classLevel: 9,
    question: 'What happens when iron is added to copper sulphate?',
    options: [
      'Fe + CuSO₄ → FeSO₄ + Cu',
      'Fe + CuSO₄ → FeSO₄ + CuO',
      '2Fe + CuSO₄ → Fe₂O₃ + Cu',
      'Fe + CuSO₄ → FeCu + SO₄'
    ],
    answer: 0,
    explanation: 'Iron displaces copper from copper sulphate: Fe + CuSO₄ → FeSO₄ + Cu'
  },
  {
    id: 'q-displacement-copper-2',
    reactionId: 'displacement-copper',
    type: 'reactant',
    classLevel: 9,
    question: 'Which metal is more reactive: iron or copper?',
    options: ['Copper', 'Iron', 'Both equal', 'Neither'],
    answer: 1,
    explanation: 'Iron is more reactive than copper, so it displaces copper from its salt solution.'
  },
  {
    id: 'q-limestone-decomposition-1',
    reactionId: 'limestone-decomposition',
    type: 'equation',
    classLevel: 9,
    question: 'What is the balanced equation for thermal decomposition of limestone?',
    options: [
      'CaCO₃ → CaO + CO₂',
      'CaCO₃ → CaO + O₂',
      'CaCO₃ → Ca + CO₃',
      'CaCO₃ → CaO + C + O₂'
    ],
    answer: 0,
    explanation: 'Limestone decomposes on strong heating: CaCO₃ → CaO + CO₂'
  },
  {
    id: 'q-zinc-acid-1',
    reactionId: 'zinc-acid',
    type: 'equation',
    classLevel: 9,
    question: 'What is the balanced equation for zinc + sulphuric acid?',
    options: [
      'Zn + H₂SO₄ → ZnSO₄ + H₂',
      'Zn + H₂SO₄ → ZnSO₄ + O₂',
      '2Zn + H₂SO₄ → ZnSO₄ + H₂',
      'Zn + 2H₂SO₄ → ZnSO₄ + 2H₂'
    ],
    answer: 0,
    explanation: 'Zinc displaces hydrogen from sulphuric acid: Zn + H₂SO₄ → ZnSO₄ + H₂'
  },
  {
    id: 'q-sodium-water-1',
    reactionId: 'sodium-water',
    type: 'equation',
    classLevel: 9,
    question: 'What is the balanced equation for sodium + water?',
    options: [
      'Na + H₂O → NaOH + H₂',
      '2Na + 2H₂O → 2NaOH + H₂',
      'Na + 2H₂O → NaOH + 2H₂',
      '2Na + H₂O → 2NaOH + H₂'
    ],
    answer: 1,
    explanation: 'Sodium reacts vigorously with water: 2Na + 2H₂O → 2NaOH + H₂'
  },
  {
    id: 'q-sodium-chlorine-1',
    reactionId: 'sodium-chlorine',
    type: 'equation',
    classLevel: 9,
    question: 'What is the balanced equation for sodium + chlorine?',
    options: [
      'Na + Cl₂ → NaCl',
      '2Na + Cl₂ → 2NaCl',
      'Na + Cl → NaCl',
      '2Na + 2Cl₂ → 2NaCl'
    ],
    answer: 1,
    explanation: 'Sodium reacts with chlorine to form sodium chloride: 2Na + Cl₂ → 2NaCl'
  },
  {
    id: 'q-haber-process-1',
    reactionId: 'haber-process',
    type: 'equation',
    classLevel: 11,
    question: 'What is the balanced equation for the Haber process?',
    options: [
      'N₂ + H₂ → NH₃',
      'N₂ + 3H₂ → 2NH₃',
      '2N₂ + 3H₂ → 2NH₃',
      'N₂ + 2H₂ → 2NH₃'
    ],
    answer: 1,
    explanation: 'Nitrogen and hydrogen combine to form ammonia: N₂ + 3H₂ → 2NH₃'
  },
  {
    id: 'q-haber-process-2',
    reactionId: 'haber-process',
    type: 'reactant',
    classLevel: 11,
    question: 'Which two gases are the reactants in the Haber process?',
    options: ['Oxygen and hydrogen', 'Nitrogen and hydrogen', 'Nitrogen and oxygen', 'Ammonia and hydrogen'],
    answer: 1,
    explanation: 'The Haber process uses nitrogen (from air) and hydrogen to produce ammonia.'
  },
  {
    id: 'q-contact-process-1',
    reactionId: 'contact-process',
    type: 'equation',
    classLevel: 11,
    question: 'What is the balanced equation for the Contact process (SO₂ → SO₃)?',
    options: [
      'SO₂ + O₂ → SO₃',
      '2SO₂ + O₂ → 2SO₃',
      'SO₂ + 2O₂ → SO₃',
      '2SO₂ + 2O₂ → 2SO₃'
    ],
    answer: 1,
    explanation: 'Sulphur dioxide oxidises to sulphur trioxide: 2SO₂ + O₂ → 2SO₃'
  },
  {
    id: 'q-ostwald-process-1',
    reactionId: 'ostwald-process',
    type: 'equation',
    classLevel: 11,
    question: 'What is the balanced equation for the Ostwald process (ammonia oxidation)?',
    options: [
      'NH₃ + O₂ → NO + H₂O',
      '4NH₃ + 5O₂ → 4NO + 6H₂O',
      '2NH₃ + 3O₂ → 2NO + 3H₂O',
      'NH₃ + 2O₂ → NO + 2H₂O'
    ],
    answer: 1,
    explanation: 'Ammonia oxidises with oxygen over a platinum catalyst: 4NH₃ + 5O₂ → 4NO + 6H₂O'
  },
  {
    id: 'q-ethanol-dehydration-1',
    reactionId: 'ethanol-dehydration',
    type: 'equation',
    classLevel: 11,
    question: 'What is the balanced equation for dehydration of ethanol?',
    options: [
      'C₂H₅OH → C₂H₄ + H₂O',
      'C₂H₅OH → C₂H₆ + O₂',
      'C₂H₅OH → CH₄ + H₂O',
      '2C₂H₅OH → C₂H₄ + 2H₂O'
    ],
    answer: 0,
    explanation: 'Ethanol dehydrates with conc. sulphuric acid at 170°C: C₂H₅OH → C₂H₄ + H₂O'
  },
  {
    id: 'q-benzene-chlorination-1',
    reactionId: 'benzene-chlorination',
    type: 'type',
    classLevel: 11,
    question: 'Chlorination of benzene is an example of which reaction type?',
    options: ['Addition', 'Substitution', 'Elimination', 'Oxidation'],
    answer: 1,
    explanation: 'Benzene undergoes electrophilic substitution (not addition) to preserve aromaticity.'
  },
  {
    id: 'q-ethene-bromine-1',
    reactionId: 'ethene-bromine',
    type: 'type',
    classLevel: 11,
    question: 'Addition of halogens to ethene is an example of which reaction type?',
    options: ['Substitution', 'Addition', 'Elimination', 'Combustion'],
    answer: 1,
    explanation: 'Ethene undergoes addition across the double bond to form a dihaloalkane.'
  },
  {
    id: 'q-decarboxylation-1',
    reactionId: 'decarboxylation',
    type: 'equation',
    classLevel: 11,
    question: 'What is the balanced equation for decarboxylation of sodium acetate?',
    options: [
      'CH₃COONa + NaOH → CH₄ + Na₂CO₃',
      'CH₃COONa + NaOH → CH₃OH + Na₂CO₃',
      'CH₃COONa → CH₄ + CO₂',
      'CH₃COONa + NaOH → CH₃COOH + NaOH'
    ],
    answer: 0,
    explanation: 'Sodium acetate with soda lime gives methane: CH₃COONa + NaOH → CH₄ + Na₂CO₃'
  },
  {
    id: 'q-phenol-neutralization-1',
    reactionId: 'phenol-neutralization',
    type: 'equation',
    classLevel: 11,
    question: 'What is the balanced equation for phenol + NaOH?',
    options: [
      'C₆H₅OH + NaOH → C₆H₅ONa + H₂O',
      'C₆H₅OH + NaOH → C₆H₅OH + NaOH',
      'C₆H₅OH + NaOH → C₆H₅Na + O₂',
      'C₆H₅OH + NaOH → C₆H₅ONa'
    ],
    answer: 0,
    explanation: 'Phenol reacts with NaOH to form sodium phenoxide and water.'
  },
  {
    id: 'q-aniline-acid-1',
    reactionId: 'aniline-acid',
    type: 'type',
    classLevel: 11,
    question: 'Aniline reacting with HCl is an example of which reaction type?',
    options: ['Neutralization', 'Oxidation', 'Combustion', 'Decomposition'],
    answer: 0,
    explanation: 'Aniline (basic amine) reacts with HCl (acid) in a neutralization reaction.'
  },
  {
    id: 'q-propanone-reduction-1',
    reactionId: 'propanone-reduction',
    type: 'equation',
    classLevel: 11,
    question: 'What is the balanced equation for reduction of propanone?',
    options: [
      'CH₃COCH₃ + H₂ → CH₃CHOHCH₃',
      'CH₃COCH₃ + H₂ → CH₃CH₂CH₃',
      'CH₃COCH₃ → CH₃CHOHCH₃',
      'CH₃COCH₃ + O₂ → CH₃CHOHCH₃'
    ],
    answer: 0,
    explanation: 'Ketones reduce to secondary alcohols with hydrogen (Ni catalyst): CH₃COCH₃ + H₂ → CH₃CHOHCH₃'
  },
  {
    id: 'q-aldol-condensation-1',
    reactionId: 'aldol-condensation',
    type: 'equation',
    classLevel: 11,
    question: 'What is the product of aldol condensation of two acetaldehyde molecules?',
    options: [
      'CH₃CH(OH)CH₂CHO (3-hydroxybutanal)',
      'CH₃COCH₃ (propanone)',
      'CH₃CH₂OH (ethanol)',
      'CH₃COOH (acetic acid)'
    ],
    answer: 0,
    explanation: 'Two acetaldehyde molecules undergo aldol condensation to form 3-hydroxybutanal.'
  },
  {
    id: 'q-photosynthesis-1',
    reactionId: 'photosynthesis',
    type: 'equation',
    classLevel: 12,
    question: 'What is the balanced equation for photosynthesis?',
    options: [
      'CO₂ + H₂O → C₆H₁₂O₆ + O₂',
      '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
      'CO₂ + O₂ → C₆H₁₂O₆ + H₂O',
      '6CO₂ + O₂ → C₆H₁₂O₆ + 6H₂O'
    ],
    answer: 1,
    explanation: 'Plants convert carbon dioxide and water into glucose and oxygen using sunlight: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂'
  },
  {
    id: 'q-respiration-1',
    reactionId: 'respiration',
    type: 'equation',
    classLevel: 12,
    question: 'What is the balanced equation for cellular respiration?',
    options: [
      'C₆H₁₂O₆ + O₂ → CO₂ + H₂O',
      'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O',
      '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
      'C₆H₁₂O₆ → CO₂ + H₂O'
    ],
    answer: 1,
    explanation: 'Glucose is oxidised in cells: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O'
  }
];

function elementColor(el) {
  const colors = {
    'H': '#ffffff', 'He': '#d8ffff', 'Li': '#cc80ff', 'Be': '#c2ff00', 'B': '#ffb5b5',
    'C': '#333333', 'N': '#7c3aed', 'O': '#ff0000', 'F': '#ccff00', 'Ne': '#b3e3f5',
    'Na': '#ffffff', 'Mg': '#a855f7', 'Al': '#bfa6d9', 'Si': '#f0c8a0', 'P': '#f59e0b',
    'S': '#f59e0b', 'Cl': '#a855f7', 'Ar': '#80d1e3', 'K': '#8f40d4', 'Ca': '#ffffff',
    'Fe': '#b45309', 'Cu': '#b8860b', 'Zn': '#7d80b0', 'Ag': '#c0c0c0', 'Au': '#ffd700',
    'Hg': '#b8b8d0', 'Pb': '#575961', 'Sn': '#9e9ea7'
  };
  return colors[el] || '#94a3b8';
}

function findReaction(rxnId) {
  return window.REACTIONS_DATA ? window.REACTIONS_DATA.find(r => r.id === rxnId) : null;
}

window.QuizAPI = {
  questions: QUIZ_QUESTIONS,
  currentIndex: 0,
  score: 0,
  currentQuestion: null,
  filterType: null,
  selectedClass: null,

  init() {
    this.currentIndex = 0;
    this.score = 0;
    this.filterType = null;
    this.selectedClass = null;
    this.updateClassCounts();
    // Do not auto-load; wait for class selection via setClassLevel()
  },

  getClassCounts() {
    const counts = {};
    for (let c = 6; c <= 12; c++) {
      counts[c] = this.questions.filter(q => q.classLevel === c).length;
    }
    return counts;
  },

  updateClassCounts() {
    const el = document.getElementById('quizClassCounts');
    if (!el) return;
    const counts = this.getClassCounts();
    const parts = [];
    for (let c = 6; c <= 12; c++) {
      parts.push(`Class ${c}: ${counts[c]} questions`);
    }
    el.textContent = parts.join('  ·  ');
  },

  setClassLevel(classNum) {
    this.selectedClass = classNum;
    this.filterType = null;
    this.currentIndex = 0;
    this.score = 0;
    this.loadQuestion(0);
  },

  setFilter(type) {
    this.filterType = type;
    this.currentIndex = 0;
    this.score = 0;
    this.loadQuestion(0);
  },

  getFiltered() {
    let list = this.questions;
    if (this.selectedClass) {
      list = list.filter(q => q.classLevel === this.selectedClass);
    }
    if (this.filterType) {
      list = list.filter(q => q.type === this.filterType);
    }
    return list;
  },

  loadQuestion(index) {
    const list = this.getFiltered();
    if (index < 0 || index >= list.length) return;
    this.currentQuestion = list[index];
    this.currentIndex = index;
    this.render();
  },

  nextQuestion() {
    const list = this.getFiltered();
    const next = (this.currentIndex + 1) % list.length;
    this.loadQuestion(next);
  },

  prevQuestion() {
    const list = this.getFiltered();
    const prev = (this.currentIndex - 1 + list.length) % list.length;
    this.loadQuestion(prev);
  },

  checkAnswer(selectedIndex) {
    if (!this.currentQuestion) return false;
    const correct = selectedIndex === this.currentQuestion.answer;
    if (correct) this.score++;
    return { correct, answer: this.currentQuestion.answer, explanation: this.currentQuestion.explanation };
  },

  render() {
    const q = this.currentQuestion;
    if (!q) return;

    const list = this.getFiltered();
    const questionEl = document.getElementById('quizQuestion');
    const optionsEl = document.getElementById('quizOptions');
    const feedbackEl = document.getElementById('quizFeedback');
    const scoreEl = document.getElementById('quizScore');
    const progressEl = document.getElementById('quizProgress');
    const reactionInfoEl = document.getElementById('quizReactionInfo');
    const classBadgeEl = document.getElementById('quizClassBadge');

    if (questionEl) questionEl.textContent = q.question;
    if (scoreEl) scoreEl.textContent = `Score: ${this.score}`;
    if (progressEl) progressEl.textContent = `Question ${this.currentIndex + 1} of ${list.length}`;
    if (classBadgeEl) classBadgeEl.textContent = `Class ${this.selectedClass}`;
    if (feedbackEl) {
      feedbackEl.textContent = '';
      feedbackEl.className = 'quiz-feedback';
    }

    if (optionsEl) {
      optionsEl.innerHTML = '';
      q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = `${String.fromCharCode(65 + i)}. ${opt}`;
        btn.addEventListener('click', () => this.handleOptionClick(i, btn));
        optionsEl.appendChild(btn);
      });
    }

    if (reactionInfoEl && window.ReactionLab) {
      const rxn = findReaction(q.reactionId);
      if (rxn) {
        reactionInfoEl.innerHTML = `
          <div class="quiz-reaction-link">
            <strong>Related reaction:</strong> ${rxn.name}<br>
            <span style="font-size:0.8rem;color:#60a5fa;font-family:monospace;">${rxn.equation}</span><br>
            <span style="font-size:0.75rem;color:#94a3b8;font-family:monospace;">⚙ ${rxn.medium}</span>
            <button class="btn btn-secondary quiz-load-reaction" style="width:auto;margin-top:8px;padding:6px 12px;font-size:0.75rem;" data-id="${q.reactionId}">Load Reaction in Lab</button>
          </div>
        `;
        document.querySelectorAll('.quiz-load-reaction').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            window.ReactionLab.loadPreset(id);
            document.getElementById('quizPanel').classList.remove('open');
          });
        });
      } else {
        reactionInfoEl.innerHTML = '';
      }
    }
  },

  handleOptionClick(selectedIndex, btn) {
    const result = this.checkAnswer(selectedIndex);
    const optionsEl = document.getElementById('quizOptions');
    const feedbackEl = document.getElementById('quizFeedback');

    Array.from(optionsEl.children).forEach((b, i) => {
      b.disabled = true;
      b.style.opacity = '0.7';
      if (i === this.currentQuestion.answer) {
        b.classList.add('correct');
      }
      if (i === selectedIndex && i !== this.currentQuestion.answer) {
        b.classList.add('incorrect');
      }
    });

    if (feedbackEl) {
      feedbackEl.textContent = result.correct ? '✅ Correct! ' : '❌ Incorrect. ';
      feedbackEl.textContent += result.explanation;
      feedbackEl.className = `quiz-feedback ${result.correct ? 'correct' : 'incorrect'}`;
    }

    btn.classList.add(result.correct ? 'correct' : 'incorrect');
  },

  reset() {
    this.score = 0;
    this.currentIndex = 0;
    this.loadQuestion(0);
  }

};
