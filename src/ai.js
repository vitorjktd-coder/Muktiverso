import { rand } from './utils.js';

export class AIController {
  constructor(index, difficulty = 1) {
    this.index = index;
    this.difficulty = difficulty;
    this.timer = 0.3;
    this.holdBack = 0;
    this.holdForward = 0;
    this.plan = 'approach';
    this.press = null;
    this.pressCooldown = 0;
    this.jumpCooldown = 0;
  }

  reset() {
    this.timer = 0.25;
    this.holdBack = 0;
    this.holdForward = 0;
    this.plan = 'approach';
    this.press = null;
    this.pressCooldown = 0;
  }

  update(dt, self, opp, game) {
    this.timer -= dt;
    this.holdBack = Math.max(0, this.holdBack - dt);
    this.holdForward = Math.max(0, this.holdForward - dt);
    this.pressCooldown = Math.max(0, this.pressCooldown - dt);
    this.jumpCooldown = Math.max(0, this.jumpCooldown - dt);

    const input = {
      left: false,
      right: false,
      up: false,
      down: false,
      light: false,
      heavy: false,
      special: false,
      super: false,
      ability: false,
    };
    if (self.isKO || game.state !== 'fight') return input;
    const dist = Math.abs(opp.x - self.x);
    const toward = opp.x > self.x ? 1 : -1;
    const backKey = self.facing > 0 ? 'left' : 'right';
    const forwardKey = self.facing > 0 ? 'right' : 'left';

    const projectile = game.projectiles.find((p) => p.owner !== self && Math.abs(p.x - self.x) < 4.5 && Math.sign(p.vx) === Math.sign(self.x - p.x));
    if (projectile && this.holdBack <= 0 && this.jumpCooldown <= 0 && Math.random() < 0.045 + this.difficulty * 0.02) {
      if (dist < 2.5 || Math.random() < 0.35) {
        input.up = true;
        this.jumpCooldown = 0.7;
      } else {
        this.holdBack = 0.32;
      }
    }

    if (this.timer <= 0) {
      this.choosePlan(dist, self, opp, game);
      this.timer = rand(0.12, 0.34) / Math.min(1.8, 0.75 + this.difficulty * 0.35);
    }

    if (this.holdBack > 0) {
      input[backKey] = true;
      return input;
    }

    if (this.press && this.pressCooldown <= 0) {
      input[this.press] = true;
      this.pressCooldown = 0.12;
      this.press = null;
    }

    if (this.plan === 'approach') {
      input[forwardKey] = true;
      if (dist < 1.32 && this.pressCooldown <= 0 && Math.random() < 0.09 + this.difficulty * 0.02) {
        this.queueAttack(self, dist);
      }
    } else if (this.plan === 'retreat') {
      input[backKey] = true;
      if (this.holdForward > 0) input[forwardKey] = true;
    } else if (this.plan === 'pressure') {
      if (dist > 1.45) input[forwardKey] = true;
      if (this.pressCooldown <= 0 && Math.random() < 0.16) this.queueAttack(self, dist);
    } else if (this.plan === 'idle') {
      if (Math.sin(game.time * 2.1 + this.index) > 0.75) input[forwardKey] = true;
    } else if (this.plan === 'block') {
      input[backKey] = true;
    } else if (this.plan === 'jumpIn') {
      if (self.grounded) input.up = true;
      input[forwardKey] = true;
      if (!self.grounded && dist < 1.9) this.queueAttack(self, dist);
    }
    return input;
  }

  choosePlan(dist, self, opp, game) {
    const aggression = 0.38 + this.difficulty * 0.1 + (self.health < opp.health ? 0.08 : 0);
    const meter = self.meter;
    const full = meter >= 100;
    if (dist < 1.5 && game.time - opp.lastHitAt < 0.48 && Math.random() < 0.55 + this.difficulty * 0.04) {
      this.holdBack = rand(0.2, 0.42);
      this.plan = 'block';
      return;
    }
    if (dist > 3.4) {
      if (meter >= (self.def.moves.special.meterCost || 0) && !full && Math.random() < 0.3) {
        this.press = 'special';
        this.plan = 'idle';
        this.timer = 0.35;
      } else if (Math.random() < 0.18) {
        this.plan = 'jumpIn';
      } else {
        this.plan = 'approach';
      }
      return;
    }
    if (dist > 1.75) {
      if (full && Math.random() < 0.3) {
        this.press = 'super';
        this.plan = 'idle';
        this.timer = 0.2;
      } else if (meter >= (self.def.moves.special.meterCost || 0) && Math.random() < 0.24) {
        this.press = 'special';
        this.plan = 'approach';
        this.timer = 0.3;
      } else if (meter >= (self.def.moves.ability.meterCost || 0) && Math.random() < 0.25) {
        this.press = 'ability';
        this.plan = 'idle';
        this.timer = 0.35;
      } else if (Math.random() < 0.18) {
        this.plan = 'jumpIn';
      } else {
        this.plan = aggression > Math.random() ? 'approach' : 'idle';
      }
      return;
    }
    if (full && Math.random() < 0.5) {
      this.press = 'super';
      this.plan = 'idle';
      this.timer = 0.2;
      return;
    }
    const roll = Math.random();
    if (roll < 0.32) {
      this.plan = 'pressure';
    } else if (roll < 0.48 && meter >= (self.def.moves.ability.meterCost || 0)) {
      this.press = 'ability';
      this.plan = 'pressure';
    } else if (roll < 0.66) {
      this.queueAttack(self, dist);
      this.plan = 'pressure';
    } else if (roll < 0.78) {
      this.plan = 'retreat';
      this.holdForward = 0.2;
    } else if (roll < 0.9) {
      this.plan = 'idle';
    } else {
      this.plan = 'block';
      this.holdBack = 0.18;
    }
  }

  queueAttack(self, dist) {
    const r = Math.random();
    if (dist < 1.2) {
      this.press = r < 0.62 ? 'light' : 'heavy';
    } else if (dist < 1.8) {
      this.press = r < 0.45 ? 'light' : 'heavy';
    } else {
      this.press = r < 0.3 ? 'ability' : r < 0.6 ? 'special' : 'heavy';
    }
    this.pressCooldown = rand(0.1, 0.2);
  }
}
