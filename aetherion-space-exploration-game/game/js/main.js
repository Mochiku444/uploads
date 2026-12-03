import { STAR_SYSTEMS, UPGRADES, RECIPES } from './data.js';
import { SoundEngine } from './audio.js';
import { SpaceSimulation } from './simulation.js';
import { SpaceRenderer } from './renderer.js';

const canvas = document.getElementById('game-canvas');
const sound = new SoundEngine();
const sim = new SpaceSimulation(sound);
const renderer = new SpaceRenderer(canvas);

let state = 'MENU';
let activeTab = 'upgrades';
let dprCap = 1.5;

const input = {
  moveX: 0,
  moveY: 0,
  boost: false,
  scan: false,
  mine: false,
};

const keys = new Set();

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('keydown', (e) => {
  keys.add(e.code);
  if (e.code === 'Escape' && (state === 'PLAYING' || state === 'PAUSED' || state === 'CONSOLE')) {
    if (state === 'CONSOLE') closeConsole();
    else togglePause();
  }
  if (e.code === 'Tab' && (state === 'PLAYING' || state === 'CONSOLE')) {
    e.preventDefault();
    state === 'CONSOLE' ? closeConsole() : openConsole('upgrades');
  }
  if (e.code === 'KeyM' && (state === 'PLAYING' || state === 'CONSOLE')) {
    state === 'CONSOLE' && activeTab === 'starmap' ? closeConsole() : openConsole('starmap');
  }
});

window.addEventListener('keyup', (e) => keys.delete(e.code));

const joyZone = document.getElementById('joystick-zone');
const joyKnob = document.getElementById('joystick-knob');
let joyActive = false;

joyZone.addEventListener('pointerdown', (e) => {
  joyActive = true;
  joyZone.setPointerCapture(e.pointerId);
  updateJoystick(e);
});
joyZone.addEventListener('pointermove', (e) => {
  if (joyActive) updateJoystick(e);
});
joyZone.addEventListener('pointerup', () => {
  joyActive = false;
  input.moveX = 0;
  input.moveY = 0;
  joyKnob.style.transform = 'translate(0px, 0px)';
});

function updateJoystick(e) {
  const rect = joyZone.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = e.clientX - cx;
  const dy = e.clientY - cy;
  const maxR = 36;
  const dist = Math.min(maxR, Math.hypot(dx, dy));
  const ang = Math.atan2(dy, dx);
  const kx = Math.cos(ang) * dist;
  const ky = Math.sin(ang) * dist;
  joyKnob.style.transform = `translate(${kx}px, ${ky}px)`;
  input.moveX = kx / maxR;
  input.moveY = ky / maxR;
}

function bindHoldButton(id, prop) {
  const el = document.getElementById(id);
  el.addEventListener('pointerdown', () => (input[prop] = true));
  el.addEventListener('pointerup', () => (input[prop] = false));
  el.addEventListener('pointerleave', () => (input[prop] = false));
}
bindHoldButton('touch-boost', 'boost');
bindHoldButton('touch-mine', 'mine');
bindHoldButton('touch-scan', 'scan');

const mainMenu = document.getElementById('main-menu');
const pauseMenu = document.getElementById('pause-menu');
const consoleModal = document.getElementById('console-modal');
const hudTop = document.getElementById('hud-top');
const questPill = document.getElementById('quest-pill');
const touchLayer = document.getElementById('touch-layer');

if (sim.hasSave()) document.getElementById('btn-continue').classList.remove('hidden');

if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
  document.getElementById('opt-touch').checked = true;
  touchLayer.classList.remove('hidden');
}

function startGame(loadExisting = false) {
  sound.init();
  if (loadExisting) sim.load();
  else sim.reset();
  mainMenu.classList.add('hidden');
  pauseMenu.classList.add('hidden');
  hudTop.classList.remove('hidden');
  questPill.classList.remove('hidden');
  state = 'PLAYING';
}

document.getElementById('btn-start').addEventListener('click', () => startGame(false));
document.getElementById('btn-continue').addEventListener('click', () => startGame(true));
document.getElementById('btn-settings-open').addEventListener('click', () => {
  pauseMenu.classList.remove('hidden');
});
document.getElementById('btn-pause').addEventListener('click', togglePause);
document.getElementById('btn-resume').addEventListener('click', () => {
  pauseMenu.classList.add('hidden');
  if (!mainMenu.classList.contains('hidden')) return;
  state = 'PLAYING';
});
document.getElementById('btn-restart').addEventListener('click', () => startGame(false));

document.getElementById('opt-audio').addEventListener('change', (e) => sound.setEnabled(e.target.checked));
document.getElementById('opt-touch').addEventListener('change', (e) => {
  touchLayer.classList.toggle('hidden', !e.target.checked);
});
document.getElementById('opt-dpr').addEventListener('change', (e) => {
  dprCap = parseFloat(e.target.value);
  resizeCanvas();
});

function togglePause() {
  if (state === 'PLAYING') {
    state = 'PAUSED';
    pauseMenu.classList.remove('hidden');
  } else if (state === 'PAUSED') {
    state = 'PLAYING';
    pauseMenu.classList.add('hidden');
  }
}

document.getElementById('btn-codex').addEventListener('click', () => openConsole('upgrades'));
document.getElementById('btn-map').addEventListener('click', () => openConsole('starmap'));
document.getElementById('btn-close-console').addEventListener('click', closeConsole);

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => openConsole(btn.dataset.tab));
});

function openConsole(tab) {
  activeTab = tab;
  state = 'CONSOLE';
  consoleModal.classList.remove('hidden');
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  renderConsoleContent();
}

function closeConsole() {
  consoleModal.classList.add('hidden');
  state = 'PLAYING';
}

function formatCost(cost) {
  return Object.entries(cost)
    .map(([k, v]) => `${v} ${k.toUpperCase()}`)
    .join(' • ');
}

function renderConsoleContent() {
  const cargoStrip = document.getElementById('cargo-strip');
  cargoStrip.innerHTML = Object.entries(sim.cargo)
    .map(([k, v]) => `<span>${k.toUpperCase()}: <strong>${v}</strong></span>`)
    .join('');

  const body = document.getElementById('console-body');
  body.innerHTML = '';

  if (activeTab === 'upgrades') {
    for (const u of UPGRADES) {
      const lvl = sim.upgrades[u.id];
      const maxed = lvl >= u.maxLevel;
      const cost = {};
      for (const [k, v] of Object.entries(u.baseCost)) cost[k] = v * lvl;
      const card = document.createElement('div');
      card.className = 'card-item';
      card.innerHTML = `
        <div>
          <h3>${u.name} (Lv.${lvl}/${u.maxLevel})</h3>
          <p>${u.desc}</p>
        </div>
        <div class="card-cost">${maxed ? 'MAXED OUT' : formatCost(cost)}</div>
      `;
      const btn = document.createElement('button');
      btn.className = 'card-action';
      btn.textContent = maxed ? 'INSTALLED' : 'UPGRADE';
      btn.disabled = maxed || !sim.canAfford(cost);
      btn.onclick = () => {
        if (sim.buyUpgrade(u.id)) renderConsoleContent();
      };
      card.appendChild(btn);
      body.appendChild(card);
    }
  } else if (activeTab === 'crafting') {
    for (const r of RECIPES) {
      const card = document.createElement('div');
      card.className = 'card-item';
      card.innerHTML = `
        <div>
          <h3>${r.name}</h3>
          <p>${r.desc}</p>
        </div>
        <div class="card-cost">${formatCost(r.cost)}</div>
      `;
      const btn = document.createElement('button');
      btn.className = 'card-action';
      btn.textContent = 'FABRICATE';
      btn.disabled = !sim.canAfford(r.cost);
      btn.onclick = () => {
        if (sim.craftRecipe(r.id)) renderConsoleContent();
      };
      card.appendChild(btn);
      body.appendChild(card);
    }
  } else if (activeTab === 'codex') {
    for (const sys of STAR_SYSTEMS) {
      for (const p of sys.planets) {
        const hasLife = sim.discoveredLife.includes(p.lifeform.id);
        const hasRelic = sim.discoveredRelics.includes(p.relic.id);
        const card = document.createElement('div');
        card.className = 'card-item';
        card.innerHTML = `
          <div>
            <h3>${p.name} (${sys.name})</h3>
            <p><strong>Lifeform:</strong> ${hasLife ? `${p.lifeform.name} — ${p.lifeform.trait}` : 'Unscanned Biosphere'}</p>
            <p style="margin-top:6px"><strong>Relic:</strong> ${hasRelic ? `${p.relic.name} — ${p.relic.lore}` : 'Signal Encrypted'}</p>
          </div>
          <div class="card-cost">${hasRelic ? 'ARCHIVED' : 'REQUIRES ORBITAL SCAN'}</div>
        `;
        body.appendChild(card);
      }
    }
  } else if (activeTab === 'starmap') {
    STAR_SYSTEMS.forEach((sys, idx) => {
      const unlocked = sim.discoveredRelics.length >= sys.unlockRelics;
      const current = sim.systemIndex === idx;
      const card = document.createElement('div');
      card.className = 'card-item';
      card.innerHTML = `
        <div>
          <h3>${sys.name}</h3>
          <p>${sys.planets.length} Charted Worlds • Station: ${sys.station.name}</p>
        </div>
        <div class="card-cost">${unlocked ? 'HYPERLANE OPEN' : `REQUIRES ${sys.unlockRelics} RELICS`}</div>
      `;
      const btn = document.createElement('button');
      btn.className = 'card-action';
      btn.textContent = current ? 'CURRENT SECTOR' : unlocked ? 'ENGAGE WARP' : 'LOCKED';
      btn.disabled = current || !unlocked;
      btn.onclick = () => {
        if (sim.jumpToSystem(idx)) closeConsole();
      };
      card.appendChild(btn);
      body.appendChild(card);
    });
  }
}

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (state === 'PLAYING') {
    if (!joyActive) {
      input.moveX = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
      input.moveY = (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) - (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0);
    }
    if (keys.has('ShiftLeft') || keys.has('ShiftRight')) input.boost = true;
    else if (!joyActive) input.boost = false;

    if (keys.has('Space')) input.scan = true;
    else if (!joyActive) input.scan = false;

    if (keys.has('KeyE')) input.mine = true;
    else if (!joyActive) input.mine = false;

    sim.update(dt, input);
    updateHud();
  }

  renderer.render(sim, now / 1000);
  requestAnimationFrame(loop);
}

function updateHud() {
  const s = sim.ship;
  const sys = sim.getCurrentSystem();
  document.getElementById('bar-hull').style.width = `${(s.hull / s.maxHull) * 100}%`;
  document.getElementById('val-hull').textContent = Math.ceil(s.hull);
  document.getElementById('bar-energy').style.width = `${s.energy}%`;
  document.getElementById('val-energy').textContent = Math.ceil(s.energy);
  document.getElementById('bar-fuel').style.width = `${s.fuel}%`;
  document.getElementById('val-fuel').textContent = Math.ceil(s.fuel);

  document.getElementById('hud-system-name').textContent = sys.name;
  document.getElementById('hud-coords').textContent = `${Math.round(s.x)} : ${Math.round(s.y)}`;

  const q = sim.getQuestStage();
  document.getElementById('quest-title').textContent = q.title;
  document.getElementById('quest-desc').textContent = q.desc;

  const prompt = document.getElementById('context-prompt');
  const nearPlanet = sys.planets.find((p) => Math.hypot(s.x - p.x, s.y - p.y) - p.radius < 140);
  const nearStation = Math.hypot(s.x - sys.station.x, s.y - sys.station.y) < 115;

  if (nearStation) {
    prompt.textContent = `DOCKED AT ${sys.station.name.toUpperCase()} — HULL & FUEL RECHARGING`;
    prompt.classList.remove('hidden');
  } else if (nearPlanet) {
    prompt.textContent = `ORBITING ${nearPlanet.name.toUpperCase()} — HOLD [SPACE] TO SCAN`;
    prompt.classList.remove('hidden');
  } else {
    prompt.classList.add('hidden');
  }
}

requestAnimationFrame(loop);
