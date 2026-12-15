// ============================================================================
// REAL-WORLD GARAGE & SKY HANGAR DATABASE (54 CARS + 54 AIRCRAFTS = 108 TOTAL)
// Parametric high-detail SVG renderer with 16 authentic body/hull archetypes
// ============================================================================
(function () {
  let _svgUid = 0;

  function renderArchetypeSvg(arch, c1, c2, acc, badge) {
    const uid = ++_svgUid;
    const gBody = `gb_${uid}`;
    const gGlass = `gg_${uid}`;
    const gFlame = `gf_${uid}`;
    const defs = `<defs>
      <linearGradient id="${gBody}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient>
      <linearGradient id="${gGlass}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>
      <linearGradient id="${gFlame}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="${acc}" stop-opacity="0"/><stop offset="55%" stop-color="#fb923c"/><stop offset="100%" stop-color="#fef08a"/></linearGradient>
    </defs>`;

    const tag = badge ? `<text x="108" y="61" fill="#fff" opacity="0.92" font-size="9.5" font-weight="900" font-family="sans-serif" text-anchor="middle">${badge}</text>` : '';

    switch (arch) {
      // ---------- CAR ARCHETYPES (8) ----------
      case 'fancar': // McMurtry Spéirling — compact ultra-low fan car with giant rear wing & downforce skirt
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="110" cy="84" rx="76" ry="7" fill="#000" opacity="0.5"/>
          <path d="M18 44 L44 44 L40 60 L20 60 Z" fill="${acc}" stroke="#fff" stroke-width="1.4"/>
          <path d="M26 70 L36 52 L68 42 L94 26 L134 26 L168 46 L196 56 L198 72 L26 72 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="2"/>
          <path d="M94 30 L132 30 L154 46 L78 46 Z" fill="#020617" stroke="${acc}" stroke-width="1.5"/>
          <circle cx="34" cy="64" r="6" fill="#00f5d4" stroke="#fff" stroke-width="1.5"/>
          <path d="M14 73 L46 73" stroke="#00f5d4" stroke-width="3" stroke-dasharray="5 3"/>
          <circle cx="64" cy="72" r="14" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/><circle cx="64" cy="72" r="5" fill="${acc}"/>
          <circle cx="158" cy="72" r="14" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/><circle cx="158" cy="72" r="5" fill="${acc}"/>
          ${tag}
        </svg>`;

      case 'hyper': // Koenigsegg / Bugatti / Pagani / Aston Valkyrie — dramatic low hypercar
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="110" cy="84" rx="90" ry="7" fill="#000" opacity="0.48"/>
          <path d="M14 40 L42 38 L36 54 L16 54 Z" fill="${acc}"/>
          <path d="M16 68 L34 50 L74 36 L136 33 L188 50 L210 60 L208 72 L16 72 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="2"/>
          <path d="M84 37 L134 36 L166 50 L68 50 Z" fill="url(#${gGlass})" stroke="#e0f2fe" stroke-width="1.4"/>
          <path d="M44 56 L166 56" stroke="${acc}" stroke-width="3.5" stroke-linecap="round"/>
          <ellipse cx="204" cy="62" rx="6" ry="3" fill="#fef08a"/>
          <circle cx="58" cy="72" r="15" fill="#0f172a" stroke="${acc}" stroke-width="3"/><circle cx="58" cy="72" r="6" fill="#fff"/>
          <circle cx="168" cy="72" r="15" fill="#0f172a" stroke="${acc}" stroke-width="3"/><circle cx="168" cy="72" r="6" fill="#fff"/>
          ${tag}
        </svg>`;

      case 'gt': // BMW M / Mercedes-AMG / Aston Martin / Porsche — aggressive GT coupe
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="110" cy="84" rx="86" ry="7" fill="#000" opacity="0.45"/>
          <path d="M18 46 L38 46 L34 54 L18 54 Z" fill="${acc}"/>
          <path d="M18 68 L28 50 L62 44 L92 27 L148 27 L178 46 L206 54 L208 72 L18 72 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.9"/>
          <path d="M94 32 L144 32 L166 46 L76 46 Z" fill="url(#${gGlass})" stroke="#fff" stroke-width="1.3"/>
          <rect x="44" y="54" width="132" height="4.5" rx="2" fill="${acc}"/>
          <ellipse cx="203" cy="59" rx="5" ry="3.2" fill="#fef08a"/>
          <circle cx="60" cy="72" r="15" fill="#0f172a" stroke="#64748b" stroke-width="3"/><circle cx="60" cy="72" r="6" fill="${acc}"/>
          <circle cx="164" cy="72" r="15" fill="#0f172a" stroke="#64748b" stroke-width="3"/><circle cx="164" cy="72" r="6" fill="${acc}"/>
          ${tag}
        </svg>`;

      case 'f1': // Formula 1 / Track Open-Wheel
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="110" cy="84" rx="90" ry="7" fill="#000" opacity="0.45"/>
          <path d="M14 34 L42 34 L38 56 L18 56 Z" fill="${acc}" stroke="#fff" stroke-width="1.3"/>
          <path d="M24 56 L72 48 L108 38 L142 46 L206 60 L206 72 L24 72 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.8"/>
          <path d="M188 58 L214 58 L212 72 L188 72 Z" fill="${acc}"/>
          <circle cx="106" cy="46" r="8" fill="#fff"/><rect x="100" y="44" width="14" height="5" rx="2" fill="#0ea5e9"/>
          <circle cx="52" cy="70" r="17" fill="#0f172a" stroke="#94a3b8" stroke-width="3.5"/><circle cx="52" cy="70" r="6" fill="${acc}"/>
          <circle cx="170" cy="71" r="16" fill="#0f172a" stroke="#94a3b8" stroke-width="3.5"/><circle cx="170" cy="71" r="6" fill="${acc}"/>
          ${tag}
        </svg>`;

      case 'classic': // Aston DB5 / Mercedes 300 SL / Ferrari F40 / Lamborghini Countach
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="110" cy="84" rx="84" ry="7" fill="#000" opacity="0.45"/>
          <path d="M20 68 C22 50 48 46 68 44 L94 28 C118 26 144 28 164 46 L200 50 C208 54 208 68 202 72 L20 72 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="2"/>
          <path d="M96 33 L142 33 L158 46 L78 46 Z" fill="url(#${gGlass})" stroke="#fff" stroke-width="1.3"/>
          <line x1="36" y1="56" x2="192" y2="56" stroke="${acc}" stroke-width="3"/>
          <circle cx="60" cy="72" r="14" fill="#0f172a" stroke="#cbd5e1" stroke-width="3.2"/><circle cx="60" cy="72" r="6" fill="${acc}"/>
          <circle cx="164" cy="72" r="14" fill="#0f172a" stroke="#cbd5e1" stroke-width="3.2"/><circle cx="164" cy="72" r="6" fill="${acc}"/>
          ${tag}
        </svg>`;

      case 'lemans': // Endurance Prototype (Ferrari 499P, Porsche 919, BMW V12 LMR, Mercedes AMG ONE)
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="110" cy="84" rx="92" ry="7" fill="#000" opacity="0.48"/>
          <path d="M16 36 L44 36 L40 54 L18 54 Z" fill="${acc}"/>
          <path d="M62 42 L94 26 L108 42 Z" fill="${acc}" opacity="0.85"/>
          <path d="M18 68 L36 48 L88 32 L144 36 L208 56 L208 72 L18 72 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.9"/>
          <path d="M92 36 L142 38 L168 52 L74 52 Z" fill="#0f172a" stroke="${acc}" stroke-width="1.5"/>
          <circle cx="56" cy="72" r="15" fill="#0f172a" stroke="${acc}" stroke-width="3"/><circle cx="56" cy="72" r="6" fill="#fff"/>
          <circle cx="168" cy="72" r="15" fill="#0f172a" stroke="${acc}" stroke-width="3"/><circle cx="168" cy="72" r="6" fill="#fff"/>
          ${tag}
        </svg>`;

      case 'monster': // Mercedes G63 6x6 / Monster / Offroad Trophy
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="110" cy="88" rx="92" ry="6" fill="#000" opacity="0.45"/>
          <path d="M22 52 L22 34 L88 34 L106 18 L156 18 L174 36 L202 42 L202 60 L22 60 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="2"/>
          <path d="M110 23 L152 23 L166 36 L102 36 Z" fill="url(#${gGlass})" stroke="#fff" stroke-width="1.4"/>
          <circle cx="48" cy="70" r="17" fill="#0f172a" stroke="#64748b" stroke-width="4"/><circle cx="48" cy="70" r="6" fill="${acc}"/>
          <circle cx="110" cy="70" r="17" fill="#0f172a" stroke="#64748b" stroke-width="4"/><circle cx="110" cy="70" r="6" fill="${acc}"/>
          <circle cx="172" cy="70" r="17" fill="#0f172a" stroke="#64748b" stroke-width="4"/><circle cx="172" cy="70" r="6" fill="${acc}"/>
          ${tag}
        </svg>`;

      case 'dragster': // Bloodhound LSR / Jet Dragster / Rocket Sled
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="112" cy="84" rx="92" ry="7" fill="#000" opacity="0.45"/>
          <path d="M2 58 L28 46 L28 70 Z" fill="url(#${gFlame})"/>
          <path d="M26 32 L48 32 L42 54 L24 54 Z" fill="${acc}"/>
          <path d="M26 52 L92 42 L214 60 L214 72 L26 72 Z" fill="url(#${gBody})" stroke="#fff" stroke-width="1.8"/>
          <ellipse cx="86" cy="46" rx="18" ry="7" fill="#0f172a" stroke="${acc}" stroke-width="2"/>
          <circle cx="48" cy="70" r="18" fill="#0f172a" stroke="${acc}" stroke-width="3.5"/><circle cx="48" cy="70" r="6" fill="#fff"/>
          <circle cx="192" cy="74" r="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
          ${tag}
        </svg>`;

      // ---------- AIRCRAFT ARCHETYPES (8) ----------
      case 'airliner': // Boeing 747, 787, 777X, Airbus A380, A350, C-17
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <path d="M36 46 L20 14 L46 14 L72 44 Z" fill="${c2}" stroke="${acc}" stroke-width="1.6"/>
          <path d="M26 48 L168 42 C196 42 214 52 216 58 C214 66 196 68 168 68 L30 66 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.8"/>
          <path d="M174 47 L194 50 L192 56 L172 54 Z" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
          <line x1="58" y1="54" x2="164" y2="54" stroke="#0f172a" stroke-width="3" stroke-dasharray="4 3"/>
          <path d="M88 60 L144 60 L96 86 L62 78 Z" fill="${c2}" stroke="#fff" stroke-width="1.4"/>
          <ellipse cx="108" cy="72" rx="14" ry="5" fill="#334155" stroke="${acc}" stroke-width="1.5"/>
          <ellipse cx="136" cy="69" rx="12" ry="4.5" fill="#334155" stroke="${acc}" stroke-width="1.5"/>
          ${tag}
        </svg>`;

      case 'warbird': // Supermarine Spitfire, P-51 Mustang, Corsair, Hurricane, Stunt Plane
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="212" cy="54" rx="3.5" ry="22" fill="#e2e8f0" opacity="0.72"/>
          <path d="M202 48 L216 54 L202 60 Z" fill="${acc}"/>
          <path d="M34 48 L24 22 L44 22 L58 46 Z" fill="${c2}" stroke="${acc}" stroke-width="1.5"/>
          <path d="M28 50 L102 42 L204 46 L204 62 L102 66 L28 60 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.8"/>
          <path d="M96 42 C106 30 130 30 142 42 Z" fill="url(#${gGlass})" stroke="#fff" stroke-width="1.4"/>
          <path d="M104 58 L156 58 L126 84 L88 80 Z" fill="${c2}" stroke="${acc}" stroke-width="1.5"/>
          <circle cx="72" cy="54" r="8" fill="#ef4444" stroke="#fff" stroke-width="2"/><circle cx="72" cy="54" r="3.5" fill="#1d4ed8"/>
        </svg>`;

      case 'fighter': // F-22, F-35, F-15, F-16, F-14, Typhoon, Rafale, Tejas
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <path d="M4 52 L36 44 L36 60 Z" fill="url(#${gFlame})"/>
          <path d="M48 44 L30 14 L64 16 L84 44 Z" fill="${c2}" stroke="${acc}" stroke-width="1.5"/>
          <path d="M34 52 L72 38 L158 40 L214 53 L158 64 L64 64 Z" fill="url(#${gBody})" stroke="#e0f2fe" stroke-width="1.8"/>
          <path d="M98 46 L76 84 L118 82 L148 58 Z" fill="${c2}" stroke="${acc}" stroke-width="1.5"/>
          <ellipse cx="148" cy="43" rx="23" ry="7" fill="${acc}" stroke="#fff" stroke-width="1.5"/>
          <line x1="72" y1="53" x2="168" y2="53" stroke="${acc}" stroke-width="2.6"/>
        </svg>`;

      case 'stealth': // B-2 Spirit, B-21 Raider, F-117 Nighthawk, Darkstar
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <path d="M6 52 L34 46 L34 58 Z" fill="url(#${gFlame})"/>
          <polygon points="28,52 88,16 144,36 216,52 144,68 88,88" fill="url(#${gBody})" stroke="${acc}" stroke-width="2"/>
          <polygon points="108,42 154,45 174,52 154,59 108,62" fill="#020617" stroke="${acc}" stroke-width="1.5"/>
          <polyline points="54,52 120,52 198,52" fill="none" stroke="${acc}" stroke-width="1.8" opacity="0.8"/>
        </svg>`;

      case 'delta': // Concorde, XB-70, X-59, Mirage, Supersonic Cruiser
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <path d="M2 56 L32 49 L32 63 Z" fill="url(#${gFlame})"/>
          <path d="M36 50 L24 18 L48 18 L68 48 Z" fill="${c2}" stroke="${acc}" stroke-width="1.5"/>
          <path d="M30 54 L162 45 L218 60 L158 64 L30 64 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.8"/>
          <path d="M58 58 L152 56 L92 86 L46 76 Z" fill="${c2}" stroke="${acc}" stroke-width="1.5"/>
          <line x1="68" y1="55" x2="174" y2="53" stroke="${acc}" stroke-width="2.8"/>
        </svg>`;

      case 'twin': // SR-71 Blackbird, P-38 Lightning, Twin-Boom Hypersonic
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <path d="M2 40 L34 35 L34 45 Z" fill="url(#${gFlame})"/><path d="M2 66 L34 61 L34 71 Z" fill="url(#${gFlame})"/>
          <path d="M34 53 L84 40 L176 45 L216 53 L176 61 L84 66 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.8"/>
          <ellipse cx="78" cy="40" rx="34" ry="7" fill="${c2}" stroke="${acc}" stroke-width="1.6"/>
          <ellipse cx="78" cy="66" rx="34" ry="7" fill="${c2}" stroke="${acc}" stroke-width="1.6"/>
          <ellipse cx="160" cy="50" rx="17" ry="5" fill="${acc}" stroke="#fff" stroke-width="1.3"/>
        </svg>`;

      case 'chopper': // AH-64 Apache, CH-47 Chinook, Black Hawk, V-22 Osprey
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <rect x="42" y="14" width="154" height="5" rx="2.5" fill="#e2e8f0"/>
          <rect x="115" y="18" width="8" height="16" fill="#94a3b8"/>
          <path d="M20 44 L94 46 L94 56 L24 56 Z" fill="${c2}"/>
          <circle cx="20" cy="48" r="13" fill="none" stroke="${acc}" stroke-width="3"/>
          <line x1="20" y1="35" x2="20" y2="61" stroke="#fff" stroke-width="2.4"/>
          <path d="M78 34 C106 26 168 30 188 52 C194 60 186 72 162 72 L90 72 C74 72 72 44 78 34 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="2"/>
          <path d="M132 36 C158 36 176 46 182 58 L132 58 Z" fill="url(#${gGlass})" stroke="#fff" stroke-width="1.4"/>
          <line x1="94" y1="72" x2="94" y2="84" stroke="#cbd5e1" stroke-width="3"/><line x1="158" y1="72" x2="158" y2="84" stroke="#cbd5e1" stroke-width="3"/>
          <line x1="78" y1="85" x2="180" y2="85" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
        </svg>`;

      case 'space': // Space Shuttle, X-15, Starship, Hypersonic Spaceplane
      default:
        return `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">${defs}
          <path d="M0 54 L36 40 L36 68 Z" fill="url(#${gFlame})"/>
          <path d="M40 48 L26 12 L56 14 L78 48 Z" fill="${c2}" stroke="${acc}" stroke-width="1.6"/>
          <path d="M34 44 L164 40 C196 40 214 50 216 58 C214 66 194 70 162 70 L34 70 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="2"/>
          <path d="M62 64 L150 64 L94 88 L46 78 Z" fill="${c2}" stroke="${acc}" stroke-width="1.5"/>
          <path d="M164 46 L186 50 L184 58 L162 56 Z" fill="#0f172a" stroke="#00f5d4" stroke-width="1.5"/>
          ${tag}
        </svg>`;
    }
  }

  // 54 REAL-WORLD CARS
  const CARS_RAW = [
    // Starters (immediately unlocked!)
    ['car_mcmurtry', 'McMurtry Spéirling', 'McMurtry', 'fancar', '#0f172a', '#334155', '#00f5d4', 'Electric Fan Car', '306 km/h', 306, 'km/h', 'starter', 'Uses twin suction fans to stick to the track — 0 to 100 km/h in 1.4s!'],
    ['car_bmw_m4', 'BMW M4 GT3', 'BMW', 'gt', '#2563eb', '#1e3a8a', '#ef4444', 'GT3 Racecar', '305 km/h', 305, 'km/h', 'starter', 'BMW M motorsport twin-turbo inline-6 track weapon!'],
    ['car_koenig_jesko', 'Koenigsegg Jesko Absolut', 'Koenigsegg', 'hyper', '#e2e8f0', '#64748b', '#f97316', 'Swedish Megacar', '531 km/h', 531, 'km/h', 'starter', 'Built to be the fastest Koenigsegg ever with a 1,600 hp twin-turbo V8!'],

    // Table unlocks (cars mapped to key tables + milestones)
    ['v_10', 'Bloodhound LSR', 'Bloodhound', 'dragster', '#f97316', '#2563eb', '#ffd000', 'Jet Rocket Car', '1,010 km/h', 1010, 'km/h', 10, 'Powered by a Eurofighter jet engine on wheels!'],
    ['v_4', 'Mercedes-AMG W15 F1', 'Mercedes', 'f1', '#1e293b', '#0f172a', '#00f5d4', 'Formula 1 Car', '370 km/h', 370, 'km/h', 4, 'Silver Arrow F1 racer with 1,000 hp hybrid turbo power!'],
    ['v_6', 'Mercedes G63 AMG 6×6', 'Mercedes', 'monster', '#22c55e', '#14532d', '#ffd000', '6-Wheel Monster', '210 km/h', 210, 'km/h', 6, 'Six giant off-road wheels driven by a twin-turbo V8!'],
    ['v_8', 'Aston Martin Valkyrie', 'Aston Martin', 'hyper', '#10b981', '#064e3b', '#bef264', 'V12 Hypercar', '402 km/h', 402, 'km/h', 8, 'Co-designed by Formula 1 legend Adrian Newey with a screaming V12!'],
    ['v_11', 'SSC Tuatara', 'SSC', 'dragster', '#2563eb', '#06b6d4', '#ffd000', 'Speed Record Car', '475 km/h', 475, 'km/h', 11, 'Jet-fighter aerodynamics built for 475+ km/h!'],
    ['v_14', 'BMW M Hybrid V8', 'BMW', 'lemans', '#f8fafc', '#1d4ed8', '#ef4444', 'Le Mans Prototype', '345 km/h', 345, 'km/h', 14, 'BMW 24-hour endurance rocket with M racing stripes!'],
    ['v_16', 'Bugatti Chiron Super Sport', 'Bugatti', 'hyper', '#1d4ed8', '#0f172a', '#f97316', 'W16 Quad-Turbo', '490 km/h', 490, 'km/h', 16, '16 cylinders and 4 turbos — first car past 300 mph!'],
    ['v_17', 'Hennessey Venom F5', 'Hennessey', 'hyper', '#ffd000', '#ca8a04', '#0f172a', 'V8 Megacar', '485 km/h', 485, 'km/h', 17, 'Named after the strongest F5 tornado — 1,817 horsepower!'],
    ['v_18', 'Mercedes-AMG ONE', 'Mercedes', 'lemans', '#94a3b8', '#334155', '#00f5d4', 'F1 Road Hypercar', '352 km/h', 352, 'km/h', 18, 'A real Formula 1 engine bolted inside a street-legal supercar!'],

    // BMW Fleet
    ['car_bmw_m3gtr', 'BMW M3 GTR', 'BMW', 'gt', '#cbd5e1', '#1d4ed8', '#38bdf8', 'V8 Legend', '295 km/h', 295, 'km/h', 'stars:2', 'Famous silver-and-blue V8 racing icon!'],
    ['car_bmw_m8', 'BMW M8 Competition', 'BMW', 'gt', '#0f172a', '#1e40af', '#ef4444', 'Twin-Turbo V8', '305 km/h', 305, 'km/h', 'stars:6', '617 hp luxury rocket coupe!'],
    ['car_bmw_m1', 'BMW M1 Procar', 'BMW', 'classic', '#f8fafc', '#cbd5e1', '#ef4444', 'Classic Mid-Engine', '310 km/h', 310, 'km/h', 'stars:10', 'BMW’s first supercar with wedge-shaped pop-up headlights!'],
    ['car_bmw_i8', 'BMW i8 Roadster', 'BMW', 'hyper', '#38bdf8', '#0f172a', '#00f5d4', 'Hybrid Supercar', '250 km/h', 250, 'km/h', 'stars:14', 'Futuristic butterfly-door hybrid sports car!'],
    ['car_bmw_m5cs', 'BMW M5 CS', 'BMW', 'gt', '#14532d', '#052e16', '#facc15', 'Super Sedan', '305 km/h', 305, 'km/h', 'stars:18', 'Gold-bronze wheels and 627 hp in a 4-door rocket!'],

    // Mercedes-AMG Fleet
    ['car_merc_gtbs', 'Mercedes-AMG GT Black', 'Mercedes', 'gt', '#f97316', '#9a3412', '#0f172a', 'Track Beast', '325 km/h', 325, 'km/h', 'stars:3', 'Giant carbon rear wing and 720 hp twin-turbo V8!'],
    ['car_merc_sls', 'Mercedes SLS Gullwing', 'Mercedes', 'classic', '#cbd5e1', '#475569', '#ef4444', 'Gullwing Coupe', '317 km/h', 317, 'km/h', 'stars:8', 'Doors open upward like seagull wings!'],
    ['car_merc_300sl', 'Mercedes 300 SL 1955', 'Mercedes', 'classic', '#e2e8f0', '#94a3b8', '#ef4444', 'Vintage Legend', '263 km/h', 263, 'km/h', 'stars:12', 'World’s fastest production car of 1955!'],
    ['car_merc_clk', 'Mercedes CLK GTR', 'Mercedes', 'lemans', '#cbd5e1', '#64748b', '#38bdf8', 'V12 GT1 Legend', '344 km/h', 344, 'km/h', 'stars:20', 'Only 28 built — a V12 Le Mans racecar for the road!'],
    ['car_merc_slr', 'Mercedes SLR McLaren', 'Mercedes', 'gt', '#334155', '#0f172a', '#fb923c', 'Side-Pipe Arrow', '334 km/h', 334, 'km/h', 'stars:24', 'Exhaust pipes blast right out behind the front wheels!'],

    // Koenigsegg Fleet
    ['car_koenig_regera', 'Koenigsegg Regera', 'Koenigsegg', 'hyper', '#dc2626', '#7f1d1d', '#ffd000', '1-Gear Megacar', '404 km/h', 404, 'km/h', 'stars:4', 'No traditional gearbox — accelerates straight to 400 km/h in ONE gear!'],
    ['car_koenig_agera', 'Koenigsegg Agera RS', 'Koenigsegg', 'hyper', '#f97316', '#0f172a', '#ffd000', 'Record Breaker', '447 km/h', 447, 'km/h', 'stars:9', 'Smashed the 0-400-0 km/h world speed record!'],
    ['car_koenig_gemera', 'Koenigsegg Gemera', 'Koenigsegg', 'gt', '#cbd5e1', '#334155', '#00f5d4', '4-Seat Megacar', '400 km/h', 400, 'km/h', 'stars:15', 'A 4-seat family car with 2,300 horsepower!'],
    ['car_koenig_cc850', 'Koenigsegg CC850', 'Koenigsegg', 'hyper', '#94a3b8', '#1e293b', '#facc15', 'Dual-Shift Hyper', '450 km/h', 450, 'km/h', 'stars:22', 'Switches between manual stick-shift AND automatic at the flick of a lever!'],

    // Aston Martin Fleet
    ['car_aston_db5', 'Aston Martin DB5', 'Aston Martin', 'classic', '#cbd5e1', '#64748b', '#38bdf8', 'Secret Agent Icon', '233 km/h', 233, 'km/h', 'stars:5', 'Most famous spy car in cinema history!'],
    ['car_aston_dbs', 'Aston Martin DBS 770', 'Aston Martin', 'gt', '#065f46', '#022c22', '#facc15', 'V12 Grand Tourer', '340 km/h', 340, 'km/h', 'stars:11', 'British Racing Green with 759 twin-turbo V12 horsepower!'],
    ['car_aston_vantage', 'Aston Martin Vantage GT3', 'Aston Martin', 'gt', '#84cc16', '#365314', '#0f172a', 'Lime Track Racer', '300 km/h', 300, 'km/h', 'stars:16', 'Neon lime British racing champion!'],
    ['car_aston_victor', 'Aston Martin Victor', 'Aston Martin', 'classic', '#14532d', '#0f172a', '#facc15', '1-of-1 V12 Beast', '322 km/h', 322, 'km/h', 'stars:26', 'Only ONE exists on Earth — 836 hp V12 manual!'],
    ['car_aston_amr24', 'Aston Martin AMR24 F1', 'Aston Martin', 'f1', '#059669', '#064e3b', '#bef264', 'Formula 1 Car', '365 km/h', 365, 'km/h', 'stars:30', 'Emerald green F1 speedster with neon lime aero!'],

    // Ferrari, Lamborghini, Porsche, McLaren, Bugatti, Pagani & Icons
    ['car_ferrari_f40', 'Ferrari F40', 'Ferrari', 'classic', '#ef4444', '#991b1b', '#ffd000', 'Twin-Turbo Icon', '324 km/h', 324, 'km/h', 'stars:7', 'First road car to break 200 mph — pure analog legend!'],
    ['car_ferrari_laferrari', 'Ferrari LaFerrari', 'Ferrari', 'hyper', '#dc2626', '#7f1d1d', '#fef08a', 'Hybrid V12', '352 km/h', 352, 'km/h', 'stars:13', '950 hp screaming V12 + electric F1 KERS boost!'],
    ['car_ferrari_499p', 'Ferrari 499P Le Mans', 'Ferrari', 'lemans', '#dc2626', '#991b1b', '#ffd000', 'Le Mans Winner', '345 km/h', 345, 'km/h', 'stars:21', 'Won the legendary 24 Hours of Le Mans!'],
    ['car_ferrari_sf90', 'Ferrari SF90 XX', 'Ferrari', 'hyper', '#ef4444', '#450a0a', '#fff', '1016 hp Hybrid', '320 km/h', 320, 'km/h', 'stars:28', 'Three electric motors plus a twin-turbo V8!'],
    ['car_lambo_revuelto', 'Lamborghini Revuelto', 'Lamborghini', 'hyper', '#f97316', '#c2410c', '#0f172a', 'V12 Hybrid Bull', '350 km/h', 350, 'km/h', 'stars:17', '1,001 hp scissor-door V12 flagship!'],
    ['car_lambo_svj', 'Lamborghini Aventador SVJ', 'Lamborghini', 'hyper', '#84cc16', '#4d7c0f', '#0f172a', 'Nürburgring King', '350 km/h', 350, 'km/h', 'stars:25', 'Active aero flaps bend wind around corners!'],
    ['car_lambo_countach', 'Lamborghini Countach', 'Lamborghini', 'classic', '#f8fafc', '#cbd5e1', '#ef4444', '80s Wedge Poster', '295 km/h', 295, 'km/h', 'stars:32', 'Invented the spaceship-wedge supercar look!'],
    ['car_porsche_gt3rs', 'Porsche 911 GT3 RS', 'Porsche', 'gt', '#f8fafc', '#e2e8f0', '#ef4444', 'Track Scalpel', '296 km/h', 296, 'km/h', 'stars:19', 'Giant DRS rear wing opens flat on straights just like F1!'],
    ['car_porsche_918', 'Porsche 918 Spyder', 'Porsche', 'hyper', '#cbd5e1', '#64748b', '#bef264', 'Hybrid Holy Trinity', '345 km/h', 345, 'km/h', 'stars:27', 'Top-exit exhaust shoots flames straight up behind the seats!'],
    ['car_porsche_919', 'Porsche 919 Hybrid Evo', 'Porsche', 'lemans', '#f8fafc', '#334155', '#ef4444', 'Track Record King', '369 km/h', 369, 'km/h', 'stars:35', 'Unleashed Le Mans monster faster than F1 at Spa!'],
    ['car_mclaren_f1', 'McLaren F1', 'McLaren', 'hyper', '#f59e0b', '#b45309', '#0f172a', '3-Seat Legend', '386 km/h', 386, 'km/h', 'stars:23', 'Driver sits right in the middle with real gold engine lining!'],
    ['car_mclaren_senna', 'McLaren Senna', 'McLaren', 'hyper', '#fb923c', '#1e293b', '#38bdf8', 'Aero Monster', '335 km/h', 335, 'km/h', 'stars:29', 'See-through glass panels in the doors so you see the asphalt fly by!'],
    ['car_mclaren_p1', 'McLaren P1', 'McLaren', 'hyper', '#facc15', '#ca8a04', '#0f172a', 'Twin-Turbo Hybrid', '350 km/h', 350, 'km/h', 'stars:34', '903 hp hypercar with shrinking-wing Race Mode!'],
    ['car_mclaren_solus', 'McLaren Solus GT', 'McLaren', 'fancar', '#f97316', '#0f172a', '#38bdf8', 'Single-Seat V10', '322 km/h', 322, 'km/h', 'stars:40', 'Sliding fighter-jet canopy on a 10,000 RPM V10 track missile!'],
    ['car_bugatti_bolide', 'Bugatti Bolide', 'Bugatti', 'lemans', '#1d4ed8', '#020617', '#38bdf8', 'X-Wing Track W16', '380 km/h', 380, 'km/h', 'stars:36', '1,600 hp track-only W16 with X-shaped tail lights!'],
    ['car_bugatti_tourbillon', 'Bugatti Tourbillon', 'Bugatti', 'hyper', '#0ea5e9', '#0f172a', '#ffd000', 'V16 Hybrid', '445 km/h', 445, 'km/h', 'stars:44', 'Swiss-watch speedometer gauges and 1,800 hp V16!'],
    ['car_pagani_zondar', 'Pagani Zonda R', 'Pagani', 'hyper', '#1e293b', '#020617', '#ffd000', 'Carbon Symphony', '375 km/h', 375, 'km/h', 'stars:38', 'Exposed carbon fiber and one of the loudest V12 screams on Earth!'],
    ['car_pagani_utopia', 'Pagani Utopia', 'Pagani', 'hyper', '#e2e8f0', '#94a3b8', '#f59e0b', 'Art on Wheels', '355 km/h', 355, 'km/h', 'stars:46', 'Quad-pipe titanium exhaust and handmade Italian art!'],
    ['car_rimac_nevera', 'Rimac Nevera', 'Rimac', 'hyper', '#38bdf8', '#1d4ed8', '#00f5d4', 'Electric Quad-Motor', '412 km/h', 412, 'km/h', 'stars:31', '4 electric motors (one per wheel!) — 1,914 horsepower!'],
    ['car_gtr_nismo', 'Nissan GT-R Nismo', 'Nissan', 'gt', '#f8fafc', '#94a3b8', '#ef4444', 'Godzilla AWD', '315 km/h', 315, 'km/h', 'stars:33', 'Nicknamed Godzilla for dominating racetracks worldwide!'],
    ['car_ford_gt', 'Ford GT Mk IV', 'Ford', 'lemans', '#2563eb', '#1e3a8a', '#f8fafc', 'Flying Buttress GT', '347 km/h', 347, 'km/h', 'stars:37', 'Air tunnels run right through the rear bodywork!'],
    ['car_viper_acr', 'Dodge Viper ACR', 'Dodge', 'gt', '#dc2626', '#111827', '#f8fafc', 'V10 Track Cobra', '285 km/h', 285, 'km/h', 'stars:42', 'Massive 8.4-liter V10 engine and huge race wing!'],
    ['car_redbull_rb17', 'Red Bull RB17 Hypercar', 'Red Bull', 'fancar', '#1e3a8a', '#0f172a', '#facc15', 'Fan-Assisted V10', '350 km/h', 350, 'km/h', 'stars:50', '15,000 RPM V10 track hypercar with F1 ground-effect aero!']
  ];

  // 54 REAL-WORLD AIRCRAFTS
  const AIRS_RAW = [
    // Starters (immediately unlocked!)
    ['air_spitfire', 'Supermarine Spitfire Mk IX', 'Spitfire', 'warbird', '#4d7c0f', '#365314', '#facc15', 'WWII Icon Fighter', '657 km/h', 657, 'km/h', 'starter', 'Famous elliptical wings and roaring Rolls-Royce Merlin V12 engine!'],
    ['air_boeing_747', 'Boeing 747-8 Queen', 'Boeing', 'airliner', '#f8fafc', '#2563eb', '#ef4444', 'Double-Deck Jumbo', '988 km/h', 988, 'km/h', 'starter', 'The Queen of the Skies with 4 massive jet engines and an upper deck!'],
    ['air_f22', 'Lockheed F-22 Raptor', 'Lockheed', 'fighter', '#38bdf8', '#1e3a8a', '#00f5d4', 'Stealth Air-Dominance', 'Mach 2.25', 2.25, 'Mach', 'starter', 'Supercruises past the speed of sound WITHOUT even using afterburners!'],

    // Table unlocks (aircrafts mapped to key tables + bosses)
    ['v_2', 'Lockheed P-38 Lightning', 'Lockheed', 'twin', '#cbd5e1', '#475569', '#facc15', 'Twin-Boom Warbird', '666 km/h', 666, 'km/h', 2, 'Two twin tails and two propellers — built for double speed!'],
    ['v_5', 'Boeing AH-64 Apache', 'Boeing', 'chopper', '#3f6212', '#1a2e05', '#fb923c', 'Attack Helicopter', '365 km/h', 365, 'km/h', 5, 'Pilot helmet tracks where they look to aim the nose sensor!'],
    ['v_1', 'F-16 Fighting Falcon', 'General Dynamics', 'fighter', '#cbd5e1', '#64748b', '#ef4444', 'Single-Engine Ace', 'Mach 2.0', 2.0, 'Mach', 1, 'Bubble canopy gives the solo pilot a 360-degree view of the sky!'],
    ['v_9', 'F-117 Nighthawk', 'Lockheed', 'stealth', '#1e293b', '#020617', '#00f5d4', 'Stealth Facet Jet', '993 km/h', 993, 'km/h', 9, 'Flat diamond angles bounce radar beams away like an invisible ghost!'],
    ['v_3', 'Concorde Supersonic', 'Concorde', 'delta', '#f8fafc', '#cbd5e1', '#ef4444', 'Mach-2 Airliner', 'Mach 2.04', 2.04, 'Mach', 3, 'Droop nose bends down for landing — crossed the Atlantic in under 3 hours!'],
    ['v_7', 'SR-71 Blackbird', 'Lockheed', 'twin', '#1e293b', '#020617', '#f97316', 'Mach-3.3 Spy Jet', 'Mach 3.3', 3.3, 'Mach', 7, 'Fastest jet aircraft ever — titanium skin stretches several inches from heat!'],
    ['v_12', 'NASA Space Shuttle', 'NASA', 'space', '#f8fafc', '#475569', '#fb923c', 'Orbital Spaceplane', 'Mach 25.0', 25.0, 'Mach', 12, 'Launches like a rocket and glides home onto a runway like an airplane!'],
    ['v_20', 'Boeing X-51 Waverider', 'Boeing', 'delta', '#fde047', '#0284c7', '#00f5d4', 'Scramjet Cruiser', 'Mach 5.1', 5.1, 'Mach', 20, 'Rides its own supersonic shockwave at over 5 times the speed of sound!'],
    ['v_15', 'Boeing F-15EX Eagle II', 'Boeing', 'fighter', '#475569', '#1e293b', '#facc15', 'Mach-2.5 Interceptor', 'Mach 2.5', 2.5, 'Mach', 15, 'Undefeated 104-0 air-combat legend upgraded with digital fly-by-wire!'],
    ['v_13', 'North American X-15', 'NASA', 'space', '#0f172a', '#1e293b', '#f97316', 'Rocket Spaceplane', 'Mach 6.7', 6.7, 'Mach', 13, 'Fastest crewed winged aircraft in history — flew to the edge of space!'],
    ['v_19', 'B-2 Spirit Stealth Bomber', 'Northrop', 'stealth', '#0f172a', '#312e81', '#c084fc', 'Flying Wing Bomber', '1,010 km/h', 1010, 'km/h', 19, 'No tail fin at all — looks like a giant radar-invisible boomerang!'],
    ['v_boss', 'Golden Hyper-Phoenix X', 'Academy', 'fighter', '#fef08a', '#ec4899', '#00f5d4', 'Multiply Boss Legend', 'Mach 12.0', 12.0, 'Mach', 'boss', 'Legendary golden hypersonic prize for conquering Multiply Boss Grand Prix!'],
    ['v_div_boss', 'Aegis Sky-Carrier', 'Academy', 'space', '#00f5d4', '#4f46e5', '#ffd000', 'Division Boss Legend', 'Mach 15.0', 15.0, 'Mach', 'div_boss', 'Command flagship unlocked by conquering Division Sky-Carrier Boss!'],

    // Boeing Fleet
    ['air_boeing_787', 'Boeing 787 Dreamliner', 'Boeing', 'airliner', '#f8fafc', '#0284c7', '#38bdf8', 'Carbon-Wing Jet', '954 km/h', 954, 'km/h', 'stars:2', 'Flexible carbon-fiber wings bend gracefully upward in flight!'],
    ['air_boeing_777x', 'Boeing 777X', 'Boeing', 'airliner', '#e2e8f0', '#1d4ed8', '#00f5d4', 'Folding-Wing Twin', '950 km/h', 950, 'km/h', 'stars:5', 'Wingtips literally FOLD UP so it can fit into airport gates!'],
    ['air_boeing_737', 'Boeing 737 MAX', 'Boeing', 'airliner', '#f8fafc', '#0ea5e9', '#facc15', 'Split-Winglet Jet', '839 km/h', 839, 'km/h', 'stars:8', 'Split scimitar winglets slice drag on every flight!'],
    ['air_boeing_b17', 'Boeing B-17 Fortress', 'Boeing', 'warbird', '#94a3b8', '#475569', '#ef4444', '4-Engine Bomber', '462 km/h', 462, 'km/h', 'stars:11', 'Legendary WWII four-engine Flying Fortress!'],
    ['air_boeing_b52', 'Boeing B-52 Stratofortress', 'Boeing', 'airliner', '#64748b', '#1e293b', '#facc15', '8-Engine Giant', '1,047 km/h', 1047, 'km/h', 'stars:15', 'Powered by EIGHT jet engines — flying for over 70 years!'],
    ['air_boeing_b29', 'Boeing B-29 Superfortress', 'Boeing', 'airliner', '#e2e8f0', '#64748b', '#f97316', 'Pressurized Giant', '574 km/h', 574, 'km/h', 'stars:21', 'Polished aluminum giant with remote-controlled turrets!'],
    ['air_boeing_f18', 'Boeing F/A-18 Super Hornet', 'Boeing', 'fighter', '#64748b', '#1e3a8a', '#facc15', 'Carrier Fighter', 'Mach 1.8', 1.8, 'Mach', 'stars:13', 'Launches off aircraft carriers by steam catapult in 2 seconds!'],
    ['air_boeing_chinook', 'Boeing CH-47 Chinook', 'Boeing', 'chopper', '#4d7c0f', '#1a2e05', '#facc15', 'Twin-Rotor Heavy', '315 km/h', 315, 'km/h', 'stars:17', 'Two huge synchronized rotors lift entire trucks into the sky!'],
    ['air_boeing_c17', 'Boeing C-17 Globemaster', 'Boeing', 'airliner', '#64748b', '#334155', '#38bdf8', 'Cargo Lifter', '830 km/h', 830, 'km/h', 'stars:23', 'Can land on short dirt runways while carrying 77 tons!'],
    ['air_boeing_osprey', 'Boeing V-22 Osprey', 'Boeing', 'chopper', '#475569', '#0f172a', '#00f5d4', 'Tiltrotor Aircraft', '565 km/h', 565, 'km/h', 'stars:26', 'Takes off like a helicopter, then tilts its rotors to fly like an airplane!'],

    // Spitfire & WWII Warbird Fleet
    ['air_spitfire_14', 'Spitfire Mk XIV Griffon', 'Spitfire', 'warbird', '#3f6212', '#1e293b', '#ef4444', '5-Blade Spitfire', '721 km/h', 721, 'km/h', 'stars:4', 'Upgraded 5-blade propeller and roaring 2,050 hp Griffon engine!'],
    ['air_p51', 'P-51D Mustang', 'North American', 'warbird', '#e2e8f0', '#94a3b8', '#ef4444', 'Cadillac of the Sky', '703 km/h', 703, 'km/h', 'stars:6', 'Shiny silver fighter with red tail and laminar-flow speed wings!'],
    ['air_corsair', 'F4U Corsair', 'Vought', 'warbird', '#1d4ed8', '#1e3a8a', '#f8fafc', 'Bent-Wing Fighter', '718 km/h', 718, 'km/h', 'stars:10', 'Bent gull wings made room for its massive 4-meter propeller!'],
    ['air_hurricane', 'Hawker Hurricane', 'Hawker', 'warbird', '#65a30d', '#3f6212', '#facc15', 'Battle of Britain Hero', '547 km/h', 547, 'km/h', 'stars:14', 'Spitfire’s tough wingman in the Battle of Britain!'],
    ['air_mosquito', 'De Havilland Mosquito', 'De Havilland', 'twin', '#64748b', '#334155', '#ef4444', 'Wooden Wonder', '668 km/h', 668, 'km/h', 'stars:19', 'Built almost entirely out of lightweight balsa & birch wood — outran fighters!'],
    ['air_lancaster', 'Avro Lancaster', 'Avro', 'warbird', '#365314', '#1c1917', '#f59e0b', '4-Engine Legend', '454 km/h', 454, 'km/h', 'stars:28', 'Powered by four roaring Rolls-Royce Merlin engines!'],

    // Airbus, Giant Airliners & Transport
    ['air_a380', 'Airbus A380 Superjumbo', 'Airbus', 'airliner', '#f8fafc', '#1d4ed8', '#00f5d4', 'Full Double-Decker', '1,020 km/h', 1020, 'km/h', 'stars:7', 'World’s largest passenger airliner — holds over 500 passengers on 2 full floors!'],
    ['air_a350', 'Airbus A350 XWB', 'Airbus', 'airliner', '#f8fafc', '#0f172a', '#38bdf8', 'Zorro-Mask Jet', '945 km/h', 945, 'km/h', 'stars:16', 'Black raccoon mask around the cockpit windows!'],
    ['air_beluga', 'Airbus Beluga XL', 'Airbus', 'airliner', '#f8fafc', '#38bdf8', '#1d4ed8', 'Smiling Whale Jet', '737 km/h', 737, 'km/h', 'stars:22', 'Painted like a smiling beluga whale — carries entire airplane wings inside!'],
    ['air_an225', 'Antonov An-225 Mriya', 'Antonov', 'airliner', '#f8fafc', '#2563eb', '#facc15', '6-Engine Titan', '850 km/h', 850, 'km/h', 'stars:32', 'Six massive engines and 32 landing wheels — heaviest plane ever flown!'],
    ['air_c5', 'Lockheed C-5 Galaxy', 'Lockheed', 'airliner', '#64748b', '#1e293b', '#fb923c', 'Nose-Opening Giant', '932 km/h', 932, 'km/h', 'stars:38', 'Entire front nose flips up so helicopters and tanks roll straight in!'],

    // Modern Stealth, Fighters & Aerobatic Jets
    ['air_f35', 'Lockheed F-35 Lightning II', 'Lockheed', 'fighter', '#475569', '#0f172a', '#00f5d4', 'Hover Stealth Jet', 'Mach 1.6', 1.6, 'Mach', 'stars:3', 'F-35B version swivels its nozzle down to hover vertically!'],
    ['air_f14', 'Grumman F-14 Tomcat', 'Grumman', 'fighter', '#cbd5e1', '#475569', '#f97316', 'Swing-Wing Ace', 'Mach 2.34', 2.34, 'Mach', 'stars:9', 'Sweeps its wings backward like a dart at supersonic speed!'],
    ['air_typhoon', 'Eurofighter Typhoon', 'Eurofighter', 'delta', '#94a3b8', '#334155', '#38bdf8', 'Canard Delta Jet', 'Mach 2.0', 2.0, 'Mach', 'stars:12', 'Tiny front canard wings make it turn on a dime!'],
    ['air_rafale', 'Dassault Rafale', 'Dassault', 'delta', '#cbd5e1', '#1e3a8a', '#ef4444', 'French Delta Ace', 'Mach 1.8', 1.8, 'Mach', 'stars:18', 'Agile twin-engine French omnirole fighter!'],
    ['air_gripen', 'Saab JAS 39 Gripen', 'Saab', 'delta', '#94a3b8', '#1e293b', '#facc15', 'Highway Fighter', 'Mach 2.0', 2.0, 'Mach', 'stars:24', 'Can land and refuel right on a regular highway in 10 minutes!'],
    ['air_tejas', 'HAL Tejas Mk1A', 'HAL', 'delta', '#cbd5e1', '#0f172a', '#f97316', 'Indian Delta Fighter', 'Mach 1.8', 1.8, 'Mach', 'stars:20', 'Lightweight tailless delta-wing fighter built in India!'],
    ['air_a10', 'A-10 Thunderbolt II', 'Fairchild', 'twin', '#64748b', '#334155', '#ef4444', 'Warthog Tank-Buster', '706 km/h', 706, 'km/h', 'stars:25', 'Twin engines mounted high on the back and a titanium pilot bathtub!'],
    ['air_su57', 'Sukhoi Su-57 Felon', 'Sukhoi', 'fighter', '#38bdf8', '#1e293b', '#f8fafc', 'Vector-Thrust Jet', 'Mach 2.0', 2.0, 'Mach', 'stars:30', '3D thrust-vectoring nozzles let it flip mid-air!'],
    ['air_mig29', 'MiG-29 Fulcrum', 'Mikoyan', 'fighter', '#94a3b8', '#1e3a8a', '#ef4444', 'Twin-Engine Dogfighter', 'Mach 2.25', 2.25, 'Mach', 'stars:34', 'Closes its main air intakes on rough runways and breathes through top louvers!'],
    ['air_b21', 'Northrop B-21 Raider', 'Northrop', 'stealth', '#cbd5e1', '#475569', '#00f5d4', 'Next-Gen Stealth', '1,000 km/h', 1000, 'km/h', 'stars:40', '6th-generation stealth flying wing!'],

    // Hypersonic, Space & Aerobatic Legends
    ['air_x1', 'Bell X-1 Glamorous Glennis', 'Bell', 'space', '#f97316', '#c2410c', '#fff', 'First Mach-1 Plane', 'Mach 1.06', 1.06, 'Mach', 'stars:27', 'First airplane in history to break the sound barrier in 1947!'],
    ['air_xb70', 'XB-70 Valkyrie', 'North American', 'delta', '#f8fafc', '#cbd5e1', '#ef4444', 'Mach-3 Six-Engine', 'Mach 3.1', 3.1, 'Mach', 'stars:35', 'Six giant jet engines and folding wingtips that surf shockwaves!'],
    ['air_x59', 'NASA X-59 QueSST', 'NASA', 'delta', '#2563eb', '#1e3a8a', '#ef4444', 'Quiet Supersonic', 'Mach 1.4', 1.4, 'Mach', 'stars:36', 'Super-long needle nose turns a loud sonic boom into a soft thump!'],
    ['air_spaceship2', 'SpaceShipTwo Unity', 'Virgin', 'twin', '#f8fafc', '#94a3b8', '#ec4899', 'Suborbital Spaceplane', 'Mach 3.0', 3.0, 'Mach', 'stars:42', 'Twin tail booms fold upward like a badminton shuttlecock to re-enter!'],
    ['air_blackhawk', 'UH-60 Black Hawk', 'Sikorsky', 'chopper', '#1e293b', '#0f172a', '#facc15', 'Rescue Helicopter', '294 km/h', 294, 'km/h', 'stars:29', 'All-weather rescue and utility workhorse helicopter!'],
    ['air_edge540', 'Red Bull Edge 540', 'Zivko', 'warbird', '#1d4ed8', '#0f172a', '#ef4444', 'Air-Race Stunt Plane', '426 km/h', 426, 'km/h', 'stars:33', 'Pulls 10 Gs weaving through giant inflatable air-race pylons!'],
    ['air_blueangel', 'Blue Angels F/A-18', 'Boeing', 'fighter', '#1d4ed8', '#1e3a8a', '#ffd000', 'Airshow Diamond', 'Mach 1.8', 1.8, 'Mach', 'stars:48', 'Flies wingtip-to-wingtip just 18 inches apart in famous blue & gold!']
  ];

  function toVehicleObj(r, type) {
    return {
      id: r[0], name: r[1], brand: r[2], arch: r[3],
      c1: r[4], c2: r[5], acc: r[6],
      cls: r[7], speed: r[8], maxNum: r[9], unit: r[10],
      unlock: r[11], fact: r[12], type
    };
  }

  const ALL_VEHICLES = [
    ...CARS_RAW.map(r => toVehicleObj(r, 'car')),
    ...AIRS_RAW.map(r => toVehicleObj(r, 'air'))
  ];

  const MAP_BY_ID = {};
  ALL_VEHICLES.forEach(v => { MAP_BY_ID[v.id] = v; });

  window.VEHICLES_DB = ALL_VEHICLES;
  window.svgVehicleById = function (id) {
    const v = MAP_BY_ID[id] || ALL_VEHICLES[0];
    const badge = v.brand.length <= 7 ? v.brand.toUpperCase() : '';
    return renderArchetypeSvg(v.arch, v.c1, v.c2, v.acc, badge);
  };
})();
