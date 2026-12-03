/**
 * Arena definitions. Each stage drives both the 3D builder and the select UI.
 * The game currently ships with one arena so every fight learns the same
 * rooftop rhythm: neon, stone, and a skyline that never sleeps.
 */
export const ARENAS = [
  {
    id: 'neon',
    name: 'NEON DOJO',
    tagline: 'NEO-KYOTO / ROOFTOP',
    location: 'NEO-KYOTO',
    time: '22:40',
    crowd: 'ROOFTOP',
    hazard: 'NONE',
    desc: 'A storm-lit shrine above the endless city. Neon on the stone and the distant hum of a thousand trains.',
    colors: { accent: '#29f2ff', accent2: '#ff2e7e', sky: 'linear-gradient(180deg,#020611 0%,#08152c 38%,#14203d 58%,#300b24 100%)', sun: 'radial-gradient(circle at 50% 50%, #d9fbff, #2bb8ff 45%, transparent 70%)' },
    theme: {
      sky: 0x03060f,
      horizon: 0x1a2b4d,
      fog: 0x060c18,
      fogNear: 18,
      fogFar: 55,
      hemiSky: 0x5577ff,
      hemiGround: 0x160c1a,
      key: 0x9feaff,
      keyIntensity: 2.4,
      rim: 0xff2e7e,
      rimIntensity: 3.2,
      fill: 0x3157ff,
      fillIntensity: 1.0,
      floor: 0x10141d,
      floorAccent: 0x151c2d,
      metal: 0x303c4f,
      emissive: 0x29f2ff,
      lantern: 0xffb45c,
      particle: 'none',
      crowd: 'city',
      groundPattern: 'tiles',
      props: ['torii', 'lanterns', 'neon', 'skyline', 'shrine', 'crowd']
    }
  }
];

export const ARENA_BY_ID = Object.fromEntries(ARENAS.map((a) => [a.id, a]));
