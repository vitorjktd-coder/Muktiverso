import { buildNeon } from './themes/neon.js';
import { buildFoundry } from './themes/foundry.js';
import { buildGlacier } from './themes/glacier.js';
import { buildGarden } from './themes/garden.js';

export function buildThemeProps(arena) {
  switch (arena.data.id) {
    case 'foundry':
      buildFoundry(arena);
      break;
    case 'glacier':
      buildGlacier(arena);
      break;
    case 'garden':
      buildGarden(arena);
      break;
    case 'neon':
    default:
      buildNeon(arena);
      break;
  }
}
