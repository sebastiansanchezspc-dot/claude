// =====================================================================
//  CRÓNICAS DE ELARION — datos de diseño
//  Todo lo que inventamos (clases, ramas, skills, monstruos, objetos,
//  recetas, misiones y secretos) vive aquí. Para crear contenido nuevo
//  normalmente basta con agregar una entrada a estas tablas.
// =====================================================================

// ---------- Rarezas ----------
const RAR = [
  { n: 'Común',      c: '#d9d9d9', m: 1.0,  af: 0 },
  { n: 'Raro',       c: '#4aa8ff', m: 1.35, af: 1 },
  { n: 'Épico',      c: '#b55cff', m: 1.8,  af: 2 },
  { n: 'Legendario', c: '#ff9a1f', m: 2.6,  af: 3 },
];

// ---------- Apariencia ----------
const SKIN  = ['#f7d7b8', '#ebbd93', '#c98f63', '#8f5c3d', '#5f3b27'];
const HAIR  = ['#2b1d16', '#6b3e22', '#d9a441', '#ece6d8', '#c0392b', '#3a6fd8', '#7d4bd6', '#3fae7a'];
const CLOTH = ['#3b6fd8', '#c0392b', '#2f8f5b', '#7d4bd6', '#d98a1f', '#2b2f3a', '#e8e2d0'];
const HSTY  = ['Corto', 'Largo', 'Coleta', 'Puntas'];

// ---------- Clases base ----------
// main: atributo principal del ataque normal. ranged: dispara proyectiles.
const CL = {
  guardian: {
    n: 'Guardián', wpn: 'espada', ranged: false, magic: false, dexMain: false, robe: false,
    d: 'Muro de acero. Mucha vida y defensa, pega fuerte cuerpo a cuerpo.',
    st: { FUE: 7, AGI: 4, INT: 2, VIT: 8, DES: 4 },
    armor: ['casco', 'cota'],
    sk: [
      { n: 'Tajo Firme', lv: 1, sp: 6, cd: 3, k: 'melee', m: 'atk', x: 2.3, ic: 'sword', d: 'Golpe poderoso a un enemigo: 230% ATQ.' },
      { n: 'Muralla', lv: 3, sp: 12, cd: 16, k: 'buff', dur: 6, fx: { dmgIn: .5 }, col: '#7fb3ff', ic: 'shield', d: 'Recibes la mitad del daño durante 6 s.' },
      { n: 'Torbellino', lv: 6, sp: 15, cd: 8, k: 'aoeSelf', r: 115, m: 'atk', x: 1.7, col: '#cfe3ff', ic: 'whirl', d: 'Golpea a todos a tu alrededor: 170% ATQ.' },
    ],
  },
  arcanista: {
    n: 'Arcanista', wpn: 'baculo', ranged: true, magic: true, dexMain: false, robe: true,
    d: 'Magia de área devastadora a distancia, pero frágil.',
    st: { FUE: 2, AGI: 4, INT: 9, VIT: 4, DES: 6 },
    armor: ['capucha', 'tunica'],
    sk: [
      { n: 'Saeta Ígnea', lv: 1, sp: 6, cd: 1.6, k: 'proj', m: 'matk', x: 2.4, col: '#ff7a2f', ic: 'flame', d: 'Proyectil de fuego: 240% MATQ.' },
      { n: 'Nova Gélida', lv: 3, sp: 14, cd: 9, k: 'aoeSelf', r: 135, m: 'matk', x: 1.3, slow: 3, col: '#8fe0ff', ic: 'frost', d: 'Congela el aire a tu alrededor: 130% MATQ y ralentiza.' },
      { n: 'Lluvia Estelar', lv: 6, sp: 28, cd: 14, k: 'aoeTgt', r: 120, m: 'matk', x: 3.6, delay: .6, col: '#ffd966', ic: 'star', d: 'Estrellas caen sobre el objetivo: 360% MATQ en área.' },
    ],
  },
  rastreador: {
    n: 'Rastreador', wpn: 'arco', ranged: true, magic: false, dexMain: true, robe: false,
    d: 'Arquero veloz. Ataca rápido desde lejos y se escapa.',
    st: { FUE: 4, AGI: 7, INT: 3, VIT: 4, DES: 9 },
    armor: ['capucha', 'tunica'],
    sk: [
      { n: 'Doble Flecha', lv: 1, sp: 5, cd: 2.4, k: 'proj', m: 'atk', x: 1.4, n2: 2, col: '#f1e2b0', ic: 'arrow', d: 'Dispara dos flechas: 140% ATQ cada una.' },
      { n: 'Salto Ágil', lv: 3, sp: 6, cd: 6, k: 'dash', dist: 170, ic: 'dash', d: 'Salta lejos del peligro.' },
      { n: 'Diluvio de Flechas', lv: 6, sp: 18, cd: 10, k: 'aoeTgt', r: 110, m: 'atk', x: 2.5, delay: .4, col: '#f1e2b0', ic: 'rain', d: 'Lluvia de flechas en área: 250% ATQ.' },
    ],
  },
  clerigo: {
    n: 'Clérigo', wpn: 'maza', ranged: false, magic: false, dexMain: false, robe: true,
    d: 'Cura, bendice y castiga a los no-muertos con luz.',
    st: { FUE: 5, AGI: 3, INT: 7, VIT: 7, DES: 4 },
    armor: ['casco', 'tunica'],
    sk: [
      { n: 'Luz Sagrada', lv: 1, sp: 6, cd: 2, k: 'proj', m: 'matk', x: 2.2, holy: 1, col: '#fff3a8', ic: 'sun', d: 'Rayo de luz: 220% MATQ, doble contra no-muertos.' },
      { n: 'Sanación', lv: 3, sp: 12, cd: 6, k: 'heal', pct: .25, ic: 'cross', d: 'Recupera 25% de tu vida + MATQ.' },
      { n: 'Bendición', lv: 6, sp: 20, cd: 30, k: 'buff', dur: 20, fx: { atk: 1.3, aspd: 1.2 }, col: '#ffe08a', ic: 'wings', d: '+30% de daño y +20% de velocidad de ataque por 20 s.' },
    ],
  },
};

// ---------- Ramas (nivel 10) ----------
// Cada clase base tiene 2 ramas normales y 1 oculta (hidden: requiere la misión secreta).
// Las skills de la rama se aprenden a nivel 10 y 14.
const ADV = {
  // Guardián
  paladin: { base: 'guardian', n: 'Paladín', col: '#f3d36b', hpm: 1.15, atkm: 1, matkm: 1.2,
    d: 'Guerrero santo: tanque con curación y daño sagrado.',
    sk: [
      { n: 'Juicio Sagrado', lv: 10, sp: 22, cd: 9, k: 'aoeTgt', r: 120, m: 'atk', x: 2.8, holy: 1, delay: .35, col: '#fff1a0', ic: 'sun', d: 'Columna de luz: 280% ATQ, doble a no-muertos.' },
      { n: 'Aura de Fe', lv: 14, sp: 30, cd: 35, k: 'buff', dur: 15, fx: { regen: .03, def: 1.5 }, col: '#ffe08a', ic: 'shield', d: 'Regeneras 3% de vida por segundo y +50% DEF por 15 s.' },
    ] },
  berserker: { base: 'guardian', n: 'Berserker', col: '#d23b3b', hpm: 1.05, atkm: 1.2, matkm: 1,
    d: 'Furia pura: sacrifica defensa por daño brutal.',
    sk: [
      { n: 'Furia Sangrienta', lv: 10, sp: 18, cd: 25, k: 'buff', dur: 12, fx: { atk: 1.5, def: .7, aspd: 1.15 }, col: '#ff5a5a', ic: 'flame', d: '+50% daño y +15% vel. de ataque, pero -30% DEF por 12 s.' },
      { n: 'Hachazo Sísmico', lv: 14, sp: 28, cd: 11, k: 'aoeSelf', r: 150, m: 'atk', x: 3.2, col: '#ffb27a', ic: 'whirl', d: 'Parte el suelo: 320% ATQ en un gran radio.' },
    ] },
  runico: { base: 'guardian', n: 'Caballero Rúnico', hidden: 1, col: '#5ff0d8', hpm: 1.15, atkm: 1.15, matkm: 1.4,
    d: 'CLASE OCULTA. Graba runas en su espada: mezcla acero y magia.',
    sk: [
      { n: 'Runa Explosiva', lv: 10, sp: 20, cd: 7, k: 'aoeTgt', r: 125, m: 'both', x: 2.6, delay: .5, col: '#5ff0d8', ic: 'star', d: 'Runa que estalla: 260% de (ATQ+MATQ)/2 en área.' },
      { n: 'Espadas Espectrales', lv: 14, sp: 30, cd: 12, k: 'proj', m: 'both', x: 1.6, n2: 5, col: '#9ffcec', ic: 'sword', d: 'Lanza 5 espadas fantasma: 160% cada una.' },
    ] },
  // Arcanista
  elemental: { base: 'arcanista', n: 'Elementalista', col: '#ff8a3d', hpm: 1, atkm: 1, matkm: 1.2,
    d: 'Domina fuego y rayo para arrasar grupos.',
    sk: [
      { n: 'Tormenta Eléctrica', lv: 10, sp: 26, cd: 10, k: 'aoeTgt', r: 140, m: 'matk', x: 3.4, delay: .5, col: '#bfe6ff', ic: 'bolt', d: 'Rayos en área: 340% MATQ.' },
      { n: 'Anillo de Fuego', lv: 14, sp: 32, cd: 12, k: 'aoeSelf', r: 170, m: 'matk', x: 3.0, col: '#ff7a2f', ic: 'flame', d: 'Explosión de fuego a tu alrededor: 300% MATQ.' },
    ] },
  brujo: { base: 'arcanista', n: 'Brujo', col: '#8a4bd6', hpm: 1.1, atkm: 1, matkm: 1.15,
    d: 'Magia oscura: maldice y roba vida.',
    sk: [
      { n: 'Drenar Alma', lv: 10, sp: 14, cd: 3, k: 'proj', m: 'matk', x: 2.6, drain: .4, col: '#b06bff', ic: 'skull', d: '260% MATQ y te curas 40% del daño.' },
      { n: 'Maldición', lv: 14, sp: 20, cd: 14, k: 'mark', dur: 8, r: 160, col: '#8a4bd6', ic: 'eye', d: 'Enemigos cercanos al objetivo reciben +40% de daño por 8 s.' },
    ] },
  crono: { base: 'arcanista', n: 'Cronomante', hidden: 1, col: '#7ff7ff', hpm: 1.1, atkm: 1, matkm: 1.35,
    d: 'CLASE OCULTA. Manipula el tiempo mismo.',
    sk: [
      { n: 'Detener el Tiempo', lv: 10, sp: 30, cd: 20, k: 'freeze', r: 220, dur: 3.5, m: 'matk', x: 1.5, col: '#7ff7ff', ic: 'clock', d: 'Congela a todos los enemigos cercanos 3,5 s y los daña.' },
      { n: 'Eco Temporal', lv: 14, sp: 40, cd: 45, k: 'reset', ic: 'loop', col: '#7ff7ff', d: 'Reinicia la recarga de todas tus otras habilidades.' },
    ] },
  // Rastreador
  franco: { base: 'rastreador', n: 'Francotirador', col: '#c9b26a', hpm: 1, atkm: 1.2, matkm: 1,
    d: 'Un disparo, un problema menos.',
    sk: [
      { n: 'Tiro Perforante', lv: 10, sp: 16, cd: 5, k: 'proj', m: 'atk', x: 4.2, crit: .3, col: '#fff', ic: 'arrow', d: '420% ATQ con +30% de crítico.' },
      { n: 'Ojo de Halcón', lv: 14, sp: 24, cd: 30, k: 'buff', dur: 15, fx: { crit: .3, aspd: 1.2 }, col: '#f3d36b', ic: 'eye', d: '+30% crítico y +20% vel. de ataque por 15 s.' },
    ] },
  sombra: { base: 'rastreador', n: 'Sombra', col: '#3b3f55', hpm: 1.05, atkm: 1.15, matkm: 1,
    d: 'Se mueve entre sombras y apuñala a corta distancia.',
    sk: [
      { n: 'Paso Sombrío', lv: 10, sp: 14, cd: 6, k: 'dashTo', m: 'atk', x: 3.0, col: '#6b6f9a', ic: 'dash', d: 'Aparece junto al objetivo y lo golpea: 300% ATQ.' },
      { n: 'Cuchillas Danzantes', lv: 14, sp: 24, cd: 9, k: 'aoeSelf', r: 130, m: 'atk', x: 2.8, col: '#aab0d8', ic: 'whirl', d: '280% ATQ a tu alrededor.' },
    ] },
  bestias: { base: 'rastreador', n: 'Señor de Bestias', hidden: 1, col: '#7bd36b', hpm: 1.15, atkm: 1.15, matkm: 1,
    d: 'CLASE OCULTA. Pelea junto a un lobo espiritual.',
    sk: [
      { n: 'Llamar al Lobo', lv: 10, sp: 25, cd: 35, k: 'summon', dur: 30, ic: 'paw', col: '#7bd36b', d: 'Invoca un lobo espiritual que pelea contigo 30 s.' },
      { n: 'Rugido Salvaje', lv: 14, sp: 22, cd: 30, k: 'buff', dur: 15, fx: { atk: 1.25, aspd: 1.3 }, col: '#7bd36b', ic: 'paw', d: '+25% daño y +30% vel. de ataque por 15 s.' },
    ] },
  // Clérigo
  sumo: { base: 'clerigo', n: 'Sumo Sacerdote', col: '#fff1c2', hpm: 1.1, atkm: 1, matkm: 1.25,
    d: 'La luz hecha persona: cura enorme y exorciza.',
    sk: [
      { n: 'Exorcismo', lv: 10, sp: 24, cd: 9, k: 'aoeTgt', r: 130, m: 'matk', x: 3.0, holy: 1, delay: .4, col: '#fff3a8', ic: 'sun', d: '300% MATQ sagrado en área.' },
      { n: 'Gran Sanación', lv: 14, sp: 35, cd: 14, k: 'heal', pct: .6, ic: 'cross', d: 'Recupera 60% de tu vida + MATQ.' },
    ] },
  monje: { base: 'clerigo', n: 'Monje', col: '#e08a2f', hpm: 1.15, atkm: 1.25, matkm: 1,
    d: 'Cambia la maza por los puños. Golpes en cadena.',
    sk: [
      { n: 'Puño de Hierro', lv: 10, sp: 12, cd: 3, k: 'melee', m: 'atk', x: 1.2, hits: 3, col: '#ffcf7a', ic: 'fist', d: 'Tres golpes rápidos: 120% ATQ cada uno.' },
      { n: 'Palma Celestial', lv: 14, sp: 26, cd: 10, k: 'aoeSelf', r: 140, m: 'atk', x: 3.0, col: '#ffcf7a', ic: 'whirl', d: 'Onda de choque: 300% ATQ alrededor.' },
    ] },
  oraculo: { base: 'clerigo', n: 'Oráculo', hidden: 1, col: '#9fb8ff', hpm: 1.15, atkm: 1, matkm: 1.4,
    d: 'CLASE OCULTA. Ve el destino y lo reescribe.',
    sk: [
      { n: 'Juicio Estelar', lv: 10, sp: 30, cd: 11, k: 'aoeTgt', r: 150, m: 'matk', x: 4.0, holy: 1, delay: .7, col: '#c7d6ff', ic: 'star', d: '400% MATQ sagrado en gran área.' },
      { n: 'Visión del Destino', lv: 14, sp: 30, cd: 40, k: 'buff', dur: 15, fx: { crit: .25, cdr: .3, atk: 1.15 }, col: '#9fb8ff', ic: 'eye', d: '+25% crítico, +15% daño y recargas 30% más rápidas.' },
    ] },
};

// ---------- Objetos equipables ----------
// f: nombre femenino (para concordar adjetivos). heavy: se ve metálico puesto.
const BASES = {
  espada:  { slot: 'arma',   n: 'Espada',  f: 1, atk: 14 },
  baculo:  { slot: 'arma',   n: 'Báculo',  f: 0, matk: 15 },
  arco:    { slot: 'arma',   n: 'Arco',    f: 0, atk: 13 },
  maza:    { slot: 'arma',   n: 'Maza',    f: 1, atk: 10, matk: 7 },
  casco:   { slot: 'cabeza', n: 'Yelmo',   f: 0, def: 3, hp: 20 },
  capucha: { slot: 'cabeza', n: 'Capucha', f: 1, def: 1, sp: 15 },
  cota:    { slot: 'cuerpo', n: 'Coraza',  f: 1, def: 6, hp: 40, heavy: 1 },
  tunica:  { slot: 'cuerpo', n: 'Túnica',  f: 1, def: 3, sp: 30 },
  anillo:  { slot: 'acc',    n: 'Anillo',  f: 0, crit: .02 },
  amuleto: { slot: 'acc',    n: 'Amuleto', f: 0, hp: 30 },
};
const SLOTS = { arma: 'Arma', cabeza: 'Cabeza', cuerpo: 'Cuerpo', acc: 'Accesorio' };
const TIERS = [[0, 'de Bronce'], [5, 'de Hierro'], [10, 'de Acero'], [15, 'de Mithril'], [22, 'de Adamantio']];
const RARO_ADJ = [['Fino', 'Fina'], ['Pulido', 'Pulida'], ['Templado', 'Templada']];
const EPI_ADJ  = [['Sombrío', 'Sombría'], ['Radiante', 'Radiante'], ['Feroz', 'Feroz'], ['Arcano', 'Arcana'], ['Ancestral', 'Ancestral'], ['Carmesí', 'Carmesí']];

// Atributos extra aleatorios [clave, mínimo, máximo]. Los < 1 son porcentajes.
const AFX = [['FUE', 1, 3], ['AGI', 1, 3], ['INT', 1, 3], ['VIT', 1, 3], ['DES', 1, 3], ['crit', .01, .03], ['hp', 10, 40], ['sp', 6, 24], ['robo', .01, .03], ['vel', 3, 8]];
const STAT_N = { atk: 'ATQ', matk: 'MATQ', def: 'DEF', hp: 'Vida', sp: 'Maná', crit: 'Crítico', robo: 'Robo de vida', vel: 'Velocidad', FUE: 'FUE', AGI: 'AGI', INT: 'INT', VIT: 'VIT', DES: 'DES' };

// Legendarios con nombre propio y efecto único.
const LEG = [
  { n: 'Hoja del Alba Rota',          base: 'espada',  fx: 'rayo',    d: '15% de probabilidad de invocar un rayo (200% ATQ) al golpear.' },
  { n: 'Báculo del Eclipse',          base: 'baculo',  fx: 'eco',     d: 'Tus habilidades tienen 20% de probabilidad de lanzarse dos veces.' },
  { n: 'Arco Susurro de Tormenta',    base: 'arco',    fx: 'rafaga',  d: 'Cada 4.º ataque normal dispara una ráfaga de 3 proyectiles.' },
  { n: 'Maza del Juramento',          base: 'maza',    fx: 'luz',     d: 'Cada golpe normal te cura 3% de tu vida máxima.' },
  { n: 'Corona del Rey Sin Trono',    base: 'casco',   fx: 'jefes',   d: '+20% de daño contra jefes.' },
  { n: 'Capucha del Último Vigía',    base: 'capucha', fx: 'viento',  d: '+15% velocidad y habilidades 15% más rápidas.' },
  { n: 'Égida del Yunque Eterno',     base: 'cota',    fx: 'espinas', d: 'Devuelve 25% del daño que recibes.' },
  { n: 'Manto de las Mil Brasas',     base: 'tunica',  fx: 'brasas',  d: 'Quemas a los enemigos cercanos cada segundo (40% MATQ).' },
  { n: 'Anillo del Viajero Infinito', base: 'anillo',  fx: 'viento',  d: '+15% velocidad y habilidades 15% más rápidas.' },
  { n: 'Amuleto del Corazón Ígneo',   base: 'amuleto', fx: 'rayo',    d: '15% de probabilidad de invocar un rayo (200% ATQ) al golpear.' },
];

// ---------- Materiales ----------
const MATS = {
  hoja:     { n: 'Hoja Vivaz',          c: '#7fd36b' },
  ala:      { n: 'Ala de Grillón',      c: '#d8e86a' },
  espora:   { n: 'Espora Violeta',      c: '#b27adf' },
  hierro:   { n: 'Mineral de Hierro',   c: '#a8b4c0' },
  colmillo: { n: 'Colmillo de Lobo',    c: '#f1ead2' },
  hueso:    { n: 'Hueso Antiguo',       c: '#e8dfc4' },
  esencia:  { n: 'Esencia Espectral',   c: '#8ff0ff' },
  corazon:  { n: 'Corazón del Alfa',    c: '#ff5a5a' },
  corona:   { n: 'Fragmento de Corona', c: '#ffd34a' },
  estrella: { n: 'Polvo de Estrella',   c: '#fff6a8' },
};

// ---------- Recetas de forja ----------
// slot 'arma' crea el arma de tu clase; las armaduras usan las piezas de tu clase.
// min: rareza mínima garantizada. bonus: suma a la probabilidad de legendario.
const RECETAS = [
  { id: 'arma1', n: 'Arma de Bronce',   slot: 'arma',   ilv: 3,  g: 30,  mats: { hoja: 4, ala: 2 } },
  { id: 'cab1',  n: 'Pieza de cabeza',  slot: 'cabeza', ilv: 4,  g: 25,  mats: { ala: 3, hoja: 2 } },
  { id: 'cue1',  n: 'Pieza de cuerpo',  slot: 'cuerpo', ilv: 5,  g: 40,  mats: { hoja: 5, espora: 2 } },
  { id: 'acc1',  n: 'Accesorio',        slot: 'acc',    ilv: 6,  g: 60,  mats: { espora: 3, colmillo: 2 } },
  { id: 'arma2', n: 'Arma de Hierro',   slot: 'arma',   ilv: 8,  g: 120, mats: { colmillo: 4, hierro: 3 } },
  { id: 'cue2',  n: 'Cuerpo de Hierro', slot: 'cuerpo', ilv: 10, g: 150, mats: { colmillo: 4, hierro: 4, hueso: 2 } },
  { id: 'arma3', n: 'Arma de Acero',    slot: 'arma',   ilv: 13, g: 300, mats: { hueso: 5, hierro: 5, esencia: 2 } },
  { id: 'maestra', n: 'Obra Maestra',   slot: 'pick',   ilv: 16, g: 800, mats: { corazon: 1, corona: 1, esencia: 4, estrella: 1 }, min: 2, bonus: .3, secret: 'receta' },
];

// ---------- Monstruos ----------
// agg: radio en que te ataca solo (0 = pasivo). boss: 1 jefe de campo, 2 jefe de mazmorra.
// tier: categoría de dificultad (define la probabilidad de carta). hab: dónde vive.
const MOBS = {
  brotin:  { n: 'Brotín',             tier: 'basico',   hab: 'pradera', lv: 1,  hp: 45,   atk: 5,  xp: 14,   g: [2, 5],     sp: 42,  r: 13, agg: 0,   drops: [['hoja', .5]], eq: .03,
             desc: 'Brote saltarín de las praderas. Inofensivo hasta que le pisas la hoja.' },
  grillon: { n: 'Grillón',            tier: 'basico',   hab: 'pradera', lv: 3,  hp: 80,   atk: 9,  xp: 26,   g: [3, 8],     sp: 70,  r: 13, agg: 0,   drops: [['ala', .5]], eq: .04,
             desc: 'Insecto saltador del tamaño de un perro. Rápido y nervioso.' },
  seton:   { n: 'Setón',              tier: 'medio',    hab: 'bosque',  lv: 5,  hp: 130,  atk: 13, xp: 44,   g: [5, 10],    sp: 38,  r: 14, agg: 0,   drops: [['espora', .5], ['hierro', .2]], eq: .05,
             desc: 'Hongo caminante del bosque. Suelta esporas violetas al morir.' },
  lobo:    { n: 'Lobo Gris',          tier: 'medio',    hab: 'bosque',  lv: 7,  hp: 190,  atk: 18, xp: 64,   g: [6, 14],    sp: 95,  r: 15, agg: 170, drops: [['colmillo', .55], ['hierro', .1]], eq: .05,
             desc: 'Caza en manada en la niebla del Bosque Umbrío. Te ataca apenas te ve.' },
  murci:   { n: 'Murciélago Sombrío', tier: 'elite',    hab: 'cripta',  lv: 9,  hp: 150,  atk: 20, xp: 78,   g: [6, 12],    sp: 120, r: 12, agg: 200, fly: 1, drops: [['esencia', .12], ['ala', .3]], eq: .05,
             desc: 'Vuela en enjambres por la cripta. Muy rápido, poca vida.' },
  esque:   { n: 'Esqueleto Errante',  tier: 'elite',    hab: 'cripta',  lv: 10, hp: 290,  atk: 26, xp: 98,   g: [8, 16],    sp: 70,  r: 15, agg: 190, undead: 1, drops: [['hueso', .5], ['hierro', .25], ['esencia', .15]], eq: .06,
             desc: 'Soldado del antiguo ejército de Varkh. No-muerto: débil a la luz.' },
  dorado:  { n: 'Brotín Dorado',      tier: 'especial', hab: 'pradera', lv: 6,  hp: 320,  atk: 0,  xp: 500,  g: [80, 120],  sp: 120, r: 15, agg: 0,   flee: 1, rare: 1, drops: [['estrella', 1]], eq: 1, minR: 2,
             desc: 'Monstruo de misión oculta. Huye de ti y se esconde si tardas. Siempre suelta equipo Épico o mejor.' },
  alfa:    { n: 'Colmillo Gris',      tier: 'campo',    hab: 'bosque',  lv: 11, hp: 1900, atk: 34, xp: 900,  g: [90, 140],  sp: 105, r: 26, agg: 230, boss: 1, respawn: 90, drops: [['corazon', 1], ['colmillo', 1], ['hierro', 1]], eq: 1, neq: 2,
             desc: 'Jefe de campo. El alfa de la manada: muerde en área y se enfurece a media vida, llamando a sus lobos.' },
  varkh:   { n: 'Varkh, el Rey Óseo', tier: 'mazmorra', hab: 'cripta',  lv: 15, hp: 7500, atk: 50, xp: 4000, g: [400, 600], sp: 75,  r: 34, agg: 260, boss: 2, undead: 1, respawn: 150, drops: [['corona', 1], ['esencia', 1], ['hueso', 1]], eq: 1, neq: 3,
             desc: 'Jefe de mazmorra. Golpe Sepulcral en área, lluvia de huesos y levanta esqueletos al 66% y 33% de vida. Pensado para party.' },
};

// ---------- Cartas ----------
// Mientras más difícil el monstruo, MÁS RARA (y más fuerte) es su carta.
const CARD_TIER = {
  basico:   { n: 'Básico',           p: 1 / 2000,  c: '#9fb0c0' },
  medio:    { n: 'Intermedio',       p: 1 / 3500,  c: '#6fcf7a' },
  elite:    { n: 'Élite',            p: 1 / 5000,  c: '#4aa8ff' },
  especial: { n: 'Especial',         p: 1 / 1000,  c: '#ffd34a' },
  campo:    { n: 'Jefe de campo',    p: 1 / 10000, c: '#b55cff' },
  mazmorra: { n: 'Jefe de mazmorra', p: 1 / 20000, c: '#ff9a1f' },
};
// slot: dónde se puede insertar.
const CARDS = {
  brotin:  { slot: 'cuerpo', d: '+2 VIT y +40 de vida.' },
  grillon: { slot: 'acc',    d: '+2 AGI y +5% de velocidad de movimiento.' },
  seton:   { slot: 'arma',   d: '5% de probabilidad de envenenar (daño por 4 s).' },
  lobo:    { slot: 'arma',   d: '+5% de crítico y +10% de daño contra bestias.' },
  murci:   { slot: 'arma',   d: '3% de robo de vida en ataques normales.' },
  esque:   { slot: 'cuerpo', d: '+10% DEF y -15% de daño recibido de no-muertos.' },
  dorado:  { slot: 'acc',    d: '+15% de oro y +5% de probabilidad de botín Raro o mejor.' },
  alfa:    { slot: 'arma',   d: '+20% ATQ. Cada crítico te da +10% de vel. de ataque por 3 s.' },
  varkh:   { slot: 'cuerpo', d: 'Al recibir un golpe mortal sobrevives con 1 de vida (una vez cada 5 min).' },
};
// Ranuras para cartas según rareza del equipo [mínimo, máximo].
const SOCKETS = [[0, 1], [1, 1], [1, 2], [2, 3]];

// ---------- Auras: SOLO se ganan jugando. Nunca se venden. ----------
const AURAS = {
  none:     { n: 'Sin aura' },
  cazador:  { n: 'Cazador de Jefes',    c: '#ff4a4a', d: 'Derrota 100 jefes (de campo o mazmorra).' },
  forjador: { n: 'Maestro Forjador',    c: '#ff9a1f', d: 'Forja 3 objetos Legendarios y llega a maestría 20.' },
  leyenda:  { n: 'Leyenda de Elarion',  c: '#ffe08a', d: 'Completa todas las misiones ocultas, desbloquea una clase oculta y refina un arma a +10.' },
};

// ---------- Tienda: SOLO apariencia. Sin estadísticas, sin brillo, sin auras. ----------
const SHOP = {
  none:     { n: 'Nada' },
  zorro:    { n: 'Orejas de zorro' },
  flores:   { n: 'Corona de flores' },
  festival: { n: 'Capa de festival' },
};

// ---------- Misiones principales (Capitana Ilsa) ----------
const QUESTS = [
  { t: 'Brotes rebeldes', k: 'kill', m: 'brotin', n: 8, xp: 200, g: 60, pot: 3,
    d: 'Los Brotines están arrasando los huertos al este del pueblo. Derrota 8.' },
  { t: 'El arte de la forja', k: 'craft', n: 1, xp: 300, g: 80, pot: 2,
    d: 'Aquí nadie sobrevive con equipo de tienda. Junta materiales y forja cualquier pieza con Mara, la herrera.' },
  { t: 'Colmillos en la niebla', k: 'kill', m: 'lobo', n: 10, xp: 900, g: 150, pot: 3,
    d: 'Los lobos del Bosque Umbrío atacan a los viajeros. Derrota 10 (sigue el camino al este y luego al norte).' },
  { t: 'Un nuevo camino', k: 'adv', n: 1, xp: 1200, g: 200, pot: 4,
    d: 'Llega a nivel 10 y habla con el Maestro Oren para elegir la rama de tu clase.' },
  { t: 'El alfa del bosque', k: 'kill', m: 'alfa', n: 1, xp: 2500, g: 300, pot: 5,
    d: 'Colmillo Gris, una bestia enorme, guía a los lobos. Búscalo en el claro del extremo noreste del bosque.' },
  { t: 'La Cripta de Varkh', k: 'kill', m: 'varkh', n: 1, xp: 8000, g: 1000, pot: 8,
    d: 'Al final del camino norte, entre las rocas, hay una cripta. Su rey no descansa. Termina con Varkh.' },
];

// ---------- Misiones secretas ----------
const SECRETS = [
  { id: 'dorado',   n: 'El Rey de los Brotes', d: 'Un Brotín Dorado apareció en las praderas. ¡Atrápalo antes de que se esconda!' },
  { id: 'runas',    n: 'Las runas del lago',   d: 'Una piedra junto al Lago Espejo habla de un camino que solo verá quien venza al alfa del bosque.' },
  { id: 'ermitano', n: 'La senda oculta',      d: 'El Ermitaño Sel puede despertar la rama secreta de tu clase. Tráele 3 Esencias Espectrales.' },
  { id: 'yunque',   n: 'El Yunque Olvidado',   d: 'Tras un muro agrietado de la cripta yace un yunque antiguo. Pide un Fragmento de Corona.' },
];
