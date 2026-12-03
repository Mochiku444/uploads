export class SpaceRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.planetSprites = new Map();
    this.stars = this.generateStarfield(240);
  }

  generateStarfield(count) {
    const stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: ((i * 9973) % 4000) - 2000,
        y: ((i * 6151) % 4000) - 2000,
        size: (i % 3 === 0 ? 2.1 : 1.1),
        parallax: 0.15 + (i % 5) * 0.12,
        alpha: 0.35 + (i % 7) * 0.09,
      });
    }
    return stars;
  }

  getPlanetSprite(planet) {
    if (this.planetSprites.has(planet.id)) return this.planetSprites.get(planet.id);
    const pad = 44;
    const size = (planet.radius + pad) * 2;
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    const octx = off.getContext('2d');
    const cx = size / 2;
    const cy = size / 2;

    const atmo = octx.createRadialGradient(cx, cy, planet.radius * 0.85, cx, cy, planet.radius + pad * 0.9);
    atmo.addColorStop(0, planet.atmosphere);
    atmo.addColorStop(1, 'rgba(0,0,0,0)');
    octx.fillStyle = atmo;
    octx.beginPath();
    octx.arc(cx, cy, planet.radius + pad * 0.9, 0, Math.PI * 2);
    octx.fill();

    octx.save();
    octx.beginPath();
    octx.arc(cx, cy, planet.radius, 0, Math.PI * 2);
    octx.clip();

    const baseGrad = octx.createLinearGradient(cx - planet.radius, cy - planet.radius, cx + planet.radius, cy + planet.radius);
    baseGrad.addColorStop(0, planet.colors[2]);
    baseGrad.addColorStop(0.5, planet.colors[1]);
    baseGrad.addColorStop(1, planet.colors[0]);
    octx.fillStyle = baseGrad;
    octx.fillRect(0, 0, size, size);

    octx.fillStyle = 'rgba(255, 255, 255, 0.11)';
    for (let b = -4; b <= 4; b++) {
      octx.beginPath();
      octx.ellipse(cx + b * 8, cy + b * (planet.radius * 0.2), planet.radius * 0.95, planet.radius * 0.12, 0.2, 0, Math.PI * 2);
      octx.fill();
    }

    const shadow = octx.createRadialGradient(
      cx - planet.radius * 0.35,
      cy - planet.radius * 0.35,
      planet.radius * 0.2,
      cx,
      cy,
      planet.radius * 1.15
    );
    shadow.addColorStop(0, 'rgba(0,0,0,0)');
    shadow.addColorStop(0.72, 'rgba(3, 6, 16, 0.45)');
    shadow.addColorStop(1, 'rgba(2, 4, 12, 0.92)');
    octx.fillStyle = shadow;
    octx.fillRect(0, 0, size, size);
    octx.restore();

    this.planetSprites.set(planet.id, off);
    return off;
  }

  render(sim, time) {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const sys = sim.getCurrentSystem();
    const s = sim.ship;

    ctx.fillStyle = '#050811';
    ctx.fillRect(0, 0, w, h);

    const neb = ctx.createRadialGradient(w * 0.5, h * 0.45, 40, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
    neb.addColorStop(0, `hsla(${sys.nebulaHue}, 70%, 18%, 0.42)`);
    neb.addColorStop(1, 'rgba(5, 8, 17, 0)');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#ffffff';
    for (const st of this.stars) {
      const sx = (((st.x - s.x * st.parallax) % w) + w) % w;
      const sy = (((st.y - s.y * st.parallax) % h) + h) % h;
      ctx.globalAlpha = st.alpha;
      ctx.fillRect(sx, sy, st.size, st.size);
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.translate(w / 2 - s.x, h / 2 - s.y);

    const starGlow = ctx.createRadialGradient(0, 0, 12, 0, 0, 220);
    starGlow.addColorStop(0, '#ffffff');
    starGlow.addColorStop(0.25, sys.starColor);
    starGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = starGlow;
    ctx.beginPath();
    ctx.arc(0, 0, 220, 0, Math.PI * 2);
    ctx.fill();

    for (const p of sys.planets) {
      const orbitR = Math.hypot(p.x, p.y);
      ctx.strokeStyle = 'rgba(86, 204, 242, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, orbitR, 0, Math.PI * 2);
      ctx.stroke();

      const sprite = this.getPlanetSprite(p);
      ctx.drawImage(sprite, p.x - sprite.width / 2, p.y - sprite.height / 2);

      const scanned = sim.discoveredRelics.includes(p.relic.id);
      ctx.font = '600 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = scanned ? '#27ae60' : '#eaf4ff';
      ctx.fillText(p.name, p.x, p.y + p.radius + 20);
      ctx.font = '10px monospace';
      ctx.fillStyle = scanned ? '#95d5b2' : '#f2c94c';
      ctx.fillText(scanned ? '✓ SURVEYED' : '◈ ANOMALY DETECTED', p.x, p.y + p.radius + 34);
    }

    const stn = sys.station;
    ctx.save();
    ctx.translate(stn.x, stn.y);
    ctx.rotate(time * 0.25);
    ctx.strokeStyle = '#56ccf2';
    ctx.lineWidth = 2;
    ctx.strokeRect(-22, -22, 44, 44);
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = '#f2c94c';
    ctx.strokeRect(-16, -16, 32, 32);
    ctx.restore();
    ctx.fillStyle = '#56ccf2';
    ctx.font = '700 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(stn.name, stn.x, stn.y + 42);

    for (const ast of sim.asteroids) {
      ctx.save();
      ctx.translate(ast.x, ast.y);
      ctx.rotate(ast.rot);
      ctx.fillStyle = '#2b3344';
      ctx.strokeStyle = ast.resource === 'aetherium' ? '#56ccf2' : ast.resource === 'xenocrystal' ? '#bb6bd9' : '#6c7a96';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * Math.PI * 2;
        const r = ast.radius * (k % 2 === 0 ? 1 : 0.78);
        if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (s.miningTarget) {
      ctx.strokeStyle = '#f2c94c';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.miningTarget.x, s.miningTarget.y);
      ctx.stroke();
    }

    if (s.scanProgress > 0) {
      const pulseR = 45 + ((time * 140) % 130);
      ctx.strokeStyle = `rgba(86, 204, 242, ${1 - pulseR / 180})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(s.x, s.y, pulseR, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (const pt of sim.particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.angle);
    ctx.fillStyle = '#eaf4ff';
    ctx.strokeStyle = '#56ccf2';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.lineTo(-14, 12);
    ctx.lineTo(-8, 0);
    ctx.lineTo(-14, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#56ccf2';
    ctx.beginPath();
    ctx.arc(4, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    for (const ft of sim.floatingTexts) {
      ctx.globalAlpha = Math.min(1, ft.life);
      ctx.fillStyle = ft.color;
      ctx.font = '700 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    if (s.scanProgress > 0) {
      ctx.strokeStyle = '#f2c94c';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 34, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * s.scanProgress);
      ctx.stroke();
    }

    if (sim.banner) {
      ctx.fillStyle = 'rgba(9, 16, 32, 0.88)';
      ctx.strokeStyle = '#f2c94c';
      ctx.lineWidth = 1.5;
      const bw = Math.min(w - 32, 440);
      ctx.fillRect(w / 2 - bw / 2, 112, bw, 36);
      ctx.strokeRect(w / 2 - bw / 2, 112, bw, 36);
      ctx.fillStyle = '#f2c94c';
      ctx.font = '700 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(sim.banner.text, w / 2, 134);
    }

    this.renderMinimap(ctx, w, h, sim, sys);
  }

  renderMinimap(ctx, w, h, sim, sys) {
    const r = 52;
    const cx = w - r - 16;
    const cy = h > 540 ? h - r - 16 : 112;
    if (w < 640 && h < 540) return;

    ctx.fillStyle = 'rgba(9, 16, 32, 0.78)';
    ctx.strokeStyle = 'rgba(86, 204, 242, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const scale = r / 1550;
    ctx.fillStyle = sys.starColor;
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fill();

    for (const p of sys.planets) {
      ctx.fillStyle = sim.discoveredRelics.includes(p.relic.id) ? '#27ae60' : '#f2c94c';
      ctx.beginPath();
      ctx.arc(cx + p.x * scale, cy + p.y * scale, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#56ccf2';
    ctx.beginPath();
    ctx.arc(cx + sim.ship.x * scale, cy + sim.ship.y * scale, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}
