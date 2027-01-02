// ============================================================================
// CATEGORY PUZZLES + 2-DIGIT & 3-DIGIT MULTIPLICATION TEACHING & PRACTICE
// ============================================================================
(function () {
  const PUZZLE_CATEGORIES = [
    {
      id: 'hypercars',
      title: 'Hypercar Speed Lab',
      subtitle: 'Koenigsegg • McMurtry • Bugatti • Pagani',
      heroVehicle: 'car_koenig_jesko',
      badge: '🏎️ HYPERCARS',
      accent: '#f97316',
      desc: 'Solve lap-distance sprints, missing-factor nitro locks, and 400+ km/h gearbox puzzles!'
    },
    {
      id: 'gt_legends',
      title: 'BMW, Mercedes & Aston Pit Crew',
      subtitle: 'BMW M • Mercedes-AMG • Aston Martin • Porsche',
      heroVehicle: 'car_bmw_m4',
      badge: '🏁 GT & F1 LEGENDS',
      accent: '#38bdf8',
      desc: 'Pit-stop tire counts, fair-share fuel splits, and reverse-gear ratio puzzles!'
    },
    {
      id: 'warbirds',
      title: 'WWII Spitfire & Warbird Scramble',
      subtitle: 'Spitfire • P-51 Mustang • P-38 • Corsair',
      heroVehicle: 'air_spitfire',
      badge: '🛩️ WARBIRDS',
      accent: '#84cc16',
      desc: 'Build flying V-formations, 2×2 squadron grid matrices, and propeller blade puzzles!'
    },
    {
      id: 'boeing_giants',
      title: 'Boeing & Giant Airliner Deck',
      subtitle: 'Boeing 747 • 787 • 777X • Airbus A380 • Concorde',
      heroVehicle: 'air_boeing_747',
      badge: '🛫 AIRLINERS',
      accent: '#00f5d4',
      desc: 'Cabin seat-map grids, passenger row splits, and jet-engine cargo puzzles!'
    },
    {
      id: 'stealth_space',
      title: 'Stealth, Fighters & Space Radar',
      subtitle: 'F-22 • SR-71 Blackbird • Apache • Space Shuttle',
      heroVehicle: 'air_f22',
      badge: '🚀 JETS & SPACE',
      accent: '#c084fc',
      desc: 'Mach-speed intercepts, multi-step radar equations, and orbital booster puzzles!'
    }
  ];

  const MULTI_LEVELS = [
    {
      id: 'm2x1',
      num: 1,
      title: '2-Digit × 1-Digit',
      tag: 'TWIN-TANK SPLIT',
      example: '34 × 6',
      vehicleId: 'car_mcmurtry',
      desc: 'Split any 2-digit number into Tens + Ones (30 + 4), multiply each tank, then add!'
    },
    {
      id: 'm2x2',
      num: 2,
      title: '2-Digit × 2-Digit',
      tag: '4-BAY HANGAR BOX',
      example: '23 × 14',
      vehicleId: 'car_aston_dbs',
      desc: 'Use the 2×2 Hangar Blueprint Box: split BOTH numbers into Tens + Ones and fill 4 easy bays!'
    },
    {
      id: 'm3x1',
      num: 3,
      title: '3-Digit × 1-Digit',
      tag: 'TRIPLE-STAGE ROCKET',
      example: '234 × 4',
      vehicleId: 'air_boeing_747',
      desc: 'Split 3-digit numbers into Hundreds + Tens + Ones (200 + 30 + 4) — 3 easy rocket stages!'
    },
    {
      id: 'm3x2',
      num: 4,
      title: '3-Digit × 2-Digit',
      tag: 'ORBITAL COMMANDER',
      example: '125 × 12',
      vehicleId: 'v_12',
      desc: 'Multiply the 3-digit rocket by Tens (×10) + Ones (×2) in the 3×2 Orbital Box!'
    }
  ];

  function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
  function pickOne(arr) { return arr[randInt(0, arr.length - 1)]; }
  function shuffleArr(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function makeChoices(ans, spread) {
    const s = new Set([ans]);
    const deltas = [1, -1, 2, -2, 3, -3, 10, -10, spread || 4, -(spread || 4)];
    shuffleArr(deltas);
    for (const d of deltas) {
      if (s.size >= 4) break;
      if (ans + d > 0) s.add(ans + d);
    }
    while (s.size < 4) s.add(ans + randInt(1, 15));
    return shuffleArr(Array.from(s));
  }

  const CAT_VEHICLES = {
    hypercars: ['car_koenig_jesko', 'car_mcmurtry', 'v_16', 'car_koenig_regera', 'car_pagani_zondar', 'car_rimac_nevera', 'car_mclaren_f1'],
    gt_legends: ['car_bmw_m4', 'v_4', 'v_8', 'v_18', 'car_bmw_m3gtr', 'car_merc_sls', 'car_aston_db5', 'car_porsche_gt3rs'],
    warbirds: ['air_spitfire', 'air_spitfire_14', 'air_p51', 'v_2', 'air_corsair', 'air_hurricane', 'air_mosquito'],
    boeing_giants: ['air_boeing_747', 'air_boeing_787', 'air_boeing_777x', 'air_a380', 'v_3', 'air_an225', 'air_boeing_b52'],
    stealth_space: ['air_f22', 'v_7', 'v_5', 'v_12', 'v_19', 'air_f14', 'air_boeing_chinook', 'air_tejas']
  };

  function pickCatVehicle(catId) {
    const ids = CAT_VEHICLES[catId] || CAT_VEHICLES.hypercars;
    const vid = pickOne(ids);
    return (window.VEHICLES_DB || []).find(v => v.id === vid) || window.VEHICLES_DB[0];
  }

  // Generate 8 varied, themed puzzles per category
  function generateCategoryPuzzles(catId) {
    const puzzles = [];
    for (let i = 0; i < 8; i++) {
      const veh = pickCatVehicle(catId);
      const kind = i % 4; // 0: themed story, 1: missing-factor lock, 2: 2x2 grid matrix, 3: division fair-share
      if (kind === 0) {
        puzzles.push(makeStoryPuzzle(catId, veh));
      } else if (kind === 1) {
        const a = randInt(3, 16);
        const b = randInt(3, 10);
        const prod = a * b;
        const hideFirst = i % 2 === 0;
        puzzles.push({
          type: 'lock',
          vehicleId: veh.id,
          vehicleName: veh.name,
          kicker: `🔐 ${veh.name.toUpperCase()} — NITRO LOCK`,
          prompt: hideFirst ? `Crack the missing gear code to start the <strong>${veh.name}</strong>:` : `Unlock the turbo multiplier for the <strong>${veh.name}</strong>:`,
          visualHtml: `<div class="odometer" style="font-size:1.85rem;">
            ${hideFirst ? `<span style="color:var(--red);">[ ? ]</span> × ${b}` : `${a} × <span style="color:var(--red);">[ ? ]</span>`} = <span class="hl">${prod}</span>
          </div>`,
          ans: hideFirst ? a : b,
          choices: makeChoices(hideFirst ? a : b, 2),
          hint: hideFirst ? `Think: ${prod} ÷ ${b} = ?` : `Think: ${prod} ÷ ${a} = ?`,
          explain: `${a} × ${b} = ${prod} (so ${prod} ÷ ${hideFirst ? b : a} = ${hideFirst ? a : b})`
        });
      } else if (kind === 2) {
        const r1 = randInt(2, 9), r2 = randInt(3, 12);
        const c1 = randInt(2, 8), c2 = randInt(3, 9);
        const ans = r2 * c2;
        puzzles.push({
          type: 'matrix',
          vehicleId: veh.id,
          vehicleName: veh.name,
          kicker: `📐 ${veh.name.toUpperCase()} — FORMATION MATRIX`,
          prompt: `Every hangar bay = Row × Column for the <strong>${veh.name}</strong> fleet. Find the glowing bay!`,
          visualHtml: `
            <div style="display:inline-grid; grid-template-columns: 52px 68px 68px; gap:6px; margin:8px auto; font-weight:900;">
              <div class="hud-chip" style="color:var(--gold);">×</div>
              <div class="hud-chip" style="color:var(--cyan);">${c1}</div>
              <div class="hud-chip" style="color:var(--cyan);">${c2}</div>
              <div class="hud-chip" style="color:var(--gold);">${r1}</div>
              <div class="hud-chip">${r1 * c1}</div>
              <div class="hud-chip">${r1 * c2}</div>
              <div class="hud-chip" style="color:var(--gold);">${r2}</div>
              <div class="hud-chip">${r2 * c1}</div>
              <div class="hud-chip" style="background:rgba(255,208,0,0.22); border-color:var(--gold); color:var(--gold); font-size:1.15rem;">?</div>
            </div>`,
          ans,
          choices: makeChoices(ans, r2),
          hint: `Multiply Row ${r2} × Column ${c2}!`,
          explain: `Row ${r2} × Column ${c2} = ${ans}`
        });
      } else {
        const d = randInt(3, 15);
        const q = randInt(3, 10);
        const total = d * q;
        const unit = catId === 'boeing_giants' ? 'passengers' : catId === 'warbirds' ? 'propeller parts' : catId === 'stealth_space' ? 'fuel pods' : 'racing tires';
        const container = catId === 'boeing_giants' ? 'rows' : catId === 'warbirds' ? 'squadrons' : catId === 'stealth_space' ? 'jets' : 'cars';
        puzzles.push({
          type: 'div_story',
          vehicleId: veh.id,
          vehicleName: veh.name,
          kicker: `➗ ${veh.name.toUpperCase()} — FAIR-SHARE SPLIT`,
          prompt: `Crew loaded <strong>${total} ${unit}</strong> for the <strong>${veh.name}</strong> team (${d} each). How many full ${container}?`,
          visualHtml: `<div class="odometer">${total} ÷ ${d} = <span class="hl">?</span></div>`,
          ans: q,
          choices: makeChoices(q, 2),
          hint: `Reverse gear: ? × ${d} = ${total}`,
          explain: `${total} ÷ ${d} = ${q} because ${q} × ${d} = ${total}`
        });
      }
    }
    return puzzles;
  }

  function makeStoryPuzzle(catId, veh) {
    if (catId === 'hypercars') {
      const laps = randInt(4, 9), km = randInt(11, 18);
      const ans = laps * km;
      return {
        type: 'story', vehicleId: veh.id, vehicleName: veh.name, kicker: '🏎️ HYPERCAR LAP CHALLENGE',
        prompt: `A <strong>${veh.name}</strong> (${veh.speed}) blasts <strong>${laps} laps</strong> on a <strong>${km} km</strong> track. Total km?`,
        visualHtml: `<div class="odometer">${laps} × ${km} = <span class="hl">?</span> km</div>`,
        ans, choices: makeChoices(ans, laps),
        hint: `Split ${km} into 10 + ${km - 10}: (${laps}×10) + (${laps}×${km - 10})`,
        explain: `${laps} × ${km} = ${laps * 10} + ${laps * (km - 10)} = ${ans} km`
      };
    }
    if (catId === 'gt_legends') {
      const cars = randInt(5, 16), parts = pickOne([4, 6, 8]);
      const label = parts === 4 ? 'racing tires' : parts === 6 ? 'titanium bolts' : 'V8 cylinders';
      const ans = cars * parts;
      return {
        type: 'story', vehicleId: veh.id, vehicleName: veh.name, kicker: '🏁 PIT CREW BUILD',
        prompt: `The pit lane lines up <strong>${cars} ${veh.name}</strong> cars. Each needs <strong>${parts} ${label}</strong>. How many total?`,
        visualHtml: `<div class="odometer">${cars} × ${parts} = <span class="hl">?</span></div>`,
        ans, choices: makeChoices(ans, parts),
        hint: cars > 10 ? `(10×${parts}) + (${cars - 10}×${parts})` : `${cars} groups of ${parts}`,
        explain: `${cars} × ${parts} = ${ans} ${label}`
      };
    }
    if (catId === 'warbirds') {
      const squads = randInt(4, 9), planes = randInt(6, 14);
      const ans = squads * planes;
      return {
        type: 'story', vehicleId: veh.id, vehicleName: veh.name, kicker: '🛩️ WARBIRD SCRAMBLE',
        prompt: `<strong>${squads} squadrons</strong> of <strong>${planes} ${veh.name}</strong> take off together! How many aircrafts?`,
        visualHtml: `<div class="odometer">${squads} × ${planes} = <span class="hl">?</span> planes</div>`,
        ans, choices: makeChoices(ans, squads),
        hint: planes > 10 ? `(${squads}×10) + (${squads}×${planes - 10})` : `${squads} × ${planes}`,
        explain: `${squads} × ${planes} = ${ans} warbirds`
      };
    }
    if (catId === 'boeing_giants') {
      const rows = randInt(6, 15), seats = pickOne([6, 8, 9, 10]);
      const ans = rows * seats;
      return {
        type: 'story', vehicleId: veh.id, vehicleName: veh.name, kicker: '🛫 CABIN SEAT MAP',
        prompt: `A <strong>${veh.name}</strong> deck has <strong>${rows} rows</strong> with <strong>${seats} seats</strong> per row. Total passengers?`,
        visualHtml: `<div class="odometer">${rows} × ${seats} = <span class="hl">?</span> seats</div>`,
        ans, choices: makeChoices(ans, seats),
        hint: rows > 10 ? `(10×${seats}) + (${rows - 10}×${seats})` : `${rows} rows of ${seats}`,
        explain: `${rows} × ${seats} = ${ans} seats`
      };
    }
    const jets = randInt(4, 12), mach = randInt(3, 9);
    const ans = jets * mach;
    return {
      type: 'story', vehicleId: veh.id, vehicleName: veh.name, kicker: '🚀 RADAR INTERCEPT',
      prompt: `<strong>${jets} ${veh.name}</strong> units each carry <strong>${mach} turbo sensors</strong>. Total sensors online?`,
      visualHtml: `<div class="odometer">${jets} × ${mach} = <span class="hl">?</span> sensors</div>`,
      ans, choices: makeChoices(ans, mach),
      hint: `${jets} groups of ${mach}`,
      explain: `${jets} × ${mach} = ${ans} sensors`
    };
  }

  // ============================================================================
  // PUZZLE RUNNER STATE & UI
  // ============================================================================
  let _puzCat = null;
  let _puzList = [];
  let _puzIdx = 0;
  let _puzScore = 0;
  let _puzLocked = false;

  function renderPuzzlesHome() {
    const wrap = document.getElementById('zonesWrap');
    const puzProg = window.getPuzzleProgress();
    const totalVeh = (window.VEHICLES_DB || []).length || 130;
    wrap.innerHTML = `
      <div class="zone-block">
        <div class="zone-header">
          <div class="zone-title">🧩 Category Math Puzzles — Cars & Aircrafts</div>
          <div class="zone-pill">Earn ⭐ in every category to unlock ${totalVeh} real machines!</div>
        </div>
        <div class="stage-list" id="puzCatList"></div>
      </div>`;
    const list = document.getElementById('puzCatList');
    PUZZLE_CATEGORIES.forEach(cat => {
      const stars = puzProg[cat.id]?.stars || 0;
      const best = puzProg[cat.id]?.best || 0;
      const el = document.createElement('div');
      el.className = 'stage-card' + (stars >= 1 ? ' completed' : ' recommended');
      el.innerHTML = `
        <div style="width:112px; flex-shrink:0;">${window.svgVehicleById(cat.heroVehicle)}</div>
        <div class="stage-info">
          <div class="stage-title">
            <span>${cat.title}</span>
            <span class="stage-pill ${stars >= 1 ? 'done' : 'next'}">${cat.badge}</span>
          </div>
          <div class="stage-desc">${cat.desc}</div>
          <div style="font-size:0.8rem; color:var(--gold); margin-top:4px; font-weight:800;">
            ${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)} ${best > 0 ? `• Best ${best}/8` : '• 8 Interactive Puzzles'}
          </div>
        </div>
        <div style="font-size:1.3rem; color:var(--cyan); font-weight:900;">▶</div>
      `;
      el.onclick = () => { window.sfxTap(); startCategoryPuzzle(cat.id); };
      list.appendChild(el);
    });
  }

  function startCategoryPuzzle(catId) {
    _puzCat = PUZZLE_CATEGORIES.find(c => c.id === catId) || PUZZLE_CATEGORIES[0];
    _puzList = generateCategoryPuzzles(_puzCat.id);
    _puzIdx = 0;
    _puzScore = 0;
    _puzLocked = false;
    document.getElementById('puzTitle').textContent = `🧩 ${_puzCat.title}`;
    renderCurrentPuzzle();
    window.showSection('puzzleArena');
  }

  function renderCurrentPuzzle() {
    const body = document.getElementById('puzBody');
    if (_puzIdx >= _puzList.length) {
      finishCategoryPuzzle();
      return;
    }
    const p = _puzList[_puzIdx];
    _puzLocked = false;
    body.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
        <span class="vehicle-tag">${p.kicker}</span>
        <span class="hud-chip">Puzzle ${_puzIdx + 1} / ${_puzList.length} • ⭐ ${_puzScore}</span>
      </div>
      ${p.vehicleId ? `<div style="width:150px; margin:0 auto 6px;">${window.svgVehicleById(p.vehicleId)}</div>` : ''}
      <div style="text-align:center; font-size:1.08rem; line-height:1.45; margin-bottom:10px;">${p.prompt}</div>
      <div style="text-align:center;">${p.visualHtml}</div>
      <div style="text-align:center; color:var(--cyan); font-size:0.88rem; margin:8px 0 12px;">💡 Hint: ${p.hint}</div>
      <div class="choices-grid" id="puzChoices"></div>
      <div id="puzFeedback" class="race-feedback"></div>
    `;
    const grid = document.getElementById('puzChoices');
    p.choices.forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.dataset.val = String(c);
      btn.innerHTML = `<span class="key-badge">${idx + 1}</span>${c}`;
      btn.onclick = () => pickPuzzleAnswer(btn, c, p);
      grid.appendChild(btn);
    });
  }

  let _puzLastFact = null;
  let _mdLastFact = null;

  function fetchModuleFact(vehId) {
    if (!window.FactEngine) return null;
    if (typeof window.FactEngine.getSurpriseFact === 'function') {
      return window.FactEngine.getSurpriseFact({ vehId, excludeRecent: true });
    }
    return vehId ? window.FactEngine.nextFact(vehId, true) : window.FactEngine.nextRandomFact();
  }

  function renderModuleFactHtml(f, kind) {
    if (!f) return '';
    const badge = f.badge || (f.vehicle?.type === 'air' ? '✈️ Sky Trivia' : '🏎️ Pit Secret');
    return `<div class="mystery-fact-drop" style="margin-top:8px;">
      <div class="mystery-drop-head">
        <span class="mystery-drop-kicker">🎁 FACT UNLOCKED!</span>
        <div>
          <span class="fact-badge-pill">${badge}</span>
          <span class="fact-new-pill" style="margin-right:0;">${f.isBrandNew ? '✨ NEW!' : 'FACT ' + f.index + '/' + f.total}</span>
        </div>
      </div>
      <div class="mystery-drop-text"><strong style="color:var(--gold);">${f.vehicle.name}:</strong> ${f.text}</div>
      <div class="fact-actions-row">
        <button type="button" class="speak-fact-btn" onclick="window.speakModuleFact('${kind}')">🔊 Listen</button>
      </div>
    </div>`;
  }

  window.speakModuleFact = function (kind) {
    const f = kind === 'md' ? _mdLastFact : _puzLastFact;
    if (!f || !window.speak) return;
    if (window.sfxTap) window.sfxTap();
    window.speak(`${f.vehicle ? f.vehicle.name + ': ' : ''}${f.text}`, { mood: 'fact' });
  };

  function pickPuzzleAnswer(btn, val, p) {
    if (_puzLocked) return;
    _puzLocked = true;
    if (val === p.ans) {
      btn.classList.add('correct');
      _puzScore++;
      window.sfxCorrect();
      const factObj = p.vehicleId ? fetchModuleFact(p.vehicleId) : null;
      _puzLastFact = factObj;
      if (window.renderTopbar) window.renderTopbar();
      const factHtml = renderModuleFactHtml(factObj, 'puz');
      document.getElementById('puzFeedback').innerHTML =
        `<div style="color:var(--green);">⚡ CRACKED IT! ${p.explain}</div>${factHtml}
         <div class="row" style="margin-top:8px;"><button class="btn cyan" style="padding:8px 18px;" onclick="window.nextCategoryPuzzle()">Next Puzzle →</button></div>`;
    } else {
      btn.classList.add('wrong');
      window.sfxWrong();
      document.querySelectorAll('#puzChoices .choice-btn').forEach(b => {
        b.classList.add('disabled');
        if (parseInt(b.dataset.val, 10) === p.ans) b.classList.add('reveal');
      });
      document.getElementById('puzFeedback').innerHTML = `<div class="explainer-pill">🔧 Answer: ${p.explain}</div>`;
      setTimeout(() => { _puzIdx++; renderCurrentPuzzle(); }, 1850);
    }
  }

  function finishCategoryPuzzle() {
    const pct = _puzScore / _puzList.length;
    const earned = pct >= 0.875 ? 3 : pct >= 0.7 ? 2 : pct >= 0.5 ? 1 : 0;
    const puzProg = window.getPuzzleProgress();
    const prev = puzProg[_puzCat.id] || { stars: 0, best: 0 };
    puzProg[_puzCat.id] = {
      stars: Math.max(prev.stars, earned),
      best: Math.max(prev.best, _puzScore)
    };
    window.saveExtraProgress();
    window.renderTopbar();

    const catIdx = PUZZLE_CATEGORIES.findIndex(c => c.id === _puzCat.id);
    const nextCat = PUZZLE_CATEGORIES[(catIdx + 1) % PUZZLE_CATEGORIES.length];
    const victoryFact = fetchModuleFact(_puzCat.heroVehicle);
    _puzLastFact = victoryFact;
    window.renderTopbar();

    if (earned >= 1) {
      window.sfxFanfare();
      if (window.sfxCrateOpen) window.sfxCrateOpen();
      window.burstConfetti(100);
    }
    document.getElementById('puzBody').innerHTML = `
      <div style="text-align:center; padding:12px;">
        <div style="width:190px; margin:0 auto;">${window.svgVehicleById(_puzCat.heroVehicle)}</div>
        <h3 style="font-size:1.6rem; color:var(--gold); margin:8px 0 4px;">${earned >= 1 ? '🏆 Puzzle Pack Complete!' : '🔧 Great Practice!'}</h3>
        <div style="font-size:2.4rem; letter-spacing:6px; margin:6px 0;">${'⭐'.repeat(earned)}${'☆'.repeat(3 - earned)}</div>
        <div style="font-size:1.1rem; font-weight:800; margin-bottom:10px;">Score: ${_puzScore} / ${_puzList.length} • Stars added to Hangar unlocks!</div>
        ${victoryFact ? `<div style="max-width:520px; margin:0 auto 14px;">${renderModuleFactHtml(victoryFact, 'puz')}</div>` : ''}
        <div class="row">
          <button class="btn big green" onclick="window.startCategoryPuzzle('${nextCat.id}')">➡️ Next Pack: ${nextCat.title}</button>
          <button class="btn big" onclick="window.startCategoryPuzzle('${_puzCat.id}')">🔄 New Puzzle Set</button>
          <button class="btn cyan" onclick="window.openHangar()">🏁 Check Hangar Unlocks</button>
          <button class="btn secondary" onclick="window.goHome()">🏠 Map</button>
        </div>
      </div>`;
  }

  // ============================================================================
  // 2-DIGIT & 3-DIGIT MULTIPLICATION TEACHING (AREA-BOX BLUEPRINT) + RACE
  // ============================================================================
  let _mdLevel = 'm2x1';
  let _mdProblem = null;
  let _mdStepIdx = 0;

  function renderMultiDigitHome() {
    const wrap = document.getElementById('zonesWrap');
    const mdProg = window.getMultiDigitProgress();
    wrap.innerHTML = `
      <div class="zone-block">
        <div class="zone-header">
          <div class="zone-title">🔢 2-Digit & 3-Digit Multiplication Academy</div>
          <div class="zone-pill">Hangar Blueprint Box Method — Zero Stress!</div>
        </div>
        <div class="stage-list" id="mdLevelList"></div>
      </div>`;
    const list = document.getElementById('mdLevelList');
    MULTI_LEVELS.forEach(lv => {
      const stars = mdProg[lv.id]?.stars || 0;
      const el = document.createElement('div');
      el.className = 'stage-card' + (stars >= 1 ? ' completed' : ' recommended');
      el.innerHTML = `
        <div class="stage-num-badge">${lv.num}</div>
        <div class="stage-info">
          <div class="stage-title">
            <span>${lv.title}</span>
            <span class="stage-pill next">${lv.tag}</span>
            <span style="font-size:0.9rem; color:var(--cyan); font-weight:900;">e.g. ${lv.example}</span>
          </div>
          <div class="stage-desc">${lv.desc}</div>
          <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <button class="btn cyan" style="padding:8px 14px; font-size:0.86rem;" onclick="event.stopPropagation(); window.openMultiDigitLab('${lv.id}')">🧠 Step-by-Step Lab</button>
            <button class="btn" style="padding:8px 14px; font-size:0.86rem;" onclick="event.stopPropagation(); window.startMultiDigitRace('${lv.id}')">🏁 10-Q Speed Race</button>
            <span style="font-size:0.92rem; letter-spacing:2px;">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>
          </div>
        </div>
      `;
      el.onclick = () => { window.sfxTap(); openMultiDigitLab(lv.id); };
      list.appendChild(el);
    });
  }

  window.nextCategoryPuzzle = function () {
    window.sfxTap();
    _puzIdx++;
    renderCurrentPuzzle();
  };

  function makeMultiDigitProblem(levelId) {
    // Pick a real km/h vehicle from VEHICLES_DB to tie 2D & 3D math to real speed/distance!
    const kmhVehicles = (window.VEHICLES_DB || []).filter(v => v.unit === 'km/h' && v.maxNum >= 210 && v.maxNum <= 999);
    const veh = pickOne(kmhVehicles.length ? kmhVehicles : window.VEHICLES_DB);
    let a, b, missionStory;
    if (levelId === 'm2x1') {
      a = randInt(12, 89); if (a % 10 === 0) a += 3;
      b = randInt(2, 9);
      missionStory = `${veh.type === 'air' ? '✈️' : '🏎️'} <strong>${veh.name}</strong> completes <strong>${b}</strong> runs of <strong>${a} km</strong> each — total distance?`;
    } else if (levelId === 'm2x2') {
      a = randInt(12, 49); if (a % 10 === 0) a += 2;
      b = randInt(11, 29); if (b % 10 === 0) b += 3;
      missionStory = `${veh.type === 'air' ? '✈️' : '🏎️'} <strong>${veh.name}</strong> fleet: <strong>${b}</strong> squads × <strong>${a} km</strong> test loop!`;
    } else if (levelId === 'm3x1') {
      // Use the vehicle's ACTUAL 3-digit top speed (e.g. 306 km/h McMurtry, 531 km/h Jesko, 657 km/h Spitfire, 988 km/h Boeing 747)!
      a = (veh.maxNum >= 110 && veh.maxNum <= 995) ? veh.maxNum : randInt(124, 689);
      if (a % 10 === 0) a += 4;
      b = randInt(2, 7);
      missionStory = `${veh.type === 'air' ? '✈️' : '🏎️'} REAL SPEED MISSION: <strong>${veh.name}</strong> ${veh.type === 'air' ? 'flies' : 'drives'} at <strong>${a} km/h</strong> for <strong>${b} hours</strong> — how many km?`;
    } else {
      a = (veh.maxNum >= 110 && veh.maxNum <= 490) ? veh.maxNum : randInt(112, 345);
      if (a % 10 === 0) a += 5;
      b = randInt(11, 18);
      missionStory = `${veh.type === 'air' ? '✈️' : '🏎️'} ORBITAL DISTANCE: <strong>${veh.name}</strong> cruises <strong>${a} km</strong> per stage × <strong>${b} stages</strong>!`;
    }
    const cols = a >= 100
      ? [Math.floor(a / 100) * 100, Math.floor((a % 100) / 10) * 10, a % 10].filter(x => x > 0)
      : [Math.floor(a / 10) * 10, a % 10].filter(x => x > 0);
    const rows = b >= 10
      ? [Math.floor(b / 10) * 10, b % 10].filter(x => x > 0)
      : [b];

    const cells = [];
    rows.forEach((r, ri) => {
      cols.forEach((c, ci) => {
        cells.push({ r, c, ri, ci, val: r * c, solved: false });
      });
    });
    return { levelId, a, b, ans: a * b, cols, rows, cells, sumSolved: false, vehicle: veh, missionStory, unlockedFact: null };
  }

  function openMultiDigitLab(levelId) {
    _mdLevel = levelId;
    _mdProblem = makeMultiDigitProblem(levelId);
    _mdStepIdx = 0;
    const lv = MULTI_LEVELS.find(l => l.id === levelId);
    document.getElementById('mdTitle').textContent = `🔢 ${lv.title} — ${lv.tag}`;
    renderMultiDigitLab();
    window.showSection('multiDigitLab');
    window.speak(`Let's break ${ _mdProblem.a } times ${ _mdProblem.b } into easy blueprint boxes!`);
  }

  function renderMultiDigitLab() {
    const p = _mdProblem;
    const body = document.getElementById('mdBody');
    const colColors = p.cols.length === 3 ? ['#c084fc', '#ffd000', '#00f5d4'] : ['#ffd000', '#00f5d4'];

    // Build Blueprint Grid HTML
    let gridHtml = `<div style="display:inline-grid; grid-template-columns: 56px repeat(${p.cols.length}, minmax(76px, 110px)); gap:8px; margin:12px auto;">`;
    gridHtml += `<div class="hud-chip" style="color:var(--gold); display:flex; align-items:center; justify-content:center; font-size:1.1rem;">×</div>`;
    p.cols.forEach((c, ci) => {
      gridHtml += `<div class="hud-chip" style="color:${colColors[ci]}; border-color:${colColors[ci]}; text-align:center; font-size:1.1rem;">${c}</div>`;
    });

    p.rows.forEach((r, ri) => {
      gridHtml += `<div class="hud-chip" style="color:var(--sky); border-color:var(--sky); display:flex; align-items:center; justify-content:center; font-size:1.1rem;">${r}</div>`;
      p.cols.forEach((c, ci) => {
        const idx = ri * p.cols.length + ci;
        const cell = p.cells[idx];
        const isCurrent = (_mdStepIdx === idx);
        gridHtml += `
          <div style="
            padding:12px 6px; border-radius:12px; text-align:center; font-weight:900;
            background:${cell.solved ? 'rgba(34,197,94,0.22)' : isCurrent ? 'rgba(255,208,0,0.22)' : 'rgba(255,255,255,0.06)'};
            border:2px solid ${cell.solved ? 'var(--green)' : isCurrent ? 'var(--gold)' : 'rgba(255,255,255,0.14)'};
            box-shadow:${isCurrent ? '0 0 18px rgba(255,208,0,0.35)' : 'none'};
          ">
            <div style="font-size:0.72rem; color:var(--muted);">${c} × ${r}</div>
            <div style="font-size:1.25rem; color:${cell.solved ? 'var(--green)' : 'var(--gold)'}; margin-top:2px;">
              ${cell.solved ? cell.val : (isCurrent ? '?' : '···')}
            </div>
          </div>`;
      });
    });
    gridHtml += `</div>`;

    // Active step prompt + 4 smart choices
    let stepPanel = '';
    if (_mdStepIdx < p.cells.length) {
      const cell = p.cells[_mdStepIdx];
      const baseC = cell.c >= 100 ? cell.c / 100 : (cell.c >= 10 ? cell.c / 10 : cell.c);
      const baseR = cell.r >= 10 ? cell.r / 10 : cell.r;
      const zeros = (cell.c >= 100 ? 2 : cell.c >= 10 ? 1 : 0) + (cell.r >= 10 ? 1 : 0);
      const zeroTip = zeros > 0
        ? `Easy Trick: Do ${baseC} × ${baseR} = ${baseC * baseR}, then weld ${zeros} zero${zeros > 1 ? 's' : ''} → ${'0'.repeat(zeros)}!`
        : `Basic fact: ${cell.c} × ${cell.r}!`;
      const opts = makeChoices(cell.val, Math.max(10, cell.r));
      stepPanel = `
        <div class="trick-panel">
          <div class="vehicle-tag">STEP ${_mdStepIdx + 1} OF ${p.cells.length + 1} — FILL THE GLOWING BAY</div>
          <div style="font-size:1.65rem; font-weight:900; margin:6px 0;">${cell.c} × ${cell.r} = <span style="color:var(--gold)">?</span></div>
          <div style="color:var(--cyan); font-size:0.9rem; margin-bottom:12px;">💡 ${zeroTip}</div>
          <div class="choices-grid">
            ${opts.map(o => `<button class="choice-btn" style="padding:14px 8px; font-size:1.5rem;" onclick="window.answerMdStep(${o}, ${cell.val}, this)">${o}</button>`).join('')}
          </div>
        </div>`;
    } else if (!p.sumSolved) {
      const partsStr = p.cells.map(c => c.val).join(' + ');
      const opts = makeChoices(p.ans, 10);
      stepPanel = `
        <div class="trick-panel" style="border-color:var(--cyan);">
          <div class="vehicle-tag">FINAL STEP — ADD ALL BAYS TO LAUNCH!</div>
          <div style="font-size:1.45rem; font-weight:900; margin:8px 0;">${partsStr} = <span style="color:var(--cyan)">?</span></div>
          <div style="color:var(--gold); font-size:0.9rem; margin-bottom:12px;">💡 Add the biggest tanks first, then the small ones!</div>
          <div class="choices-grid">
            ${opts.map(o => `<button class="choice-btn" style="padding:14px 8px; font-size:1.5rem;" onclick="window.answerMdSum(${o}, ${p.ans}, this)">${o}</button>`).join('')}
          </div>
        </div>`;
    } else {
      const partsStr = p.cells.map(c => c.val).join(' + ');
      const f = p.unlockedFact;
      _mdLastFact = f;
      const factHtml = f ? `<div style="margin:10px 0;">${renderModuleFactHtml(f, 'md')}</div>` : '';
      stepPanel = `
        <div class="trick-panel" style="border-color:var(--green); background:rgba(34,197,94,0.12);">
          <div style="font-size:1.65rem; font-weight:900; color:var(--green);">🚀 LAUNCHED! ${p.a} × ${p.b} = ${p.ans}!</div>
          <div style="color:#cbd5e1; margin:6px 0 8px;">${partsStr} = <strong>${p.ans}</strong></div>
          ${factHtml}
          <div class="row">
            <button class="btn big cyan" onclick="window.openMultiDigitLab('${p.levelId}')">🎲 New Real-Speed Mission</button>
            <button class="btn big" onclick="window.startMultiDigitRace('${p.levelId}')">🏁 Race This Level (10 Q)!</button>
          </div>
        </div>`;
    }

    body.innerHTML = `
      <div style="text-align:center;">
        ${p.vehicle ? `<div style="width:155px; margin:0 auto 4px;">${window.svgVehicleById(p.vehicle.id)}</div>` : ''}
        ${p.missionStory ? `<div style="font-size:0.96rem; color:#e2e8f0; margin-bottom:8px;">${p.missionStory}</div>` : ''}
        <div class="odometer" style="margin:0 0 10px; font-size:1.8rem;">
          <span class="hl">${p.a}</span> × <span class="hl">${p.b}</span> = ${p.sumSolved ? `<span style="color:var(--green);">${p.ans}</span>` : '<span style="color:var(--cyan);">?</span>'}
        </div>
        <div style="color:var(--muted); font-size:0.88rem; margin-bottom:4px;">
          Split <strong>${p.a}</strong> = (${p.cols.join(' + ')}) ${p.rows.length > 1 ? `and <strong>${p.b}</strong> = (${p.rows.join(' + ')})` : ''}
        </div>
        ${gridHtml}
      </div>
      ${stepPanel}
    `;
  }

  function answerMdStep(val, ans, btn) {
    if (val === ans) {
      btn.classList.add('correct');
      window.sfxCorrect();
      _mdProblem.cells[_mdStepIdx].solved = true;
      _mdStepIdx++;
      setTimeout(renderMultiDigitLab, 420);
    } else {
      btn.classList.add('wrong');
      window.sfxWrong();
      setTimeout(() => btn.classList.remove('wrong'), 420);
    }
  }

  function answerMdSum(val, ans, btn) {
    if (val === ans) {
      btn.classList.add('correct');
      _mdProblem.sumSolved = true;
      if (_mdProblem.vehicle && window.FactEngine) {
        _mdProblem.unlockedFact = fetchModuleFact(_mdProblem.vehicle.id);
        _mdLastFact = _mdProblem.unlockedFact;
        if (window.renderTopbar) window.renderTopbar();
      }
      window.sfxFanfare();
      if (window.sfxCrateOpen) window.sfxCrateOpen();
      window.burstConfetti(70);
      window.speak(`Awesome! ${_mdProblem.a} times ${_mdProblem.b} equals ${_mdProblem.ans}!`);
      setTimeout(renderMultiDigitLab, 450);
    } else {
      btn.classList.add('wrong');
      window.sfxWrong();
      setTimeout(() => btn.classList.remove('wrong'), 420);
    }
  }

  function startMultiDigitRace(levelId) {
    const qs = [];
    for (let i = 0; i < 10; i++) {
      const p = makeMultiDigitProblem(levelId);
      const hintParts = p.cells.map(c => `(${c.c}×${c.r}=${c.val})`).join(' + ');
      qs.push({
        op: '×', a: p.a, b: p.b, ans: p.ans,
        table: null, factor: null,
        customStory: p.missionStory,
        vehicleId: p.vehicle ? p.vehicle.id : null,
        customHint: `Split: ${p.cols.join('+')} × ${p.rows.join('+')}`,
        customExplain: hintParts + ` = ${p.ans}`
      });
    }
    window.launchMultiDigitRace(levelId, qs);
  }

  // Expose globally
  window.PUZZLE_CATEGORIES = PUZZLE_CATEGORIES;
  window.MULTI_LEVELS = MULTI_LEVELS;
  window.renderPuzzlesHome = renderPuzzlesHome;
  window.startCategoryPuzzle = startCategoryPuzzle;
  window.renderMultiDigitHome = renderMultiDigitHome;
  window.openMultiDigitLab = openMultiDigitLab;
  window.answerMdStep = answerMdStep;
  window.answerMdSum = answerMdSum;
  window.startMultiDigitRace = startMultiDigitRace;
})();
