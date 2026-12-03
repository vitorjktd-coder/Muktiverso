/**
 * Roster & combat data.
 *
 * Everything that makes a fighter feel different lives here: silhouette,
 * palette, stance, movement, attack timing, reach, damage and signature move.
 * The Fighter / FighterModel classes interpret this data.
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
    id: 'chunli',
    name: 'CHUN LI',
    short: 'CHUN',
    title: 'THE BLUE PHOENIX',
    style: 'KUNG FU',
    role: 'SPEED',
    sigil: '春',
    emblem: '✦',
    tagline: 'The wind has a favorite daughter.',
    bio: 'A disciplined investigator whose kicks arrive before the sound of her voice. Chun Li fights with the precision of a scholar and the momentum of a storm front.',
    ability: 'Kikoken — a spiraling blue current that crosses the arena and breaks through a careless guard.',
    comboHint: 'LIGHT → LIGHT → KIKOKEN',
    stats: { power: 6, speed: 9, defense: 5, health: 5, jump: 9 },
    palette: {
      skin: 0xe8bb99, skinShadow: 0xa97758, hair: 0x261713, hairShine: 0x6d3b28,
      primary: 0x1f67d8, primaryDark: 0x0a1730, secondary: 0x6b4836, cloth: 0xf4efe2,
      trim: 0xffd76a, metal: 0xd8dce8, aura: 0x4f9dff, eye: 0x6b3a1d
    },
    build: { height: 0.97, torso: 0.36, shoulders: 0.43, waist: 0.27, arm: 0.96, leg: 1.08, bulk: 0.72 },
    stance: 'chunli',
    hair: 'odango',
    outfit: 'qipao',
    accessory: 'bracers',
    specialType: 'projectile',
    projectile: { color: 0x4f9dff, secondary: 0xd9f5ff, speed: 10.4, radius: 0.42, damage: 16, slow: 0 },
    moves: {
      light: {
        label: 'Lightning Kick', startup: 0.07, active: 0.055, recovery: 0.14,
        damage: 5.8, hitbox: { x: 1.0, y: 1.25, r: 0.44 }, hitstun: 0.28, knockback: 1.4, meterGain: 5
      },
      heavy: {
        label: 'Spinning Bird Kick', startup: 0.18, active: 0.12, recovery: 0.29,
        damage: 13.8, hitbox: { x: 1.22, y: 1.14, r: 0.62 }, lift: 2.4, knockback: 4.2, meterGain: 12
      },
      special: {
        label: 'Kikoken', spell: 'KIKOKEN', type: 'projectile',
        startup: 0.29, recovery: 0.4, damage: 17, projectileAt: 0.31, hitStop: 0.09
      }
    }
  }),

  fighter({
    id: 'cj',
    name: 'CARL JOHNSON',
    short: 'CJ',
    title: 'THE GROVE LEGEND',
    style: 'STREET BRAWL',
    role: 'BALANCED',
    sigil: 'G',
    emblem: '★',
    tagline: 'Every block has a story. His ends with a knockout.',
    bio: 'Carl Johnson learned to survive before he learned to fight. Now every punch carries the weight of a neighborhood that refuses to stay down.',
    ability: 'Grove Street Rush — a shoulder-first charge that closes the gap and turns a clean hit into a statement.',
    comboHint: 'LIGHT → LIGHT → GROVE STREET RUSH',
    stats: { power: 7, speed: 6, defense: 7, health: 7, jump: 6 },
    palette: {
      skin: 0x70472f, skinShadow: 0x432718, hair: 0x11100f, hairShine: 0x3b2b21,
      primary: 0x2e8a4a, primaryDark: 0x112a1a, secondary: 0x263a52, cloth: 0xf0ede2,
      trim: 0xe0b64b, metal: 0xa6b0ba, aura: 0x7bff8a, eye: 0x3a2115
    },
    build: { height: 1.0, torso: 0.43, shoulders: 0.51, waist: 0.33, arm: 0.99, leg: 1.0, bulk: 0.96 },
    stance: 'street',
    hair: 'fade',
    outfit: 'street',
    accessory: 'cap',
    specialType: 'rush',
    moves: {
      light: {
        label: 'Grove Jab', startup: 0.09, active: 0.07, recovery: 0.17,
        damage: 6.8, hitbox: { x: 1.0, y: 1.46, r: 0.46 }, hitstun: 0.32, knockback: 1.9, meterGain: 6
      },
      heavy: {
        label: 'Ballas Breaker', startup: 0.23, active: 0.11, recovery: 0.35,
        damage: 15.8, hitbox: { x: 1.25, y: 1.24, r: 0.64 }, lift: 2.0, knockback: 5.0, meterGain: 12
      },
      special: {
        label: 'Grove Street Rush', spell: 'GROVE STREET RUSH', type: 'rush',
        damage: 20, startup: 0.18, active: 0.16, recovery: 0.32, dash: 12.5,
        hitbox: { x: 1.2, y: 1.25, r: 0.8 }, knockback: 5.4
      }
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
