// ============================================================================
// MATH HEROES — ARCADE GRAPHICS, 60FPS PARALLAX WORLDS & VISUAL FX ENGINE
// Classic zero-build script (works via file:// and GitHub Pages).
// Exposes window.GraphicsFX
// ============================================================================
(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. BIOME REGISTRY (4 CAR WORLDS + 3 AIRCRAFT WORLDS)
  // --------------------------------------------------------------------------
  const CAR_BIOMES = [
    { id: 'tokyo',     name: 'Neon Tokyo Expressway', icon: '🌃', domain: 'car' },
    { id: 'monaco',    name: 'Sunset Riviera Coast',  icon: '🌅', domain: 'car' },
    { id: 'alpine',    name: 'Alpine Mountain Pass',  icon: '🏔️', domain: 'car' },
    { id: 'saltflats', name: 'Bonneville Salt Flats', icon: '🏜️', domain: 'car' }
  ];

  const AIR_BIOMES = [
    { id: 'sunset',       name: 'Golden Cloud Canyon',    icon: '🌇', domain: 'air' },
    { id: 'stratosphere', name: 'Edge of Space Mach Sky', icon: '🌌', domain: 'air' },
    { id: 'carrier',      name: 'Ocean Dawn Patrol',      icon: '🌊', domain: 'air' }
  ];

  const ALL_BIOMES = CAR_BIOMES.concat(AIR_BIOMES);
  const BIOME_BY_ID = {};
  for (let i = 0; i < ALL_BIOMES.length; i++) {
    BIOME_BY_ID[ALL_BIOMES[i].id] = ALL_BIOMES[i];
  }

  // Track active biome per canvas ('runway' / 'race') plus last picked per domain
  const _activeBiome = { runway: null, race: null };
  const _lastByDomain = { car: CAR_BIOMES[0], air: AIR_BIOMES[0] };

  function hashSeed(seed) {
    const str = String(seed);
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function cloneBiome(b) {
    return { id: b.id, name: b.name, icon: b.icon };
  }

  /**
   * Pick and remember a scenic biome.
   * Flexible signature:
   *   pickBiome(isAir)
   *   pickBiome(isAir, 'runway' | 'race')
   *   pickBiome(isAir, biomeIdOrSeed)
   *   pickBiome(isAir, seed, 'runway' | 'race')
   */
  function pickBiome(isAir, seed, targetCanvas) {
    const domain = isAir ? 'air' : 'car';
    const pool = isAir ? AIR_BIOMES : CAR_BIOMES;
    let slot = targetCanvas === 'runway' || targetCanvas === 'race' ? targetCanvas : null;
    let actualSeed = seed;

    if (seed === 'runway' || seed === 'race') {
      slot = seed;
      actualSeed = undefined;
    }

    let chosen = null;
    if (typeof actualSeed === 'string' && BIOME_BY_ID[actualSeed] && BIOME_BY_ID[actualSeed].domain === domain) {
      chosen = BIOME_BY_ID[actualSeed];
    } else if (actualSeed !== undefined && actualSeed !== null && actualSeed !== '') {
      chosen = pool[hashSeed(actualSeed) % pool.length];
    } else {
      // True random with anti-repeat against last chosen biome in this slot/domain
      const prev = (slot && _activeBiome[slot] && _activeBiome[slot].domain === domain)
        ? _activeBiome[slot]
        : _lastByDomain[domain];
      const candidates = pool.filter(function (b) { return !prev || b.id !== prev.id; });
      const list = candidates.length > 0 ? candidates : pool;
      chosen = list[Math.floor(Math.random() * list.length)];
    }

    _lastByDomain[domain] = chosen;
    if (slot) {
      _activeBiome[slot] = chosen;
      _popups[slot] = [];
    } else {
      _activeBiome.runway = chosen;
      _activeBiome.race = chosen;
      _popups.runway = [];
      _popups.race = [];
    }
    return cloneBiome(chosen);
  }

  function getBiome(kind, isAir) {
    const domain = isAir ? 'air' : 'car';
    const stored = _activeBiome[kind];
    if (stored && stored.domain === domain) return stored;
    if (_lastByDomain[domain]) {
      _activeBiome[kind] = _lastByDomain[domain];
      return _lastByDomain[domain];
    }
    const def = isAir ? AIR_BIOMES[0] : CAR_BIOMES[0];
    _activeBiome[kind] = def;
    return def;
  }

  function setBiome(kind, biomeId) {
    const b = BIOME_BY_ID[biomeId];
    if (!b) return null;
    _lastByDomain[b.domain] = b;
    if (kind === 'runway' || kind === 'race') {
      _activeBiome[kind] = b;
      _popups[kind] = [];
    } else {
      _activeBiome.runway = b;
      _activeBiome.race = b;
      _popups.runway = [];
      _popups.race = [];
    }
    return cloneBiome(b);
  }

  function clearPopups(kind) {
    if (kind === 'runway' || kind === 'race') {
      _popups[kind] = [];
    } else {
      _popups.runway = [];
      _popups.race = [];
    }
  }

  // --------------------------------------------------------------------------
  // 2. DETERMINISTIC PROCEDURAL SCENERY DATA (PRE-BAKED FOR ZERO-JITTER 60FPS)
  // --------------------------------------------------------------------------
  function makePrng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Pre-bake Tokyo skyline buildings with deterministic lit windows
  const TOKYO_BUILDINGS = (function () {
    const rnd = makePrng(202701);
    const list = [];
    let x = 0;
    const palette = ['#00f5d4', '#ffd000', '#ff3b8d', '#38bdf8', '#fef08a'];
    for (let i = 0; i < 24; i++) {
      const w = 24 + Math.floor(rnd() * 34);
      const h = 36 + Math.floor(rnd() * 68);
      const cols = Math.max(2, Math.floor((w - 6) / 6));
      const rows = Math.max(3, Math.floor((h - 10) / 7));
      const wins = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (rnd() > 0.42) {
            wins.push({
              rx: 4 + c * 6,
              ry: 6 + r * 7,
              col: palette[Math.floor(rnd() * palette.length)]
            });
          }
        }
      }
      const hasSpire = rnd() > 0.65;
      const neonRoof = rnd() > 0.55 ? palette[Math.floor(rnd() * 3)] : null;
      list.push({ x: x, w: w, h: h, wins: wins, hasSpire: hasSpire, neonRoof: neonRoof });
      x += w + 4 + Math.floor(rnd() * 10);
    }
    return { items: list, span: x };
  })();

  // Pre-bake stars for Tokyo / Alpine / Stratosphere
  const STAR_FIELD = (function () {
    const rnd = makePrng(99173);
    const stars = [];
    for (let i = 0; i < 72; i++) {
      stars.push({
        u: rnd(),
        v: rnd(),
        r: 0.6 + rnd() * 1.6,
        phase: rnd() * Math.PI * 2,
        speed: 1.5 + rnd() * 3.5,
        tint: rnd() > 0.78 ? '#7dd3fc' : (rnd() > 0.85 ? '#fde68a' : '#ffffff')
      });
    }
    return stars;
  })();

  // Pre-bake volumetric multi-puff clouds for Sunset Cloud Canyon
  const CLOUD_PUFFS = (function () {
    const rnd = makePrng(77412);
    const layers = [[], [], []];
    for (let L = 0; L < 3; L++) {
      const count = L === 0 ? 7 : L === 1 ? 6 : 5;
      for (let i = 0; i < count; i++) {
        const puffs = [];
        const baseR = L === 0 ? 18 : L === 1 ? 24 : 30;
        const numPuffs = 4 + Math.floor(rnd() * 3);
        for (let p = 0; p < numPuffs; p++) {
          puffs.push({
            dx: (p - (numPuffs - 1) / 2) * (baseR * 0.95) + (rnd() - 0.5) * 6,
            dy: (rnd() - 0.5) * (baseR * 0.45) - (p === Math.floor(numPuffs / 2) ? baseR * 0.25 : 0),
            r: baseR * (0.65 + rnd() * 0.55)
          });
        }
        layers[L].push({
          x: i * (980 / count) + rnd() * 40,
          y: L === 0 ? 34 + rnd() * 44 : L === 1 ? 74 + rnd() * 68 : 138 + rnd() * 58,
          puffs: puffs
        });
      }
    }
    return layers;
  })();

  // Pre-bake Alpine pine silhouettes
  const ALPINE_TREES = (function () {
    const rnd = makePrng(44519);
    const trees = [];
    for (let i = 0; i < 30; i++) {
      trees.push({
        x: i * 32 + rnd() * 14,
        h: 16 + rnd() * 20,
        w: 10 + rnd() * 8
      });
    }
    return { items: trees, span: 960 };
  })();

  // Pre-bake Riviera palms
  const MONACO_PALMS = (function () {
    const rnd = makePrng(31088);
    const palms = [];
    for (let i = 0; i < 12; i++) {
      palms.push({
        x: i * 95 + rnd() * 30,
        h: 28 + rnd() * 18,
        lean: (rnd() - 0.35) * 14
      });
    }
    return { items: palms, span: 1140 };
  })();

  // --------------------------------------------------------------------------
  // 3. CANVAS HELPERS
  // --------------------------------------------------------------------------
  function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    if (typeof ctx.roundRect === 'function') {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, radius);
      return;
    }
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function wrapMod(val, span) {
    return ((val % span) + span) % span;
  }

  function nowMs() {
    return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  }

  // --------------------------------------------------------------------------
  // 4. FLOATING ARCADE CANVAS CALLOUTS (popText)
  // --------------------------------------------------------------------------
  const _popups = { runway: [], race: [] };

  /**
   * Spawn a bouncy neon arcade callout on 'runway' or 'race' canvas.
   * Supports popText(kind, x, y, text, color) or popText(kind, text, color).
   */
  function popText(kind, x, y, text, color) {
    const slot = kind === 'runway' ? 'runway' : 'race';
    let px = x;
    let py = y;
    let txt = text;
    let col = color;

    if (typeof x === 'string') {
      txt = x;
      col = y || '#ffd000';
      px = slot === 'runway' ? 235 : 270;
      py = slot === 'runway' ? 84 : 88;
    }
    if (!txt) return;

    const list = _popups[slot];
    const t = nowMs();

    // Anti-overlap vertical stagger if another popup was just spawned nearby
    for (let i = list.length - 1; i >= 0; i--) {
      const other = list[i];
      if (t - other.born < 420 && Math.abs(other.x - px) < 90 && Math.abs(other.y - py) < 28) {
        py = Math.max(30, py - 28);
      }
    }

    list.push({
      x: px,
      y: py,
      text: String(txt),
      color: col || '#ffd000',
      born: t,
      dur: 1150
    });
    if (list.length > 16) list.shift();
  }

  function drawPopups(ctx, W, H, slot, t) {
    const list = _popups[slot];
    if (!list || list.length === 0) return;

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      const age = (t - p.born) / p.dur;
      if (age >= 1) {
        list.splice(i, 1);
        continue;
      }

      // Elastic pop-in scale bounce
      let scale = 1;
      if (age < 0.14) {
        const k = age / 0.14;
        scale = 0.35 + 0.95 * (1 - Math.pow(1 - k, 3));
      } else if (age < 0.28) {
        const k = (age - 0.14) / 0.14;
        scale = 1.3 - 0.3 * k;
      } else {
        scale = 1.0 + (age - 0.28) * 0.08;
      }

      const alpha = age < 0.72 ? 1 : Math.max(0, 1 - (age - 0.72) / 0.28);
      const lift = age * 46;
      const cx = Math.max(92, Math.min(W - 92, p.x));
      const cy = Math.max(28, Math.min(H - 30, p.y - lift));

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      ctx.font = '900 18px "Segoe UI", system-ui, sans-serif';

      // Glow + crisp dark arcade outline
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(4, 9, 24, 0.92)';
      ctx.lineJoin = 'round';
      ctx.strokeText(p.text, 0, 0);

      ctx.fillStyle = p.color;
      ctx.fillText(p.text, 0, 0);

      // Subtle top white specular highlight
      ctx.shadowBlur = 0;
      ctx.globalAlpha = alpha * 0.35;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(p.text, 0, -1);
      ctx.restore();
    }
    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // 5. MULTI-BIOME PARALLAX SCENERY RENDERERS
  // --------------------------------------------------------------------------
  function drawStars(ctx, W, maxH, t, alphaMul) {
    for (let i = 0; i < STAR_FIELD.length; i++) {
      const s = STAR_FIELD[i];
      const tw = 0.45 + 0.55 * Math.sin(t * 0.0025 * s.speed + s.phase);
      ctx.fillStyle = s.tint;
      ctx.globalAlpha = tw * alphaMul;
      ctx.beginPath();
      ctx.arc(s.u * W, s.v * maxH, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawBiomeTokyo(ctx, W, H, dist, t, horizonY, isRace) {
    // 1. Cyberpunk night sky
    const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
    sky.addColorStop(0, '#040615');
    sky.addColorStop(0.55, '#12103a');
    sky.addColorStop(0.88, '#2d124d');
    sky.addColorStop(1, '#581c5f');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, horizonY + 2);

    drawStars(ctx, W, horizonY * 0.65, t, 0.72);

    // Neon horizon haze
    const haze = ctx.createRadialGradient(W * 0.68, horizonY, 10, W * 0.68, horizonY, W * 0.55);
    haze.addColorStop(0, 'rgba(255, 59, 141, 0.34)');
    haze.addColorStop(0.45, 'rgba(0, 245, 212, 0.14)');
    haze.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, W, horizonY);

    // 2. Far cyberpunk skyline + Tokyo Tower
    const span = TOKYO_BUILDINGS.span;
    const farOff = wrapMod(dist * 0.16, span);
    for (let rep = -1; rep <= 1; rep++) {
      const base = rep * span - farOff;
      if (base > W + 40 || base + span < -40) continue;
      for (let i = 0; i < TOKYO_BUILDINGS.items.length; i++) {
        const b = TOKYO_BUILDINGS.items[i];
        const bx = base + b.x;
        if (bx + b.w < -10 || bx > W + 10) continue;
        const by = horizonY - b.h;
        ctx.fillStyle = '#0b1029';
        ctx.fillRect(bx, by, b.w, b.h);
        if (b.neonRoof) {
          ctx.fillStyle = b.neonRoof;
          ctx.fillRect(bx, by, b.w, 2);
        }
        if (b.hasSpire) {
          ctx.fillStyle = '#1e294f';
          ctx.fillRect(bx + b.w * 0.5 - 1, by - 14, 2, 14);
          ctx.fillStyle = '#ff3b5c';
          ctx.beginPath();
          ctx.arc(bx + b.w * 0.5, by - 14, 2, 0, Math.PI * 2);
          ctx.fill();
        }
        for (let w = 0; w < b.wins.length; w++) {
          const win = b.wins[w];
          ctx.fillStyle = win.col;
          ctx.globalAlpha = 0.72;
          ctx.fillRect(bx + win.rx, by + win.ry, 3, 4);
        }
        ctx.globalAlpha = 1;
      }
    }

    // 3. Midground suspension bridge arches
    const bridgeSpan = 340;
    const bridgeOff = wrapMod(dist * 0.36, bridgeSpan);
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 245, 212, 0.38)';
    ctx.lineWidth = 2.2;
    for (let x = -bridgeOff - bridgeSpan; x < W + bridgeSpan; x += bridgeSpan) {
      // Main suspension cable arch
      ctx.beginPath();
      ctx.moveTo(x, horizonY - 42);
      ctx.quadraticCurveTo(x + bridgeSpan * 0.5, horizonY + 12, x + bridgeSpan, horizonY - 42);
      ctx.stroke();
      // Tower pylon
      ctx.fillStyle = '#182449';
      ctx.fillRect(x - 4, horizonY - 54, 8, 54);
      ctx.fillStyle = '#00f5d4';
      ctx.fillRect(x - 5, horizonY - 44, 10, 2.5);
      // Vertical suspender wires
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.18)';
      ctx.lineWidth = 1;
      for (let k = 1; k < 8; k++) {
        const sx = x + (bridgeSpan / 8) * k;
        const u = k / 8;
        const cy = (1 - u) * (1 - u) * (horizonY - 42) + 2 * (1 - u) * u * (horizonY + 12) + u * u * (horizonY - 42);
        ctx.beginPath();
        ctx.moveTo(sx, cy);
        ctx.lineTo(sx, horizonY);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(0, 245, 212, 0.38)';
      ctx.lineWidth = 2.2;
    }
    ctx.restore();

    // 4. Reflective wet highway surface
    const road = ctx.createLinearGradient(0, horizonY, 0, H);
    road.addColorStop(0, '#131830');
    road.addColorStop(0.35, '#19223c');
    road.addColorStop(1, '#090d1b');
    ctx.fillStyle = road;
    ctx.fillRect(0, horizonY, W, H - horizonY);

    // Neon wet-puddle reflections along highway
    const puddleSpan = 210;
    const puddleOff = wrapMod(dist * 0.85, puddleSpan);
    for (let x = -puddleOff; x < W + 120; x += puddleSpan) {
      const pg = ctx.createLinearGradient(x, horizonY + 4, x + 78, horizonY + 4);
      pg.addColorStop(0, 'rgba(0,245,212,0)');
      pg.addColorStop(0.5, 'rgba(0,245,212,0.16)');
      pg.addColorStop(1, 'rgba(0,245,212,0)');
      ctx.fillStyle = pg;
      ctx.fillRect(x, horizonY + 10, 78, 5);

      const mg = ctx.createLinearGradient(x + 60, horizonY + 26, x + 150, horizonY + 26);
      mg.addColorStop(0, 'rgba(255,59,141,0)');
      mg.addColorStop(0.5, 'rgba(255,59,141,0.15)');
      mg.addColorStop(1, 'rgba(255,59,141,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(x + 60, horizonY + 30, 90, 6);
    }

    // Glowing neon expressway barrier line
    ctx.fillStyle = '#00f5d4';
    ctx.fillRect(0, horizonY, W, 2.5);
    ctx.fillStyle = 'rgba(255, 59, 141, 0.55)';
    ctx.fillRect(0, horizonY + 3, W, 1.5);

    // Near overpass sodium/cyan streetlamps whooshing past
    const lampSpan = 160;
    const lampOff = wrapMod(dist * 1.15, lampSpan);
    for (let x = -lampOff; x < W + lampSpan; x += lampSpan) {
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, horizonY + 1);
      ctx.lineTo(x + 6, horizonY - 34);
      ctx.lineTo(x + 22, horizonY - 36);
      ctx.stroke();

      const isCyan = (Math.floor((x + lampOff) / lampSpan) % 2) === 0;
      const lCol = isCyan ? 'rgba(0,245,212,' : 'rgba(255,190,60,';
      // Lamp head + volumetric glow
      const lg = ctx.createRadialGradient(x + 21, horizonY - 35, 1, x + 21, horizonY - 35, 22);
      lg.addColorStop(0, lCol + '0.95)');
      lg.addColorStop(0.4, lCol + '0.28)');
      lg.addColorStop(1, lCol + '0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(x + 21, horizonY - 35, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    drawRoadLanes(ctx, W, H, dist, horizonY, isRace, '#ffd000', 'rgba(0,245,212,0.45)');
  }

  function drawBiomeMonaco(ctx, W, H, dist, t, horizonY, isRace) {
    // 1. Golden Sunset Riviera sky
    const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
    sky.addColorStop(0, '#1e1b4b');
    sky.addColorStop(0.38, '#7c2d5e');
    sky.addColorStop(0.75, '#ea580c');
    sky.addColorStop(1, '#fde047');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, horizonY + 2);

    // Radiant setting sun + soft glow
    const sunX = W * 0.72;
    const sunY = horizonY - 22;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 95);
    sunGlow.addColorStop(0, 'rgba(255, 251, 210, 0.95)');
    sunGlow.addColorStop(0.32, 'rgba(253, 186, 116, 0.52)');
    sunGlow.addColorStop(1, 'rgba(234, 88, 12, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 95, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff7d6';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 22, 0, Math.PI * 2);
    ctx.fill();

    // 2. Distant coastal cliffs (far parallax)
    const cliffOff = wrapMod(dist * 0.14, W);
    ctx.fillStyle = '#3b1d4a';
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    for (let x = -40; x <= W + 60; x += 40) {
      const wx = x + cliffOff;
      const h = 24 + Math.sin(wx * 0.008) * 14 + Math.cos(wx * 0.021) * 8;
      ctx.lineTo(x, horizonY - 16 - h);
    }
    ctx.lineTo(W + 60, horizonY);
    ctx.closePath();
    ctx.fill();

    // 3. Mediterranean ocean strip with golden sun shimmer
    const seaTop = horizonY - 20;
    const sea = ctx.createLinearGradient(0, seaTop, 0, horizonY);
    sea.addColorStop(0, '#0c4a6e');
    sea.addColorStop(1, '#082f49');
    ctx.fillStyle = sea;
    ctx.fillRect(0, seaTop, W, 22);

    // Sun reflection sparkles on ocean
    for (let i = 0; i < 10; i++) {
      const sy = seaTop + 3 + i * 1.8;
      const sw = Math.max(8, 54 - i * 3 + Math.sin(t * 0.006 + i * 1.7) * 10);
      const sx = sunX - sw * 0.5 + Math.sin(t * 0.004 + i) * 5;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(254, 240, 138, 0.75)' : 'rgba(251, 146, 60, 0.55)';
      ctx.fillRect(sx, sy, sw, 1.8);
    }

    // 4. Palm tree silhouettes rushing past
    const pSpan = MONACO_PALMS.span;
    const pOff = wrapMod(dist * 0.65, pSpan);
    for (let rep = -1; rep <= 1; rep++) {
      const base = rep * pSpan - pOff;
      if (base > W + 40 || base + pSpan < -40) continue;
      for (let i = 0; i < MONACO_PALMS.items.length; i++) {
        const pm = MONACO_PALMS.items[i];
        const px = base + pm.x;
        if (px < -35 || px > W + 35) continue;
        const topX = px + pm.lean;
        const topY = horizonY - pm.h;
        ctx.strokeStyle = '#1e102b';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(px, horizonY);
        ctx.quadraticCurveTo(px + pm.lean * 0.4, horizonY - pm.h * 0.55, topX, topY);
        ctx.stroke();

        // Palm fronds
        ctx.lineWidth = 2;
        const angles = [-2.5, -1.9, -1.1, -0.4, 0.3, 0.9];
        for (let a = 0; a < angles.length; a++) {
          const ang = angles[a];
          ctx.beginPath();
          ctx.moveTo(topX, topY);
          ctx.quadraticCurveTo(
            topX + Math.cos(ang) * 10,
            topY + Math.sin(ang) * 8 - 3,
            topX + Math.cos(ang) * 17,
            topY + Math.sin(ang) * 11 + 4
          );
          ctx.stroke();
        }
      }
    }

    // 5. Monaco Grand Prix sunlit asphalt + crisp red/white F1 curbs
    const road = ctx.createLinearGradient(0, horizonY, 0, H);
    road.addColorStop(0, '#334155');
    road.addColorStop(0.25, '#1e293b');
    road.addColorStop(1, '#0f172a');
    ctx.fillStyle = road;
    ctx.fillRect(0, horizonY, W, H - horizonY);

    // Crisp red & white F1 curbs along upper road shoulder
    const curbStep = 28;
    const curbOff = wrapMod(dist * 1.1, curbStep * 2);
    for (let x = -curbOff - curbStep; x < W + curbStep; x += curbStep) {
      const idx = Math.floor((x + curbOff) / curbStep);
      ctx.fillStyle = (idx % 2 === 0) ? '#ff2a4b' : '#f8fafc';
      ctx.fillRect(x, horizonY - 1, curbStep + 1, 6);
    }

    drawRoadLanes(ctx, W, H, dist, horizonY, isRace, '#f8fafc', 'rgba(255, 208, 0, 0.5)');
  }

  function drawBiomeAlpine(ctx, W, H, dist, t, horizonY, isRace) {
    // 1. Twilight alpenglow sky
    const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
    sky.addColorStop(0, '#091433');
    sky.addColorStop(0.48, '#283673');
    sky.addColorStop(0.82, '#8b4d7c');
    sky.addColorStop(1, '#f9a88c');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, horizonY + 2);

    drawStars(ctx, W, horizonY * 0.55, t, 0.55);

    // 2. Far snow-capped Alpine peaks (slow parallax)
    drawMountainRange(ctx, W, horizonY, dist * 0.12, 62, 175, '#3b4371', '#f8d7da', 0.36);

    // 3. Mid steeper Alpine peaks
    drawMountainRange(ctx, W, horizonY, dist * 0.28 + 90, 46, 125, '#1e294c', '#e2e8f0', 0.32);

    // 4. Rolling evergreen pine silhouettes rushing past
    const tSpan = ALPINE_TREES.span;
    const tOff = wrapMod(dist * 0.62, tSpan);
    ctx.fillStyle = '#0d222e';
    for (let rep = -1; rep <= 1; rep++) {
      const base = rep * tSpan - tOff;
      if (base > W + 30 || base + tSpan < -30) continue;
      for (let i = 0; i < ALPINE_TREES.items.length; i++) {
        const tr = ALPINE_TREES.items[i];
        const tx = base + tr.x;
        if (tx < -25 || tx > W + 25) continue;
        ctx.beginPath();
        ctx.moveTo(tx, horizonY - tr.h);
        ctx.lineTo(tx - tr.w * 0.65, horizonY + 2);
        ctx.lineTo(tx + tr.w * 0.65, horizonY + 2);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 5. Crisp Alpine tarmac + mountain safety barrier
    const road = ctx.createLinearGradient(0, horizonY, 0, H);
    road.addColorStop(0, '#27364f');
    road.addColorStop(0.35, '#182438');
    road.addColorStop(1, '#0b1322');
    ctx.fillStyle = road;
    ctx.fillRect(0, horizonY, W, H - horizonY);

    // Snow/steel alpine rail + reflective posts
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, horizonY - 2, W, 3);
    const postSpan = 95;
    const postOff = wrapMod(dist * 1.05, postSpan);
    for (let x = -postOff; x < W + postSpan; x += postSpan) {
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(x, horizonY - 7, 4, 8);
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(x, horizonY - 6, 4, 2.5);
    }

    drawRoadLanes(ctx, W, H, dist, horizonY, isRace, '#fde047', 'rgba(226, 232, 240, 0.5)');
  }

  function drawMountainRange(ctx, W, baseY, offset, maxH, period, bodyCol, snowCol, snowRatio) {
    const startIdx = Math.floor(offset / period) - 1;
    const count = Math.ceil(W / period) + 3;
    for (let i = startIdx; i < startIdx + count; i++) {
      const px = i * period - offset;
      const seedH = 0.55 + 0.45 * Math.abs(Math.sin(i * 1.91 + 0.7));
      const h = maxH * seedH;
      const peakX = px + period * (0.42 + 0.16 * Math.sin(i * 2.7));
      const peakY = baseY - h;

      ctx.fillStyle = bodyCol;
      ctx.beginPath();
      ctx.moveTo(px - period * 0.18, baseY);
      ctx.lineTo(peakX, peakY);
      ctx.lineTo(px + period * 1.18, baseY);
      ctx.closePath();
      ctx.fill();

      // Snow cap
      const capY = peakY + h * snowRatio;
      const capSpanL = (peakX - (px - period * 0.18)) * snowRatio;
      const capSpanR = ((px + period * 1.18) - peakX) * snowRatio;
      ctx.fillStyle = snowCol;
      ctx.beginPath();
      ctx.moveTo(peakX, peakY);
      ctx.lineTo(peakX - capSpanL, capY);
      ctx.lineTo(peakX - capSpanL * 0.25, capY - 4);
      ctx.lineTo(peakX + capSpanR * 0.2, capY + 2);
      ctx.lineTo(peakX + capSpanR, capY);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawBiomeSaltflats(ctx, W, H, dist, t, horizonY, isRace) {
    // 1. Blazing golden-cyan Bonneville desert sky
    const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
    sky.addColorStop(0, '#0284c7');
    sky.addColorStop(0.42, '#06b6d4');
    sky.addColorStop(0.8, '#fde68a');
    sky.addColorStop(1, '#fff7ed');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, horizonY + 2);

    // Blazing high sun flare
    const sunX = W * 0.78;
    const sunY = horizonY * 0.34;
    const flare = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 76);
    flare.addColorStop(0, 'rgba(255,255,255,0.98)');
    flare.addColorStop(0.25, 'rgba(254,240,138,0.65)');
    flare.addColorStop(1, 'rgba(254,240,138,0)');
    ctx.fillStyle = flare;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 76, 0, Math.PI * 2);
    ctx.fill();

    // 2. Distant red-ochre desert mesas (far parallax)
    const mesaSpan = 280;
    const mesaOff = wrapMod(dist * 0.14, mesaSpan);
    ctx.fillStyle = '#c27858';
    for (let x = -mesaOff - mesaSpan; x < W + mesaSpan; x += mesaSpan) {
      ctx.beginPath();
      ctx.moveTo(x, horizonY);
      ctx.lineTo(x + 24, horizonY - 22);
      ctx.lineTo(x + 92, horizonY - 22);
      ctx.lineTo(x + 114, horizonY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#a85f46';
      ctx.beginPath();
      ctx.moveTo(x + 150, horizonY);
      ctx.lineTo(x + 168, horizonY - 15);
      ctx.lineTo(x + 215, horizonY - 15);
      ctx.lineTo(x + 236, horizonY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#c27858';
    }

    // 3. Bright shimmering salt flats + high-speed dark timing lane
    const salt = ctx.createLinearGradient(0, horizonY, 0, H);
    salt.addColorStop(0, '#e0f2fe');
    salt.addColorStop(0.25, '#bae6fd');
    salt.addColorStop(0.27, '#1e293b');
    salt.addColorStop(1, '#0f172a');
    ctx.fillStyle = salt;
    ctx.fillRect(0, horizonY, W, H - horizonY);

    // Shimmering salt crust highlights
    const shimmerOff = wrapMod(dist * 0.9, 120);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let x = -shimmerOff; x < W + 120; x += 60) {
      const sy = horizonY + 4 + ((x * 7) % 14);
      ctx.fillRect(x, sy, 26, 2);
    }

    // Speed-record mile-marker poles whipping past!
    const poleSpan = 135;
    const poleOff = wrapMod(dist * 1.25, poleSpan);
    for (let x = -poleOff; x < W + poleSpan; x += poleSpan) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x, horizonY - 18, 4, 24);
      ctx.fillStyle = '#ff3b5c';
      ctx.fillRect(x, horizonY - 18, 4, 7);
      ctx.fillRect(x, horizonY - 5, 4, 5);
      // Small timing flag pennant
      ctx.beginPath();
      ctx.moveTo(x + 4, horizonY - 18);
      ctx.lineTo(x + 15, horizonY - 14);
      ctx.lineTo(x + 4, horizonY - 10);
      ctx.closePath();
      ctx.fill();
    }

    drawRoadLanes(ctx, W, H, dist, horizonY + 18, isRace, '#ff6b35', 'rgba(0, 245, 212, 0.7)');
  }

  function drawRoadLanes(ctx, W, H, dist, roadTop, isRace, dashCol, accentCol) {
    // Rushing speed-perspective road dashes
    const dashSpan = 88;
    const dashOff = wrapMod(dist * 1.2, dashSpan);
    ctx.fillStyle = dashCol;
    const laneY = isRace ? roadTop + (H - roadTop) * 0.45 : roadTop + (H - roadTop) * 0.48;
    for (let x = -dashOff; x < W + dashSpan; x += dashSpan) {
      ctx.fillRect(x, laneY, 44, 5);
    }

    // Lower fast foreground edge ticks for heightened 60fps speed sensation
    const edgeSpan = 64;
    const edgeOff = wrapMod(dist * 1.55, edgeSpan);
    ctx.fillStyle = accentCol;
    const edgeY = H - (isRace ? 26 : 10);
    for (let x = -edgeOff; x < W + edgeSpan; x += edgeSpan) {
      ctx.fillRect(x, edgeY, 26, 3);
    }
  }

  function drawBiomeSunsetAir(ctx, W, H, dist, t) {
    // 1. Golden Cloud Canyon sky
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#172554');
    sky.addColorStop(0.35, '#7c2d62');
    sky.addColorStop(0.72, '#f97316');
    sky.addColorStop(1, '#fde047');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Radiant sunset sun + volumetric sunbeams
    const sunX = W * 0.78;
    const sunY = H * 0.72;
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const ang = -Math.PI + 0.35 + i * 0.38 + Math.sin(t * 0.0005 + i) * 0.04;
      const gRay = ctx.createLinearGradient(sunX, sunY, sunX + Math.cos(ang) * 420, sunY + Math.sin(ang) * 420);
      gRay.addColorStop(0, 'rgba(255, 245, 190, 0.22)');
      gRay.addColorStop(1, 'rgba(255, 245, 190, 0)');
      ctx.fillStyle = gRay;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(sunX + Math.cos(ang - 0.07) * 420, sunY + Math.sin(ang - 0.07) * 420);
      ctx.lineTo(sunX + Math.cos(ang + 0.07) * 420, sunY + Math.sin(ang + 0.07) * 420);
      ctx.closePath();
      ctx.fill();
    }
    const sunG = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 105);
    sunG.addColorStop(0, 'rgba(255, 255, 230, 0.95)');
    sunG.addColorStop(0.35, 'rgba(253, 224, 71, 0.45)');
    sunG.addColorStop(1, 'rgba(249, 115, 22, 0)');
    ctx.fillStyle = sunG;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 105, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Distant mountain ridge silhouette far below
    drawMountainRange(ctx, W, H, dist * 0.08, 42, 180, 'rgba(49, 20, 62, 0.65)', 'rgba(251, 146, 60, 0.35)', 0.22);

    // 3 parallax layers of volumetric multi-puff clouds
    const speeds = [0.22, 0.52, 1.05];
    const topCols = ['rgba(255, 237, 213, 0.42)', 'rgba(255, 247, 237, 0.62)', 'rgba(255, 255, 255, 0.34)'];
    const botCols = ['rgba(124, 45, 98, 0.28)', 'rgba(154, 52, 92, 0.32)', 'rgba(251, 146, 60, 0.22)'];
    const span = 980;

    for (let L = 0; L < 3; L++) {
      const off = wrapMod(dist * speeds[L], span);
      const list = CLOUD_PUFFS[L];
      for (let rep = -1; rep <= 1; rep++) {
        const base = rep * span - off;
        if (base > W + 120 || base + span < -120) continue;
        for (let i = 0; i < list.length; i++) {
          const cl = list[i];
          const cx = base + cl.x;
          if (cx < -110 || cx > W + 110) continue;
          const cy = cl.y * (H / 220);

          // Warm plum underside (single unified path so puffs blend cleanly without overlap seams)
          ctx.fillStyle = botCols[L];
          ctx.beginPath();
          for (let p = 0; p < cl.puffs.length; p++) {
            const pf = cl.puffs[p];
            const px = cx + pf.dx;
            const py = cy + pf.dy + 5;
            const pr = pf.r * 0.95;
            ctx.moveTo(px + pr, py);
            ctx.arc(px, py, pr, 0, Math.PI * 2);
          }
          ctx.fill();

          // Bright golden-lit cloud top (single unified path for silky volumetric clouds)
          ctx.fillStyle = topCols[L];
          ctx.beginPath();
          for (let p = 0; p < cl.puffs.length; p++) {
            const pf = cl.puffs[p];
            const px = cx + pf.dx;
            const py = cy + pf.dy;
            ctx.moveTo(px + pf.r, py);
            ctx.arc(px, py, pf.r, 0, Math.PI * 2);
          }
          ctx.fill();
        }
      }
    }
  }

  function drawBiomeStratosphere(ctx, W, H, dist, t) {
    // 1. Deep space-to-indigo stratosphere sky
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#02040d');
    sky.addColorStop(0.45, '#071130');
    sky.addColorStop(0.82, '#0c2c63');
    sky.addColorStop(1, '#084c7d');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Subtle cosmic nebula glow
    const neb = ctx.createRadialGradient(W * 0.25, H * 0.22, 10, W * 0.25, H * 0.22, 190);
    neb.addColorStop(0, 'rgba(168, 85, 247, 0.16)');
    neb.addColorStop(0.5, 'rgba(56, 189, 248, 0.08)');
    neb.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, W, H);

    // Slowly drifting twinkling stars
    const starShift = wrapMod(dist * 0.04, W);
    for (let i = 0; i < STAR_FIELD.length; i++) {
      const s = STAR_FIELD[i];
      const sx = wrapMod(s.u * W - starShift, W);
      const sy = s.v * H * 0.72;
      const tw = 0.4 + 0.6 * Math.sin(t * 0.003 * s.speed + s.phase);
      ctx.fillStyle = s.tint;
      ctx.globalAlpha = tw;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 2. Curved glowing Earth atmosphere limb below!
    const earthR = W * 2.1;
    const earthCx = W * 0.5;
    const earthCy = H + earthR - 46;

    // Outer cyan atmospheric halo
    ctx.save();
    ctx.beginPath();
    ctx.arc(earthCx, earthCy, earthR + 12, Math.PI * 1.15, Math.PI * 1.85);
    ctx.strokeStyle = 'rgba(0, 245, 212, 0.28)';
    ctx.lineWidth = 22;
    ctx.stroke();

    // Bright cyan-sky limb arc
    ctx.beginPath();
    ctx.arc(earthCx, earthCy, earthR + 2, Math.PI * 1.15, Math.PI * 1.85);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Earth surface dome
    const earthFill = ctx.createLinearGradient(0, H - 50, 0, H);
    earthFill.addColorStop(0, '#0ea5e9');
    earthFill.addColorStop(0.35, '#0c356a');
    earthFill.addColorStop(1, '#061534');
    ctx.fillStyle = earthFill;
    ctx.beginPath();
    ctx.arc(earthCx, earthCy, earthR, Math.PI * 1.15, Math.PI * 1.85);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Drifting orbital cloud wisps over Earth curvature
    const cOff = wrapMod(dist * 0.22, 320);
    ctx.fillStyle = 'rgba(224, 242, 254, 0.28)';
    for (let x = -cOff; x < W + 160; x += 160) {
      ctx.beginPath();
      ctx.ellipse(x + 40, H - 22, 46, 5, -0.05, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // High-altitude Mach ice-crystal speed streaks
    const sOff = wrapMod(dist * 1.35, 260);
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.22)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 8; i++) {
      const sx = wrapMod(i * 117 - sOff * (1 + (i % 3) * 0.25), W + 90) - 45;
      const sy = 22 + i * 20;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + 38, sy);
      ctx.stroke();
    }
  }

  function drawBiomeCarrier(ctx, W, H, dist, t) {
    const seaY = Math.round(H * 0.68);
    // 1. Ocean Dawn Patrol sky
    const sky = ctx.createLinearGradient(0, 0, 0, seaY);
    sky.addColorStop(0, '#0c234b');
    sky.addColorStop(0.45, '#1d5b96');
    sky.addColorStop(0.82, '#fb923c');
    sky.addColorStop(1, '#fef08a');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, seaY + 2);

    // Rising sun disc on ocean horizon
    const sunX = W * 0.74;
    const sunGlow = ctx.createRadialGradient(sunX, seaY - 4, 6, sunX, seaY - 4, 88);
    sunGlow.addColorStop(0, 'rgba(255, 255, 224, 0.96)');
    sunGlow.addColorStop(0.35, 'rgba(253, 186, 116, 0.48)');
    sunGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, seaY - 4, 88, 0, Math.PI * 2);
    ctx.fill();

    // High cirrus streaks sweeping across upper sky
    const cirOff = wrapMod(dist * 0.24, 420);
    ctx.strokeStyle = 'rgba(255, 247, 237, 0.34)';
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const cx = wrapMod(i * 145 - cirOff, W + 200) - 100;
      const cy = 24 + (i % 3) * 24;
      ctx.lineWidth = 2.5 + (i % 2);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo(cx + 45, cy - 6, cx + 96, cy - 2);
      ctx.stroke();
    }

    // Distant aircraft carrier silhouette cruising on horizon
    const shipX = wrapMod(W * 0.62 - dist * 0.08, W + 220) - 110;
    ctx.fillStyle = '#0f2238';
    ctx.beginPath();
    ctx.moveTo(shipX, seaY);
    ctx.lineTo(shipX + 6, seaY - 7);
    ctx.lineTo(shipX + 74, seaY - 7);
    ctx.lineTo(shipX + 80, seaY);
    ctx.closePath();
    ctx.fill();
    // Carrier island tower
    ctx.fillRect(shipX + 52, seaY - 17, 11, 10);
    ctx.fillRect(shipX + 56, seaY - 22, 2, 5);

    // 2. Shimmering ocean below
    const ocean = ctx.createLinearGradient(0, seaY, 0, H);
    ocean.addColorStop(0, '#0369a1');
    ocean.addColorStop(0.45, '#075985');
    ocean.addColorStop(1, '#082f49');
    ctx.fillStyle = ocean;
    ctx.fillRect(0, seaY, W, H - seaY);

    // Golden sun path across waves
    for (let r = 0; r < 8; r++) {
      const wy = seaY + 4 + r * ((H - seaY - 8) / 8);
      const ww = 66 - r * 3 + Math.sin(t * 0.005 + r * 1.4) * 12;
      ctx.fillStyle = 'rgba(254, 240, 138, 0.45)';
      ctx.fillRect(sunX - ww * 0.5, wy, ww, 2);
    }

    // Moving ocean wave highlights & whitecap sparkles
    const wOff = wrapMod(dist * 0.9, 140);
    ctx.fillStyle = 'rgba(186, 230, 253, 0.36)';
    for (let row = 0; row < 4; row++) {
      const ry = seaY + 10 + row * 14;
      const rowOff = wrapMod(wOff * (1 + row * 0.25) + row * 37, 140);
      for (let x = -rowOff; x < W + 140; x += 70) {
        ctx.fillRect(x, ry, 22 + row * 6, 2);
      }
    }
  }

  function drawBiomeBackdrop(ctx, W, H, biome, dist, t, isRace) {
    const horizonY = Math.round(H * (isRace ? 0.44 : 0.54));
    switch (biome.id) {
      case 'tokyo':        drawBiomeTokyo(ctx, W, H, dist, t, horizonY, isRace); break;
      case 'monaco':       drawBiomeMonaco(ctx, W, H, dist, t, horizonY, isRace); break;
      case 'alpine':       drawBiomeAlpine(ctx, W, H, dist, t, horizonY, isRace); break;
      case 'saltflats':    drawBiomeSaltflats(ctx, W, H, dist, t, horizonY, isRace); break;
      case 'sunset':       drawBiomeSunsetAir(ctx, W, H, dist, t); break;
      case 'stratosphere': drawBiomeStratosphere(ctx, W, H, dist, t); break;
      case 'carrier':      drawBiomeCarrier(ctx, W, H, dist, t); break;
      default:
        if (biome.domain === 'air') drawBiomeSunsetAir(ctx, W, H, dist, t);
        else drawBiomeTokyo(ctx, W, H, dist, t, horizonY, isRace);
    }
    return horizonY;
  }

  // --------------------------------------------------------------------------
  // 6. SHARED VEHICLE FX (AFTERBURNER, SHOCK DIAMONDS, SLIPSTREAM, REFLECTION)
  // --------------------------------------------------------------------------
  function drawAfterburner(ctx, x, y, boost, isAir, t) {
    const flicker = Math.sin(t * 0.055) * 4 + (Math.random() - 0.5) * 6;
    const len = (isAir ? 28 : 22) + boost * 64 + flicker;
    const halfH = (isAir ? 8 : 7) + boost * 5;

    ctx.save();
    // Outer plasma halo
    const outer = ctx.createLinearGradient(x, y, x - len, y);
    if (boost > 0.18) {
      outer.addColorStop(0, 'rgba(0, 245, 212, 0.95)');
      outer.addColorStop(0.45, 'rgba(56, 189, 248, 0.72)');
      outer.addColorStop(1, 'rgba(168, 85, 247, 0)');
    } else {
      outer.addColorStop(0, 'rgba(255, 208, 0, 0.92)');
      outer.addColorStop(0.55, 'rgba(251, 146, 60, 0.65)');
      outer.addColorStop(1, 'rgba(255, 59, 92, 0)');
    }
    ctx.fillStyle = outer;
    ctx.beginPath();
    ctx.moveTo(x + 2, y - halfH);
    ctx.quadraticCurveTo(x - len * 0.55, y - halfH * 0.45, x - len, y);
    ctx.quadraticCurveTo(x - len * 0.55, y + halfH * 0.45, x + 2, y + halfH);
    ctx.closePath();
    ctx.fill();

    // Hot white-gold inner core
    ctx.fillStyle = boost > 0.18 ? '#e0ffff' : '#fffbeb';
    ctx.beginPath();
    ctx.moveTo(x + 2, y - halfH * 0.48);
    ctx.lineTo(x - len * 0.52, y);
    ctx.lineTo(x + 2, y + halfH * 0.48);
    ctx.closePath();
    ctx.fill();

    // Mach shock diamonds on strong boost!
    if (boost > 0.14) {
      const diamonds = boost > 0.5 ? 4 : 3;
      for (let d = 0; d < diamonds; d++) {
        const dx = x - 10 - d * (12 + boost * 6);
        const dr = Math.max(2, (5.5 - d * 0.9) * (0.65 + boost * 0.5));
        ctx.fillStyle = d % 2 === 0 ? 'rgba(255,255,255,0.92)' : 'rgba(0,245,212,0.85)';
        ctx.beginPath();
        ctx.moveTo(dx + dr * 1.4, y);
        ctx.lineTo(dx, y - dr * 0.72);
        ctx.lineTo(dx - dr * 1.4, y);
        ctx.lineTo(dx, y + dr * 0.72);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawVehicleReflection(ctx, img, x, y, w, h, clipMaxY, alpha) {
    if (!img || !img.complete || !img.naturalWidth) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, ctx.canvas.width, clipMaxY);
    ctx.clip();
    ctx.globalAlpha = alpha;
    const base = y + h - 4;
    ctx.translate(0, base + base * 0.42);
    ctx.scale(1, -0.42);
    ctx.drawImage(img, x, y, w, h);
    ctx.restore();
  }

  function drawSlipstreamRibbons(ctx, vx, vy, vw, vh, intensity, t) {
    if (intensity <= 0.05) return;
    ctx.save();
    ctx.lineCap = 'round';
    const ribbons = [
      { oy: vh * 0.18, len: 75 + intensity * 65, amp: 2.5 },
      { oy: vh * 0.48, len: 90 + intensity * 85, amp: 3.2 },
      { oy: vh * 0.78, len: 68 + intensity * 55, amp: 2.0 }
    ];
    for (let i = 0; i < ribbons.length; i++) {
      const rb = ribbons[i];
      const startX = vx + vw * (0.72 - i * 0.14);
      const startY = vy + rb.oy;
      const wave = Math.sin(t * 0.025 + i * 2.1) * rb.amp;
      const grad = ctx.createLinearGradient(startX, startY, startX - rb.len, startY);
      grad.addColorStop(0, `rgba(255, 255, 255, ${(0.55 * intensity).toFixed(2)})`);
      grad.addColorStop(0.45, `rgba(0, 245, 212, ${(0.42 * intensity).toFixed(2)})`);
      grad.addColorStop(1, 'rgba(0, 245, 212, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6 + intensity * 1.4;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(startX - rb.len * 0.5, startY + wave, startX - rb.len, startY - wave * 0.6);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawContrailRibbon(ctx, points, t) {
    if (!points || points.length < 2) return;
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1];
      const b = points[i];
      const frac = i / points.length;
      ctx.strokeStyle = `rgba(224, 242, 254, ${(frac * 0.42).toFixed(3)})`;
      ctx.lineWidth = 1.5 + frac * 3.2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawParticles(ctx, particles, dtDecay) {
    if (!particles || particles.length === 0) return;
    ctx.save();
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * 0.016;
      p.y += p.vy * 0.016;
      p.life -= dtDecay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1.2, (p.size || 4) * 0.6 * p.life), 0, Math.PI * 2);
      ctx.fill();
      // Motion streak tail
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1, (p.size || 4) * 0.35);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.vx * 0.025, p.y - p.vy * 0.025);
      ctx.stroke();
    }
    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // 7. RUNWAY RENDERER: GraphicsFX.drawRunway(ctx, W, H, st, veh, getVehicleImage)
  // --------------------------------------------------------------------------
  function drawRunway(ctx, W, H, st, veh, getVehicleImage) {
    if (!ctx || !st) return;
    const t = nowMs();
    const isAir = !!(veh && veh.type === 'air');
    const biome = getBiome('runway', isAir);

    // Smooth continuous scroll + state decay
    const step = st.active ? (9 + Math.min(8, ((st.speed || 160) - 140) / 55) + (st.boostFlash || 0) * 10) : 3.5;
    st.scroll = ((st.scroll || 0) + step) % 80;
    st._gfxDist = (st._gfxDist || 0) + step;
    st.boostFlash = Math.max(0, (st.boostFlash || 0) - 0.06);

    // 1. Multi-biome 60fps parallax backdrop
    drawBiomeBackdrop(ctx, W, H, biome, st._gfxDist, t, false);

    // Subtle boost speed lines across canvas during nitro flash
    if (st.boostFlash > 0.08) {
      ctx.save();
      ctx.strokeStyle = `rgba(0, 245, 212, ${(st.boostFlash * 0.42).toFixed(3)})`;
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const sy = 22 + i * ((H - 44) / 7);
        const sx = wrapMod(i * 131 - t * 1.35, W + 100) - 50;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 78, sy);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 2. Glowing pulsing target boost ring at st.hitX with rotating energy arcs
    const hitX = st.hitX || Math.round(W * 0.256);
    const ringY = Math.round(H * 0.6);
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.008);
    const hot = st.boostFlash > 0.15;

    ctx.save();
    // Soft radial energy aura
    const aura = ctx.createRadialGradient(hitX, ringY, 6, hitX, ringY, 58);
    aura.addColorStop(0, hot ? 'rgba(255, 208, 0, 0.34)' : 'rgba(0, 245, 212, 0.18)');
    aura.addColorStop(1, 'rgba(0, 245, 212, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(hitX, ringY, 58, 0, Math.PI * 2);
    ctx.fill();

    // Base dashed target hoop
    ctx.strokeStyle = hot ? '#ffd000' : 'rgba(0, 245, 212, 0.85)';
    ctx.lineWidth = hot ? 5 : 3;
    ctx.shadowColor = hot ? '#ffd000' : '#00f5d4';
    ctx.shadowBlur = hot ? 18 : 10;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.ellipse(hitX, ringY, 21 + pulse * 2, 52 + pulse * 2, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Rotating energy arcs around target boost ring
    const rot = t * 0.0045;
    for (let a = 0; a < 2; a++) {
      const startA = rot + a * Math.PI;
      ctx.strokeStyle = a === 0 ? '#ffd000' : '#00f5d4';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.ellipse(hitX, ringY, 26, 58, 0, startA, startA + 1.05);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Approaching numbered boost gates with neon glass badges & motion glow
    const gates = st.gates || [];
    for (let i = 0; i < gates.length; i++) {
      const g = gates[i];
      if (g.x === undefined || g.x < -70 || g.x > W + 90) continue;
      const col = g.state === 'hit' ? '#22c55e' : g.state === 'miss' ? '#ff3b5c' : '#ffd000';
      const nearHit = g.state === 'pending' && Math.abs(g.x - hitX) < 55;

      ctx.save();
      // Motion glow trail behind gate
      const trailG = ctx.createLinearGradient(g.x, ringY, g.x + 56, ringY);
      trailG.addColorStop(0, g.state === 'hit' ? 'rgba(34,197,94,0.28)' : g.state === 'miss' ? 'rgba(255,59,92,0.22)' : 'rgba(255,208,0,0.22)');
      trailG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = trailG;
      ctx.fillRect(g.x, ringY - 42, 56, 84);

      // Gate energy hoop
      ctx.strokeStyle = nearHit ? '#00f5d4' : col;
      ctx.lineWidth = nearHit ? 5 : 3.5;
      ctx.shadowColor = nearHit ? '#00f5d4' : col;
      ctx.shadowBlur = nearHit ? 18 : 10;
      ctx.beginPath();
      ctx.ellipse(g.x, ringY, 16, 46, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Neon glass badge pill above gate
      const labelTxt = g.label || String(g.val);
      const fontSize = labelTxt.length > 5 ? 14 : 18;
      const boxW = Math.max(60, labelTxt.length * 10 + 20);
      const boxH = 32;
      const bx = g.x - boxW / 2;
      const by = Math.max(38, ringY - 90);

      const bgGrad = ctx.createLinearGradient(bx, by, bx, by + boxH);
      bgGrad.addColorStop(0, 'rgba(15, 29, 64, 0.94)');
      bgGrad.addColorStop(1, 'rgba(6, 11, 24, 0.92)');
      ctx.fillStyle = bgGrad;
      roundRectPath(ctx, bx, by, boxW, boxH, 10);
      ctx.fill();

      // Top glass shine strip
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      roundRectPath(ctx, bx + 3, by + 2, boxW - 6, boxH * 0.42, 6);
      ctx.fill();

      // Crisp glowing border
      ctx.strokeStyle = nearHit ? '#00f5d4' : col;
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, bx, by, boxW, boxH, 10);
      ctx.stroke();

      // Gate number label
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${fontSize}px "Segoe UI", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labelTxt, g.x, by + boxH / 2 + 1);
      ctx.restore();
    }

    // 4. Vehicle with bounce/pitch, exhaust, reflection & sparks/contrails
    const bounce = isAir
      ? Math.sin(t / 210) * 5.5
      : Math.sin(t / 65) * (st.active ? 1.4 : 0.6);
    const vy = (isAir ? H * 0.44 : H * 0.48) + bounce;
    const vx = hitX - 118 + st.boostFlash * 20;
    const vw = 142;
    const vh = 65;
    const pitch = isAir
      ? (-0.045 * st.boostFlash + Math.cos(t / 210) * 0.025)
      : (-0.022 * st.boostFlash);

    // Contrail ribbons (aircraft) or tire sparks (cars)
    if (isAir) {
      st._contrail = st._contrail || [];
      for (let i = 0; i < st._contrail.length; i++) st._contrail[i].x -= step * 1.15;
      st._contrail.push({ x: vx + 18, y: vy + vh * 0.56 });
      if (st._contrail.length > 22) st._contrail.shift();
      drawContrailRibbon(ctx, st._contrail, t);
    } else if (st.boostFlash > 0.12 && st.particles) {
      // Spawn subtle golden tire sparks under rear wheel on boost
      if (Math.random() < 0.75) {
        st.particles.push({
          x: vx + 30,
          y: vy + vh - 6,
          vx: -180 - Math.random() * 140,
          vy: -25 - Math.random() * 65,
          life: 0.65,
          color: Math.random() > 0.4 ? '#ffd000' : '#ff6b35',
          size: 3.5
        });
      }
    }

    // Ground underglow + wet tarmac reflection (clipped safely above bottom)
    const img = (veh && typeof getVehicleImage === 'function') ? getVehicleImage(veh.id) : null;
    if (!isAir) {
      ctx.save();
      const ug = ctx.createRadialGradient(vx + vw * 0.52, vy + vh - 3, 4, vx + vw * 0.52, vy + vh - 3, 72);
      ug.addColorStop(0, st.boostFlash > 0.15 ? 'rgba(0,245,212,0.52)' : 'rgba(56,189,248,0.28)');
      ug.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ug;
      ctx.fillRect(vx - 16, vy + vh - 16, vw + 32, 32);
      ctx.restore();

      drawVehicleReflection(ctx, img, vx, vy, vw, vh, H - 4, 0.25);
    }

    // Vehicle + multi-layer plasma exhaust with pitch transform
    ctx.save();
    ctx.translate(vx + vw * 0.5, vy + vh * 0.5);
    ctx.rotate(pitch);
    drawAfterburner(ctx, -vw * 0.5 + 10, 6, st.boostFlash, isAir, t);
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, -vw * 0.5, -vh * 0.5, vw, vh);
    }
    ctx.restore();

    // High-speed slipstream wind ribbons on runway boost
    drawSlipstreamRibbons(ctx, vx, vy, vw, vh, Math.min(1, st.boostFlash * 1.1 + ((st.combo || 0) >= 3 ? 0.35 : 0)), t);

    // 5. Particles + Floating arcade callouts
    drawParticles(ctx, st.particles, 0.038);
    drawPopups(ctx, W, H, 'runway', t);
  }

  // --------------------------------------------------------------------------
  // 8. RACE RENDERER: GraphicsFX.drawRace(ctx, W, H, st, getVehicleImage)
  // --------------------------------------------------------------------------
  function drawFinishGantry(ctx, W, H, fx, isAir, t) {
    if (fx > W + 110 || fx < -110) return;
    ctx.save();
    if (isAir) {
      // Holographic glowing sky finish ring + checkered aerial arch
      const pulse = 0.65 + 0.35 * Math.sin(t * 0.015);
      ctx.strokeStyle = `rgba(255, 208, 0, ${pulse.toFixed(2)})`;
      ctx.lineWidth = 6;
      ctx.shadowColor = '#ffd000';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.ellipse(fx, H * 0.5, 24, H * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Checkered banner ribbon at top of sky gate
      const bw = 92;
      const bh = 16;
      const bx = fx - bw / 2;
      const by = 18;
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 10; c++) {
          ctx.fillStyle = (r + c) % 2 === 0 ? '#ffffff' : '#0f172a';
          ctx.fillRect(bx + c * (bw / 10), by + r * (bh / 2), bw / 10, bh / 2);
        }
      }
      ctx.strokeStyle = '#ffd000';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bw, bh);
    } else {
      // Ground track checkered finish line painted on asphalt
      const roadTop = Math.round(H * 0.44);
      const roadBot = H - 22;
      const sq = 10;
      for (let y = roadTop; y < roadBot; y += sq) {
        const row = Math.floor((y - roadTop) / sq);
        for (let c = 0; c < 2; c++) {
          ctx.fillStyle = (row + c) % 2 === 0 ? 'rgba(255,255,255,0.9)' : 'rgba(15,23,42,0.9)';
          ctx.fillRect(fx - sq + c * sq, y, sq, Math.min(sq, roadBot - y));
        }
      }

      // Overhead steel F1 gantry arch twin pylons + truss
      ctx.fillStyle = '#334155';
      ctx.fillRect(fx - 42, 30, 7, roadTop - 24);
      ctx.fillRect(fx + 35, 30, 7, roadTop - 24);
      ctx.fillStyle = '#475569';
      ctx.fillRect(fx - 45, 30, 90, 6);

      // Checkered top gantry board + glowing FINISH sign
      const gw = 112;
      const gh = 26;
      const gx = fx - gw / 2;
      const gy = 20;
      ctx.fillStyle = '#0b1224';
      roundRectPath(ctx, gx, gy, gw, gh, 6);
      ctx.fill();
      // Checkered trim strips
      for (let c = 0; c < 14; c++) {
        ctx.fillStyle = c % 2 === 0 ? '#ffffff' : '#0f172a';
        ctx.fillRect(gx + 2 + c * ((gw - 4) / 14), gy + 2, (gw - 4) / 14, 5);
        ctx.fillRect(gx + 2 + c * ((gw - 4) / 14), gy + gh - 7, (gw - 4) / 14, 5);
      }
      ctx.strokeStyle = '#ffd000';
      ctx.lineWidth = 2;
      roundRectPath(ctx, gx, gy, gw, gh, 6);
      ctx.stroke();

      ctx.fillStyle = '#ffd000';
      ctx.shadowColor = '#ffd000';
      ctx.shadowBlur = 10;
      ctx.font = '900 11px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('FINISH', fx, gy + gh / 2 + 0.5);
    }
    ctx.restore();
  }

  function drawRaceRadar(ctx, W, H, st, t) {
    const barX = 18;
    const barY = H - 17;
    const barW = W - 36;
    const barH = 10;

    ctx.save();
    // Frosted dark radar pill track
    ctx.fillStyle = 'rgba(4, 9, 24, 0.78)';
    roundRectPath(ctx, barX, barY, barW, barH, 5);
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Subtle distance tick marks
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    for (let k = 1; k < 4; k++) {
      ctx.fillRect(barX + barW * (k * 0.25), barY + 2, 1, barH - 4);
    }

    // Glowing player progress fill
    const pClamp = Math.max(0, Math.min(1, st.playerProg || 0));
    const rClamp = Math.max(0, Math.min(1, st.rivalProg || 0));
    const fillW = Math.max(12, barW * pClamp);
    const fillG = ctx.createLinearGradient(barX, barY, barX + fillW, barY);
    fillG.addColorStop(0, '#0ea5e9');
    fillG.addColorStop(0.65, '#00f5d4');
    fillG.addColorStop(1, '#ffd000');
    ctx.fillStyle = fillG;
    roundRectPath(ctx, barX + 1, barY + 1, Math.min(barW - 2, fillW), barH - 2, 4);
    ctx.fill();

    // Checkered finish flag badge at right end
    ctx.font = '12px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('🏁', barX + barW + 2, barY - 1);

    // Rival crimson blip
    const rx = barX + barW * rClamp;
    const cy = barY + barH / 2;
    ctx.fillStyle = 'rgba(255, 59, 92, 0.35)';
    ctx.beginPath();
    ctx.arc(rx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff3b5c';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(rx, cy, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Player golden beacon with pulse
    const px = barX + barW * pClamp;
    const pulse = 8 + Math.sin(t * 0.012) * 2;
    ctx.fillStyle = 'rgba(255, 208, 0, 0.35)';
    ctx.beginPath();
    ctx.arc(px, cy, pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd000';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(px, cy, 5.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawRace(ctx, W, H, st, getVehicleImage) {
    if (!ctx || !st) return;
    const t = nowMs();
    const playerVeh = st.playerVeh || { id: 'car_mcmurtry', type: 'car', unit: 'km/h' };
    const rivalVeh = st.rivalVeh || playerVeh;
    const isAir = playerVeh.type === 'air';
    const biome = getBiome('race', isAir);

    // Smooth physics & interpolation (guarded against duplicate call in same ms)
    const shouldStep = !st._lastGfxStep || (t - st._lastGfxStep) > 4;
    if (shouldStep) {
      st._lastGfxStep = t;
      st.playerProg = (st.playerProg || 0) + ((st.playerTargetProg || 0) - (st.playerProg || 0)) * 0.08;
      st.rivalProg = (st.rivalProg || 0) + ((st.rivalTargetProg || 0) - (st.rivalProg || 0)) * 0.06;
      st.boostTimer = Math.max(0, (st.boostTimer || 0) - 0.035);
      st.shakeTimer = Math.max(0, (st.shakeTimer || 0) - 0.04);
      st.sonicRing = Math.max(0, (st.sonicRing || 0) - 0.03);
    }

    const speed = st.speed || 180;
    const scrollSpeed = 6 + (speed / 55) + (st.boostTimer || 0) * 15;
    st.scroll = ((st.scroll || 0) + scrollSpeed) % 90;
    st._gfxDist = (st._gfxDist || 0) + scrollSpeed;

    // Update speedometer HUD safely if present in DOM
    if (typeof document !== 'undefined') {
      const spdEl = document.getElementById('raceSpeedHud');
      if (spdEl) {
        const spdText = playerVeh.unit === 'Mach'
          ? `Mach ${(0.8 + (speed - 140) / 240).toFixed(1)}`
          : `${Math.round(speed)} km/h`;
        spdEl.textContent = `⚡ ${spdText}`;
      }
    }

    ctx.save();
    // Camera speed shake (boost shock + gentle high-speed rumble)
    const rumble = speed > 520 ? Math.min(1.4, (speed - 520) / 360) : 0;
    const shakeAmp = (st.shakeTimer || 0) * 7 + rumble;
    if (shakeAmp > 0.1) {
      ctx.translate((Math.random() - 0.5) * shakeAmp, (Math.random() - 0.5) * shakeAmp * 0.72);
    }

    // 1. Multi-biome 60fps parallax backdrop
    drawBiomeBackdrop(ctx, W, H, biome, st._gfxDist, t, true);

    // 2. Hyperspeed radial warp lines during boosts or blistering speed
    const warpPower = Math.max(st.boostTimer || 0, speed > 480 ? Math.min(0.45, (speed - 480) / 600) : 0);
    if (warpPower > 0.05) {
      ctx.save();
      const vpX = W * 0.86;
      const vpY = H * 0.45;
      const count = 16;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + Math.sin(t * 0.002 + i) * 0.05;
        const cycle = wrapMod(t * 0.0038 + i * 0.17, 1);
        const r0 = 70 + cycle * 260;
        const r1 = r0 + 55 + warpPower * 90;
        ctx.strokeStyle = i % 3 === 0
          ? `rgba(255, 208, 0, ${(warpPower * 0.48 * (1 - cycle * 0.5)).toFixed(3)})`
          : `rgba(0, 245, 212, ${(warpPower * 0.55 * (1 - cycle * 0.5)).toFixed(3)})`;
        ctx.lineWidth = 1.4 + warpPower * 1.6;
        ctx.beginPath();
        ctx.moveTo(vpX + Math.cos(ang) * r0, vpY + Math.sin(ang) * r0 * 0.48);
        ctx.lineTo(vpX + Math.cos(ang) * r1, vpY + Math.sin(ang) * r1 * 0.48);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Compute dynamic player & rival positions
    const leadDelta = (st.playerProg - st.rivalProg) * 320;
    const playerX = Math.max(85, Math.min(W - 260, W * 0.275 + leadDelta * 0.65 + (st.boostTimer || 0) * 38));
    const rivalX = Math.max(36, Math.min(W - 210, W * 0.275 - leadDelta * 0.65));
    const rivalY = isAir ? 48 + Math.sin(t / 250) * 5 : Math.round(H * 0.37) + Math.sin(t / 70) * 0.9;
    const playerY = isAir ? 116 + Math.cos(t / 205) * 5.5 : Math.round(H * 0.58) + Math.sin(t / 58) * 1.2;

    // 3. Checkered finish-line overhead gantry arch rushing into view when playerProg > 0.78
    if (st.playerProg > 0.78) {
      const finFrac = Math.min(1.15, (st.playerProg - 0.78) / 0.22);
      const finishX = (W + 85) - finFrac * ((W + 85) - (playerX + 128));
      drawFinishGantry(ctx, W, H, finishX, isAir, t);
    }

    const rImg = typeof getVehicleImage === 'function' ? getVehicleImage(rivalVeh.id) : null;
    const pImg = typeof getVehicleImage === 'function' ? getVehicleImage(playerVeh.id) : null;

    // 4. Rival vehicle + exhaust + clipped reflection + sleek "RIVAL" pill badge
    const rw = 134;
    const rh = 60;
    if (!isAir) {
      drawVehicleReflection(ctx, rImg, rivalX, rivalY, rw, rh, H - 22, 0.22);
    }
    drawAfterburner(ctx, rivalX + 12, rivalY + rh * 0.56, 0.08, isAir, t + 90);
    if (rImg && rImg.complete && rImg.naturalWidth > 0) {
      ctx.drawImage(rImg, rivalX, rivalY, rw, rh);
    }
    // Crisp RIVAL pill badge
    ctx.save();
    const pillW = 54;
    const pillH = 17;
    const pillX = rivalX + rw * 0.5 - pillW / 2;
    const pillY = Math.max(28, rivalY - 16);
    ctx.fillStyle = 'rgba(225, 29, 72, 0.88)';
    roundRectPath(ctx, pillX, pillY, pillW, pillH, 9);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 228, 230, 0.85)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 10px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('RIVAL', pillX + pillW / 2, pillY + pillH / 2 + 0.5);
    ctx.restore();

    // 5. Player vehicle + reactive underglow + slipstream + afterburner + clipped reflection + sonic boom
    const pw = 152;
    const ph = 67;
    const boost = st.boostTimer || 0;

    if (isAir) {
      st._contrail = st._contrail || [];
      for (let i = 0; i < st._contrail.length; i++) st._contrail[i].x -= scrollSpeed * 1.1;
      st._contrail.push({ x: playerX + 20, y: playerY + ph * 0.56 });
      if (st._contrail.length > 24) st._contrail.shift();
      drawContrailRibbon(ctx, st._contrail, t);
    } else {
      // Reactive neon underglow (sky-blue -> electric cyan-gold on boost)
      ctx.save();
      const ug = ctx.createRadialGradient(playerX + pw * 0.52, playerY + ph - 4, 5, playerX + pw * 0.52, playerY + ph - 4, 78);
      if (boost > 0.25) {
        ug.addColorStop(0, 'rgba(0, 245, 212, 0.65)');
        ug.addColorStop(0.5, 'rgba(255, 208, 0, 0.28)');
      } else {
        ug.addColorStop(0, 'rgba(56, 189, 248, 0.42)');
        ug.addColorStop(0.5, 'rgba(0, 245, 212, 0.14)');
      }
      ug.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = ug;
      ctx.fillRect(playerX - 18, playerY + ph - 18, pw + 36, 32);
      ctx.restore();

      // Glossy wet-tarmac reflection clipped strictly above bottom radar bar (y < H - 22)
      drawVehicleReflection(ctx, pImg, playerX, playerY, pw, ph, H - 22, 0.28);
    }

    // Multi-layer afterburner + player craft with subtle surge pitch
    const pitch = isAir ? (-0.04 * boost) : (-0.018 * boost);
    ctx.save();
    ctx.translate(playerX + pw * 0.5, playerY + ph * 0.5);
    ctx.rotate(pitch);
    drawAfterburner(ctx, -pw * 0.5 + 12, 6, boost, isAir, t);
    if (pImg && pImg.complete && pImg.naturalWidth > 0) {
      ctx.drawImage(pImg, -pw * 0.5, -ph * 0.5, pw, ph);
    }
    ctx.restore();

    // Slipstream wind ribbons at high speed / boost
    const slipPower = Math.min(1, boost * 1.1 + Math.max(0, (speed - 290) / 360));
    drawSlipstreamRibbons(ctx, playerX, playerY, pw, ph, slipPower, t);

    // Sonic Boom Double Shockwave Ring!
    if ((st.sonicRing || 0) > 0.02) {
      const sr = st.sonicRing;
      const r = (1 - sr) * 145 + 18;
      ctx.save();
      ctx.shadowColor = '#00f5d4';
      ctx.shadowBlur = 18;
      ctx.strokeStyle = `rgba(0, 245, 212, ${sr.toFixed(3)})`;
      ctx.lineWidth = 6 * sr;
      ctx.beginPath();
      ctx.ellipse(playerX + pw * 0.56, playerY + ph * 0.5, r * 0.44, r, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Inner white-gold Mach cone ring
      ctx.strokeStyle = `rgba(255, 247, 200, ${(sr * 0.85).toFixed(3)})`;
      ctx.lineWidth = 2.6 * sr;
      ctx.beginPath();
      ctx.ellipse(playerX + pw * 0.62, playerY + ph * 0.5, r * 0.28, r * 0.72, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 6. Particles & Floating arcade callouts
    drawParticles(ctx, st.particles, 0.038);
    drawPopups(ctx, W, H, 'race', t);

    // 7. Sleek Race Radar bar at the bottom
    drawRaceRadar(ctx, W, H, st, t);

    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // 9. CELEBRATION FX: GraphicsFX.burstConfetti(count)
  // --------------------------------------------------------------------------
  let _confettiCanvas = null;
  let _confettiCtx = null;
  let _confettiPieces = [];
  let _confettiRaf = null;

  function drawStarShape(ctx, r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? r : r * 0.46;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
  }

  function ensureConfettiCanvas() {
    if (typeof document === 'undefined') return null;
    if (_confettiCanvas && document.body.contains(_confettiCanvas)) return _confettiCanvas;
    const c = document.createElement('canvas');
    c.id = 'graphicsFxConfetti';
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999;';
    document.body.appendChild(c);
    _confettiCanvas = c;
    _confettiCtx = c.getContext('2d');
    return c;
  }

  function burstConfetti(count) {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = reduced ? Math.min(24, count || 40) : Math.max(12, Math.min(260, count || 80));

    const c = ensureConfettiCanvas();
    if (!c || !_confettiCtx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = window.innerWidth || 800;
    const H = window.innerHeight || 600;
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    _confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#ffd000', '#00f5d4', '#ff3b8d', '#38bdf8', '#4ade80', '#c084fc', '#fb923c', '#ffffff'];
    const shapes = ['ribbon', 'star', 'sparkle', 'ribbon'];

    for (let i = 0; i < n; i++) {
      const fromTop = i % 3 !== 0;
      const startX = fromTop ? Math.random() * W : (W * 0.25 + Math.random() * W * 0.5);
      const startY = fromTop ? (-10 - Math.random() * 80) : (H * 0.32 + (Math.random() - 0.5) * 40);
      _confettiPieces.push({
        x: startX,
        y: startY,
        vx: (Math.random() - 0.5) * (fromTop ? 2.6 : 11),
        vy: fromTop ? (2.2 + Math.random() * 4.2) : (-5.5 - Math.random() * 7.5),
        gravity: reduced ? 0.08 : (0.14 + Math.random() * 0.08),
        drag: 0.992,
        w: 6 + Math.random() * 7,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        flutter: Math.random() * Math.PI * 2,
        vFlutter: 0.08 + Math.random() * 0.1,
        color: colors[i % colors.length],
        shape: shapes[i % shapes.length],
        life: 1
      });
    }

    if (!_confettiRaf) {
      const tick = function () {
        if (!_confettiCanvas || !_confettiCtx) { _confettiRaf = null; return; }
        const curW = window.innerWidth || 800;
        const curH = window.innerHeight || 600;
        _confettiCtx.clearRect(0, 0, curW, curH);

        for (let i = _confettiPieces.length - 1; i >= 0; i--) {
          const p = _confettiPieces[i];
          p.vx *= p.drag;
          p.vy += p.gravity;
          p.flutter += p.vFlutter;
          p.x += p.vx + Math.sin(p.flutter) * 1.1;
          p.y += p.vy;
          p.rot += p.vRot;
          if (p.y > curH * 0.78) p.life -= 0.03;

          if (p.y > curH + 24 || p.life <= 0) {
            _confettiPieces.splice(i, 1);
            continue;
          }

          _confettiCtx.save();
          _confettiCtx.globalAlpha = Math.max(0, p.life);
          _confettiCtx.translate(p.x, p.y);
          _confettiCtx.rotate(p.rot);
          _confettiCtx.fillStyle = p.color;

          if (p.shape === 'star') {
            drawStarShape(_confettiCtx, p.w * 0.65);
          } else if (p.shape === 'sparkle') {
            const s = p.w * 0.55;
            _confettiCtx.beginPath();
            _confettiCtx.moveTo(0, -s);
            _confettiCtx.lineTo(s * 0.35, -s * 0.35);
            _confettiCtx.lineTo(s, 0);
            _confettiCtx.lineTo(s * 0.35, s * 0.35);
            _confettiCtx.lineTo(0, s);
            _confettiCtx.lineTo(-s * 0.35, s * 0.35);
            _confettiCtx.lineTo(-s, 0);
            _confettiCtx.lineTo(-s * 0.35, -s * 0.35);
            _confettiCtx.closePath();
            _confettiCtx.fill();
          } else {
            const tilt = Math.cos(p.flutter);
            _confettiCtx.scale(1, Math.max(0.25, Math.abs(tilt)));
            _confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          }
          _confettiCtx.restore();
        }

        if (_confettiPieces.length > 0) {
          _confettiRaf = window.requestAnimationFrame(tick);
        } else {
          _confettiRaf = null;
          if (_confettiCanvas && _confettiCanvas.parentNode) {
            _confettiCanvas.parentNode.removeChild(_confettiCanvas);
          }
          _confettiCanvas = null;
          _confettiCtx = null;
        }
      };
      _confettiRaf = window.requestAnimationFrame(tick);
    }
  }

  // --------------------------------------------------------------------------
  // 10. PUBLIC API
  // --------------------------------------------------------------------------
  window.GraphicsFX = {
    BIOMES: {
      car: CAR_BIOMES.map(cloneBiome),
      air: AIR_BIOMES.map(cloneBiome)
    },
    pickBiome: pickBiome,
    getBiome: function (kind, isAir) { return cloneBiome(getBiome(kind, isAir)); },
    setBiome: setBiome,
    drawRunway: drawRunway,
    drawRace: drawRace,
    popText: popText,
    clearPopups: clearPopups,
    burstConfetti: burstConfetti
  };
})();
