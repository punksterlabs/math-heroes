// ============================================================================
// REAL-WORLD GARAGE & SKY HANGAR DATABASE (54 CARS + 54 AIRCRAFTS = 108 TOTAL)
// Parametric high-detail SVG renderer with 16 authentic body/hull archetypes
// ============================================================================
(function () {
  let _svgUid = 0;

  function wheel3D(cx, cy, r, acc, uid, style) {
    const gTire = `wt_${uid}_${cx}`;
    const gRim = `wr_${uid}_${cx}`;
    const isOff = style === 'offroad';
    const isF1 = style === 'f1';
    const rRim = r * (isOff ? 0.54 : 0.64);
    const spokes = [0, 72, 144, 216, 288].map(deg => {
      const a1 = (deg * Math.PI) / 180;
      const a2 = ((deg + 24) * Math.PI) / 180;
      const x1 = (cx + Math.cos(a1) * (rRim * 0.92)).toFixed(1);
      const y1 = (cy + Math.sin(a1) * (rRim * 0.92)).toFixed(1);
      const x2 = (cx + Math.cos(a2) * (rRim * 0.92)).toFixed(1);
      const y2 = (cy + Math.sin(a2) * (rRim * 0.92)).toFixed(1);
      return `<polygon points="${cx},${cy} ${x1},${y1} ${x2},${y2}" fill="url(#${gRim})" opacity="0.92"/>`;
    }).join('');
    const tread = isOff
      ? `<circle cx="${cx}" cy="${cy}" r="${r + 1.2}" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-dasharray="4 3"/>`
      : '';
    const pirelli = isF1
      ? `<circle cx="${cx}" cy="${cy}" r="${(r * 0.82).toFixed(1)}" fill="none" stroke="${acc}" stroke-width="1.6" stroke-dasharray="14 6"/>`
      : '';
    return `<g>
      <defs>
        <radialGradient id="${gTire}" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#334155"/><stop offset="55%" stop-color="#0f172a"/><stop offset="100%" stop-color="#020617"/>
        </radialGradient>
        <linearGradient id="${gRim}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/><stop offset="50%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#334155"/>
        </linearGradient>
      </defs>
      <!-- Wheel-well shadow -->
      <ellipse cx="${cx}" cy="${cy + r * 0.88}" rx="${r * 1.12}" ry="3.6" fill="#000" opacity="0.7"/>
      ${tread}
      <!-- Tire sidewall -->
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${gTire})" stroke="#1e293b" stroke-width="1.1"/>
      <circle cx="${cx}" cy="${cy}" r="${(r * 0.89).toFixed(1)}" fill="none" stroke="#475569" stroke-width="0.7" opacity="0.5"/>
      ${pirelli}
      <!-- Deep alloy barrel + drilled brake disc -->
      <circle cx="${cx}" cy="${cy}" r="${rRim.toFixed(1)}" fill="#0b1120" stroke="url(#${gRim})" stroke-width="1.8"/>
      <circle cx="${cx}" cy="${cy}" r="${(rRim * 0.78).toFixed(1)}" fill="#475569" stroke="#94a3b8" stroke-width="0.7" opacity="0.75"/>
      <!-- Glowing brake caliper -->
      <path d="M${(cx - rRim * 0.65).toFixed(1)} ${(cy - rRim * 0.32).toFixed(1)} A${(rRim * 0.72).toFixed(1)} ${(rRim * 0.72).toFixed(1)} 0 0 0 ${(cx - rRim * 0.65).toFixed(1)} ${(cy + rRim * 0.32).toFixed(1)}" fill="none" stroke="${acc}" stroke-width="3.2" stroke-linecap="round"/>
      <!-- 3D 5-spoke forged rim -->
      ${spokes}
      <!-- Center-lock hub -->
      <circle cx="${cx}" cy="${cy}" r="${(rRim * 0.28).toFixed(1)}" fill="#0f172a" stroke="${acc}" stroke-width="1.4"/>
      <circle cx="${cx}" cy="${cy}" r="${(rRim * 0.11).toFixed(1)}" fill="#fff"/>
    </g>`;
  }

  function renderArchetypeSvg(arch, c1, c2, acc, badge) {
    const uid = ++_svgUid;
    const gBody = `gb_${uid}`;
    const gTop = `gt_${uid}`;
    const gGlass = `gg_${uid}`;
    const gFlame = `gf_${uid}`;
    const gCarbon = `gc_${uid}`;
    const gShadow = `gs_${uid}`;
    const gGlow = `gl_${uid}`;

    const defs = `<defs>
      <!-- True 3D vertical metallic clearcoat paint gradient -->
      <linearGradient id="${gBody}" x1="0" y1="0" x2="0.12" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
        <stop offset="12%" stop-color="${c1}"/>
        <stop offset="46%" stop-color="${c1}"/>
        <stop offset="54%" stop-color="${c2}"/>
        <stop offset="88%" stop-color="${c2}"/>
        <stop offset="100%" stop-color="#020617"/>
      </linearGradient>
      <!-- Soft top studio specular sheen -->
      <linearGradient id="${gTop}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.58"/>
        <stop offset="55%" stop-color="#ffffff" stop-opacity="0.06"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0.28"/>
      </linearGradient>
      <!-- 3D Tinted wraparound cockpit glass -->
      <linearGradient id="${gGlass}" x1="0" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.95"/>
        <stop offset="22%" stop-color="#38bdf8" stop-opacity="0.62"/>
        <stop offset="48%" stop-color="#0f172a" stop-opacity="0.96"/>
        <stop offset="100%" stop-color="#020617"/>
      </linearGradient>
      <!-- Carbon fiber dark trim -->
      <linearGradient id="${gCarbon}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#475569"/><stop offset="48%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
      <!-- Jet/Afterburner flame -->
      <linearGradient id="${gFlame}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${acc}" stop-opacity="0"/>
        <stop offset="45%" stop-color="#f97316" stop-opacity="0.9"/>
        <stop offset="82%" stop-color="#fde047"/>
        <stop offset="100%" stop-color="#ffffff"/>
      </linearGradient>
      <!-- Ground contact ambient shadow -->
      <radialGradient id="${gShadow}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.82"/>
        <stop offset="65%" stop-color="#000000" stop-opacity="0.42"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </radialGradient>
      <!-- Headlight / thruster radial bloom -->
      <radialGradient id="${gGlow}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
        <stop offset="38%" stop-color="#fef08a" stop-opacity="0.75"/>
        <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
      </radialGradient>
    </defs>`;

    const tag = badge ? `<text x="128" y="69" fill="#ffffff" opacity="0.82" font-size="8.5" font-weight="900" letter-spacing="1.2" font-family="sans-serif" text-anchor="middle">${badge}</text>` : '';

    switch (arch) {
      // ---------- 3D REALISTIC CAR ARCHETYPES (8) ----------
      case 'fancar': // Authentic McMurtry Spéirling — ultra-low glossy carbon Batmobile teardrop canopy, sculpted front wheel pods, twin rear suction fan exhaust!
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="132" cy="94" rx="94" ry="9" fill="url(#${gShadow})"/>
          <!-- Suction fan ground-effect airflow -->
          <path d="M12 84 Q34 80 56 85 M18 90 Q38 87 58 90" fill="none" stroke="${acc}" stroke-width="2.2" stroke-linecap="round" opacity="0.75" stroke-dasharray="6 4"/>
          <!-- Carbon rear swan-neck wing & dorsal shark fin -->
          <path d="M36 48 L56 44 L58 64 L40 66 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1"/>
          <path d="M30 42 L60 40 L57 46 L28 48 Z" fill="url(#${gCarbon})" stroke="#94a3b8" stroke-width="0.9"/>
          <path d="M56 54 L94 34 L108 50 Z" fill="url(#${gCarbon})" opacity="0.95"/>
          <!-- Sculpted compact McMurtry monocoque body with front wheel-pod humps -->
          <path d="M38 78 L42 62 C52 54 70 50 92 48 C108 32 134 29 156 36 C172 42 184 52 198 54 C214 56 226 62 232 72 L234 82 L38 82 Z" fill="url(#${gBody})" stroke="#475569" stroke-width="1.2"/>
          <!-- 3D Metallic shoulder gloss -->
          <path d="M46 63 C72 52 104 49 144 48 C178 48 206 56 226 67" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.42" stroke-linecap="round"/>
          <!-- Deep carbon ground-effect side skirt & vent -->
          <path d="M88 73 L172 73 L168 82 L84 82 Z" fill="url(#${gCarbon})"/>
          <path d="M98 63 L148 58 L142 71 L92 71 Z" fill="#020617" opacity="0.75"/>
          <line x1="88" y1="80" x2="178" y2="80" stroke="${acc}" stroke-width="2.2"/>
          <!-- Teardrop fighter-jet single-seat glass canopy -->
          <path d="M94 49 C106 33 136 31 156 39 C168 44 176 51 180 54 L90 54 Z" fill="url(#${gGlass})" stroke="#94a3b8" stroke-width="1.2"/>
          <path d="M108 38 L142 36 L128 50 L100 50 Z" fill="#ffffff" opacity="0.24"/>
          <!-- Twin rear fan exhaust turbine glow -->
          <ellipse cx="40" cy="74" rx="5.5" ry="7" fill="#020617" stroke="${acc}" stroke-width="2"/>
          <ellipse cx="40" cy="74" rx="2.5" ry="3.5" fill="${acc}"/>
          <!-- LED Headlight & beam bloom -->
          <ellipse cx="228" cy="69" rx="14" ry="8" fill="url(#${gGlow})" opacity="0.65"/>
          <path d="M214 65 L228 68 L226 72 L212 69 Z" fill="#ffffff"/>
          <!-- Recessed dark wheel arches -->
          <path d="M58 82 A20 20 0 0 1 98 82 Z" fill="#020617"/>
          <path d="M174 82 A20 20 0 0 1 214 82 Z" fill="#020617"/>
          ${wheel3D(78, 80, 16.5, acc, uid, 'sport')}
          ${wheel3D(194, 80, 16.5, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      case 'hyper': // Koenigsegg / Aston Valkyrie / Bugatti / Pagani / Ferrari / Lambo / McLaren — studio 3D hypercar
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="95" rx="108" ry="9" fill="url(#${gShadow})"/>
          <!-- Swan-neck carbon rear wing -->
          <path d="M22 44 L56 42 L52 48 L20 49 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1"/>
          <path d="M36 47 L44 62 M48 47 L52 60" stroke="#475569" stroke-width="2.4"/>
          <!-- Sculpted hypercar body -->
          <path d="M24 80 L30 60 C46 52 72 48 94 45 C112 31 146 30 172 40 C192 48 214 54 236 62 C244 66 246 76 244 82 L24 82 Z" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.2"/>
          <!-- Gloss clearcoat top highlight -->
          <path d="M36 60 C68 49 112 45 154 44 C188 45 218 54 238 64" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.45" stroke-linecap="round"/>
          <!-- Sculpted side NACA intake scoop & carbon splitter -->
          <path d="M92 61 C116 54 144 55 158 63 L148 75 L90 75 Z" fill="#020617" opacity="0.72"/>
          <path d="M94 61 C116 55 142 56 156 63" fill="none" stroke="${acc}" stroke-width="2"/>
          <path d="M20 77 L246 77 L244 83 L22 83 Z" fill="url(#${gCarbon})"/>
          <line x1="88" y1="81" x2="180" y2="81" stroke="${acc}" stroke-width="2.2"/>
          <!-- 3D Wraparound teardrop canopy -->
          <path d="M96 47 C114 33 148 33 172 43 L194 53 L86 53 Z" fill="url(#${gGlass})" stroke="#cbd5e1" stroke-width="1.1"/>
          <path d="M114 37 L152 38 L138 51 L104 51 Z" fill="#ffffff" opacity="0.26"/>
          <!-- Glowing LED taillight & DRL headlight -->
          <rect x="23" y="62" width="12" height="4" rx="2" fill="#ff3b5c"/>
          <ellipse cx="236" cy="69" rx="14" ry="8" fill="url(#${gGlow})" opacity="0.7"/>
          <path d="M220 64 L238 68 L236 72 L218 68 Z" fill="#ffffff"/>
          <!-- Wheel arches + 3D forged wheels -->
          <path d="M46 82 A21 21 0 0 1 88 82 Z" fill="#020617"/>
          <path d="M178 82 A21 21 0 0 1 220 82 Z" fill="#020617"/>
          ${wheel3D(67, 80, 17, acc, uid, 'sport')}
          ${wheel3D(199, 80, 17, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      case 'gt': // BMW M4/M3/M8, Mercedes-AMG GT, Aston DBS/Vantage, Porsche 911 GT3 RS
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="95" rx="106" ry="9" fill="url(#${gShadow})"/>
          <!-- GT3 Carbon wing -->
          <path d="M22 44 L50 43 L48 48 L20 49 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1"/>
          <path d="M32 48 L36 60 M42 48 L45 60" stroke="#64748b" stroke-width="2.2"/>
          <!-- Realistic sculpted GT coupe body -->
          <path d="M24 80 L28 58 L64 52 C82 36 104 30 144 30 C166 30 182 42 194 51 L234 57 C242 60 245 72 243 82 L24 82 Z" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.2"/>
          <!-- 3D Hood & Beltline metallic reflections -->
          <path d="M32 58 L66 53 M192 52 L234 59" stroke="#ffffff" stroke-width="2.2" opacity="0.45" stroke-linecap="round"/>
          <path d="M84 64 L178 60" stroke="#ffffff" stroke-width="1.5" opacity="0.3"/>
          <!-- Accent racing stripe & fender louver -->
          <path d="M40 66 L220 66" stroke="${acc}" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/>
          <path d="M162 56 L172 68 M168 56 L178 68" stroke="#020617" stroke-width="2"/>
          <!-- Carbon splitter & diffuser -->
          <path d="M22 77 L246 78 L244 83 L22 83 Z" fill="url(#${gCarbon})"/>
          <!-- 3D Coupe greenhouse with B-pillar -->
          <path d="M72 52 C88 36 112 33 144 33 C162 33 176 42 188 52 Z" fill="url(#${gGlass})" stroke="#cbd5e1" stroke-width="1.1"/>
          <line x1="130" y1="33" x2="126" y2="52" stroke="#0f172a" stroke-width="3.2"/>
          <path d="M98 37 L124 36 L116 50 L88 50 Z" fill="#ffffff" opacity="0.22"/>
          <!-- Side mirror -->
          <ellipse cx="174" cy="51" rx="5.5" ry="3.2" fill="url(#${gBody})" stroke="#0f172a" stroke-width="0.9"/>
          <!-- LED Taillight + Angel-Eye Headlight -->
          <rect x="24" y="61" width="12" height="5" rx="2" fill="#ff3b5c"/>
          <ellipse cx="236" cy="67" rx="13" ry="8" fill="url(#${gGlow})" opacity="0.72"/>
          <path d="M222 62 L239 65 L238 70 L220 67 Z" fill="#ffffff"/>
          <!-- Wheel arches + 3D wheels -->
          <path d="M46 82 A21 21 0 0 1 88 82 Z" fill="#020617"/>
          <path d="M178 82 A21 21 0 0 1 220 82 Z" fill="#020617"/>
          ${wheel3D(67, 80, 17, acc, uid, 'sport')}
          ${wheel3D(199, 80, 17, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      case 'f1': // Modern Formula 1 — Mercedes W15 / Aston Martin AMR24 with Halo, sculpted sidepods, DRS wings & Pirelli slicks!
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="132" cy="95" rx="112" ry="8" fill="url(#${gShadow})"/>
          <!-- DRS Rear Wing -->
          <path d="M18 36 L50 36 L46 62 L22 62 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.3"/>
          <rect x="20" y="38" width="28" height="6" rx="2" fill="${acc}"/>
          <!-- Engine cover, airbox & shark fin -->
          <path d="M46 66 L76 48 L112 36 L132 48 L174 58 L244 68 L246 79 L42 80 Z" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.2"/>
          <!-- Sculpted aerodynamic sidepod undercut -->
          <path d="M74 62 C98 54 136 54 162 63 L156 78 L66 78 Z" fill="url(#${gTop})"/>
          <path d="M68 74 L172 74" stroke="${acc}" stroke-width="3" stroke-linecap="round"/>
          <!-- Driver Helmet + Carbon Halo safety bar -->
          <circle cx="128" cy="52" r="8.5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
          <path d="M126 49 L136 49 L135 54 L125 54 Z" fill="${acc}"/>
          <path d="M114 55 C124 43 142 44 152 55" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Multi-element Carbon Front Wing -->
          <path d="M218 68 L252 68 L250 81 L216 81 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.2"/>
          <line x1="220" y1="74" x2="250" y2="74" stroke="${acc}" stroke-width="2"/>
          <!-- Exposed F1 Pirelli Slick Wheels -->
          ${wheel3D(58, 78, 19, acc, uid, 'f1')}
          ${wheel3D(200, 79, 18, acc, uid, 'f1')}
          ${tag}
        </svg>`;

      case 'classic': // Aston DB5, Mercedes 300 SL / SLS Gullwing, Ferrari F40, Countach, BMW M1
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="95" rx="104" ry="9" fill="url(#${gShadow})"/>
          <path d="M26 78 C26 58 46 50 72 48 C90 34 114 30 144 31 C166 32 180 42 194 50 C216 52 234 58 240 70 L238 82 L26 82 Z" fill="url(#${gBody})" stroke="#334155" stroke-width="1.2"/>
          <path d="M36 58 C66 50 112 48 164 49 C198 50 222 56 234 64" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.48"/>
          <!-- Chrome side trim & classic bumpers -->
          <line x1="34" y1="67" x2="226" y2="67" stroke="#f8fafc" stroke-width="2.4" opacity="0.85"/>
          <rect x="20" y="72" width="14" height="6" rx="3" fill="#e2e8f0" stroke="#64748b"/>
          <rect x="228" y="72" width="16" height="6" rx="3" fill="#e2e8f0" stroke="#64748b"/>
          <!-- Fastback glass -->
          <path d="M76 50 C92 36 116 34 144 34 C162 34 176 42 188 50 Z" fill="url(#${gGlass})" stroke="#e2e8f0" stroke-width="1.2"/>
          <path d="M100 37 L132 37 L122 49 L92 49 Z" fill="#ffffff" opacity="0.28"/>
          <!-- Classic round chrome headlight -->
          <ellipse cx="234" cy="65" rx="12" ry="7" fill="url(#${gGlow})" opacity="0.65"/>
          <circle cx="234" cy="64" r="5" fill="#fef08a" stroke="#e2e8f0" stroke-width="1.5"/>
          <rect x="26" y="61" width="9" height="5" rx="2" fill="#ef4444"/>
          <path d="M48 82 A20 20 0 0 1 88 82 Z" fill="#020617"/>
          <path d="M176 82 A20 20 0 0 1 216 82 Z" fill="#020617"/>
          ${wheel3D(68, 80, 16.5, acc, uid, 'sport')}
          ${wheel3D(196, 80, 16.5, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      case 'lemans': // Endurance Hypercar Prototype (Mercedes-AMG ONE, BMW M Hybrid V8, Ferrari 499P, Porsche 919, Bugatti Bolide)
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="95" rx="110" ry="9" fill="url(#${gShadow})"/>
          <!-- Full-length dorsal shark fin + LMP rear wing -->
          <path d="M22 42 L56 40 L52 46 L20 47 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.1"/>
          <path d="M36 45 L108 34 L118 54 L34 62 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="0.9"/>
          <!-- Sculpted LMP body with raised front wheel pods -->
          <path d="M22 80 L28 58 L74 52 C92 34 128 31 158 38 C178 44 190 54 206 53 C222 52 236 60 244 72 L244 82 L22 82 Z" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.2"/>
          <path d="M34 59 C74 50 116 46 164 49 C198 52 222 57 238 66" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.45"/>
          <!-- Deep aero tunnel & sidepod -->
          <path d="M88 60 L166 58 L160 76 L86 76 Z" fill="#020617" opacity="0.78"/>
          <line x1="82" y1="79" x2="180" y2="79" stroke="${acc}" stroke-width="2.5"/>
          <!-- Bubble endurance cockpit -->
          <path d="M98 50 C112 35 142 34 162 42 L180 53 L92 53 Z" fill="url(#${gGlass})" stroke="${acc}" stroke-width="1.2"/>
          <path d="M114 38 L146 39 L136 50 L106 50 Z" fill="#ffffff" opacity="0.25"/>
          <ellipse cx="238" cy="69" rx="14" ry="8" fill="url(#${gGlow})" opacity="0.72"/>
          <path d="M222 64 L240 68 L238 72 L220 68 Z" fill="#ffffff"/>
          <path d="M44 82 A21 21 0 0 1 86 82 Z" fill="#020617"/>
          <path d="M180 82 A21 21 0 0 1 222 82 Z" fill="#020617"/>
          ${wheel3D(65, 80, 17, acc, uid, 'sport')}
          ${wheel3D(201, 80, 17, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      case 'monster': // Mercedes G63 AMG 6x6 — lifted 3D boxy G-Wagen with chrome bullbar & 3 giant treaded wheels
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="99" rx="110" ry="8" fill="url(#${gShadow})"/>
          <!-- Heavy suspension chassis -->
          <rect x="44" y="66" width="174" height="10" rx="3" fill="#0f172a"/>
          <!-- Boxy G63 6x6 pickup cabin -->
          <path d="M26 68 L26 46 L104 46 L118 22 L184 22 L198 44 L234 48 L236 68 Z" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.4"/>
          <line x1="28" y1="54" x2="232" y2="54" stroke="#ffffff" stroke-width="1.8" opacity="0.38"/>
          <rect x="34" y="58" width="192" height="4" rx="2" fill="${acc}"/>
          <!-- Rollbar in rear truck bed -->
          <path d="M44 46 L68 26 L112 26" fill="none" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Cabin windows -->
          <path d="M122 27 L150 27 L150 44 L112 44 Z" fill="url(#${gGlass})" stroke="#cbd5e1" stroke-width="1"/>
          <path d="M156 27 L182 27 L193 44 L156 44 Z" fill="url(#${gGlass})" stroke="#cbd5e1" stroke-width="1"/>
          <!-- Chrome bullbar + headlight -->
          <path d="M234 48 L244 50 L244 68 L234 68" fill="none" stroke="#e2e8f0" stroke-width="3"/>
          <circle cx="232" cy="56" r="4.5" fill="#fef08a"/>
          ${wheel3D(58, 79, 19, acc, uid, 'offroad')}
          ${wheel3D(130, 79, 19, acc, uid, 'offroad')}
          ${wheel3D(202, 79, 19, acc, uid, 'offroad')}
          ${tag}
        </svg>`;

      case 'dragster': // Bloodhound LSR / SSC Tuatara — supersonic land-speed jet car
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="134" cy="94" rx="112" ry="8" fill="url(#${gShadow})"/>
          <!-- Mach shock-diamond flame -->
          <path d="M2 67 L40 54 L40 80 Z" fill="url(#${gFlame})"/>
          <ellipse cx="26" cy="67" rx="8" ry="3.5" fill="#ffffff" opacity="0.85"/>
          <!-- Tall supersonic tail fin -->
          <path d="M42 56 L32 20 L58 22 L76 56 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.3"/>
          <!-- Needle fuselage -->
          <path d="M38 60 L108 46 L252 67 L250 80 L38 80 Z" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.2"/>
          <path d="M44 62 L112 50 L242 69" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.45"/>
          <ellipse cx="114" cy="53" rx="22" ry="7" fill="url(#${gGlass})" stroke="${acc}" stroke-width="1.4"/>
          ${wheel3D(64, 79, 18, acc, uid, 'sport')}
          ${wheel3D(222, 82, 12, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      // ---------- 8 BESPOKE SIGNATURE HYPERCAR 3D SILHOUETTES ----------
      case 'bugatti': // Iconic sweeping Bugatti C-line, two-tone split haunch & low rounded horseshoe nose!
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="95" rx="108" ry="9" fill="url(#${gShadow})"/>
          <!-- Active low rear spoiler -->
          <path d="M24 52 L54 48 L52 53 L22 56 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1"/>
          <!-- Rear contrasting engine haunch (two-tone Bugatti split) -->
          <path d="M24 80 L28 57 C46 50 74 44 106 42 L116 82 L24 82 Z" fill="url(#${gCarbon})" stroke="#334155" stroke-width="1.1"/>
          <!-- Front sculpted main paint body -->
          <path d="M104 42 C126 32 152 33 176 44 C198 51 220 55 240 62 C246 66 247 76 244 82 L106 82 Z" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.2"/>
          <!-- Gloss clearcoat shoulder curve -->
          <path d="M36 58 C70 48 112 45 162 46 C198 48 224 56 240 64" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.45" stroke-linecap="round"/>
          <!-- SIGNATURE BUGATTI C-LINE ARCH! -->
          <path d="M138 35 C106 37 94 52 98 68 C101 77 112 80 132 80" fill="none" stroke="${acc}" stroke-width="4" stroke-linecap="round"/>
          <path d="M138 35 C106 37 94 52 98 68 C101 77 112 80 132 80" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.7" stroke-linecap="round"/>
          <!-- Teardrop Bugatti glass -->
          <path d="M108 47 C124 36 150 36 172 46 L186 54 L104 54 Z" fill="url(#${gGlass})" stroke="#cbd5e1" stroke-width="1"/>
          <path d="M122 39 L152 40 L142 51 L114 51 Z" fill="#ffffff" opacity="0.25"/>
          <!-- Quad-LED headlights + full-width red rear lightbar -->
          <rect x="24" y="61" width="16" height="3.2" rx="1.6" fill="#ff3b5c"/>
          <ellipse cx="238" cy="69" rx="14" ry="8" fill="url(#${gGlow})" opacity="0.7"/>
          <path d="M222 64 L240 67 L239 71 L220 68 Z" fill="#ffffff"/>
          <path d="M46 82 A21 21 0 0 1 88 82 Z" fill="#020617"/>
          <path d="M178 82 A21 21 0 0 1 220 82 Z" fill="#020617"/>
          ${wheel3D(67, 80, 17, acc, uid, 'sport')}
          ${wheel3D(199, 80, 17, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      case 'lambo': // Razor-sharp polygonal Lamborghini wedge, hex side intake, louvered engine deck & Y-shaped DRL!
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="95" rx="110" ry="9" fill="url(#${gShadow})"/>
          <!-- Sharp angular carbon rear wing -->
          <polygon points="18,45 52,43 49,48 16,49" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1"/>
          <polygon points="32,48 39,58 45,58 40,48" fill="#334155"/>
          <!-- Razor-sharp origami Lamborghini wedge silhouette (straight crisp polygons!) -->
          <polygon points="22,79 26,57 62,48 106,32 152,33 196,49 246,65 245,81 22,81" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.2"/>
          <!-- Angular top crease highlight -->
          <polyline points="28,57 66,49 112,35 154,36 196,51 242,66" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.45"/>
          <!-- Louvered rear V12 deck vents -->
          <line x1="48" y1="53" x2="72" y2="48" stroke="#020617" stroke-width="2.5"/>
          <line x1="56" y1="56" x2="80" y2="51" stroke="#020617" stroke-width="2.5"/>
          <line x1="64" y1="59" x2="88" y2="54" stroke="#020617" stroke-width="2.5"/>
          <!-- Hexagonal razor side air intake -->
          <polygon points="94,58 144,54 156,64 146,76 92,76" fill="#020617" opacity="0.82" stroke="${acc}" stroke-width="1.3"/>
          <polygon points="20,77 246,78 244,83 22,83" fill="url(#${gCarbon})"/>
          <!-- Angular scissor-door cockpit glass -->
          <polygon points="94,48 114,35 152,36 184,50 92,51" fill="url(#${gGlass})" stroke="#cbd5e1" stroke-width="1"/>
          <polygon points="116,38 146,39 138,49 106,49" fill="#ffffff" opacity="0.25"/>
          <!-- Signature Lamborghini Y-shaped LED headlight + sharp red taillight -->
          <path d="M222 64 L234 68 L242 66 M234 68 L240 72" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <ellipse cx="236" cy="68" rx="12" ry="7" fill="url(#${gGlow})" opacity="0.6"/>
          <polygon points="23,60 36,62 34,66 22,64" fill="#ff3b5c"/>
          <path d="M46 82 A21 21 0 0 1 88 82 Z" fill="#020617"/>
          <path d="M178 82 A21 21 0 0 1 220 82 Z" fill="#020617"/>
          ${wheel3D(67, 80, 17, acc, uid, 'sport')}
          ${wheel3D(199, 80, 17, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      case 'koenigsegg': // Wraparound fighter-helmet windshield, twin rear shark fins & boomerang side intake!
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="95" rx="110" ry="9" fill="url(#${gShadow})"/>
          <!-- Twin F-15 inspired Koenigsegg shark-fin stabilizers + low aero wing -->
          <path d="M26 57 L36 37 L54 44 L66 54 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.2"/>
          <path d="M36 56 L46 39 L62 46 L72 54 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.1"/>
          <!-- Sleek sculpted Koenigsegg megacar body -->
          <path d="M24 80 L28 59 C48 52 74 47 98 44 C116 29 148 29 174 42 C196 50 220 55 242 64 C247 68 247 76 244 82 L24 82 Z" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.2"/>
          <path d="M36 59 C72 48 118 45 162 46 C198 48 222 56 240 65" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.48" stroke-linecap="round"/>
          <!-- Boomerang side aero scoop + carbon lower sill -->
          <path d="M90 62 C112 52 138 54 152 64 L142 75 L88 75 Z" fill="#020617" opacity="0.8"/>
          <path d="M92 61 C114 53 136 55 150 64" fill="none" stroke="${acc}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M22 77 L246 78 L244 83 L22 83 Z" fill="url(#${gCarbon})"/>
          <line x1="88" y1="81" x2="178" y2="81" stroke="${acc}" stroke-width="2.2"/>
          <!-- SIGNATURE WRAPAROUND HELMET VISOR WINDSHIELD -->
          <path d="M96 47 C114 31 150 31 174 43 L194 53 L88 53 Z" fill="url(#${gGlass})" stroke="#e2e8f0" stroke-width="1.2"/>
          <path d="M168 41 C174 44 182 48 190 53" fill="none" stroke="#020617" stroke-width="2.8"/>
          <path d="M114 35 L154 37 L140 50 L104 50 Z" fill="#ffffff" opacity="0.28"/>
          <!-- Sharp DRL blade + LED taillight -->
          <rect x="24" y="62" width="13" height="4" rx="2" fill="#ff3b5c"/>
          <ellipse cx="238" cy="69" rx="14" ry="8" fill="url(#${gGlow})" opacity="0.72"/>
          <path d="M220 64 L240 68 L238 72 L218 68 Z" fill="#ffffff"/>
          <path d="M46 82 A21 21 0 0 1 88 82 Z" fill="#020617"/>
          <path d="M178 82 A21 21 0 0 1 220 82 Z" fill="#020617"/>
          ${wheel3D(67, 80, 17, acc, uid, 'sport')}
          ${wheel3D(199, 80, 17, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      case 'longtail': // McLaren Speedtail / W1 / Pagani Codalunga — ultra-long teardrop tail + smooth aero front wheel disc!
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="95" rx="118" ry="8.5" fill="url(#${gShadow})"/>
          <!-- Ultra-stretched teardrop longtail body tapering razor-thin at rear -->
          <path d="M10 74 C28 60 66 50 102 44 C122 30 156 30 184 42 C206 50 228 56 248 65 C252 70 250 78 246 82 L14 82 Z" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.2"/>
          <path d="M18 71 C56 54 114 45 166 46 C202 48 228 56 246 66" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.5" stroke-linecap="round"/>
          <!-- Flush flexible carbon rear aileron highlight -->
          <path d="M14 73 L66 58" stroke="${acc}" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>
          <path d="M14 78 L248 78 L246 83 L16 83 Z" fill="url(#${gCarbon})"/>
          <!-- Glass teardrop canopy -->
          <path d="M98 46 C118 32 156 32 184 44 L204 54 L90 54 Z" fill="url(#${gGlass})" stroke="#e2e8f0" stroke-width="1.1"/>
          <path d="M120 36 L160 37 L146 50 L110 50 Z" fill="#ffffff" opacity="0.28"/>
          <ellipse cx="242" cy="70" rx="14" ry="8" fill="url(#${gGlow})" opacity="0.7"/>
          <path d="M226 65 L244 69 L242 73 L224 69 Z" fill="#ffffff"/>
          <path d="M52 82 A20 20 0 0 1 92 82 Z" fill="#020617"/>
          <path d="M184 82 A20 20 0 0 1 224 82 Z" fill="#020617"/>
          ${wheel3D(72, 80, 16.5, acc, uid, 'sport')}
          <!-- Signature Static Carbon Aero Front Wheel Cover! -->
          <circle cx="204" cy="80" r="16.5" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
          <circle cx="204" cy="80" r="12" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.8"/>
          <circle cx="204" cy="80" r="4" fill="${acc}"/>
          ${tag}
        </svg>`;

      case 'ferrari': // Ferrari F80 / Daytona SP3 / LaFerrari / FXX-K — iconic black nose visor, sculpted haunches, side shield!
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="95" rx="108" ry="9" fill="url(#${gShadow})"/>
          <!-- Rear slatted aero louver tail + low active wing -->
          <path d="M22 49 L52 46 L50 51 L20 53 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1"/>
          <!-- Sculpted Ferrari body with flowing rear fender hip -->
          <path d="M24 80 L28 58 C48 51 74 47 98 45 C114 31 146 31 172 42 C194 49 218 55 242 63 C247 67 246 76 244 82 L24 82 Z" fill="url(#${gBody})" stroke="#450a0a" stroke-width="1.2"/>
          <!-- Signature Ferrari black front nose visor (F80 / Daytona SP3 style) -->
          <path d="M214 61 L244 65 L243 72 L212 69 Z" fill="#020617"/>
          <ellipse cx="236" cy="67" rx="13" ry="7" fill="url(#${gGlow})" opacity="0.72"/>
          <line x1="220" y1="66" x2="241" y2="69" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Flowing glossy top shoulder line -->
          <path d="M34 59 C68 48 112 45 162 46 C198 48 220 55 236 62" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.45" stroke-linecap="round"/>
          <!-- Deep side cooling blade + iconic yellow Scuderia fender shield -->
          <path d="M90 60 C114 55 144 56 160 63 L150 75 L88 75 Z" fill="#020617" opacity="0.75"/>
          <polygon points="172,56 178,56 177,63 175,65 173,63" fill="#ffd000" stroke="#0f172a" stroke-width="0.8"/>
          <path d="M22 77 L246 78 L244 83 L22 83 Z" fill="url(#${gCarbon})"/>
          <!-- Tear-drop tinted greenhouse -->
          <path d="M96 47 C114 33 148 33 172 44 L190 53 L88 53 Z" fill="url(#${gGlass})" stroke="#cbd5e1" stroke-width="1"/>
          <path d="M114 37 L148 38 L136 50 L104 50 Z" fill="#ffffff" opacity="0.25"/>
          <!-- Signature twin round Ferrari taillights -->
          <circle cx="28" cy="63" r="3.4" fill="#ff3b5c" stroke="#fef08a" stroke-width="0.9"/>
          <circle cx="36" cy="63" r="3.4" fill="#ff3b5c" stroke="#fef08a" stroke-width="0.9"/>
          <path d="M46 82 A21 21 0 0 1 88 82 Z" fill="#020617"/>
          <path d="M178 82 A21 21 0 0 1 220 82 Z" fill="#020617"/>
          ${wheel3D(67, 80, 17, acc, uid, 'sport')}
          ${wheel3D(199, 80, 17, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      case 'pagani': // Pagani Huayra R / Zonda R / Utopia — double-bubble cabin, fender stalk mirror, active flaps & quad exhaust!
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="95" rx="108" ry="9" fill="url(#${gShadow})"/>
          <!-- Raised active rear aero flap + signature quad titanium exhaust -->
          <path d="M26 48 L52 44 L50 50 L24 53 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.2"/>
          <circle cx="22" cy="67" r="3.2" fill="#cbd5e1" stroke="${acc}" stroke-width="1"/>
          <circle cx="22" cy="73" r="3.2" fill="#cbd5e1" stroke="${acc}" stroke-width="1"/>
          <!-- Sculpted Italian curves -->
          <path d="M24 80 L28 59 C48 52 72 48 94 45 C110 29 144 28 170 42 C192 50 218 54 240 63 C246 68 245 77 243 82 L24 82 Z" fill="url(#${gBody})" stroke="#334155" stroke-width="1.2"/>
          <path d="M36 59 C70 49 114 46 160 47 C194 49 220 55 236 63" fill="none" stroke="#ffffff" stroke-width="2.3" opacity="0.48"/>
          <!-- Exposed carbon center strip + wide side intake -->
          <path d="M84 60 L162 56 L156 75 L82 75 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.2"/>
          <path d="M22 77 L244 78 L242 83 L22 83 Z" fill="url(#${gCarbon})"/>
          <!-- Double-bubble glass canopy -->
          <path d="M94 47 C110 31 144 30 170 44 L188 53 L88 53 Z" fill="url(#${gGlass})" stroke="${acc}" stroke-width="1.1"/>
          <path d="M110 35 L146 37 L134 50 L102 50 Z" fill="#ffffff" opacity="0.28"/>
          <!-- SIGNATURE PAGANI FENDER STALK LEAF MIRROR! -->
          <path d="M196 54 L204 44" stroke="#cbd5e1" stroke-width="1.8"/>
          <ellipse cx="206" cy="43" rx="6" ry="2.6" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1"/>
          <ellipse cx="236" cy="69" rx="13" ry="7" fill="url(#${gGlow})" opacity="0.7"/>
          <circle cx="234" cy="67" r="4" fill="#fef08a"/>
          <path d="M46 82 A21 21 0 0 1 88 82 Z" fill="#020617"/>
          <path d="M178 82 A21 21 0 0 1 220 82 Z" fill="#020617"/>
          ${wheel3D(67, 80, 17, acc, uid, 'sport')}
          ${wheel3D(199, 80, 17, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      case 't50': // Gordon Murray T.50 — clean wingless curved body, roof ram-air snorkel scoop & glowing 400mm rear fan!
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="95" rx="102" ry="9" fill="url(#${gShadow})"/>
          <!-- Swirling airflow vortex out of the 400mm central rear fan -->
          <path d="M8 66 Q24 62 38 66 M10 73 Q24 70 38 73" fill="none" stroke="${acc}" stroke-width="2.2" stroke-dasharray="5 3"/>
          <!-- Roof-mounted V12 ram-air snorkel scoop -->
          <path d="M98 42 L114 27 L136 28 L138 35 L102 45 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.1"/>
          <ellipse cx="136" cy="31.5" rx="2.4" ry="3.2" fill="#020617" stroke="${acc}" stroke-width="0.9"/>
          <!-- Pure sculpted wingless Gordon Murray T.50 body -->
          <path d="M32 78 L34 57 C52 50 76 47 96 44 C112 31 144 30 168 42 C192 50 214 55 234 63 C240 68 240 76 238 82 L32 82 Z" fill="url(#${gBody})" stroke="#334155" stroke-width="1.2"/>
          <path d="M42 58 C76 48 118 46 164 47 C196 49 218 56 232 64" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.48"/>
          <!-- Iconic 400mm rear turbine fan ring -->
          <ellipse cx="34" cy="69" rx="6" ry="9.5" fill="#020617" stroke="${acc}" stroke-width="2.2"/>
          <ellipse cx="34" cy="69" rx="2.5" ry="4.5" fill="${acc}"/>
          <!-- Center-seat fighter canopy -->
          <path d="M96 46 C112 33 144 33 168 44 L186 53 L90 53 Z" fill="url(#${gGlass})" stroke="#e2e8f0" stroke-width="1.1"/>
          <path d="M114 37 L146 38 L136 50 L106 50 Z" fill="#ffffff" opacity="0.26"/>
          <ellipse cx="232" cy="69" rx="13" ry="7" fill="url(#${gGlow})" opacity="0.72"/>
          <path d="M216 64 L234 68 L232 72 L214 68 Z" fill="#ffffff"/>
          <path d="M52 82 A20 20 0 0 1 92 82 Z" fill="#020617"/>
          <path d="M174 82 A20 20 0 0 1 214 82 Z" fill="#020617"/>
          ${wheel3D(72, 80, 16.5, acc, uid, 'sport')}
          ${wheel3D(194, 80, 16.5, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      case 'evija': // Lotus Evija / Pininfarina Battista / Rimac Nevera / Zenvo Aurora — Venturi air-tunnel electric hypercar!
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="95" rx="108" ry="9" fill="url(#${gShadow})"/>
          <!-- Sculpted ultra-low Venturi hypercar body -->
          <path d="M22 80 L26 57 C46 50 72 47 94 44 C114 30 148 30 176 42 C198 50 222 55 244 64 C248 68 247 76 244 82 L22 82 Z" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.2"/>
          <path d="M34 58 C72 48 118 45 164 46 C198 48 224 56 240 65" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.48"/>
          <!-- SIGNATURE GLOWING VENTURI AIR-TUNNEL CUTOUT! -->
          <path d="M40 60 C68 54 114 55 154 62 L144 74 C108 69 68 69 36 73 Z" fill="#020617" stroke="${acc}" stroke-width="1.8"/>
          <path d="M46 66 C82 62 114 63 142 68" fill="none" stroke="${acc}" stroke-width="1.6" stroke-dasharray="8 4" opacity="0.85"/>
          <path d="M20 77 L246 78 L244 83 L22 83 Z" fill="url(#${gCarbon})"/>
          <!-- Sleek canopy -->
          <path d="M96 47 C116 33 150 33 176 44 L196 53 L88 53 Z" fill="url(#${gGlass})" stroke="#cbd5e1" stroke-width="1.1"/>
          <path d="M116 37 L152 38 L140 50 L106 50 Z" fill="#ffffff" opacity="0.28"/>
          <!-- Glowing Venturi ring taillight + blade DRL -->
          <ellipse cx="28" cy="64" rx="5" ry="6.5" fill="#020617" stroke="#ff3b5c" stroke-width="2.2"/>
          <ellipse cx="238" cy="69" rx="14" ry="8" fill="url(#${gGlow})" opacity="0.72"/>
          <path d="M222 64 L240 68 L238 72 L220 68 Z" fill="#ffffff"/>
          <path d="M46 82 A21 21 0 0 1 88 82 Z" fill="#020617"/>
          <path d="M178 82 A21 21 0 0 1 220 82 Z" fill="#020617"/>
          ${wheel3D(67, 80, 17, acc, uid, 'sport')}
          ${wheel3D(199, 80, 17, acc, uid, 'sport')}
          ${tag}
        </svg>`;

      // ---------- 3D REALISTIC AIRCRAFT ARCHETYPES (8) ----------
      case 'airliner': // Boeing 747-8, 787, 777X, Airbus A380, A350, An-225
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="132" cy="102" rx="90" ry="6" fill="url(#${gShadow})" opacity="0.45"/>
          <!-- Swept vertical tail fin -->
          <path d="M42 52 L22 14 L52 14 L82 48 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.3"/>
          <!-- Cylindrical 3D fuselage with upper-deck hump + metallic top reflection -->
          <path d="M30 54 L188 45 C224 45 246 56 250 64 C246 74 222 76 188 76 L34 72 Z" fill="url(#${gBody})" stroke="#334155" stroke-width="1.1"/>
          <path d="M40 55 L190 48 C218 48 236 54 244 60" fill="none" stroke="#ffffff" stroke-width="2.6" opacity="0.55"/>
          <!-- Cockpit wraparound visor + passenger cabin windows -->
          <path d="M204 50 L226 54 L224 61 L202 58 Z" fill="url(#${gGlass})" stroke="#e2e8f0" stroke-width="1"/>
          <line x1="68" y1="60" x2="192" y2="57" stroke="#0f172a" stroke-width="3.2" stroke-dasharray="4.5 3"/>
          <line x1="68" y1="67" x2="198" y2="65" stroke="${acc}" stroke-width="2.5"/>
          <!-- 3D Swept main wing + twin under-wing turbofan nacelles -->
          <path d="M98 66 L166 64 L106 96 L68 86 Z" fill="url(#${gBody})" stroke="#475569" stroke-width="1.2"/>
          <path d="M98 66 L164 64 L148 72 L88 74 Z" fill="#000" opacity="0.22"/>
          <ellipse cx="122" cy="80" rx="16" ry="6.5" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.3"/>
          <ellipse cx="136" cy="80" rx="3" ry="5.5" fill="#94a3b8"/>
          <ellipse cx="154" cy="76" rx="14" ry="5.5" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.2"/>
          <ellipse cx="166" cy="76" rx="2.5" ry="4.5" fill="#94a3b8"/>
          ${tag}
        </svg>`;

      case 'warbird': // Supermarine Spitfire Mk IX/XIV, P-51 Mustang, Corsair, Hurricane
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="130" cy="100" rx="84" ry="6" fill="url(#${gShadow})" opacity="0.45"/>
          <!-- Translucent spinning propeller blur disc -->
          <ellipse cx="246" cy="60" rx="4.5" ry="28" fill="#e2e8f0" opacity="0.35"/>
          <ellipse cx="246" cy="60" rx="2" ry="22" fill="#ffffff" opacity="0.55"/>
          <!-- Spinner nose cone -->
          <path d="M234 52 L252 60 L234 68 Z" fill="${acc}" stroke="#fff" stroke-width="0.9"/>
          <!-- Tail fin -->
          <path d="M36 54 L26 24 L48 24 L66 52 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.2"/>
          <!-- Sculpted Merlin-nose fuselage -->
          <path d="M30 56 L112 46 L236 51 L236 69 L114 74 L30 66 Z" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.2"/>
          <path d="M40 57 L116 49 L230 53" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.42"/>
          <!-- Exhaust stacks along nose -->
          <line x1="176" y1="60" x2="214" y2="60" stroke="#0f172a" stroke-width="3.5" stroke-dasharray="5 2.5"/>
          <!-- Bubble Malcolm/Tear canopy -->
          <path d="M108 47 C120 31 150 31 164 47 Z" fill="url(#${gGlass})" stroke="#e2e8f0" stroke-width="1.2"/>
          <path d="M122 36 L146 36 L140 46 L118 46 Z" fill="#ffffff" opacity="0.25"/>
          <!-- Famous Elliptical Spitfire Wing -->
          <path d="M122 65 C154 62 184 66 188 70 C174 88 134 94 104 88 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.3"/>
          <!-- RAF Roundel -->
          <circle cx="80" cy="60" r="9" fill="#facc15"/><circle cx="80" cy="60" r="7" fill="#1d4ed8"/><circle cx="80" cy="60" r="4.5" fill="#f8fafc"/><circle cx="80" cy="60" r="2.5" fill="#ef4444"/>
        </svg>`;

      case 'fighter': // F-22 Raptor, F-35, F-15EX, F-16, F-14, Su-57
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <!-- Multi-layer Mach shock-diamond afterburner -->
          <path d="M2 58 L44 48 L44 68 Z" fill="url(#${gFlame})"/>
          <ellipse cx="32" cy="58" rx="9" ry="3.5" fill="#ffffff" opacity="0.88"/>
          <!-- Twin canted vertical stealth tails -->
          <path d="M56 50 L34 14 L72 16 L96 48 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.3"/>
          <!-- Volumetric chined fighter fuselage -->
          <path d="M40 58 L84 42 L184 44 L252 59 L184 72 L76 72 Z" fill="url(#${gBody})" stroke="#94a3b8" stroke-width="1.2"/>
          <path d="M52 55 L100 45 L236 58" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.45"/>
          <!-- Swept 3D main wing -->
          <path d="M112 54 L86 94 L136 92 L172 66 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.3"/>
          <path d="M112 54 L170 66 L154 73 L102 68 Z" fill="#000" opacity="0.22"/>
          <!-- Gold-tinted radar-absorbing glass canopy -->
          <ellipse cx="174" cy="48" rx="28" ry="8.5" fill="url(#${gGlass})" stroke="${acc}" stroke-width="1.4"/>
          <ellipse cx="170" cy="45" rx="16" ry="3" fill="#fde047" opacity="0.55"/>
          <line x1="84" y1="59" x2="196" y2="59" stroke="${acc}" stroke-width="2.4" opacity="0.85"/>
        </svg>`;

      case 'stealth': // B-2 Spirit, B-21 Raider, F-117 Nighthawk
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <path d="M6 58 L42 51 L42 65 Z" fill="url(#${gFlame})"/>
          <polygon points="34,58 104,16 168,38 254,58 168,78 104,100" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.6"/>
          <polygon points="104,16 168,38 140,58 76,58" fill="#ffffff" opacity="0.1"/>
          <polygon points="104,100 168,78 140,58 76,58" fill="#000000" opacity="0.28"/>
          <polygon points="128,46 180,50 202,58 180,66 128,70" fill="url(#${gGlass})" stroke="${acc}" stroke-width="1.4"/>
          <polyline points="60,58 140,58 236,58" fill="none" stroke="${acc}" stroke-width="1.6" opacity="0.7"/>
        </svg>`;

      case 'delta': // Concorde, XB-70, X-59, Typhoon, Rafale, Tejas
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <path d="M2 62 L40 53 L40 71 Z" fill="url(#${gFlame})"/>
          <path d="M44 55 L28 18 L56 18 L80 53 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.3"/>
          <path d="M36 60 L190 49 L254 66 L186 71 L36 71 Z" fill="url(#${gBody})" stroke="#64748b" stroke-width="1.2"/>
          <path d="M46 59 L190 51 L244 65" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.5"/>
          <path d="M68 65 L178 62 L106 98 L54 86 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.3"/>
          <line x1="80" y1="62" x2="206" y2="59" stroke="${acc}" stroke-width="2.8"/>
        </svg>`;

      case 'twin': // SR-71 Blackbird, P-38 Lightning, SpaceShipTwo
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <path d="M2 44 L40 38 L40 50 Z" fill="url(#${gFlame})"/>
          <path d="M2 74 L40 68 L40 80 Z" fill="url(#${gFlame})"/>
          <path d="M40 59 L98 44 L208 49 L254 59 L208 69 L98 74 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.4"/>
          <ellipse cx="92" cy="44" rx="40" ry="8.5" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.5"/>
          <ellipse cx="92" cy="74" rx="40" ry="8.5" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.5"/>
          <path d="M128 44 L142 44 L136 40 Z M128 74 L142 74 L136 70 Z" fill="${acc}"/>
          <ellipse cx="188" cy="55" rx="20" ry="5.5" fill="url(#${gGlass})" stroke="${acc}" stroke-width="1.3"/>
        </svg>`;

      case 'chopper': // Boeing AH-64 Apache, CH-47 Chinook, V-22 Osprey, Black Hawk
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <ellipse cx="136" cy="100" rx="80" ry="6" fill="url(#${gShadow})" opacity="0.45"/>
          <!-- Spinning main rotor blur -->
          <ellipse cx="140" cy="18" rx="92" ry="4" fill="#e2e8f0" opacity="0.42"/>
          <rect x="52" y="16" width="176" height="4.5" rx="2" fill="#f8fafc"/>
          <rect x="135" y="18" width="9" height="18" fill="#64748b"/>
          <path d="M24 50 L110 52 L110 64 L28 64 Z" fill="url(#${gBody})" stroke="#1e293b"/>
          <circle cx="24" cy="54" r="15" fill="none" stroke="${acc}" stroke-width="3"/>
          <line x1="24" y1="39" x2="24" y2="69" stroke="#fff" stroke-width="2.4"/>
          <path d="M92 38 C124 28 196 32 222 58 C230 68 220 82 190 82 L106 82 C88 82 84 48 92 38 Z" fill="url(#${gBody})" stroke="${acc}" stroke-width="1.6"/>
          <path d="M156 40 C186 40 208 52 214 66 L156 66 Z" fill="url(#${gGlass})" stroke="#e2e8f0" stroke-width="1.3"/>
          <line x1="112" y1="82" x2="112" y2="96" stroke="#cbd5e1" stroke-width="3.2"/><line x1="186" y1="82" x2="186" y2="96" stroke="#cbd5e1" stroke-width="3.2"/>
          <line x1="92" y1="97" x2="212" y2="97" stroke="#f8fafc" stroke-width="4.5" stroke-linecap="round"/>
        </svg>`;

      case 'space': // NASA Space Shuttle, X-15, Aegis Sky-Carrier
      default:
        return `<svg viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">${defs}
          <path d="M0 60 L44 44 L44 76 Z" fill="url(#${gFlame})"/>
          <ellipse cx="32" cy="60" rx="10" ry="4" fill="#ffffff" opacity="0.9"/>
          <path d="M46 53 L30 12 L66 15 L92 52 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.5"/>
          <path d="M40 48 L192 44 C230 44 250 56 254 64 C250 74 228 78 190 78 L40 78 Z" fill="url(#${gBody})" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M48 49 L194 46 C224 46 242 54 248 60" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.5"/>
          <path d="M72 72 L176 72 L110 100 L54 88 Z" fill="url(#${gCarbon})" stroke="${acc}" stroke-width="1.5"/>
          <path d="M192 50 L218 55 L216 64 L190 62 Z" fill="url(#${gGlass})" stroke="#00f5d4" stroke-width="1.4"/>
          ${tag}
        </svg>`;
    }
  }

  // 54 REAL-WORLD CARS
  const CARS_RAW = [
    // Starters (immediately unlocked!)
    ['car_mcmurtry', 'McMurtry Spéirling', 'McMurtry', 'fancar', '#1e293b', '#020617', '#00f5d4', 'Electric Fan Car', '297 km/h', 297, 'km/h', 'starter', 'Named "Spéirling" (Irish for thunderstorm, pronounced "Spurling") — uses twin suction fans to rocket 0–60 mph in 1.4s!'],
    ['car_bmw_m4', 'BMW M4 GT3', 'BMW', 'gt', '#2563eb', '#1e3a8a', '#ef4444', 'GT3 Racecar', '305 km/h', 305, 'km/h', 'starter', 'BMW M motorsport twin-turbo inline-6 track weapon!'],
    ['car_koenig_jesko', 'Koenigsegg Jesko Absolut', 'Koenigsegg', 'koenigsegg', '#e2e8f0', '#64748b', '#f97316', 'Swedish Megacar', '531 km/h', 531, 'km/h', 'starter', 'Built to be the fastest Koenigsegg ever with a 1,600 hp twin-turbo V8!'],

    // Table unlocks (cars mapped to key tables + milestones)
    ['v_10', 'Bloodhound LSR', 'Bloodhound', 'dragster', '#f97316', '#2563eb', '#ffd000', 'Jet Rocket Car', '1,010 km/h', 1010, 'km/h', 10, 'Powered by a Eurofighter jet engine on wheels!'],
    ['v_4', 'Mercedes-AMG W15 F1', 'Mercedes', 'f1', '#1e293b', '#0f172a', '#00f5d4', 'Formula 1 Car', '370 km/h', 370, 'km/h', 4, 'Silver Arrow F1 racer with 1,000 hp hybrid turbo power!'],
    ['v_6', 'Mercedes G63 AMG 6×6', 'Mercedes', 'monster', '#22c55e', '#14532d', '#ffd000', '6-Wheel Monster', '210 km/h', 210, 'km/h', 6, 'Six giant off-road wheels driven by a twin-turbo V8!'],
    ['v_8', 'Aston Martin Valkyrie', 'Aston Martin', 'hyper', '#10b981', '#064e3b', '#bef264', 'V12 Hypercar', '402 km/h', 402, 'km/h', 8, 'Co-designed by Formula 1 legend Adrian Newey with a screaming V12!'],
    ['v_11', 'SSC Tuatara', 'SSC', 'dragster', '#2563eb', '#06b6d4', '#ffd000', 'Speed Record Car', '475 km/h', 475, 'km/h', 11, 'Jet-fighter aerodynamics built for 475+ km/h!'],
    ['v_14', 'BMW M Hybrid V8', 'BMW', 'lemans', '#f8fafc', '#1d4ed8', '#ef4444', 'Le Mans Prototype', '345 km/h', 345, 'km/h', 14, 'BMW 24-hour endurance rocket with M racing stripes!'],
    ['v_16', 'Bugatti Chiron Super Sport', 'Bugatti', 'bugatti', '#1d4ed8', '#0f172a', '#f97316', 'W16 Quad-Turbo', '490 km/h', 490, 'km/h', 16, '16 cylinders and 4 turbos — first car past 300 mph!'],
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
    ['car_koenig_regera', 'Koenigsegg Regera ("To Reign")', 'Koenigsegg', 'koenigsegg', '#dc2626', '#7f1d1d', '#ffd000', '1-Gear Megacar', '404 km/h', 404, 'km/h', 'starter', '"Regera" is Swedish for "to reign"! 1,500 hp hybrid with NO traditional gearbox — accelerates straight to 400+ km/h in ONE gear!'],
    ['car_koenig_agera', 'Koenigsegg Agera RS', 'Koenigsegg', 'koenigsegg', '#f97316', '#0f172a', '#ffd000', 'Record Breaker', '447 km/h', 447, 'km/h', 'stars:9', 'Smashed the 0-400-0 km/h world speed record!'],
    ['car_koenig_one1', 'Koenigsegg One:1', 'Koenigsegg', 'koenigsegg', '#f8fafc', '#475569', '#f97316', '1:1 Megacar', '440 km/h', 440, 'km/h', 'stars:12', 'World’s first Megacar — 1,360 hp and 1,360 kg for an exact 1-to-1 power-to-weight ratio!'],
    ['car_koenig_sadair', "Koenigsegg Sadair's Spear", 'Koenigsegg', 'koenigsegg', '#eab308', '#1e293b', '#00f5d4', '1,625 hp Track Weapon', '420 km/h', 420, 'km/h', 'stars:18', "Named after Jesko von Koenigsegg's racehorse — ultra-light 1,625 hp track-focused Jesko beast!"],
    ['car_koenig_gemera', 'Koenigsegg Gemera', 'Koenigsegg', 'gt', '#cbd5e1', '#334155', '#00f5d4', '4-Seat Megacar', '400 km/h', 400, 'km/h', 'stars:15', 'A 4-seat family car with 2,300 horsepower!'],
    ['car_koenig_cc850', 'Koenigsegg CC850', 'Koenigsegg', 'koenigsegg', '#94a3b8', '#1e293b', '#facc15', 'Dual-Shift Hyper', '450 km/h', 450, 'km/h', 'stars:22', 'Switches between manual stick-shift AND automatic at the flick of a lever!'],

    // Aston Martin Fleet
    ['car_aston_db5', 'Aston Martin DB5', 'Aston Martin', 'classic', '#cbd5e1', '#64748b', '#38bdf8', 'Secret Agent Icon', '233 km/h', 233, 'km/h', 'stars:5', 'Most famous spy car in cinema history!'],
    ['car_aston_dbs', 'Aston Martin DBS 770', 'Aston Martin', 'gt', '#065f46', '#022c22', '#facc15', 'V12 Grand Tourer', '340 km/h', 340, 'km/h', 'stars:11', 'British Racing Green with 759 twin-turbo V12 horsepower!'],
    ['car_aston_vantage', 'Aston Martin Vantage GT3', 'Aston Martin', 'gt', '#84cc16', '#365314', '#0f172a', 'Lime Track Racer', '300 km/h', 300, 'km/h', 'stars:16', 'Neon lime British racing champion!'],
    ['car_aston_victor', 'Aston Martin Victor', 'Aston Martin', 'classic', '#14532d', '#0f172a', '#facc15', '1-of-1 V12 Beast', '322 km/h', 322, 'km/h', 'stars:26', 'Only ONE exists on Earth — 836 hp V12 manual!'],
    ['car_aston_amr24', 'Aston Martin AMR24 F1', 'Aston Martin', 'f1', '#059669', '#064e3b', '#bef264', 'Formula 1 Car', '365 km/h', 365, 'km/h', 'stars:30', 'Emerald green F1 speedster with neon lime aero!'],

    // Ferrari, Lamborghini, Porsche, McLaren, Bugatti, Pagani & Icons
    ['car_ferrari_f40', 'Ferrari F40', 'Ferrari', 'classic', '#ef4444', '#991b1b', '#ffd000', 'Twin-Turbo Icon', '324 km/h', 324, 'km/h', 'stars:7', 'First road car to break 200 mph — pure analog legend!'],
    ['car_ferrari_laferrari', 'Ferrari LaFerrari', 'Ferrari', 'ferrari', '#dc2626', '#7f1d1d', '#fef08a', 'Hybrid V12', '352 km/h', 352, 'km/h', 'stars:13', '950 hp screaming V12 + electric F1 KERS boost!'],
    ['car_ferrari_499p', 'Ferrari 499P Le Mans', 'Ferrari', 'lemans', '#dc2626', '#991b1b', '#ffd000', 'Le Mans Winner', '345 km/h', 345, 'km/h', 'stars:21', 'Won the legendary 24 Hours of Le Mans!'],
    ['car_ferrari_sf90', 'Ferrari SF90 XX', 'Ferrari', 'ferrari', '#ef4444', '#450a0a', '#fff', '1016 hp Hybrid', '320 km/h', 320, 'km/h', 'stars:28', 'Three electric motors plus a twin-turbo V8!'],
    ['car_lambo_revuelto', 'Lamborghini Revuelto', 'Lamborghini', 'lambo', '#f97316', '#c2410c', '#0f172a', 'V12 Hybrid Bull', '350 km/h', 350, 'km/h', 'stars:17', '1,001 hp scissor-door V12 flagship!'],
    ['car_lambo_svj', 'Lamborghini Aventador SVJ', 'Lamborghini', 'lambo', '#84cc16', '#4d7c0f', '#0f172a', 'Nürburgring King', '350 km/h', 350, 'km/h', 'stars:25', 'Active aero flaps bend wind around corners!'],
    ['car_lambo_countach', 'Lamborghini Countach', 'Lamborghini', 'lambo', '#f8fafc', '#cbd5e1', '#ef4444', '80s Wedge Poster', '295 km/h', 295, 'km/h', 'stars:32', 'Invented the spaceship-wedge supercar look!'],
    ['car_porsche_gt3rs', 'Porsche 911 GT3 RS', 'Porsche', 'gt', '#f8fafc', '#e2e8f0', '#ef4444', 'Track Scalpel', '296 km/h', 296, 'km/h', 'stars:19', 'Giant DRS rear wing opens flat on straights just like F1!'],
    ['car_porsche_918', 'Porsche 918 Spyder', 'Porsche', 'hyper', '#cbd5e1', '#64748b', '#bef264', 'Hybrid Holy Trinity', '345 km/h', 345, 'km/h', 'stars:27', 'Top-exit exhaust shoots flames straight up behind the seats!'],
    ['car_porsche_919', 'Porsche 919 Hybrid Evo', 'Porsche', 'lemans', '#f8fafc', '#334155', '#ef4444', 'Track Record King', '369 km/h', 369, 'km/h', 'stars:35', 'Unleashed Le Mans monster faster than F1 at Spa!'],
    ['car_mclaren_f1', 'McLaren F1', 'McLaren', 'hyper', '#f59e0b', '#b45309', '#0f172a', '3-Seat Legend', '386 km/h', 386, 'km/h', 'stars:23', 'Driver sits right in the middle with real gold engine lining!'],
    ['car_mclaren_senna', 'McLaren Senna', 'McLaren', 'hyper', '#fb923c', '#1e293b', '#38bdf8', 'Aero Monster', '335 km/h', 335, 'km/h', 'stars:29', 'See-through glass panels in the doors so you see the asphalt fly by!'],
    ['car_mclaren_p1', 'McLaren P1', 'McLaren', 'hyper', '#facc15', '#ca8a04', '#0f172a', 'Twin-Turbo Hybrid', '350 km/h', 350, 'km/h', 'stars:34', '903 hp hypercar with shrinking-wing Race Mode!'],
    ['car_mclaren_solus', 'McLaren Solus GT', 'McLaren', 'fancar', '#f97316', '#0f172a', '#38bdf8', 'Single-Seat V10', '322 km/h', 322, 'km/h', 'stars:40', 'Sliding fighter-jet canopy on a 10,000 RPM V10 track missile!'],
    ['car_bugatti_bolide', 'Bugatti Bolide', 'Bugatti', 'lemans', '#1d4ed8', '#020617', '#38bdf8', 'X-Wing Track W16', '380 km/h', 380, 'km/h', 'stars:36', '1,600 hp track-only W16 with X-shaped tail lights!'],
    ['car_bugatti_tourbillon', 'Bugatti Tourbillon', 'Bugatti', 'bugatti', '#0ea5e9', '#0f172a', '#ffd000', 'V16 Hybrid', '445 km/h', 445, 'km/h', 'stars:44', 'Swiss-watch speedometer gauges and 1,800 hp V16!'],
    ['car_pagani_zondar', 'Pagani Zonda R', 'Pagani', 'pagani', '#1e293b', '#020617', '#ffd000', 'Carbon Symphony', '375 km/h', 375, 'km/h', 'stars:38', 'Exposed carbon fiber and one of the loudest V12 screams on Earth!'],
    ['car_pagani_utopia', 'Pagani Utopia', 'Pagani', 'pagani', '#e2e8f0', '#94a3b8', '#f59e0b', 'Art on Wheels', '355 km/h', 355, 'km/h', 'stars:46', 'Quad-pipe titanium exhaust and handmade Italian art!'],
    ['car_rimac_nevera', 'Rimac Nevera', 'Rimac', 'evija', '#38bdf8', '#1d4ed8', '#00f5d4', 'Electric Quad-Motor', '412 km/h', 412, 'km/h', 'stars:31', '4 electric motors (one per wheel!) — 1,914 horsepower!'],
    ['car_gtr_nismo', 'Nissan GT-R Nismo', 'Nissan', 'gt', '#f8fafc', '#94a3b8', '#ef4444', 'Godzilla AWD', '315 km/h', 315, 'km/h', 'stars:33', 'Nicknamed Godzilla for dominating racetracks worldwide!'],
    ['car_ford_gt', 'Ford GT Mk IV', 'Ford', 'lemans', '#2563eb', '#1e3a8a', '#f8fafc', 'Flying Buttress GT', '347 km/h', 347, 'km/h', 'stars:37', 'Air tunnels run right through the rear bodywork!'],
    ['car_viper_acr', 'Dodge Viper ACR', 'Dodge', 'gt', '#dc2626', '#111827', '#f8fafc', 'V10 Track Cobra', '285 km/h', 285, 'km/h', 'stars:42', 'Massive 8.4-liter V10 engine and huge race wing!'],
    ['car_redbull_rb17', 'Red Bull RB17 Hypercar', 'Red Bull', 'fancar', '#1e3a8a', '#0f172a', '#facc15', 'Fan-Assisted V10', '350 km/h', 350, 'km/h', 'stars:50', '15,000 RPM V10 track hypercar with F1 ground-effect aero!'],

    // ========================================================================
    // 20 LEGENDARY HYPERCARS — TOUGH MASTERY UNLOCKS WITH BESPOKE 3D SILHOUETTES
    // ========================================================================
    ['hc_speedtail', 'McLaren Speedtail', 'McLaren', 'longtail', '#cbd5e1', '#475569', '#f97316', '👑 3-Seat Hyper-GT', '403 km/h', 403, 'km/h', 'hc:mul3star:3', '5.1-meter teardrop hypercar with bendable flexible carbon ailerons and a central driver seat!'],
    ['hc_daytona_sp3', 'Ferrari Daytona SP3', 'Ferrari', 'ferrari', '#dc2626', '#7f1d1d', '#facc15', '👑 V12 Icona Hyper', '340 km/h', 340, 'km/h', 'hc:zones12:7', '829 hp naturally aspirated V12 with horizontal slatted rear blade design inspired by 1967 Le Mans!'],
    ['hc_veyron_ss', 'Bugatti Veyron Super Sport', 'Bugatti', 'bugatti', '#f97316', '#9a3412', '#ffd000', '👑 400+ km/h Icon', '431 km/h', 431, 'km/h', 'hc:mul3star:5', 'The orange-and-carbon legend that shocked the world by shattering 431 km/h with a quad-turbo W16!'],
    ['hc_sian', 'Lamborghini Sián FKP 37', 'Lamborghini', 'lambo', '#84cc16', '#365314', '#ffd000', '👑 Supercapacitor V12', '350 km/h', 350, 'km/h', 'hc:puzzles2star:3', 'Uses a lightning-fast supercapacitor instead of a normal battery to dump instant electric boost!'],
    ['hc_t50', 'Gordon Murray T.50', 'Gordon Murray', 't50', '#e2e8f0', '#64748b', '#ef4444', '👑 12,100 RPM Fan V12', '365 km/h', 365, 'km/h', 'hc:md_m2x1:3', 'A 400 mm rear jet-style fan plus the highest-revving V12 road engine ever built (12,100 RPM)!'],
    ['hc_huayra_r', 'Pagani Huayra R', 'Pagani', 'pagani', '#f8fafc', '#1e293b', '#f59e0b', '👑 Track Symphony V12', '380 km/h', 380, 'km/h', 'hc:zone3:3', '850 hp naturally aspirated V12-R engineered to scream like a vintage 1990s Formula 1 car!'],
    ['hc_evija', 'Lotus Evija', 'Lotus', 'evija', '#eab308', '#854d0e', '#00f5d4', '👑 2,011 hp Quad-EV', '350 km/h', 350, 'km/h', 'hc:div2star:5', 'Two massive Venturi air tunnels carve straight through its rear fenders like a jet intake!'],
    ['hc_fxxk_evo', 'Ferrari FXX-K Evo', 'Ferrari', 'ferrari', '#ef4444', '#7f1d1d', '#ffffff', '👑 1,036 hp Lab V12', '350 km/h', 350, 'km/h', 'hc:boss_mul:2', 'Track-only Ferrari hypercar laboratory generating 830 kg of downforce with a twin-profile rear wing!'],
    ['hc_divo', 'Bugatti Divo', 'Bugatti', 'bugatti', '#334155', '#0f172a', '#00f5d4', '👑 1-of-40 Corner W16', '380 km/h', 380, 'km/h', 'hc:mul3star:10', '8 seconds faster around Nardò handling circuit than Chiron with 44 glowing 3D-printed tail fins!'],
    ['hc_battista', 'Pininfarina Battista', 'Pininfarina', 'evija', '#2563eb', '#1e3a8a', '#38bdf8', '👑 1,900 hp Italian EV', '358 km/h', 358, 'km/h', 'hc:md_m2x2:2', '1,900 hp electric Italian hypercar blasting 0–100 km/h in 1.86 seconds — faster than an F1 car!'],
    ['hc_czinger_21c', 'Czinger 21C', 'Czinger', 'lemans', '#f97316', '#7c2d12', '#00f5d4', '👑 3D-Printed AI Hyper', '407 km/h', 407, 'km/h', 'hc:facts:50', 'Designed by artificial intelligence and 3D-printed in metal with tandem fighter-jet seating!'],
    ['hc_essenza', 'Lamborghini Essenza SCV12', 'Lamborghini', 'lambo', '#22c55e', '#14532d', '#facc15', '👑 830 hp Track V12', '340 km/h', 340, 'km/h', 'hc:zone5:4', 'Squadra Corse track-only V12 monster with more downforce than a GT3 racecar!'],
    ['hc_mclaren_w1', 'McLaren W1', 'McLaren', 'longtail', '#fb923c', '#9a3412', '#00f5d4', '👑 1,258 hp Aero King', '350 km/h', 350, 'km/h', 'hc:puzzles2star:5', 'Active Long Tail rear wing extends 300 mm backward in Race Mode to produce 1,000 kg of downforce!'],
    ['hc_ferrari_f80', 'Ferrari F80', 'Ferrari', 'ferrari', '#dc2626', '#450a0a', '#ffd000', '👑 1,200 hp Flagship', '350 km/h', 350, 'km/h', 'hc:md_m3x1:2', 'Uses Le Mans 499P twin-turbo V6 tech plus 3 electric motors for 1,200 hp and active suspension!'],
    ['hc_mistral', 'Bugatti W16 Mistral', 'Bugatti', 'bugatti', '#1e293b', '#020617', '#facc15', '👑 453 km/h Roadster', '453 km/h', 453, 'km/h', 'hc:div2star:10', 'World’s fastest open-top roadster — 1,600 hp W16 symphony with zero roof overhead!'],
    ['hc_codalunga', 'Pagani Huayra Codalunga', 'Pagani', 'longtail', '#94a3b8', '#334155', '#fde047', '👑 1-of-5 Longtail', '350 km/h', 350, 'km/h', 'hc:zone6:4', 'Only 5 exist on Earth — sculpted 360 mm longer like 1960s Le Mans prototypes, weighing just 1,280 kg!'],
    ['hc_veneno', 'Lamborghini Veneno', 'Lamborghini', 'lambo', '#cbd5e1', '#475569', '#ef4444', '👑 1-of-4 Fighter V12', '355 km/h', 355, 'km/h', 'hc:boss_div:2', 'Razor-sharp jet-fighter aero fins and giant shark fin — only 4 coupes ever built!'],
    ['hc_centodieci', 'Bugatti Centodieci', 'Bugatti', 'bugatti', '#f8fafc', '#94a3b8', '#2563eb', '👑 1-of-10 W16 Tribute', '380 km/h', 380, 'km/h', 'hc:md_m3x2:2', 'Only 10 built to celebrate Bugatti’s 110th birthday — 1,600 hp W16 with 5 signature round side intakes!'],
    ['hc_zenvo_aurora', 'Zenvo Aurora Tur', 'Zenvo', 'evija', '#0284c7', '#0f172a', '#00f5d4', '👑 1,850 hp Quad-V12', '450 km/h', 450, 'km/h', 'hc:facts_stars:100', 'Danish quad-turbo 6.6L V12 hybrid pushing 1,850 hp and revving to 9,800 RPM!'],
    ['hc_devel16', 'Devel Sixteen Prototype', 'Devel', 'dragster', '#f8fafc', '#1e293b', '#a855f7', '👑 ULTIMATE V16 CROWN', '515 km/h', 515, 'km/h', 'hc:ultimate:15', 'Outrageous twin-exhaust quad-turbo V16 concept built to chase 500+ km/h — the ultimate Academy Crown!']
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

  // ============================================================================
  // MULTI-FACT ENCYCLOPEDIA (4-5 UNIQUE REAL FACTS PER VEHICLE -> 450+ FACTS!)
  // ============================================================================
  const EXTRA_FACTS = {
    car_mcmurtry: [
      'In 2025, the McMurtry Spéirling became the first car in history to actually drive UPSIDE DOWN using its 2,000 kg twin-fan suction!',
      'Smashed the famous Goodwood Hillclimb record in just 39.08 seconds — beating Formula 1 cars!',
      'Compact single-seat carbon monocoque: only 3.45 m long and 1.02 m tall, like a miniature electric Batmobile!',
      'Packs 1,000 horsepower into a ~1,000 kg featherweight body — hitting 0–60 mph in 1.4 seconds!'
    ],
    car_bmw_m4: [
      'Its 3.0-liter P58 twin-turbo inline-6 engine races non-stop for 24 hours at Spa and Nürburgring!',
      'Uses a carbon-fiber roof and doors to stay super light through sharp corners!',
      'The BMW M tri-color stripes stand for Bavaria (light blue), Motorsport (red), and their union (violet)!',
      'Its huge swan-neck rear wing hangs from the top so air flows smoothly underneath!'
    ],
    car_koenig_jesko: [
      'Features a 9-speed Light Speed Transmission with 7 clutches that shifts gears in 2 milliseconds!',
      'On E85 biofuel its 5.0L twin-turbo V8 makes 1,600 hp — that is 200 hp from EVERY cylinder!',
      'Twin F-15-inspired tail fins replace the rear wing to slice wind drag down to 0.278 Cd!',
      'Named after company founder Christian von Koenigsegg’s father, Jesko!'
    ],
    air_spitfire: [
      'Its graceful elliptical wing was one of the thinnest, most aerodynamic wings of World War II!',
      'Powered by a 27-liter Rolls-Royce Merlin V12 engine that could climb to 40,000 feet!',
      'Over 20,300 Spitfires were built — the only British fighter produced continuously throughout WWII!',
      'Could roll 360 degrees in seconds, out-turning almost every rival plane in the sky!'
    ],
    air_boeing_747: [
      'Its tail fin stands 19.4 meters tall — as high as a 6-story building!',
      'Its 68.4-meter wingspan is longer than the Wright brothers’ entire first flight in 1903!',
      'Packed with 6 million parts and 275 kilometers of hidden electrical wiring!',
      'Four giant turbofan engines can lift 440 tons off the runway — as heavy as 75 elephants!'
    ],
    air_f22: [
      'Twin thrust-vectoring jet nozzles tilt up and down 20 degrees so it can do mid-air backflips!',
      'Radar cross-section is as tiny as a marble — enemy radar barely sees it coming!',
      'Carries all its gear inside internal bays so nothing sticks out to slow it down!',
      'Can climb vertically straight into the clouds like a space rocket!'
    ],
    v_4: [
      'Formula 1 tires reach 100°C so the rubber gets sticky like glue on the racetrack!',
      'At 200 km/h, an F1 car creates enough downforce to theoretically drive upside down in a tunnel!',
      'Pit crews change all 4 wheels on a Mercedes F1 car in around 2.0 seconds!',
      'Its steering wheel has over 20 buttons and dials — like a fighter jet cockpit!'
    ],
    v_6: [
      'Five locking differentials let all 6 giant tires grip deep sand dunes simultaneously!',
      'Has an onboard air compressor that inflates or deflates all 6 tires in 20 seconds from inside the cabin!',
      'Portal axles raise the belly nearly half a meter above rocks and rivers!',
      'Weighs nearly 4 tons yet sprints 0–100 km/h in under 7 seconds!'
    ],
    v_8: [
      'Its Cosworth 6.5-liter V12 screams all the way to 11,100 RPM — like a classic F1 engine!',
      'Two giant Venturi tunnels under the floor suck the Valkyrie onto the road!',
      'Even the Aston Martin nose badge is laser-etched aluminum thinner than a human hair to save weight!',
      'Generates 1,100 kg of downforce at track speed without a giant skyscraper wing!'
    ],
    v_7: [
      'So fast that friction with air heated its nose past 300°C — hot enough to bake a pizza!',
      'Its fuel tanks actually leaked on the ground until supersonic heat expanded the titanium plates tight!',
      'Pilots wore full pressurized spacesuits because it cruised at 85,000 feet where the sky turns black!',
      'Flew from New York to London in just 1 hour and 54 minutes — a record that still stands!'
    ],
    v_3: [
      'Flew at 60,000 feet — high enough for passengers to see the curve of Earth!',
      'At Mach 2, heat stretched Concorde’s fuselage by 20 centimeters in mid-air!',
      'Left London and arrived in New York earlier on the clock than when it took off!',
      'Used 4 Olympus turbojets with afterburners — the only passenger airliner to ever do so!'
    ],
    v_12: [
      'Covered in over 24,000 black thermal tiles to survive 1,650°C fiery re-entry from space!',
      'Re-entered the atmosphere at Mach 25 — 25 times the speed of sound!',
      'Landed completely unpowered as the world’s heaviest glider at 340 km/h!',
      'Launched the Hubble Space Telescope and helped build the International Space Station!'
    ],
    v_16: [
      'At 490 km/h it gulps 60,000 liters of air every minute — as much as a person breathes in 4 days!',
      'Four massive turbochargers feed 16 cylinders arranged in a compact W shape!',
      'Its special Michelin tires spin 4,100 times per minute at top speed!',
      'Uses 10 separate radiators just to keep the monster W16 engine cool!'
    ],
    v_18: [
      'Its tiny 1.6-liter F1 turbo V6 revs to 11,000 RPM and teams up with 4 electric motors!',
      'In Race Mode, louvres pop open over the front fenders and the rear wing extends automatically!',
      'Only 275 Mercedes-AMG ONE hypercars were hand-built for the entire world!',
      'Holds the Nürburgring Nordschleife production car lap record!'
    ],
    v_19: [
      'Spanning 52 meters wide, it carries zero vertical tail fins — computers balance it 100 times per second!',
      'Its flying-wing shape gives it a radar signature smaller than a pigeon!',
      'Can fly over 11,000 km non-stop on a single fuel load — and refuel in mid-air!',
      'Four jet engines are buried deep inside the wing so heat stays hidden from infrared sensors!'
    ],
    v_5: [
      'Two 2,000-horsepower turboshaft engines spin its 4-blade main rotor!',
      'Its night-vision camera lets pilots fly in pitch-black darkness like daytime!',
      'Armor around the cockpit can protect the two-pilot crew in tough conditions!',
      'Can fly sideways and backwards almost as agilely as forwards!'
    ],
    v_10: [
      'Combines an EJ200 fighter jet engine with a high-speed rocket booster!',
      'Its solid forged-aluminum wheels have zero rubber tires because rubber would shred past 1,000 km/h!',
      'Wheels spin at 10,200 RPM — 170 full rotations every single second!',
      'Uses two parachutes plus airbrakes to slow down across the desert salt flats!'
    ],
    air_boeing_787: [
      'Over 50% of its airframe is lightweight carbon-fiber composite instead of heavy aluminum!',
      'Its windows have no plastic shades — push a button and electronic gel tints the glass dark blue!',
      'Burns 20% less fuel than older jets of the same size thanks to sleek raked wingtips!',
      'Can fly non-stop over 14,000 km — halfway around planet Earth!'
    ],
    air_boeing_777x: [
      'Powered by the GE9X — the largest jet engine ever built, wider than a Boeing 737 cabin!',
      'Its 3.5-meter folding wingtips lock flat before takeoff and fold up right after landing!',
      'Longest twin-engine airliner in history at nearly 77 meters long!',
      'Its giant carbon wings span 71.8 meters tip to tip!'
    ],
    air_boeing_b52: [
      'Eight jet engines are paired into 4 twin pods hanging under its massive swept wings!',
      'Its main landing gear can swivel sideways so it can land in fierce crosswinds like a crab!',
      'Wingspan is 56.4 meters — flexible enough to flap several meters up and down in turbulence!',
      'First flew in 1952 and is expected to keep flying past its 100th birthday!'
    ],
    air_boeing_chinook: [
      'Its front and rear rotors spin in opposite directions so it doesn’t need a tail rotor!',
      'Because the blades overlap, gears keep them perfectly timed so they NEVER collide!',
      'Can float briefly on water to drop off and pick up rescue boats!',
      'One of the fastest heavy-lift helicopters ever built at 315 km/h!'
    ],
    air_a380: [
      'Its wings are 54% larger than a Boeing 747 — big enough to park 70 cars on!',
      'Has 22 landing wheels to spread its 575-ton takeoff weight safely onto runways!',
      'Two full-length decks give passengers room for lounges, staircases, and 500+ seats!',
      'Its tail stands 24 meters high — taller than a 7-story building!'
    ],
    air_an225: [
      'Powered by 6 massive Progress D-18T turbofan engines — 3 under each giant wing!',
      'Its twin tail fin was built so it could carry the Buran space shuttle piggyback on top!',
      '32 landing gear wheels let the 640-ton giant roll down runways safely!',
      'Its name "Mriya" means "Dream" in Ukrainian!'
    ],
    car_aston_db5: [
      'Hand-built in England with a sleek aluminum body shaped over lightweight steel tubes!',
      'Its 4.0-liter inline-6 engine made 282 hp — blistering speed in 1963!',
      'Famous for rotating license plates and ejector-seat gadgets in spy movies!',
      'Each DB5 took over 1,200 hours of skilled craftsmanship to build!'
    ],
    car_bmw_m3gtr: [
      'BMW dropped a 4.0-liter racing V8 into the M3 chassis to dominate the American Le Mans Series!',
      'Its straight-cut gearbox makes a famous high-pitched racing whine as speed climbs!',
      'Won 7 out of 10 races in the 2001 GT championship season!',
      'Only 10 street-legal Strassenversion cars were built to satisfy racing rules!'
    ],
    car_merc_sls: [
      'Tiny hidden pyrotechnic bolts can detach the gullwing doors safely if the car ever flips!',
      'Its hand-built 6.2-liter V8 carries a metal plaque signed by the ONE engineer who built it!',
      'Inspired directly by the legendary 1955 Mercedes 300 SL Gullwing!',
      'Its long aluminum hood holds the engine behind the front axle for balanced cornering!'
    ],
    car_koenig_regera: [
      'Uses Koenigsegg Direct Drive (KDD) instead of a normal multi-speed gearbox — zero gearshift interruptions!',
      'Three electric motors + a 5.0L twin-turbo V8 combine for over 1,500 horsepower!',
      'Only 80 Regeras were ever handcrafted in Ängelholm, Sweden — each with one-button "Autoskin" robot doors!',
      'Held the world 0–400–0 km/h acceleration-and-braking record in just 28.81 seconds!'
    ],
    car_koenig_one1: [
      'One megawatt of power (1,360 hp) in a 1,360 kg car — making it the very first true "Megacar"!',
      'Uses 3D-printed titanium exhaust tips and variable turbochargers!',
      'Only 7 Koenigsegg One:1 cars were ever built in the entire world!',
      'Its giant top-mounted active rear wing creates 610 kg of downforce at 260 km/h!'
    ],
    car_koenig_sadair: [
      "Named after Christian von Koenigsegg's dad's favorite racehorse, Sadair's Spear!",
      'Shaves 35 kg off the Jesko Attack while boosting its twin-turbo V8 to 1,625 hp on E85!',
      'Features a dramatic double-blade active rear wing and hood air-extraction louvers for huge cornering grip!',
      'Limited to just 30 ultra-exclusive track machines worldwide!'
    ],
    hc_speedtail: [
      'Has ZERO side mirrors — two tiny HD cameras pop out of the doors to slice wind drag!',
      'Flexible carbon-fiber rear ailerons literally bend smoothly without hinges like a bird’s wing!',
      'Front wheel covers stay completely still while the wheels spin underneath to keep airflow smooth!',
      'Accelerates from 0 to 300 km/h in just 12.8 seconds!'
    ],
    hc_daytona_sp3: [
      'Mid-mounted 6.5-liter V12 revs to 9,500 RPM with zero turbochargers!',
      'Butterfly doors scoop air directly into the side radiators without needing bulky vents!',
      'Only 599 Daytona SP3s were ever built — every single one sold out before launch!'
    ],
    hc_veyron_ss: [
      'Requires a special second "Top Speed Key" inserted beside the driver seat to unlock 431 km/h!',
      'At top speed its 100-liter fuel tank empties in about 12 minutes — faster than tires can melt!',
      'Its giant rear airbrake pops up vertically during braking to help slow it down like a fighter jet!'
    ],
    hc_sian: [
      '"Sián" means "flash of lightning" in the local Bolognese dialect of Italy!',
      'Its supercapacitor recharges completely EVERY SINGLE TIME the driver touches the brakes!',
      'Only 63 coupes were built to honor Lamborghini’s founding year, 1963!'
    ],
    hc_t50: [
      'Weighs just 986 kg — lighter than almost any modern compact hatchback!',
      'Its Cosworth V12 revs from idle to 12,100 RPM in just 0.3 seconds!',
      'Designed by Gordon Murray, the same genius who created the legendary McLaren F1!'
    ],
    hc_huayra_r: [
      'Every exhaust pipe is ceramic-coated Inconel alloy tuned like a musical instrument!',
      'Its V12-R engine is bolted directly to the carbon-titanium tub as part of the car’s backbone!',
      'Only 30 track-only Huayra R hypercars exist worldwide!'
    ],
    hc_evija: [
      'Four electric motors (one per wheel) produce 2,011 horsepower — over 500 hp per corner!',
      'Inspired by Le Mans racers, you can look right through the giant Venturi tunnels in the rear bodywork!',
      'Weighs just 1,887 kg despite carrying a massive high-power hypercar battery pack!'
    ],
    hc_fxxk_evo: [
      'Its KERS electric hybrid boost adds 190 hp on top of an 860 hp screaming V12!',
      'A central vertical shark fin stabilizes the car through ultra-high-speed sweeping corners!',
      'Owners drive it at private Ferrari Corse Clienti track days with real F1 engineers!'
    ],
    hc_divo: [
      'Named after French racing champion Albert Divo who won the Targa Florio twice for Bugatti!',
      'Generates 456 kg of downforce — 90 kg more than the standard Chiron!',
      'Its dramatic rear grille uses 44 individual 3D-printed glowing red light fins!'
    ],
    hc_battista: [
      'Named after Battista "Pinin" Farina, founder of Italy’s legendary coachbuilding house!',
      'Breaks 0–300 km/h in under 12 seconds — faster than a fighter jet rolling down a runway!',
      'Quad-motor torque vectoring sends exact power to each tire in milliseconds!'
    ],
    hc_czinger_21c: [
      'Human engineers give goals to an AI, which grows bone-like lightweight 3D-printed metal structures!',
      'Its 2.88-liter twin-turbo flat-plane V8 revs to 11,000 RPM alongside twin front electric motors!',
      'Smashed the Laguna Seca and Circuit of the Americas production lap records!'
    ],
    hc_essenza: [
      'Uses a roof-mounted ram-air scoop that forces extra oxygen into the V12 as speed rises!',
      'Only 40 Essenza SCV12 track monsters were built in Sant’Agata Bolognese!',
      'Its carbon monocoque is so strong it needs NO metal roll cage inside!'
    ],
    hc_mclaren_w1: [
      'Named "W1" to celebrate McLaren’s World Championship F1 heritage!',
      'Its new 4.0L V8 + E-module blasts 1,258 hp to ONLY the rear wheels!',
      'In Race Mode it drops 37 mm closer to the track and deploys its giant Active Long Tail wing!'
    ],
    hc_ferrari_f80: [
      'Uses an electric turbocharger (e-turbo) with ZERO turbo lag — instant rocket response!',
      'Active 48-volt suspension keeps the car completely flat under full braking and cornering!',
      'Generates a staggering 1,050 kg of downforce at 250 km/h!'
    ],
    hc_mistral: [
      'Named after the fierce Mistral wind that sweeps across southern France!',
      'Set the official 453.91 km/h world speed record for an open-top car in November 2024!',
      'Marks the grand finale of Bugatti’s iconic 16-cylinder W16 engine era!'
    ],
    hc_codalunga: [
      '"Codalunga" means "Long Tail" in Italian — inspired by 1960s Le Mans sleek streamliners!',
      'Took over 2 years of hand-sculpting for just 5 collectors around the world!',
      'Its quad titanium exhaust weighs only 4.4 kg!'
    ],
    hc_veneno: [
      'Named after one of the fastest fighting bulls in Spanish history — "Veneno" means venom!',
      'Every sharp crease and fin acts as a wing to channel air straight to the engine and rear diffuser!',
      'Each of the 3 customer coupes featured a unique stripe color from the Italian flag (green, white, red)!'
    ],
    hc_centodieci: [
      '"Centodieci" means "110" in Italian — celebrating Bugatti’s 110th anniversary!',
      'Five circular air intakes behind the side windows pay homage to the 1990s EB110 supercar!',
      'Sprints 0–100 km/h in 2.4 seconds and 0–300 km/h in 13.1 seconds!'
    ],
    hc_zenvo_aurora: [
      'Powered by a custom Mahle 6.6-liter quad-turbo V12 designed specifically for Zenvo!',
      'Its exposed carbon monocoque chassis is visible right through the sculpted body!',
      'Built in Præstø, Denmark — limited to just 50 Tur and 50 Agil cars!'
    ],
    hc_devel16: [
      'Its quad-turbo 12.3-liter V16 engine was dyno-tested at over 5,000 horsepower in race tune!',
      'Twin jet-afterburner-style rear exhaust cannons look straight out of a fighter jet!',
      'Earning this Ultimate Crown proves you have mastered multiplication, division, and both Bosses!'
    ],
    car_mclaren_f1: [
      'Real 24-karat gold foil lines the engine bay because gold reflects heat better than silver!',
      'Held the title of fastest naturally aspirated production car for over 25 years!',
      'Its 6.1-liter BMW-built V12 makes 618 hp with zero turbos!',
      'Putting the driver dead-center lets you aim the front wheels like a fighter pilot!'
    ],
    car_rimac_nevera: [
      'Broke 23 world acceleration and braking records in ONE single day!',
      'Torque vectoring adjusts power to each of the 4 wheels 100 times every second!',
      'Sprints 0–100 km/h in 1.81 seconds — pulling more G-force than a fighter jet catapult!',
      'Even set a Guinness World Record for driving 275 km/h in REVERSE!'
    ],
    air_p51: [
      'Its special laminar-flow wing and radiator scoop actually turned engine heat into extra thrust!',
      'Could fly over 2,600 km with drop tanks — escorting bombers all the way across Europe!',
      'Powered by the same legendary Rolls-Royce Merlin V12 engine as the Spitfire!',
      'Designed and built from scratch in just 102 days!'
    ],
    air_f14: [
      'Its variable-sweep wings fold backward automatically past Mach 1 like a folding paper dart!',
      'Twin tail fins and wide fuselage act like an extra lifting body in tight dogfights!',
      'Could track 24 airborne targets simultaneously from over 160 km away!',
      'Starred on aircraft carrier decks for over 30 years!'
    ],
    air_tejas: [
      'India’s homegrown Light Combat Aircraft — smallest and lightest supersonic fighter in its class!',
      'Its tailless compound-delta wing uses 45% lightweight carbon-fiber composites!',
      'Digital fly-by-wire computers make 100+ tiny wing adjustments every second!',
      'Named "Tejas" — Sanskrit for "Radiance"!'
    ]
  };

  const BRAND_FACTS = {
    Boeing: [
      'William Boeing founded Boeing in Seattle in 1916 — starting inside a wooden boathouse!',
      'Boeing’s Everett factory is the largest building by volume on planet Earth!'
    ],
    Spitfire: [
      'R.J. Mitchell designed the Spitfire after winning the Schneider Trophy seaplane speed races!',
      'Spitfire pilots said you did not just sit in a Spitfire — you strapped it on like wings!'
    ],
    BMW: [
      'BMW originally built aircraft engines in 1916 — its blue-and-white logo reflects the Bavarian flag!',
      'Every BMW M car is tested ruthlessly on the 20.8-km Nürburgring Nordschleife track!'
    ],
    Mercedes: [
      'Carl Benz built the very first gasoline automobile in 1886 — the Mercedes three-pointed star means land, sea, and air!',
      'Mercedes-AMG follows the "One Man, One Engine" rule where one master builder assembles each engine by hand!'
    ],
    Koenigsegg: [
      'Christian von Koenigsegg started his hypercar company in Sweden when he was just 22 years old!',
      'Koenigsegg’s factory sits inside a former Swedish Air Force fighter jet hangar — that’s why a Ghost Squadron badge sits on their cars!'
    ],
    'Aston Martin': [
      'Aston Martin got its name from founder Lionel Martin winning the Aston Hillclimb race in 1913!',
      'Every Aston Martin wings badge represents speed, flight, and British grand-touring heritage!'
    ],
    McMurtry: [
      'McMurtry Automotive is based in Gloucestershire, England, engineering ultra-compact electric fan cars!',
      'Fan-car suction lets McMurtry corner at over 3 Gs — almost like a fighter jet pulling a turn!'
    ],
    Ferrari: [
      'Ferrari’s Prancing Horse emblem was originally painted on the side of a WWI Italian fighter pilot’s plane!',
      'Every Ferrari is built in Maranello, Italy, right next to its own private Fiorano test track!'
    ],
    Bugatti: [
      'Ettore Bugatti built his first car in 1909 with the motto: "Nothing is too beautiful, nothing is too expensive!"',
      'Bugatti’s Molsheim Atelier assembles each hypercar like a giant mechanical Swiss watch!'
    ],
    Lamborghini: [
      'Ferruccio Lamborghini built tractors before founding his supercar company in 1963 — most models are named after famous bulls!',
      'Lamborghini’s scissor doors swing straight up so wide supercars can park in tight spaces!'
    ],
    Porsche: [
      'Porsche has won the grueling 24 Hours of Le Mans endurance race more times than any other brand (19 wins)!',
      'Porsche’s flat-boxer engines sit super low to give razor-sharp balance around corners!'
    ],
    McLaren: [
      'Bruce McLaren founded McLaren Racing in 1963 — its signature color is bright Papaya Orange!',
      'McLaren pioneered carbon-fiber monocoque tubs in Formula 1, making racecars lighter and way safer!'
    ],
    Pagani: [
      'Horacio Pagani invented Carbo-Titanium — weaving titanium threads right into carbon fiber!',
      'Every single bolt on a Pagani is made of lightweight titanium and engraved with the Pagani logo!'
    ],
    Lockheed: [
      'Lockheed’s famous "Skunk Works" secret lab designed the SR-71 Blackbird, F-117, and F-22 Raptor!',
      'Skunk Works engineers solved impossible Mach-3 heat problems using slide rules before modern supercomputers!'
    ],
    Airbus: [
      'Airbus pioneered digital fly-by-wire sidesticks in passenger airliners — just like fighter jets!',
      'Airbus builds plane sections across Europe and flies them together inside its giant Beluga whale jets!'
    ],
    NASA: [
      'NASA’s X-planes pushed aviation past Mach 1, Mach 3, Mach 6, and all the way into orbit!',
      'Every X-plane test flight teaches engineers new aerodynamics used on everyday airliners!'
    ]
  };

  function buildFactsForVehicle(v) {
    const list = [v.fact];
    if (EXTRA_FACTS[v.id]) {
      EXTRA_FACTS[v.id].forEach(f => { if (!list.includes(f)) list.push(f); });
    }
    if (BRAND_FACTS[v.brand]) {
      BRAND_FACTS[v.brand].forEach(f => { if (list.length < 5 && !list.includes(f)) list.push(f); });
    }
    // Physics & Speed math facts tailored to this exact machine
    const kmh = v.unit === 'Mach' ? Math.round(v.maxNum * 1235) : v.maxNum;
    const perMin = Math.max(1, Math.round(kmh / 60));
    const speedFact = v.unit === 'Mach'
      ? `Top speed is ${v.speed} (~${kmh.toLocaleString()} km/h) — zooming about ${perMin} km every single minute!`
      : `At full throttle (${v.speed}), the ${v.name} covers roughly ${perMin} km every single minute!`;
    if (list.length < 5 && !list.includes(speedFact)) list.push(speedFact);

    const archTips = {
      fancar: 'Ground-effect fans pull air out from under the floor, creating vacuum grip even at slow corner speeds!',
      hyper: 'Active aerodynamics adjust flaps and diffusers automatically to balance blazing top speed with corner grip!',
      gt: 'GT racecars use wide slick tires and vented carbon brakes that glow bright orange under heavy braking!',
      f1: 'Open-wheel aerodynamics channel rushing air around the front tires to feed the rear diffuser for huge grip!',
      classic: 'Classic sports cars were sculpted by hand on wooden bucks long before 3D computer wind tunnels existed!',
      lemans: 'Endurance prototypes are built to run flat-out at 300+ km/h through day, night, and rain for 24 hours!',
      monster: 'Giant deep-tread tires act like huge shock absorbers over boulders, mud, and desert dunes!',
      dragster: 'Long needle-thin dragster bodies slice the air cleanly so shockwaves stay behind the cockpit!',
      airliner: 'High-bypass turbofan engines push huge columns of air quietly while sipping way less fuel than old jets!',
      warbird: 'Propeller blades are actually tiny spinning wings — they pull air backward to push the plane forward!',
      fighter: 'Supersonic fighters use variable air intakes to slow Mach-2 air down before it enters the jet turbines!',
      stealth: 'Stealth coatings absorb radio waves while sharp angled edges reflect radar beams away from antennas!',
      delta: 'Triangular delta wings stay super strong and thin, slicing smoothly through the Mach-1 sound barrier!',
      twin: 'Twin engine nacelles give massive backup power and ultra-stable straight-line speed!',
      chopper: 'Helicopter blades tilt slightly as they spin (called pitch) to climb, hover, or dart sideways!',
      space: 'Above 80 km altitude the air disappears, so spaceplanes carry their own oxygen tanks to fire rockets!'
    };
    const tip = archTips[v.arch];
    if (list.length < 5 && tip && !list.includes(tip)) list.push(tip);
    const secPerKm = Math.max(0.5, Math.round((3600 / Math.max(60, kmh)) * 10) / 10);
    const timeFact = v.type === 'air'
      ? `Flying flat-out, the ${v.name} rockets across 1 kilometer of sky in just ${secPerKm} seconds!`
      : `At full speed, the ${v.name} blasts down a 1-kilometer straight in just ${secPerKm} seconds!`;
    if (list.length < 4 && !list.includes(timeFact)) list.push(timeFact);
    return list;
  }

  // Real physical math unit per table (links authentic cars & aircrafts directly to tables 1..20!)
  const TABLE_REAL_CONTEXT = {
    1:  [{ id: 'v_1', unit: 'solo F-16 pilot' }, { id: 'car_mcmurtry', unit: 'center cockpit seat' }],
    2:  [{ id: 'car_mcmurtry', unit: 'electric suction fans' }, { id: 'air_f22', unit: 'afterburner nozzles' }, { id: 'v_2', unit: 'twin tail booms' }],
    3:  [{ id: 'car_mclaren_f1', unit: 'cockpit seats' }, { id: 'v_3', unit: 'Concorde landing struts' }],
    4:  [{ id: 'air_boeing_747', unit: 'giant jet engines' }, { id: 'v_4', unit: 'Formula 1 slick tires' }, { id: 'car_rimac_nevera', unit: 'wheel electric motors' }],
    5:  [{ id: 'air_spitfire_14', unit: 'Griffon prop blades' }, { id: 'v_5', unit: 'Apache sensor pods' }],
    6:  [{ id: 'v_6', unit: 'monster G63 wheels' }, { id: 'air_an225', unit: 'massive jet engines' }, { id: 'car_bmw_m4', unit: 'inline-6 cylinders' }],
    7:  [{ id: 'car_koenig_jesko', unit: 'lightning clutches' }, { id: 'v_7', unit: 'SR-71 stealth sensors' }],
    8:  [{ id: 'car_koenig_jesko', unit: 'twin-turbo V8 cylinders' }, { id: 'air_boeing_b52', unit: 'B-52 jet engines' }, { id: 'car_merc_gtbs', unit: 'AMG V8 cylinders' }],
    9:  [{ id: 'car_koenig_jesko', unit: 'Light Speed gears' }, { id: 'v_9', unit: 'stealth diamond facets' }],
    10: [{ id: 'car_viper_acr', unit: 'V10 cylinders' }, { id: 'car_mclaren_solus', unit: 'screaming V10 pistons' }, { id: 'air_boeing_747', unit: 'seats across a row' }],
    11: [{ id: 'v_11', unit: 'Tuatara aero fins' }, { id: 'air_boeing_787', unit: 'cabin window bays' }],
    12: [{ id: 'air_spitfire', unit: 'Merlin V12 cylinders' }, { id: 'v_8', unit: 'Valkyrie V12 cylinders' }, { id: 'car_ferrari_laferrari', unit: 'Ferrari V12 pistons' }],
    13: [{ id: 'v_13', unit: 'X-15 rocket thrusters' }, { id: 'air_spitfire', unit: 'Spitfire wing ribs' }],
    14: [{ id: 'v_14', unit: 'Le Mans battery packs' }, { id: 'air_boeing_777x', unit: 'folding-wing bolts' }],
    15: [{ id: 'v_15', unit: 'F-15EX radar arrays' }, { id: 'air_a380', unit: 'first-class pods' }],
    16: [{ id: 'v_16', unit: 'Bugatti W16 cylinders' }, { id: 'car_bugatti_tourbillon', unit: 'V16 hybrid cylinders' }],
    17: [{ id: 'v_17', unit: 'Venom F5 carbon vents' }, { id: 'air_boeing_c17', unit: 'cargo pallets' }],
    18: [{ id: 'v_18', unit: 'AMG ONE aero louvers' }, { id: 'air_blueangel', unit: 'inch wingtip gap' }],
    19: [{ id: 'v_19', unit: 'B-2 stealth panels' }, { id: 'car_porsche_919', unit: 'Le Mans trophy wins' }],
    20: [{ id: 'v_20', unit: 'Mach-20 scramjet cells' }, { id: 'air_a380', unit: 'jumbo luggage carts' }]
  };

  function toVehicleObj(r, type) {
    const v = {
      id: r[0], name: r[1], brand: r[2], arch: r[3],
      c1: r[4], c2: r[5], acc: r[6],
      cls: r[7], speed: r[8], maxNum: r[9], unit: r[10],
      unlock: r[11], fact: r[12], type,
      isHyperElite: typeof r[11] === 'string' && r[11].startsWith('hc:')
    };
    v.facts = buildFactsForVehicle(v);
    return v;
  }

  // Clear-Path Tough Unlock Evaluator for all 20 Legendary Hypercars
  function getHyperUnlockStatus(v, st) {
    if (!v.isHyperElite) return null;
    const parts = v.unlock.split(':');
    const rule = parts[1];
    const target = parseInt(parts[2], 10);
    const prog = st.progress || {};
    const divP = st.divProgress || {};
    const puzP = st.puzzleProgress || {};
    const mdP = st.multiDigitProgress || {};
    const totalStars = st.totalStars || 0;
    const seenFacts = st.seenFacts || 0;
    const tables = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];

    let current = 0, label = '', action = { mode: 'mul', fn: 'goHome' }, cta = 'Go Race × →';
    if (rule === 'mul3star') {
      current = tables.filter(t => (prog[t]?.stars || 0) >= 3).length;
      label = `Earn 3⭐ Perfect on ${target} × tables`;
      action = { mode: 'mul' }; cta = 'Chase 3⭐ in × →';
    } else if (rule === 'zones12') {
      const z = [1, 2, 3, 4, 5, 9, 10];
      current = z.filter(t => (prog[t]?.stars || 0) >= 1).length;
      label = `Win Zone 1 & 2 (×1–5, ×9, ×10)`;
      action = { mode: 'mul' }; cta = 'Race Zone 1–2 →';
    } else if (rule === 'zone3') {
      const z = [6, 7, 8];
      current = z.filter(t => (prog[t]?.stars || 0) >= 2).length;
      label = `Earn ≥2⭐ on ×6, ×7 & ×8`;
      action = { mode: 'mul' }; cta = 'Race ×6, ×7, ×8 →';
    } else if (rule === 'zone5') {
      const z = [14, 15, 16, 20];
      current = z.filter(t => (prog[t]?.stars || 0) >= 1).length;
      label = `Master Zone 5 (×14, ×15, ×16, ×20)`;
      action = { mode: 'mul' }; cta = 'Race Zone 5 →';
    } else if (rule === 'zone6') {
      const z = [13, 17, 18, 19];
      current = z.filter(t => (prog[t]?.stars || 0) >= 1).length;
      label = `Master Zone 6 (×13, ×17, ×18, ×19)`;
      action = { mode: 'mul' }; cta = 'Race Zone 6 →';
    } else if (rule === 'div2star') {
      current = tables.filter(t => (divP[t]?.stars || 0) >= 2).length;
      label = `Earn ≥2⭐ on ${target} Division (÷) tables`;
      action = { mode: 'div' }; cta = 'Play Divide (÷) →';
    } else if (rule === 'puzzles2star') {
      current = Object.values(puzP).filter(x => (x?.stars || 0) >= 2).length;
      label = `Win ${target} Category Puzzle Packs (≥2⭐)`;
      action = { mode: 'puzzles' }; cta = 'Play Puzzles →';
    } else if (rule === 'boss_mul') {
      current = (prog.boss?.stars || 0) >= target ? 1 : 0;
      label = `Beat Multiply Boss Grand Prix (≥${target}⭐)`;
      action = { mode: 'mul' }; cta = 'Battle × Boss →';
      return { unlocked: current >= 1, current, target: 1, label, pct: current * 100, action, cta };
    } else if (rule === 'boss_div') {
      current = (divP.boss?.stars || 0) >= target ? 1 : 0;
      label = `Beat Division Sky-Carrier Boss (≥${target}⭐)`;
      action = { mode: 'div' }; cta = 'Battle ÷ Boss →';
      return { unlocked: current >= 1, current, target: 1, label, pct: current * 100, action, cta };
    } else if (rule.startsWith('md_')) {
      const lv = rule.slice(3);
      const lvName = { m2x1: '2D×1D', m2x2: '2D×2D', m3x1: '3D×1D', m3x2: '3D×2D' }[lv] || lv;
      current = (mdP[lv]?.stars || 0) >= target ? 1 : 0;
      label = `Beat ${lvName} Speed Race (≥${target}⭐)`;
      action = { mode: 'multidigit', mdLevel: lv }; cta = `Race ${lvName} →`;
      return { unlocked: current >= 1, current, target: 1, label, pct: current * 100, action, cta };
    } else if (rule === 'facts') {
      current = Math.min(target, seenFacts);
      label = `Discover ${target} Real Vehicle Facts`;
      action = { vault: true }; cta = 'Open Fact Vault →';
    } else if (rule === 'facts_stars') {
      const fOk = Math.min(100, seenFacts);
      const sOk = Math.min(75, totalStars);
      current = fOk + sOk;
      const tot = 175;
      label = `100 Facts (${fOk}/100) + 75⭐ (${sOk}/75)`;
      action = { vault: true }; cta = 'Earn Facts & ⭐ →';
      return { unlocked: fOk >= 100 && sOk >= 75, current, target: tot, label, pct: Math.round((current / tot) * 100), action, cta };
    } else if (rule === 'ultimate') {
      const m3 = Math.min(15, tables.filter(t => (prog[t]?.stars || 0) >= 3).length);
      const bosses = ((prog.boss?.stars || 0) >= 1 ? 1 : 0) + ((divP.boss?.stars || 0) >= 1 ? 1 : 0);
      current = m3 + bosses;
      const tot = 17;
      label = `15× 3⭐ Tables (${m3}/15) + Both Bosses (${bosses}/2)`;
      action = { mode: 'mul' }; cta = 'Chase Ultimate Crown →';
      return { unlocked: m3 >= 15 && bosses >= 2, current, target: tot, label, pct: Math.round((current / tot) * 100), action, cta };
    }
    const clamped = Math.min(target, current);
    return { unlocked: current >= target, current: clamped, target, label, pct: Math.round((clamped / target) * 100), action, cta };
  }
  window.getHyperUnlockStatus = getHyperUnlockStatus;

  const ALL_VEHICLES = [
    ...CARS_RAW.map(r => toVehicleObj(r, 'car')),
    ...AIRS_RAW.map(r => toVehicleObj(r, 'air'))
  ];

  const MAP_BY_ID = {};
  ALL_VEHICLES.forEach(v => { MAP_BY_ID[v.id] = v; });

  // Persistent Non-Repeating Fact Deck
  let _seenFacts = {};
  try { _seenFacts = JSON.parse(localStorage.getItem('mathHeroesSeenFacts') || '{}') || {}; } catch { _seenFacts = {}; }
  let _vehCursor = {};

  function saveSeen() {
    try { localStorage.setItem('mathHeroesSeenFacts', JSON.stringify(_seenFacts)); } catch {}
  }

  const FactEngine = {
    stats() {
      let total = 0;
      ALL_VEHICLES.forEach(v => total += v.facts.length);
      return { seen: Object.keys(_seenFacts).length, total };
    },
    seenCountFor(vehId) {
      const v = MAP_BY_ID[vehId];
      if (!v) return 0;
      let n = 0;
      for (let i = 0; i < v.facts.length; i++) if (_seenFacts[`${vehId}:${i}`]) n++;
      return n;
    },
    nextFact(vehId, markSeen = true) {
      const v = MAP_BY_ID[vehId] || ALL_VEHICLES[0];
      const unseen = [];
      for (let i = 0; i < v.facts.length; i++) {
        if (!_seenFacts[`${v.id}:${i}`]) unseen.push(i);
      }
      let idx;
      if (unseen.length > 0) {
        idx = unseen[0];
      } else {
        idx = ((_vehCursor[v.id] ?? -1) + 1) % v.facts.length;
      }
      _vehCursor[v.id] = idx;
      const isBrandNew = !_seenFacts[`${v.id}:${idx}`];
      if (markSeen && isBrandNew) {
        _seenFacts[`${v.id}:${idx}`] = Date.now();
        saveSeen();
      }
      return {
        vehicle: v,
        text: v.facts[idx],
        index: idx + 1,
        total: v.facts.length,
        isBrandNew
      };
    },
    nextRandomFact(preferredIds) {
      const pool = (preferredIds && preferredIds.length)
        ? preferredIds.map(id => MAP_BY_ID[id]).filter(Boolean)
        : ALL_VEHICLES;
      // Prefer unseen facts across pool first!
      const unseenPairs = [];
      pool.forEach(v => {
        v.facts.forEach((_, i) => {
          if (!_seenFacts[`${v.id}:${i}`]) unseenPairs.push({ v, i });
        });
      });
      if (unseenPairs.length > 0) {
        const pick = unseenPairs[Math.floor(Math.random() * unseenPairs.length)];
        _seenFacts[`${pick.v.id}:${pick.i}`] = Date.now();
        _vehCursor[pick.v.id] = pick.i;
        saveSeen();
        return {
          vehicle: pick.v,
          text: pick.v.facts[pick.i],
          index: pick.i + 1,
          total: pick.v.facts.length,
          isBrandNew: true
        };
      }
      const v = pool[Math.floor(Math.random() * pool.length)];
      return this.nextFact(v.id, true);
    },
    getMissionContext(op, a, b, table, factor) {
      const list = TABLE_REAL_CONTEXT[table];
      if (!list || !list.length) return null;
      const pick = list[Math.floor(Math.random() * list.length)];
      const v = MAP_BY_ID[pick.id] || ALL_VEHICLES[0];
      const icon = v.type === 'air' ? '✈️' : '🏎️';
      if (op === '÷') {
        return {
          vehicle: v,
          text: `${icon} ${v.name}: ${a} ${pick.unit} split into ${b} per ${v.type === 'air' ? 'aircraft' : 'car'} = how many?`
        };
      }
      return {
        vehicle: v,
        text: `${icon} ${factor} ${v.name}${factor > 1 ? 's' : ''} × ${table} ${pick.unit} each!`
      };
    },
    getRecentDiscovered(limit = 16) {
      return Object.entries(_seenFacts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([k]) => {
          const [vid, idxStr] = k.split(':');
          const v = MAP_BY_ID[vid];
          const idx = parseInt(idxStr, 10);
          return v && v.facts[idx] ? { vehicle: v, text: v.facts[idx], index: idx + 1, total: v.facts.length } : null;
        })
        .filter(Boolean);
    },
    resetSeen() {
      _seenFacts = {};
      _vehCursor = {};
      saveSeen();
    }
  };

  window.VEHICLES_DB = ALL_VEHICLES;
  window.FactEngine = FactEngine;
  window.svgVehicleById = function (id) {
    const v = MAP_BY_ID[id] || ALL_VEHICLES[0];
    const badge = v.brand.length <= 7 ? v.brand.toUpperCase() : '';
    return renderArchetypeSvg(v.arch, v.c1, v.c2, v.acc, badge);
  };
})();
