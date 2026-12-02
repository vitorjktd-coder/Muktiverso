/**
 * Lightweight fighting-game AI.
 *
 * The controller only returns an input snapshot, exactly like a human pad,
 * so it drives the same Fighter state machine as a player. Difficulty is a
 * single 0..1 dial that changes reaction time, block rate and aggression.
 */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const blank = () => ({ axisX: 0, jump: false, light: false, heavy: false, special: false, guard: false });

export class AIController {
  constructor(fighter, opponent, options = {}) {
    this.fighter = fighter;
    this.opponent = opponent;
    this.level = clamp(options.level ?? 0.55, 0, 1);
    this.training = !!options.training;
    this.hold = { axisX: 0, guard: false };
    this.pulse = blank();
    this.thinkTimer = 0;
    this.jumpTimer = 1.2;
    this.attackCooldown = 0;
    this.strafeDir = Math.random() < 0.5 ? 1 : -1;
  }

  update(dt, game) {
    const me = this.fighter;
    const foe = this.opponent;
    const out = blank();
    if (!me || !foe || !me.alive || me.state === 'ko' || me.state === 'victory') return out;
    if (game?.roundPhase && game.roundPhase !== 'fight') return out;

    this.thinkTimer -= dt;
    this.jumpTimer -= dt;
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);

    if (this.thinkTimer <= 0) {
      this.decide(game);
      const speed = 0.34 - this.level * 0.18;
      this.thinkTimer = speed + Math.random() * (0.24 - this.level * 0.1);
    }

    out.axisX = this.hold.axisX;
    out.guard = this.hold.guard;
    out.jump = this.pulse.jump;
    out.light = this.pulse.light;
    out.heavy = this.pulse.heavy;
    out.special = this.pulse.special;
    this.pulse = blank();
    return out;
  }

  decide(game) {
    const me = this.fighter;
    const foe = this.opponent;
    const dx = foe.position.x - me.position.x;
    const dist = Math.abs(dx);
    const dir = dx >= 0 ? 1 : -1;
    const level = this.training ? 0.2 : this.level;

    this.hold.axisX = 0;
    this.hold.guard = false;

    const incoming = this.findIncomingProjectile(game);
    const foeAttacking = foe.state === 'attack' && dist < 2.8;

    // Respect an active threat first.
    if (incoming || foeAttacking) {
      const blockChance = this.training ? 0.4 : 0.18 + level * 0.58;
      if (Math.random() < blockChance) {
        this.hold.guard = true;
        return;
      }
      if (incoming && Math.random() < 0.4 + level * 0.2) {
        this.pulse.jump = true;
        this.hold.axisX = dir;
        return;
      }
    }

    // Training dummy: stay in range, guard sometimes, throw an occasional poke.
    if (this.training) {
      if (dist > 2.3) this.hold.axisX = dir;
      else if (Math.random() < 0.2) {
        if (Math.random() < 0.55) this.pulse.light = true;
        else this.hold.guard = true;
      }
      return;
    }

    // Whiff-punish spacing.
    if (dist > 3.6 && me.meterReady && me.data.specialType === 'projectile' && Math.random() < 0.3 + level * 0.3) {
      this.pulse.special = true;
      return;
    }

    // Close the gap, with a little footsie sway.
    if (dist > 2.05) {
      this.hold.axisX = dir;
      if (this.jumpTimer <= 0 && Math.random() < 0.07 + level * 0.08 && dist > 3.2) {
        this.pulse.jump = true;
        this.hold.axisX = dir;
        this.jumpTimer = 1.6 + Math.random() * 1.8;
      }
      return;
    }

    if (dist < 0.68 && Math.random() < 0.35) {
      this.hold.axisX = -dir;
      return;
    }

    if (this.attackCooldown > 0) {
      this.hold.axisX = Math.random() < 0.55 ? this.strafeDir * 0.4 : 0;
      return;
    }

    const r = Math.random();
    const aggression = 0.42 + level * 0.4;
    if (r < aggression * 0.55) {
      this.pulse.light = true;
      this.attackCooldown = 0.18;
    } else if (r < aggression * 0.82) {
      this.pulse.heavy = true;
      this.attackCooldown = 0.4;
    } else if (r < aggression && me.meterReady) {
      this.pulse.special = true;
      this.attackCooldown = 0.55;
    } else if (r < aggression + 0.12) {
      this.hold.guard = true;
    } else if (r < aggression + 0.24) {
      this.hold.axisX = -dir;
    } else {
      this.hold.axisX = dir * 0.4;
    }
  }

  findIncomingProjectile(game) {
    if (!game?.projectiles?.length) return null;
    const me = this.fighter;
    for (const p of game.projectiles) {
      if (!p || p.dead || p.owner === me) continue;
      const ahead = (p.position.x - me.position.x) * p.direction < 0;
      const dx = Math.abs(p.position.x - me.position.x);
      if (ahead && dx < 4.2 && p.position.y < 2.2) return p;
    }
    return null;
  }
}
