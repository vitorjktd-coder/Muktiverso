# Muktiverso — Rift Clash

A complete 2.5D browser fighting game built with Three.js and Vite. Chun-Li and 2B fight in a neon test arena with local multiplayer, a CPU opponent, best-of-three rounds, supers, and touch controls. The action is framed in a 16:9 arcade stage, with retargeted CC0 strike animation, hit-confirm cancels, parries, launchers, and combo scaling.

## Play

```bash
npm install
npm run dev
```

Open `http://localhost:3002`. For a production build, run `npm run build` and serve `dist/`.

## Controls

| Action | Player 1 | Player 2 |
| --- | --- | --- |
| Move / guard | `A` / `D` | `←` / `→` |
| Jump / crouch | `W` / `S` | `↑` / `↓` |
| Light / heavy | `J` / `K` | `1` / `2` |
| Special / super | `L` / `I` | `3` / `4` |
| Ability | `U` | `5` |

Hold back to guard. Time the guard within its first frames for a parry (no chip, extra meter). Once a strike connects, cancel into heavy, special, ability, or super; heavy hits launch for air follow-ups, and long combos scale in damage. `Esc` pauses, `M` mutes, and `H` opens the move list.

## Fighters

- **Chun-Li** — fast walk speed, double jump, three-hit palm chain, Kikoken, Spinning Bird Kick, and Hyakuretsu Storm.
- **2B** — longer reach, armored heavy cleave, Pod beam, Blade Waltz dash, and Execution Protocol.

Character models are loaded locally from `public/models` with attribution recorded alongside each asset. Combat motion is baked from the **Quaternius Universal Animation Library** (CC0) into `public/animations/combat-animations.json`; see `public/animations/ATTRIBUTION.md`. This is a fan project and is not affiliated with Capcom or Square Enix.

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Remixed using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/vitorjktd-coder/Muktiverso)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/vitorjktd-coder/Muktiverso)

- 🎮 [Open the project](https://go.ondev.store/vitorjktd-coder/Muktiverso).
- ✨ [Remix this project](https://go.ondev.store/vitorjktd-coder/Muktiverso?remix=1).
- 💻 [Explore the source](https://github.com/vitorjktd-coder/Muktiverso).
- 🛠️ [Check build runs](https://github.com/vitorjktd-coder/Muktiverso/actions).
- 🐛 [Report an issue](https://github.com/vitorjktd-coder/Muktiverso/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/vitorjktd-coder).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
- 🧬 [Explore the remix source](https://github.com/vitorjktd-coder/Muktiverso).
<!-- omgithub:readme:end -->
