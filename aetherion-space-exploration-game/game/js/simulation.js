import { STAR_SYSTEMS, UPGRADES, RECIPES, QUEST_STAGES } from './data.js';

const SAVE_KEY = 'aetherion_save_v1';

export class SpaceSimulation {
  constructor(sound) {
    this.sound = sound;
    this.reset();
  }

  reset() {
    this.systemIndex = 0;
    this.ship = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      angle: -Math.PI / 2,
      hull: 100,
      maxHull: 100,
      energy: 100,
      fuel: 100,
      scanProgress: 0,
      scanTargetId: null,
      miningTarget: null,
      probeTimer: 0,
    };
    this.cargo = {
      titanium: 4,
      helium3: 3,
      aetherium: 1,
      xenocrystal: 0,
    };
    this.upgrades = {
      thrusters: 1,
      scanner: 1,
      mining: 1,
      hull: 1,
    };
    this.discoveredLife = [];
    this.discoveredRelics = [];
    this.asteroids = [];
    this.particles = [];
    this.floatingTexts = [];
    this.banner = null;
    this.spawnSystemEntities();
  }

  hasSave() {
    try {
      return Boolean(localStorage.getItem(SAVE_KEY));
    } catch {
      return false;
    }
  }

  save() {
    try {
      const payload = {
        systemIndex: this.systemIndex,
        ship: this.ship,
        cargo: this.cargo,
        upgrades: this.upgrades,
        discoveredLife: this.discoveredLife,
        discoveredRelics: this.discoveredRelics,
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    } catch {}
  }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      this.systemIndex = data.systemIndex ?? 0;
      Object.assign(this.ship, data.ship);
      Object.assign(this.cargo, data.cargo);
      Object.assign(this.upgrades, data.upgrades);
      this.discoveredLife = data.discoveredLife ?? [];
      this.discoveredRelics = data.discoveredRelics ?? [];
      this.spawnSystemEntities();
      return true;
    } catch {
      return false;
    }
  }

  getCurrentSystem() {
    return STAR_SYSTEMS[this.systemIndex];
  }

  getQuestStage() {
    const relics = this.discoveredRelics.length;
    if (this.discoveredLife.length === 0) return QUEST_STAGES[0];
    if (relics < 2) return QUEST_STAGES[1];
    if (relics < 5) return QUEST_STAGES[2];
    if (!this.discoveredRelics.includes('relic_apex')) return QUEST_STAGES[3];
    return QUEST_STAGES[4];
  }

  spawnSystemEntities() {
    this.asteroids = [];
    const types = ['titanium', 'helium3', 'aetherium', 'xenocrystal'];
    for (let i = 0; i < 36; i++) {
      const angle = (i / 36) * Math.PI * 2 + (i % 3) * 0.2;
      const dist = 340 + ((i * 197) % 920);
      const resource = types[(i + this.systemIndex) % types.length];
      this.asteroids.push({
        id: `ast_${this.systemIndex}_${i}`,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        radius: 16 + (i % 4) * 6,
        rot: i * 0.7,
        rotSpeed: ((i % 2 === 0 ? 1 : -1) * 0.4),
        hp: 100,
        resource,
      });
    }
  }

  jumpToSystem(index) {
    const target = STAR_SYSTEMS[index];
    if (!target || this.discoveredRelics.length < target.unlockRelics) return false;
    this.systemIndex = index;
    this.ship.x = 0;
    this.ship.y = 0;
    this.ship.vx = 0;
    this.ship.vy = 0;
    this.ship.fuel = Math.max(25, this.ship.fuel - 15);
    this.spawnSystemEntities();
    this.showBanner(`ARRIVED: ${target.name}`);
    this.sound.playDiscovery();
    this.save();
    return true;
  }

  showBanner(text) {
    this.banner = { text, timer: 3.4 };
  }

  addFloatingText(x, y, text, color = '#56ccf2') {
    this.floatingTexts.push({ x, y, text, color, life: 1.4 });
  }

  spawnThrusterParticle(x, y, angle, boost) {
    if (this.particles.length > 180) return;
    const spread = (Math.random() - 0.5) * 0.45;
    const speed = boost ? 210 : 120;
    this.particles.push({
      x,
      y,
      vx: -Math.cos(angle + spread) * speed + this.ship.vx * 0.2,
      vy: -Math.sin(angle + spread) * speed + this.ship.vy * 0.2,
      life: boost ? 0.42 : 0.28,
      maxLife: boost ? 0.42 : 0.28,
      size: boost ? 4.5 : 3,
      color: boost ? '#f2c94c' : '#56ccf2',
    });
  }

  update(dt, input) {
    const sys = this.getCurrentSystem();
    const s = this.ship;

    if (this.banner) {
      this.banner.timer -= dt;
      if (this.banner.timer <= 0) this.banner = null;
    }
    if (s.probeTimer > 0) s.probeTimer -= dt;

    const maxSpeed = 240 + (this.upgrades.thrusters - 1) * 55;
    const accel = 420 + (this.upgrades.thrusters - 1) * 80;
    const boosting = input.boost && s.fuel > 0 && (Math.abs(input.moveX) > 0.05 || Math.abs(input.moveY) > 0.05);

    if (Math.abs(input.moveX) > 0.05 || Math.abs(input.moveY) > 0.05) {
      const targetAngle = Math.atan2(input.moveY, input.moveX);
      let diff = targetAngle - s.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      s.angle += diff * Math.min(1, dt * 10);

      const mult = boosting ? 1.65 : 1.0;
      s.vx += Math.cos(s.angle) * accel * mult * dt;
      s.vy += Math.sin(s.angle) * accel * mult * dt;

      if (boosting) s.fuel = Math.max(0, s.fuel - dt * 8);
      this.spawnThrusterParticle(
        s.x - Math.cos(s.angle) * 16,
        s.y - Math.sin(s.angle) * 16,
        s.angle,
        boosting
      );
    }

    s.vx *= Math.pow(0.28, dt);
    s.vy *= Math.pow(0.28, dt);
    const speed = Math.hypot(s.vx, s.vy);
    const limit = boosting ? maxSpeed * 1.55 : maxSpeed;
    if (speed > limit) {
      s.vx = (s.vx / speed) * limit;
      s.vy = (s.vy / speed) * limit;
    }

    s.x += s.vx * dt;
    s.y += s.vy * dt;

    const distFromStar = Math.hypot(s.x, s.y);
    if (distFromStar > 1550) {
      const pull = (distFromStar - 1550) * 1.4;
      s.vx -= (s.x / distFromStar) * pull * dt;
      s.vy -= (s.y / distFromStar) * pull * dt;
    }

    const distStation = Math.hypot(s.x - sys.station.x, s.y - sys.station.y);
    if (distStation < 115) {
      s.hull = Math.min(s.maxHull, s.hull + dt * 18);
      s.fuel = Math.min(100, s.fuel + dt * 25);
      s.energy = Math.min(100, s.energy + dt * 35);
    } else {
      s.energy = Math.min(100, s.energy + dt * 12);
    }

    let nearestPlanet = null;
    let nearestDist = Infinity;
    for (const p of sys.planets) {
      const d = Math.hypot(s.x - p.x, s.y - p.y) - p.radius;
      if (d < nearestDist) {
        nearestDist = d;
        nearestPlanet = p;
      }
    }

    const scanRange = 135 + (this.upgrades.scanner - 1) * 35;
    if (input.scan && nearestPlanet && nearestDist <= scanRange && s.energy > 5) {
      s.energy = Math.max(0, s.energy - dt * 18);
      if (s.scanTargetId !== nearestPlanet.id) {
        s.scanTargetId = nearestPlanet.id;
        s.scanProgress = 0;
        this.sound.playScanPulse();
      }
      const scanRate = 0.42 + (this.upgrades.scanner - 1) * 0.14;
      s.scanProgress += dt * scanRate;

      if (s.scanProgress >= 1) {
        s.scanProgress = 0;
        let discoveredNew = false;
        if (!this.discoveredLife.includes(nearestPlanet.lifeform.id)) {
          this.discoveredLife.push(nearestPlanet.lifeform.id);
          this.showBanner(`LIFEFORM CATALOGED: ${nearestPlanet.lifeform.name}`);
          discoveredNew = true;
        }
        if (!this.discoveredRelics.includes(nearestPlanet.relic.id)) {
          this.discoveredRelics.push(nearestPlanet.relic.id);
          this.showBanner(`ANCIENT RELIC RECOVERED: ${nearestPlanet.relic.name}`);
          discoveredNew = true;
        }
        if (discoveredNew) {
          this.sound.playDiscovery();
          this.save();
        }
      }
    } else {
      s.scanProgress = Math.max(0, s.scanProgress - dt * 0.5);
    }

    s.miningTarget = null;
    for (let i = this.asteroids.length - 1; i >= 0; i--) {
      const ast = this.asteroids[i];
      ast.rot += ast.rotSpeed * dt;
      const d = Math.hypot(s.x - ast.x, s.y - ast.y);

      if (input.mine && d < ast.radius + 115 && s.energy > 4 && !s.miningTarget) {
        s.miningTarget = ast;
        s.energy = Math.max(0, s.energy - dt * 14);
        const power = 45 + (this.upgrades.mining - 1) * 24;
        ast.hp -= power * dt;
        if (Math.random() < 0.25) this.sound.playMineHit();

        if (ast.hp <= 0) {
          const yieldAmt = 1 + Math.floor(this.upgrades.mining * 0.6);
          this.cargo[ast.resource] = (this.cargo[ast.resource] || 0) + yieldAmt;
          this.addFloatingText(ast.x, ast.y, `+${yieldAmt} ${ast.resource.toUpperCase()}`, '#f2c94c');
          this.asteroids.splice(i, 1);
          this.save();
        }
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt;
      if (pt.life <= 0) this.particles.splice(i, 1);
    }
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.y -= 26 * dt;
      ft.life -= dt;
      if (ft.life <= 0) this.floatingTexts.splice(i, 1);
    }
  }

  canAfford(cost) {
    return Object.entries(cost).every(([k, v]) => (this.cargo[k] || 0) >= v);
  }

  payCost(cost) {
    for (const [k, v] of Object.entries(cost)) {
      this.cargo[k] -= v;
    }
  }

  buyUpgrade(upgradeId) {
    const def = UPGRADES.find((u) => u.id === upgradeId);
    const lvl = this.upgrades[upgradeId];
    if (!def || lvl >= def.maxLevel) return false;
    const scaledCost = {};
    for (const [k, v] of Object.entries(def.baseCost)) scaledCost[k] = v * lvl;
    if (!this.canAfford(scaledCost)) return false;
    this.payCost(scaledCost);
    this.upgrades[upgradeId] = lvl + 1;
    this.ship.maxHull = 100 + (this.upgrades.hull - 1) * 35;
    this.ship.hull = this.ship.maxHull;
    this.sound.playCraft();
    this.save();
    return true;
  }

  craftRecipe(recipeId) {
    const rec = RECIPES.find((r) => r.id === recipeId);
    if (!rec || !this.canAfford(rec.cost)) return false;
    this.payCost(rec.cost);
    if (rec.effect === 'hull') this.ship.hull = Math.min(this.ship.maxHull, this.ship.hull + 45);
    if (rec.effect === 'fuel') this.ship.fuel = Math.min(100, this.ship.fuel + 50);
    if (rec.effect === 'probe') this.ship.probeTimer = 18;
    this.sound.playCraft();
    this.save();
    return true;
  }
}
