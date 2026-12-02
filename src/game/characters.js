/**
 * Roster & combat data.
 *
 * Everything that makes a fighter feel different lives here: silhouette,
 * palette, stance, movement, attack timing, reach, damage and signature move.
 * The Fighter / FighterModel classes interpret this data, so adding a seventh
 * fighter is mostly a data exercise.
 */

const baseLight = {
  anim: 'light',
  startup: 0.085,
  active: 0.065,
  recovery: 0.155,
  damage: 6.5,
  hitbox: { x: 0.96, y: 1.48, r: 0.46 },
  hitstun: 0.31,
  blockstun: 0.14,
  knockback: 1.7,
  lift: 0,
  meterGain: 6,
  hitStop: 0.045,
  shake: 0.1,
  spark: 0xfff1b8,
  sfx: 'light'
};

const baseHeavy = {
  anim: 'heavy',
  startup: 0.215,
  active: 0.105,
  recovery: 0.34,
  damage: 14.5,
  hitbox: { x: 1.22, y: 1.18, r: 0.62 },
  hitstun: 0.52,
  blockstun: 0.24,
  knockback: 4.6,
  lift: 2.2,
  meterGain: 12,
  hitStop: 0.085,
  shake: 0.28,
  spark: 0xffd26a,
  sfx: 'heavy'
};

const baseSpecial = {
  anim: 'special',
  startup: 0.26,
  active: 0.1,
  recovery: 0.38,
  damage: 18,
  hitbox: { x: 1.18, y: 1.3, r: 0.72 },
  hitstun: 0.56,
  blockstun: 0.28,
  knockback: 4.2,
  lift: 1.4,
  meterGain: 0,
  cost: 30,
  hitStop: 0.1,
  shake: 0.42,
  spark: 0x8ff8ff,
  sfx: 'special',
  type: 'melee'
};

const fighter = (config) => {
  const move = (base, overrides) => ({
    ...base,
    ...overrides,
    hitbox: { ...base.hitbox, ...(overrides.hitbox || {}) },
    hitstun: overrides.hitstun ?? base.hitstun,
    blockstun: overrides.blockstun ?? base.blockstun,
  });

  return {
    ...config,
    moves: {
      light: move(baseLight, config.moves?.light),
      heavy: move(baseHeavy, config.moves?.heavy),
      special: move(baseSpecial, config.moves?.special),
    },
  };
};

export const CHARACTERS = [
  fighter({
    id: 'kai',
    name: 'KAI',
    short: 'KAI',
    title: 'THE STORM MONK',
    style: 'KARATE',
    role: 'BALANCED',
    sigil: '雷',
    emblem: '⚡',
    tagline: 'Stillness, then thunder.',
    bio: 'Raised atop the lightning monasteries of Neo-Kyoto, Kai turned a vow of peace into a language of thunder. He fights to prove a storm can be guided.',
    ability: 'Thunder Palm — a piercing orb of storm energy that crosses the arena and cracks guards.',
    comboHint: 'LIGHT → HEAVY → THUNDER PALM',
    stats: { power: 6, speed: 7, defense: 6, health: 6, jump: 7 },
    palette: {
      skin: 0xc98e6a, skinShadow: 0x8a583d, hair: 0x15121c, hairShine: 0x3c3348,
      primary: 0x17cbe0, primaryDark: 0x081b31, secondary: 0x152238, cloth: 0x111a2a,
      trim: 0xffe08a, metal: 0x8a9bb4, aura: 0x49f3ff, eye: 0x9effff
    },
    build: { height: 1.0, torso: 0.44, shoulders: 0.52, waist: 0.33, arm: 0.9, leg: 1.0, bulk: 0.9 },
    stance: 'karate',
    hair: 'topknot',
    outfit: 'gi',
    accessory: 'sash',
    specialType: 'projectile',
    projectile: { color: 0x36efff, secondary: 0xaefaff, speed: 9.6, radius: 0.42, damage: 17, slow: 0 },
    moves: {
      light: { label: 'Storm Jab', reach: 1.0, damage: 6.5 },
      heavy: { label: 'Cyclone Roundhouse', damage: 15.5 },
      special: { label: 'Thunder Palm', spell: 'THUNDER PALM', type: 'projectile', startup: 0.29, recovery: 0.4, damage: 17, projectileAt: 0.31 }
    }
  }),

  fighter({
    id: 'raven',
    name: 'RAVEN',
    short: 'RVN',
    title: 'THE CRIMSON EDGE',
    style: 'KENJUTSU',
    role: 'RUSHDOWN',
    sigil: '刃',
    emblem: '◈',
    tagline: 'One cut. No second chances.',
    bio: 'The last blade of a disbanded royal guard, Raven carries a sword that remembers every name it has saved. Her style is a single breath between sheathed and seen.',
    ability: 'Crimson Slash — a lightning-fast iai dash that cuts through projectiles and closes any distance.',
    comboHint: 'LIGHT → LIGHT → CRIMSON SLASH',
    stats: { power: 7, speed: 9, defense: 4, health: 4, jump: 8 },
    palette: {
      skin: 0xe3b391, skinShadow: 0x9b6a4f, hair: 0x1b0f16, hairShine: 0x5c1f33,
      primary: 0xe0224f, primaryDark: 0x240714, secondary: 0x180b16, cloth: 0x2a0b17,
      trim: 0xffb3c0, metal: 0xcfd5e2, aura: 0xff2e5f, eye: 0xff7d91
    },
    build: { height: 1.01, torso: 0.38, shoulders: 0.47, waist: 0.29, arm: 1.0, leg: 1.05, bulk: 0.72 },
    stance: 'kenjutsu',
    hair: 'ponytail',
    outfit: 'coat',
    accessory: 'blade',
    specialType: 'rush',
    moves: {
      light: { label: 'Crimson Cut', reach: 1.14, startup: 0.075, damage: 5.8 },
      heavy: { label: 'Iai Crescent', damage: 14, lift: 1.8 },
      special: { label: 'Crimson Slash', spell: 'CRIMSON SLASH', type: 'rush', damage: 21, startup: 0.16, active: 0.15, recovery: 0.3, dash: 13, hitbox: { x: 1.15, y: 1.25, r: 0.8 }, knockback: 5.4 }
    }
  }),

  fighter({
    id: 'titan',
    name: 'TITAN',
    short: 'TTN',
    title: 'THE IRON BULWARK',
    style: 'WRESTLING',
    role: 'GRAPPLER',
    sigil: '岩',
    emblem: '⬢',
    tagline: 'Mountains do not move.',
    bio: 'A foundry titan who once held a collapsing bridge on his shoulders for nine hours. Titan does not chase fights. He simply becomes the wall they break against.',
    ability: 'Seismic Slam — leaps and drives both fists into the earth, detonating a shockwave around him.',
    comboHint: 'HEAVY → SEISMIC SLAM',
    stats: { power: 10, speed: 3, defense: 9, health: 10, jump: 3 },
    palette: {
      skin: 0x8d5f46, skinShadow: 0x593625, hair: 0x18110f, hairShine: 0x4b3a2e,
      primary: 0xff6b2c, primaryDark: 0x1d0d08, secondary: 0x262b33, cloth: 0x16181d,
      trim: 0xffc247, metal: 0x8e9aa8, aura: 0xff7a3c, eye: 0xffb766
    },
    build: { height: 1.14, torso: 0.58, shoulders: 0.72, waist: 0.44, arm: 1.05, leg: 1.0, bulk: 1.35 },
    stance: 'wrestler',
    hair: 'bald',
    outfit: 'titan',
    accessory: 'pauldrons',
    specialType: 'aoe',
    moves: {
      light: { label: 'Anvil Hook', startup: 0.12, active: 0.08, recovery: 0.22, damage: 8.5, hitbox: { x: 1.05, y: 1.5, r: 0.56 }, knockback: 2.8, meterGain: 7 },
      heavy: { label: 'Iron Shoulder', startup: 0.27, active: 0.12, recovery: 0.38, damage: 18, knockback: 6, shake: 0.36, hitbox: { x: 1.28, y: 1.3, r: 0.75 } },
      special: { label: 'Seismic Slam', spell: 'SEISMIC SLAM', type: 'aoe', damage: 22, startup: 0.34, active: 0.16, recovery: 0.52, hitbox: { x: 0, y: 0.65, r: 2.1 }, knockback: 7, lift: 3.2, shake: 0.75 }
    }
  }),

  fighter({
    id: 'nyx',
    name: 'NYX',
    short: 'NYX',
    title: 'THE NIGHT STEP',
    style: 'ASSASSIN',
    role: 'SPEED',
    sigil: '影',
    emblem: '◆',
    tagline: 'You never saw the first move.',
    bio: 'A ghost of the underground pits who weaponized silence. Nyx has never lost a fight she chose to attend, and no one has ever confirmed she was there.',
    ability: 'Umbral Step — vanishes through the opponent and reappears behind them with a killing palm.',
    comboHint: 'LIGHT → LIGHT → UMBRAL STEP',
    stats: { power: 5, speed: 10, defense: 4, health: 5, jump: 9 },
    palette: {
      skin: 0xb98b73, skinShadow: 0x765242, hair: 0x0c0916, hairShine: 0x33205c,
      primary: 0xa855ff, primaryDark: 0x13071f, secondary: 0x100c1a, cloth: 0x1b1129,
      trim: 0xe2c7ff, metal: 0x6a6385, aura: 0xbf6bff, eye: 0xd9a6ff
    },
    build: { height: 0.97, torso: 0.36, shoulders: 0.44, waist: 0.27, arm: 0.95, leg: 1.06, bulk: 0.64 },
    stance: 'assassin',
    hair: 'hood',
    outfit: 'ninja',
    accessory: 'mask',
    specialType: 'blink',
    moves: {
      light: { label: 'Phantom Palm', startup: 0.07, active: 0.06, recovery: 0.13, damage: 5.4, hitbox: { x: 0.9, y: 1.42, r: 0.43 }, hitstun: 0.29 },
      heavy: { label: 'Crescent Shadow', damage: 12.8, startup: 0.185, recovery: 0.3, lift: 2.4, hitbox: { x: 1.16, y: 1.12, r: 0.6 } },
      special: { label: 'Umbral Step', spell: 'UMBRAL STEP', type: 'blink', damage: 18, startup: 0.2, active: 0.09, recovery: 0.28, hitbox: { x: 0.7, y: 1.35, r: 0.85 }, knockback: 4 }
    }
  }),

  fighter({
    id: 'sol',
    name: 'SOL',
    short: 'SOL',
    title: 'THE SOLAR RHYTHM',
    style: 'CAPOEIRA',
    role: 'MOBILITY',
    sigil: '炎',
    emblem: '☀',
    tagline: 'The floor is a drum.',
    bio: 'A street dancer who learned to fight from the tide and the sun. Sol turns every match into a performance — the kind where the audience forgets to breathe.',
    ability: 'Solar Arc — kicks a crescent of living fire across the arena that burns through guard.',
    comboHint: 'LIGHT → HEAVY → SOLAR ARC',
    stats: { power: 6, speed: 8, defense: 5, health: 6, jump: 9 },
    palette: {
      skin: 0xc48c61, skinShadow: 0x805838, hair: 0x19100b, hairShine: 0x7a3d18,
      primary: 0xffb020, primaryDark: 0x27120a, secondary: 0x241812, cloth: 0xf4e9d4,
      trim: 0xff5a1f, metal: 0xd9c083, aura: 0xffc247, eye: 0xffdd8a
    },
    build: { height: 1.02, torso: 0.4, shoulders: 0.5, waist: 0.3, arm: 1.02, leg: 1.08, bulk: 0.82 },
    stance: 'capoeira',
    hair: 'curls',
    outfit: 'capoeira',
    accessory: 'bangles',
    specialType: 'projectile',
    projectile: { color: 0xff8a1f, secondary: 0xffdd66, speed: 8.2, radius: 0.46, damage: 15, slow: 0 },
    moves: {
      light: { label: 'Sun Jab', startup: 0.075, damage: 6, hitbox: { x: 0.95, y: 1.5, r: 0.45 } },
      heavy: { label: 'Tornado Kick', damage: 14.5, startup: 0.2, lift: 2.6, hitbox: { x: 1.25, y: 1.25, r: 0.68 } },
      special: { label: 'Solar Arc', spell: 'SOLAR ARC', type: 'projectile', projectileAt: 0.3, startup: 0.3, recovery: 0.39, damage: 15 }
    }
  }),

  fighter({
    id: 'frost',
    name: 'FROST',
    short: 'FRST',
    title: 'THE GLACIER FANG',
    style: 'MUAY THAI',
    role: 'COUNTER',
    sigil: '氷',
    emblem: '❄',
    tagline: 'Winter remembers every blow.',
    bio: 'A champion of the high temples who fights with frozen rope wrapped around her fists. Frost gives ground like a glacier — slowly, and never without taking something with it.',
    ability: 'Glacier Lance — a spear of black ice that chills the opponent and slows their movement.',
    comboHint: 'LIGHT → HEAVY → GLACIER LANCE',
    stats: { power: 7, speed: 6, defense: 7, health: 7, jump: 6 },
    palette: {
      skin: 0xe7c3b2, skinShadow: 0xa47c72, hair: 0xe9f4ff, hairShine: 0xffffff,
      primary: 0x63e4ff, primaryDark: 0x0a2130, secondary: 0x1b2a38, cloth: 0xdceef5,
      trim: 0x9ff5ff, metal: 0xb9c9d6, aura: 0x91ecff, eye: 0xc6fbff
    },
    build: { height: 1.0, torso: 0.4, shoulders: 0.49, waist: 0.3, arm: 0.98, leg: 1.0, bulk: 0.82 },
    stance: 'muaythai',
    hair: 'braid',
    outfit: 'muaythai',
    accessory: 'ropes',
    specialType: 'projectile',
    projectile: { color: 0x78edff, secondary: 0xe4ffff, speed: 12.5, radius: 0.36, damage: 14, slow: 1.8 },
    moves: {
      light: { label: 'Frost Elbow', startup: 0.09, active: 0.07, recovery: 0.17, damage: 6.4, hitbox: { x: 0.92, y: 1.55, r: 0.45 } },
      heavy: { label: 'Avalanche Knee', damage: 15, startup: 0.22, lift: 2.2, hitbox: { x: 1.16, y: 1.3, r: 0.62 } },
      special: { label: 'Glacier Lance', spell: 'GLACIER LANCE', type: 'projectile', projectileAt: 0.26, startup: 0.27, recovery: 0.36, damage: 14, shake: 0.32 }
    }
  })
];

export const CHARACTER_BY_ID = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));

export const COMBO_RULES = {
  maxCombo: 12,
  comboTimeout: 1.45,
  damageScale: [1, 1, 0.92, 0.84, 0.76, 0.68, 0.6, 0.54, 0.48, 0.44, 0.4, 0.36]
};

export const MOVEMENT = {
  stageMin: -6.7,
  stageMax: 6.7,
  pushRadius: 0.46,
  gravity: -26,
  airControl: 0.55,
  groundFriction: 12,
  jumpBuffer: 0.12,
  inputBuffer: 0.16
};
