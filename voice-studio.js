// ============================================================================
// MATH HEROES — VOICE COACH & ARCADE SOUND STUDIO (voice-studio.js)
// Standalone zero-build classic script (works via file:// and GitHub Pages)
// Exposes window.VoiceStudio
// ============================================================================
(function (global) {
  'use strict';

  const STORAGE_KEY = 'mathHeroesVoiceSettings';

  // --------------------------------------------------------------------------
  // 1. COACH PERSONAS & PERSISTENT SETTINGS
  // --------------------------------------------------------------------------
  const PERSONAS = {
    announcer: {
      id: 'announcer',
      icon: '🚀',
      label: '🚀 Race Announcer',
      shortName: 'Race Announcer',
      tagline: 'Energetic & upbeat pit-lane hype!',
      rate: 1.01,
      pitch: 1.04,
      sample: 'Welcome to the starting grid, Ace Pilot! The McMurtry Spéirling and Koenigsegg Jesko are revving at 500 km/h — let’s crush 8 × 7!'
    },
    captain: {
      id: 'captain',
      icon: '✈️',
      label: '✈️ Sky Captain',
      shortName: 'Sky Captain',
      tagline: 'Warm, clear & steady cockpit coach',
      rate: 0.96,
      pitch: 1.00,
      sample: 'Clear skies ahead, Pilot! Cruise past Mach 2 in the Valkyrie and unlock secrets from Le Mans to the Nürburgring.'
    },
    pitbot: {
      id: 'pitbot',
      icon: '🤖',
      label: '🤖 Turbo Bot',
      shortName: 'Turbo Bot',
      tagline: 'Playful, crisp robo-engineer',
      rate: 1.00,
      pitch: 1.08,
      sample: 'Beep-boop! Turbo sensors locked! Bugatti Chiron Tourbillon hits 1,800 hp at 9,000 RPM. Ready for 144 ÷ 12?'
    }
  };

  const PERSONA_ORDER = ['announcer', 'captain', 'pitbot'];

  const MOODS = {
    normal:    { rateMult: 1.00, pitchDelta:  0.00, pauseMs: 110 },
    hype:      { rateMult: 1.03, pitchDelta:  0.04, pauseMs: 70 },
    gentle:    { rateMult: 0.92, pitchDelta: -0.02, pauseMs: 140 },
    fact:      { rateMult: 0.96, pitchDelta:  0.00, pauseMs: 120 },
    countdown: { rateMult: 1.06, pitchDelta:  0.02, pauseMs: 40 }
  };

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function loadVoiceSettings() {
    const defaults = { persona: 'announcer', voiceName: 'auto', rate: 1.0 };
    try {
      const storage = global.localStorage;
      if (!storage) return defaults;
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return defaults;
      const persona = PERSONAS[parsed.persona] ? parsed.persona : defaults.persona;
      const voiceName = typeof parsed.voiceName === 'string' && parsed.voiceName.trim()
        ? parsed.voiceName.trim()
        : defaults.voiceName;
      const rateNum = Number(parsed.rate);
      const rate = Number.isFinite(rateNum) ? clamp(Math.round(rateNum * 100) / 100, 0.8, 1.2) : defaults.rate;
      return { persona, voiceName, rate };
    } catch (_) {
      return defaults;
    }
  }

  let _voiceSettings = loadVoiceSettings();

  function saveVoiceSettings() {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(_voiceSettings));
      }
    } catch (_) {
      // Ignore storage quota or private-mode errors
    }
  }

  // --------------------------------------------------------------------------
  // 2. SMART VOICE RANKING & ASYNC VOICESCHANGED HANDLING
  // --------------------------------------------------------------------------
  let _cachedVoices = [];
  let _voicesBound = false;
  const _uiRefreshCallbacks = [];

  function getSynth() {
    try {
      return global.speechSynthesis || null;
    } catch (_) {
      return null;
    }
  }

  function scoreVoice(v) {
    if (!v || !v.name) return -1000;
    const name = String(v.name);
    const lang = String(v.lang || '').toLowerCase();
    let score = 0;

    // Language relevance: strongly prefer English
    if (lang === 'en-us' || lang === 'en_us') score += 42;
    else if (lang === 'en-gb' || lang === 'en_gb') score += 40;
    else if (lang === 'en-au' || lang === 'en-ca' || lang === 'en-in' || lang === 'en-ie' || lang === 'en-nz') score += 36;
    else if (lang.startsWith('en')) score += 30;
    else score -= 120;

    // Top-tier natural / neural voices
    if (/Microsoft\s+Aria\b.*(Natural|Online)/i.test(name)) score += 130;
    else if (/Microsoft\s+Ana\b.*(Natural|Online)/i.test(name)) score += 128;
    else if (/Microsoft\s+Jenny\b/i.test(name)) score += 122;
    else if (/Microsoft\s+Guy\b/i.test(name)) score += 118;
    else if (/Microsoft\s+(Emma|Ava|Andrew|Brian|Sonia|Libby|Ryan|Natasha|Clara)\b.*(Natural|Online)/i.test(name)) score += 115;
    else if (/Google\s+US\s+English/i.test(name)) score += 114;
    else if (/Google\s+UK\s+English/i.test(name)) score += 110;
    else if (/\b(Samantha|Ava|Nicky|Karen|Daniel|Moira|Tessa|Serena|Allison|Zoe)\b/i.test(name)) score += 96;

    // General natural / neural / online / enhanced / premium indicators
    if (/\b(Natural|Neural)\b/i.test(name)) score += 45;
    if (/\b(Online|Enhanced|Premium|Studio|WaveNet)\b/i.test(name)) score += 28;
    if (/Google/i.test(name) && lang.startsWith('en')) score += 18;

    // Deprioritize robotic legacy voices unless nothing better exists
    const isNatural = /\b(Natural|Neural|Online|Enhanced|Premium)\b/i.test(name);
    if (!isNatural) {
      if (/Microsoft\s+(David|Zira|Mark|George|Hazel|Susan|Richard|Heera|Ravi)\b/i.test(name)) score -= 65;
      if (/eSpeak|Festival|Speech\s*Dispatcher|MBROLA|Flite/i.test(name)) score -= 110;
      if (/\b(Compact|Fred|Zarvox|Albert|Bells|Boing|Bubbles|Cellos|Trinoids|Whisper|Bad News|Bahh|Deranged|Good News|Hysterical|Pipe Organ|Ralph|Kathy)\b/i.test(name)) score -= 95;
    }

    // Slight tie-breaker for default voice when equally natural
    if (v.default && lang.startsWith('en')) score += 3;

    return score;
  }

  function isNaturalVoice(v) {
    if (!v || !v.name) return false;
    const name = String(v.name);
    return /Natural|Neural|Online|Enhanced|Premium|Google\s+(US|UK)\s+English|\b(Aria|Ana|Jenny|Guy|Samantha|Ava|Nicky|Karen|Daniel)\b/i.test(name)
      && !/eSpeak|Festival|Compact/i.test(name);
  }

  function refreshVoices() {
    const synth = getSynth();
    if (!synth || typeof synth.getVoices !== 'function') {
      _cachedVoices = [];
      return _cachedVoices;
    }
    let raw = [];
    try {
      raw = synth.getVoices() || [];
    } catch (_) {
      raw = [];
    }
    if (!Array.isArray(raw)) {
      raw = Array.prototype.slice.call(raw || []);
    }

    const mapped = raw
      .filter(v => v && v.name)
      .map(v => ({
        name: v.name,
        lang: v.lang || 'en-US',
        default: !!v.default,
        localService: !!v.localService,
        voiceURI: v.voiceURI || v.name,
        score: scoreVoice(v),
        isNatural: isNaturalVoice(v),
        voice: v
      }))
      .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));

    _cachedVoices = mapped;
    return _cachedVoices;
  }

  function bindVoicesChanged() {
    if (_voicesBound) return;
    const synth = getSynth();
    if (!synth) return;
    _voicesBound = true;

    const handleChange = function () {
      refreshVoices();
      for (let i = 0; i < _uiRefreshCallbacks.length; i++) {
        try { _uiRefreshCallbacks[i](); } catch (_) {}
      }
    };

    try {
      if (typeof synth.addEventListener === 'function') {
        synth.addEventListener('voiceschanged', handleChange);
      } else {
        const prev = synth.onvoiceschanged;
        synth.onvoiceschanged = function (ev) {
          if (typeof prev === 'function') {
            try { prev.call(synth, ev); } catch (_) {}
          }
          handleChange();
        };
      }
    } catch (_) {}
  }

  function getVoices() {
    bindVoicesChanged();
    const all = refreshVoices();
    const english = all.filter(v => String(v.lang || '').toLowerCase().startsWith('en'));
    return english.length > 0 ? english.slice() : all.slice();
  }

  function resolveSelectedVoice() {
    const voices = getVoices();
    if (!voices.length) return null;

    if (_voiceSettings.voiceName && _voiceSettings.voiceName !== 'auto') {
      const exact = voices.find(v => v.name === _voiceSettings.voiceName);
      if (exact) return exact;
      // Search full voice list in case user picked a non-en voice
      const exactAny = _cachedVoices.find(v => v.name === _voiceSettings.voiceName);
      if (exactAny) return exactAny;
    }

    return voices[0];
  }

  // --------------------------------------------------------------------------
  // 3. COMPREHENSIVE PRONUNCIATION DICTIONARY & EMOJI STRIPPER
  // --------------------------------------------------------------------------
  // Order matters: more specific multi-word phrases before shorter tokens
  const PRONUNCIATION_RULES = [
    // Iconic vehicles, hypercars, circuits & brands
    [/\bSp[eé]irling\b/gi, 'Spurling'],
    [/\bSpierling\b/gi, 'Spurling'],
    [/\bKoenigsegg(?:'s|’s)?\b/gi, m => (m.endsWith('s') && !/gg$/i.test(m) ? "Kernigseg's" : 'Kernigseg')],
    [/\bMcMurtry(?:'s|’s)?\b/gi, m => (/'s$|’s$/i.test(m) ? "Mac-Murtry's" : 'Mac-Murtry')],
    [/\bHuayra\b/gi, 'Why-rah'],
    [/\bCountach\b/gi, 'Koon-tash'],
    [/\bSi[aá]n\b/gi, 'See-ahn'],
    [/\bJesko\b/gi, 'Yes-ko'],
    [/\bRegera\b/gi, 'Reh-geh-rah'],
    [/\bRevuelto\b/gi, 'Reh-vwel-toh'],
    [/\bChiron\b/gi, 'Shee-ron'],
    [/\bVeyron\b/gi, 'Vay-ron'],
    [/\bMistral\b/gi, 'Mee-strahl'],
    [/\bCentodieci\b/gi, 'Chen-toh-dee-eh-chee'],
    [/\bCodalunga\b/gi, 'Koh-dah-loon-gah'],
    [/\bTourbillon\b/gi, 'Toor-bee-yon'],
    [/\bEvija\b/gi, 'Eh-vee-yah'],
    [/\bBattista\b/gi, 'Bah-tee-stah'],
    [/\bCzinger\b/gi, 'Zin-ger'],
    [/\bDevel\b/gi, 'Deh-vel'],
    [/\bN[uü]rburgring\b/gi, 'Noor-burg-ring'],
    [/\bLe\s+Mans\b/gi, 'Luh Mahn'],
    [/\bMaranello\b/gi, 'Mah-rah-nel-loh'],
    [/\bAgera\b/gi, 'Ah-geh-rah'],
    [/\bValkyrie\b/gi, 'Val-kuh-ree'],
    [/\bTuatara\b/gi, 'Too-ah-tah-rah'],

    // Additional tricky names from the 130-vehicle hangar & hypercar vault
    [/\bPagani\b/gi, 'Pah-gah-nee'],
    [/\bBugatti\b/gi, 'Boo-gah-tee'],
    [/\bLaFerrari\b/gi, 'Lah Ferrari'],
    [/\bGemera\b/gi, 'Geh-meh-rah'],
    [/\bRimac\b/gi, 'Ree-mats'],
    [/\bNevera\b/gi, 'Neh-veh-rah'],
    [/\bZenvo\b/gi, 'Zen-voh'],
    [/\bAventador\b/gi, 'Ah-ven-tah-dor'],
    [/\bVeneno\b/gi, 'Veh-neh-noh'],
    [/\bEssenza\b/gi, 'Eh-sen-zah'],
    [/\bBolide\b/gi, 'Boh-leed'],
    [/\bNard[oò]\b/gi, 'Nar-doh'],
    [/\bMriya\b/gi, 'Mree-yah'],
    [/\bRafale\b/gi, 'Rah-fahl'],
    [/\bGripen\b/gi, 'Gree-pen'],
    [/\bTejas\b/gi, 'Tay-jus'],
    [/\bSukhoi\b/gi, 'Soo-koy'],
    [/\bMikoyan\b/gi, 'Mee-koy-ahn'],
    [/\bDassault\b/gi, 'Dah-soh'],
    [/\bQueSST\b/g, 'Quest'],
    [/\bSadair(?:'s|’s)\b/gi, "Sah-dair's"],
    [/\bSadair\b/gi, 'Sah-dair'],

    // Units, speeds & automotive/aviation acronyms
    [/km\/h/gi, 'kilometers per hour'],
    [/\bmph\b/gi, 'miles per hour'],
    [/\bMach\b/g, 'Mock'],
    [/\bmach\b/g, 'Mock'],
    [/(\d[\d,.]*)\s*hp\b/gi, '$1 horsepower'],
    [/(\d[\d,.]*)\s*kW\b/gi, '$1 kilowatts'],
    [/\bkW\b/g, 'kilowatts'],
    [/\bRPM\b/g, 'R P M'],
    [/\b(\d+)\s*[–-]\s*(\d+)\s*(kilometers per hour|miles per hour)/gi, '$1 to $2 $3'],

    // Math symbols
    [/×/g, ' times '],
    [/÷/g, ' divided by ']
  ];

  function stripEmojis(str) {
    if (!str) return '';
    let s = String(str);
    // Remove keycap sequences like 1️⃣, 2️⃣, #️⃣
    s = s.replace(/[0-9#*]\uFE0F?\u20E3/g, '');
    // Remove Unicode Extended Pictographics (modern JS engines)
    try {
      s = s.replace(/\p{Extended_Pictographic}/gu, ' ');
    } catch (_) {
      // Fallback surrogate-pair & BMP emoji ranges for older engines
      s = s.replace(/[\uD83C-\uDBFF][\uDC00-\uDFFF]/g, ' ');
    }
    // Remove remaining dingbats, misc symbols, variation selectors, ZWJ, arrows
    s = s.replace(/[\u2600-\u27BF\u2300-\u23FF\u2B00-\u2BFF\uFE0E\uFE0F\u200D]/g, ' ');
    return s;
  }

  function formatForSpeech(text) {
    if (text == null) return '';
    let s = stripEmojis(String(text));

    for (let i = 0; i < PRONUNCIATION_RULES.length; i++) {
      const rule = PRONUNCIATION_RULES[i];
      s = s.replace(rule[0], rule[1]);
    }

    // Turn standalone em/en dashes into brief pauses (commas) so voices pause naturally
    s = s.replace(/\s+[—–]\s+/g, ', ');
    // Clean up stray bullet dots and excessive whitespace
    s = s.replace(/[•·]/g, ', ');
    s = s.replace(/\s+/g, ' ').trim();
    // Tidy spacing before punctuation
    s = s.replace(/\s+([,.;:!?])/g, '$1');
    return s;
  }

  // --------------------------------------------------------------------------
  // 4. CHROME 15-SECOND CUTOFF FIX — NATURAL SENTENCE CHUNKING
  // --------------------------------------------------------------------------
  function splitIntoChunks(text, maxLen) {
    const limit = maxLen || 240;
    const clean = String(text || '').trim();
    if (!clean) return [];
    if (clean.length <= limit) return [clean];

    // Step 1: Split into sentences preserving punctuation (never splitting decimals like 39.08 or 1.4)
    const rawSentences = [];
    let start = 0;
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (ch === '.' || ch === '!' || ch === '?') {
        const prev = i > 0 ? clean[i - 1] : '';
        const next = i + 1 < clean.length ? clean[i + 1] : '';
        if (ch === '.' && /\d/.test(prev) && /\d/.test(next)) continue;
        while (i + 1 < clean.length && /[.!?"”')]/.test(clean[i + 1])) i++;
        if (i + 1 >= clean.length || /\s/.test(clean[i + 1])) {
          const piece = clean.slice(start, i + 1).trim();
          if (piece) rawSentences.push(piece);
          start = i + 1;
        }
      }
    }
    if (start < clean.length) {
      const tail = clean.slice(start).trim();
      if (tail) rawSentences.push(tail);
    }
    if (!rawSentences.length) rawSentences.push(clean);
    const chunks = [];

    function pushSubChunks(sentence) {
      let rem = sentence.trim();
      while (rem.length > limit) {
        // Prefer breaking at the latest comma/semicolon/colon within the upper portion of limit
        let cut = -1;
        const slice = rem.slice(0, limit + 1);
        const lastClause = Math.max(slice.lastIndexOf(', '), slice.lastIndexOf('; '), slice.lastIndexOf(': '));
        if (lastClause >= Math.floor(limit * 0.45)) {
          cut = lastClause + 1;
        } else {
          const lastSpace = slice.lastIndexOf(' ');
          cut = lastSpace > 20 ? lastSpace : limit;
        }
        const piece = rem.slice(0, cut).trim();
        if (piece) chunks.push(piece);
        rem = rem.slice(cut).trim();
      }
      if (rem) chunks.push(rem);
    }

    let buffer = '';
    for (let i = 0; i < rawSentences.length; i++) {
      const sentence = rawSentences[i].trim();
      if (!sentence) continue;

      if (sentence.length > limit) {
        if (buffer) {
          chunks.push(buffer);
          buffer = '';
        }
        pushSubChunks(sentence);
      } else if (!buffer) {
        buffer = sentence;
      } else if ((buffer.length + 1 + sentence.length) <= limit) {
        buffer += ' ' + sentence;
      } else {
        chunks.push(buffer);
        buffer = sentence;
      }
    }
    if (buffer) chunks.push(buffer);

    return chunks;
  }

  // --------------------------------------------------------------------------
  // 5. SEQUENTIAL SPEECH QUEUE WITH CHROMIUM ANTI-CLIPPING ENGINE
  // --------------------------------------------------------------------------
  let _speakToken = 0;
  let _queue = [];
  let _isSpeaking = false;
  let _activeTimer = null;
  let _startDelayTimer = null;
  let _keepAliveTimer = null;
  let _activeResolver = null;
  let _cancelSettleUntil = 0;
  // Hold strong references to active utterances so Chromium V8 GC never clips mid-sentence!
  const _liveUtterances = new Set();

  function clearActiveTimer() {
    if (_activeTimer !== null) {
      clearTimeout(_activeTimer);
      _activeTimer = null;
    }
    if (_startDelayTimer !== null) {
      clearTimeout(_startDelayTimer);
      _startDelayTimer = null;
    }
    if (_keepAliveTimer !== null) {
      clearInterval(_keepAliveTimer);
      _keepAliveTimer = null;
    }
  }

  function isVoiceEnabled(opts) {
    if (opts && opts.force) return true;
    try {
      if (global.settings && global.settings.voice === false) return false;
    } catch (_) {}
    return true;
  }

  function stop() {
    _speakToken++;
    clearActiveTimer();
    _isSpeaking = false;

    const pending = _queue.splice(0, _queue.length);
    for (let i = 0; i < pending.length; i++) {
      try { pending[i].resolve(); } catch (_) {}
    }
    if (_activeResolver) {
      const fn = _activeResolver;
      _activeResolver = null;
      try { fn(); } catch (_) {}
    }
    _liveUtterances.clear();

    const synth = getSynth();
    if (synth && typeof synth.cancel === 'function') {
      try {
        // Only invoke cancel() if speech is actually active/queued — avoids Chromium audio pipeline glitches
        if (synth.speaking || synth.pending) {
          synth.cancel();
          // Give Windows/Chromium TTS 85ms to tear down before starting the next utterance cleanly
          _cancelSettleUntil = Date.now() + 85;
        }
      } catch (_) {}
    }
  }

  function getUtteranceCtor() {
    if (typeof global.SpeechSynthesisUtterance === 'function') return global.SpeechSynthesisUtterance;
    if (typeof SpeechSynthesisUtterance === 'function') return SpeechSynthesisUtterance;
    return null;
  }

  function speakSingleChunk(chunkText, params, token) {
    return new Promise(function (resolve) {
      if (token !== _speakToken) return resolve();

      const synth = getSynth();
      const Utter = getUtteranceCtor();
      if (!synth || !Utter || typeof synth.speak !== 'function') {
        return resolve();
      }

      let settled = false;
      let u = null;
      function done() {
        if (settled) return;
        settled = true;
        clearActiveTimer();
        if (u) _liveUtterances.delete(u);
        if (_activeResolver === done) _activeResolver = null;
        resolve();
      }
      _activeResolver = done;

      function launch() {
        if (settled || token !== _speakToken) return done();
        try {
          u = new Utter(chunkText);
          _liveUtterances.add(u);
          u.rate = params.rate;
          u.pitch = params.pitch;
          u.volume = params.volume;
          if (params.voice) {
            u.voice = params.voice;
            if (params.voice.lang) u.lang = params.voice.lang;
          } else {
            u.lang = 'en-US';
          }

          const baseFallbackMs = typeof params.timeoutMs === 'number'
            ? params.timeoutMs
            : clamp(Math.round((chunkText.length * 145) / Math.max(0.5, params.rate) + 6500), 7500, 22000);

          u.onstart = function () {
            if (settled || token !== _speakToken) return;
            // Reset fallback timer once audio actually begins so cloud-voice buffering never clips mid-sentence
            if (_activeTimer !== null) clearTimeout(_activeTimer);
            _activeTimer = setTimeout(done, baseFallbackMs);
          };
          u.onend = done;
          u.onerror = done;

          // Initial safety fallback (covers headless environments where onstart/onend never fire)
          _activeTimer = setTimeout(done, baseFallbackMs);

          // Gentle Chrome keep-alive for long utterances (>10s) without interrupting speech
          _keepAliveTimer = setInterval(function () {
            if (settled || token !== _speakToken) {
              clearInterval(_keepAliveTimer);
              _keepAliveTimer = null;
              return;
            }
            try {
              if (synth.speaking && !synth.paused && typeof synth.resume === 'function') {
                synth.resume();
              }
            } catch (_) {}
          }, 9500);

          if (synth.paused && typeof synth.resume === 'function') {
            try { synth.resume(); } catch (_) {}
          }
          synth.speak(u);
        } catch (_) {
          done();
        }
      }

      const waitMs = _cancelSettleUntil - Date.now();
      if (waitMs > 5) {
        _startDelayTimer = setTimeout(function () {
          _startDelayTimer = null;
          launch();
        }, waitMs);
      } else {
        launch();
      }
    });
  }

  function processQueue() {
    if (_isSpeaking) return;
    if (_queue.length === 0) return;

    _isSpeaking = true;
    const job = _queue.shift();
    const token = job.token;

    (function nextChunk(idx) {
      if (token !== _speakToken || idx >= job.chunks.length) {
        _isSpeaking = false;
        try { job.resolve(); } catch (_) {}
        if (_queue.length > 0) processQueue();
        return;
      }

      speakSingleChunk(job.chunks[idx], job.params, token).then(function () {
        if (token !== _speakToken) {
          _isSpeaking = false;
          try { job.resolve(); } catch (_) {}
          return;
        }
        const hasMore = idx + 1 < job.chunks.length;
        if (hasMore && job.pauseMs > 0) {
          _activeTimer = setTimeout(function () {
            _activeTimer = null;
            nextChunk(idx + 1);
          }, job.pauseMs);
        } else {
          nextChunk(idx + 1);
        }
      });
    })(0);
  }

  function speak(text, opts) {
    const options = opts && typeof opts === 'object' ? opts : {};
    if (!isVoiceEnabled(options)) return Promise.resolve();

    const synth = getSynth();
    const Utter = getUtteranceCtor();
    if (!synth || !Utter || typeof synth.speak !== 'function') {
      return Promise.resolve();
    }

    const formatted = formatForSpeech(text);
    if (!formatted || !/[a-zA-Z0-9]/.test(formatted)) {
      return Promise.resolve();
    }

    const interrupt = options.interrupt !== false;
    if (interrupt) {
      stop();
    }

    const persona = PERSONAS[_voiceSettings.persona] || PERSONAS.announcer;
    const mood = MOODS[options.mood] || MOODS.normal;
    const selectedVoiceObj = resolveSelectedVoice();

    const baseRate = typeof options.rate === 'number'
      ? options.rate
      : persona.rate * _voiceSettings.rate * mood.rateMult;
    const basePitch = typeof options.pitch === 'number'
      ? options.pitch
      : persona.pitch + mood.pitchDelta;

    const voice = selectedVoiceObj ? selectedVoiceObj.voice : null;
    // Cloud/Neural voices distort or clip if pitch strays far from 1.0 — keep pitch silky smooth!
    const isCloudOrNeural = !!(selectedVoiceObj && (!selectedVoiceObj.localService || selectedVoiceObj.isNatural));
    const clampedPitch = isCloudOrNeural
      ? clamp(Math.round(basePitch * 100) / 100, 0.96, 1.04)
      : clamp(Math.round(basePitch * 100) / 100, 0.85, 1.15);
    const clampedRate = isCloudOrNeural
      ? clamp(Math.round(baseRate * 100) / 100, 0.85, 1.12)
      : clamp(Math.round(baseRate * 100) / 100, 0.75, 1.25);

    const params = {
      rate: clampedRate,
      pitch: clampedPitch,
      volume: typeof options.volume === 'number' ? clamp(options.volume, 0, 1) : 1.0,
      voice: voice,
      timeoutMs: options.timeoutMs
    };

    const chunks = splitIntoChunks(formatted, options.maxChunkLen || 240);
    if (!chunks.length) return Promise.resolve();

    const token = _speakToken;
    return new Promise(function (resolve) {
      _queue.push({
        token: token,
        chunks: chunks,
        params: params,
        pauseMs: typeof options.pauseMs === 'number' ? options.pauseMs : mood.pauseMs,
        resolve: resolve
      });
      processQueue();
    });
  }

  // --------------------------------------------------------------------------
  // 6. RANDOMIZED KID-DELIGHT PRAISE POOLS (SHUFFLED, NON-REPEATING)
  // --------------------------------------------------------------------------
  const PRAISE_POOLS = {
    hit: [
      'Boom! Full throttle!',
      'Lightning fast reflexes, Pilot!',
      'Turbo boost engaged!',
      'Bullseye right down the apex!',
      'Zoom! That was supersonic!',
      'Pure hypercar precision!',
      'Vroom! You nailed that corner!',
      'Afterburners lit — spot on!',
      'Clean overtake! Keep flying!',
      'Shifting into overdrive — awesome!',
      'Direct hit on the speed radar!',
      'Checkered-flag accuracy!',
      'Rocket fuel math right there!',
      'Smooth landing, Ace!'
    ],
    streak: [
      'Unstoppable turbo streak — you are on fire!',
      'Breaking the sound barrier! Sonic boom combo!',
      'Mach 3 math power! Nobody can catch you!',
      'Pit crew is going wild for that streak!',
      'Redline mastery! Your engine is singing!',
      'Hyper-boost unlocked — what a flying lap!',
      'Cleared for hypersonic cruise, Captain!',
      'Twin-turbo combo! Pure speed magic!',
      'Track record pace! Keep those thrusters roaring!',
      'You are flying faster than a fighter jet!',
      'Zero drag, maximum brainpower!',
      'Supercharged streak — legendary driving!',
      'Full afterburner! You are lighting up the sky!',
      'Champion rhythm! Every gear is clicking!'
    ],
    victory: [
      'Checkered flag! What a legendary victory, Champion!',
      'Trophy unlocked! The whole grandstand is cheering for you!',
      'Mission accomplished, Ace Pilot — hall of fame performance!',
      'First place across the finish line at Mach speed!',
      'Gold-medal flight! Your garage just got even cooler!',
      'World record run! You conquered that track like a pro!',
      'Champagne-sparkle celebration — you crushed the whole mission!',
      'Supreme speed, supreme smarts — victory is yours!',
      'Top of the podium! That was pure hypercar magic!',
      'Touchdown in first place! The sky belongs to you!',
      'Unbelievable finish! You are a true Math Hero!',
      'Engines cooling down, trophy shining bright — epic win!',
      'From starting grid to superstar — what a glorious win!',
      'Sound the horns! Another trophy for the Turbo Academy!'
    ],
    stage: [
      'Stage cleared! Rolling straight into the next sector!',
      'Pit stop complete — fresh tires, ready for the next stage!',
      'Checkpoint smashed! Climbing to higher altitude!',
      'Sector one green! Next challenge straight ahead!',
      'Awesome job on that stage — let’s shift up a gear!',
      'Runway cleared! Time for the next thrilling test!',
      'Blueprint locked in! Ready to launch the next stage!',
      'Fastest sector time! Onward to the next gate!',
      'Engines warmed up and roaring — next stage unlocked!',
      'You breezed through that checkpoint, Pilot!',
      'Telemetry looks awesome — advancing to the next round!',
      'Green light for the next stage — you’ve got this!',
      'Another step closer to the trophy! Let’s roll!',
      'Cleared for takeoff into the next mission stage!'
    ],
    retry: [
      'Tiny pit stop! Shake it off and try that turn again!',
      'Close one! Even F1 champions adjust their racing line!',
      'Good try, Pilot! Take a breath and give it another boost!',
      'Almost had it! Let’s check the radar and nail it this time!',
      'No worries! Every test flight makes your wings stronger!',
      'Quick tune-up in the garage — you are going to get this one!',
      'Warming up the tires! Try once more, Ace!',
      'Nice effort! Slow down for a second and spot the pattern!',
      'That’s how pros learn! Ready for a super comeback?',
      'So close! Reset the throttle and take another shot!',
      'Keep your eyes on the track — you’ve totally got the next one!',
      'Every jet needs a second pass sometimes — let’s fly it again!',
      'Great hustle! Let’s tune the engine and crack it!',
      'Bounce right back, Hero — your next boost is coming right up!'
    ],
    factIntro: [
      'Check out this wild hangar secret!',
      'Pit-lane trivia drop!',
      'Wait until you hear this cool machine fact!',
      'Incoming radar transmission from the Speed Lab!',
      'Here is a mind-blowing engineering secret!',
      'Pop the hood — listen to this awesome fact!',
      'Sky Academy dossier unlocked!',
      'Did you know this supersonic secret?',
      'Fresh out of the mystery crate!',
      'Turbo trivia time, Ace Pilot!',
      'Listen to what makes this machine so special!',
      'Chief Engineer report coming through!',
      'Ready for a jaw-dropping speed fact?',
      'Fun fact alert from the pit crew!'
    ]
  };

  const _praiseDecks = {};
  const _lastPraise = {};

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getPraise(type) {
    const key = PRAISE_POOLS[type] ? type : 'hit';
    const pool = PRAISE_POOLS[key];
    if (!_praiseDecks[key] || _praiseDecks[key].length === 0) {
      const fresh = shuffleArray(pool);
      // Avoid repeating the very last line across a deck reshuffle boundary
      if (fresh.length > 1 && fresh[fresh.length - 1] === _lastPraise[key]) {
        const swapIdx = Math.floor(Math.random() * (fresh.length - 1));
        const tmp = fresh[fresh.length - 1];
        fresh[fresh.length - 1] = fresh[swapIdx];
        fresh[swapIdx] = tmp;
      }
      _praiseDecks[key] = fresh;
    }
    const line = _praiseDecks[key].pop();
    _lastPraise[key] = line;
    return line;
  }

  // --------------------------------------------------------------------------
  // 7. SETTINGS API
  // --------------------------------------------------------------------------
  function getSettings() {
    const selected = resolveSelectedVoice();
    return {
      persona: _voiceSettings.persona,
      voiceName: _voiceSettings.voiceName,
      rate: _voiceSettings.rate,
      resolvedVoiceName: selected ? selected.name : null
    };
  }

  function setPersona(id) {
    if (!PERSONAS[id]) return getSettings();
    _voiceSettings.persona = id;
    saveVoiceSettings();
    notifyUIRefresh();
    return getSettings();
  }

  function setVoiceName(name) {
    _voiceSettings.voiceName = (typeof name === 'string' && name.trim()) ? name.trim() : 'auto';
    saveVoiceSettings();
    notifyUIRefresh();
    return getSettings();
  }

  function setRate(r) {
    const num = Number(r);
    if (!Number.isFinite(num)) return getSettings();
    _voiceSettings.rate = clamp(Math.round(num * 100) / 100, 0.8, 1.2);
    saveVoiceSettings();
    notifyUIRefresh();
    return getSettings();
  }

  function testVoice() {
    const persona = PERSONAS[_voiceSettings.persona] || PERSONAS.announcer;
    return speak(persona.sample, { mood: _voiceSettings.persona === 'announcer' ? 'hype' : 'normal', force: true });
  }

  function notifyUIRefresh() {
    for (let i = 0; i < _uiRefreshCallbacks.length; i++) {
      try { _uiRefreshCallbacks[i](); } catch (_) {}
    }
  }

  // --------------------------------------------------------------------------
  // 8. DARK-THEMED SETTINGS UI MOUNT (VoiceStudio.mountSettingsUI)
  // --------------------------------------------------------------------------
  function ensureStylesInjected(doc) {
    if (!doc || !doc.head) return;
    if (doc.getElementById && doc.getElementById('voice-studio-styles')) return;

    const style = doc.createElement('style');
    style.id = 'voice-studio-styles';
    style.textContent = [
      '.vs-panel {',
      '  margin-top: 10px;',
      '  padding: 12px 14px;',
      '  border-radius: 16px;',
      '  background: rgba(13, 23, 48, 0.88);',
      '  border: 1px solid rgba(56, 189, 248, 0.28);',
      '  color: var(--text, #f8fafc);',
      '}',
      '.vs-head {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  margin-bottom: 10px;',
      '}',
      '.vs-title {',
      '  font-size: 0.92rem;',
      '  font-weight: 800;',
      '  color: var(--gold, #ffd000);',
      '  letter-spacing: 0.2px;',
      '}',
      '.vs-badge {',
      '  font-size: 0.72rem;',
      '  font-weight: 700;',
      '  padding: 2px 8px;',
      '  border-radius: 99px;',
      '  background: rgba(0, 245, 212, 0.14);',
      '  border: 1px solid rgba(0, 245, 212, 0.35);',
      '  color: var(--cyan, #00f5d4);',
      '}',
      '.vs-label {',
      '  display: flex;',
      '  justify-content: space-between;',
      '  align-items: center;',
      '  font-size: 0.78rem;',
      '  font-weight: 700;',
      '  color: var(--muted, #94a3b8);',
      '  margin: 10px 0 6px;',
      '}',
      '.vs-personas {',
      '  display: grid;',
      '  grid-template-columns: repeat(3, minmax(0, 1fr));',
      '  gap: 6px;',
      '}',
      '.vs-pill {',
      '  appearance: none;',
      '  background: rgba(255, 255, 255, 0.06);',
      '  border: 1px solid rgba(148, 163, 184, 0.24);',
      '  color: var(--text, #f8fafc);',
      '  border-radius: 12px;',
      '  padding: 8px 6px;',
      '  font-size: 0.76rem;',
      '  font-weight: 800;',
      '  cursor: pointer;',
      '  text-align: center;',
      '  line-height: 1.25;',
      '  transition: transform 0.1s, background 0.15s, border-color 0.15s, box-shadow 0.15s;',
      '}',
      '.vs-pill:hover { background: rgba(56, 189, 248, 0.14); border-color: rgba(56, 189, 248, 0.5); }',
      '.vs-pill:active { transform: scale(0.96); }',
      '.vs-pill.active {',
      '  background: linear-gradient(135deg, rgba(0, 245, 212, 0.22), rgba(56, 189, 248, 0.26));',
      '  border-color: var(--cyan, #00f5d4);',
      '  color: #ffffff;',
      '  box-shadow: 0 0 12px rgba(0, 245, 212, 0.22);',
      '}',
      '.vs-select {',
      '  width: 100%;',
      '  background: #0a142c;',
      '  color: var(--text, #f8fafc);',
      '  border: 1px solid rgba(56, 189, 248, 0.32);',
      '  border-radius: 10px;',
      '  padding: 8px 10px;',
      '  font-size: 0.84rem;',
      '  font-weight: 600;',
      '  outline: none;',
      '}',
      '.vs-select:focus { border-color: var(--cyan, #00f5d4); }',
      '.vs-slider-row {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 10px;',
      '}',
      '.vs-slider {',
      '  flex: 1;',
      '  accent-color: var(--cyan, #00f5d4);',
      '  cursor: pointer;',
      '}',
      '.vs-speed-val {',
      '  min-width: 44px;',
      '  text-align: right;',
      '  font-size: 0.84rem;',
      '  font-weight: 800;',
      '  color: var(--gold, #ffd000);',
      '}',
      '.vs-test-btn {',
      '  margin-top: 12px;',
      '  width: 100%;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 6px;',
      '  padding: 10px 14px;',
      '  border: none;',
      '  border-radius: 12px;',
      '  background: linear-gradient(180deg, #38f9df 0%, #06b6d4 100%);',
      '  color: #04222b;',
      '  font-size: 0.9rem;',
      '  font-weight: 800;',
      '  cursor: pointer;',
      '  box-shadow: 0 3px 0 #0e7490;',
      '  transition: transform 0.08s, filter 0.15s;',
      '}',
      '.vs-test-btn:hover { filter: brightness(1.06); }',
      '.vs-test-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 #0e7490; }',
      '@media (max-width: 420px) { .vs-personas { grid-template-columns: 1fr; } }'
    ].join('\n');
    doc.head.appendChild(style);
  }

  function mountSettingsUI(containerEl) {
    const doc = global.document;
    if (!doc) return null;

    const container = typeof containerEl === 'string'
      ? (doc.querySelector ? doc.querySelector(containerEl) : null)
      : containerEl;
    if (!container) return null;

    bindVoicesChanged();
    ensureStylesInjected(doc);

    container.innerHTML = '';

    const panel = doc.createElement('div');
    panel.className = 'vs-panel';

    const head = doc.createElement('div');
    head.className = 'vs-head';
    const title = doc.createElement('div');
    title.className = 'vs-title';
    title.textContent = '🎙️ Voice Coach Studio';
    const badge = doc.createElement('div');
    badge.className = 'vs-badge';
    head.appendChild(title);
    head.appendChild(badge);
    panel.appendChild(head);

    // Persona pills
    const personaLabel = doc.createElement('div');
    personaLabel.className = 'vs-label';
    personaLabel.textContent = 'Coach Persona';
    panel.appendChild(personaLabel);

    const pillRow = doc.createElement('div');
    pillRow.className = 'vs-personas';
    const pillButtons = {};

    PERSONA_ORDER.forEach(function (pid) {
      const p = PERSONAS[pid];
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'vs-pill';
      btn.setAttribute('data-persona', pid);
      btn.title = p.tagline;
      btn.textContent = p.label;
      btn.addEventListener('click', function () {
        sfx.tap();
        setPersona(pid);
      });
      pillButtons[pid] = btn;
      pillRow.appendChild(btn);
    });
    panel.appendChild(pillRow);

    // Voice selector dropdown
    const voiceLabel = doc.createElement('div');
    voiceLabel.className = 'vs-label';
    voiceLabel.textContent = 'Narrator Voice';
    panel.appendChild(voiceLabel);

    const select = doc.createElement('select');
    select.className = 'vs-select';
    select.setAttribute('aria-label', 'Narrator Voice');
    select.addEventListener('change', function () {
      sfx.tap();
      setVoiceName(select.value);
    });
    panel.appendChild(select);

    // Speech speed slider
    const speedLabel = doc.createElement('div');
    speedLabel.className = 'vs-label';
    const speedText = doc.createElement('span');
    speedText.textContent = 'Speech Speed (0.8x – 1.2x)';
    const speedVal = doc.createElement('span');
    speedVal.className = 'vs-speed-val';
    speedLabel.appendChild(speedText);
    speedLabel.appendChild(speedVal);
    panel.appendChild(speedLabel);

    const sliderRow = doc.createElement('div');
    sliderRow.className = 'vs-slider-row';
    const slider = doc.createElement('input');
    slider.type = 'range';
    slider.className = 'vs-slider';
    slider.min = '0.8';
    slider.max = '1.2';
    slider.step = '0.05';
    slider.setAttribute('aria-label', 'Speech Speed');
    slider.addEventListener('input', function () {
      setRate(parseFloat(slider.value));
    });
    sliderRow.appendChild(slider);
    panel.appendChild(sliderRow);

    // Test button
    const testBtn = doc.createElement('button');
    testBtn.type = 'button';
    testBtn.className = 'vs-test-btn';
    testBtn.textContent = '🔊 Test Coach Voice';
    testBtn.addEventListener('click', function () {
      sfx.tap();
      testVoice();
    });
    panel.appendChild(testBtn);

    container.appendChild(panel);

    function syncUI() {
      const s = getSettings();
      const p = PERSONAS[s.persona] || PERSONAS.announcer;
      badge.textContent = p.shortName;

      PERSONA_ORDER.forEach(function (pid) {
        const b = pillButtons[pid];
        if (!b) return;
        if (pid === s.persona) b.classList.add('active');
        else b.classList.remove('active');
      });

      const voices = getVoices();
      const bestName = voices.length ? voices[0].name : '';

      select.innerHTML = '';
      const autoOpt = doc.createElement('option');
      autoOpt.value = 'auto';
      autoOpt.textContent = bestName
        ? '✨ Auto Best Natural (' + bestName + ')'
        : '✨ Auto Best Natural';
      select.appendChild(autoOpt);

      voices.forEach(function (v) {
        const opt = doc.createElement('option');
        opt.value = v.name;
        opt.textContent = (v.isNatural ? '✨ ' : '') + v.name + (v.lang ? ' [' + v.lang + ']' : '');
        select.appendChild(opt);
      });

      select.value = s.voiceName || 'auto';
      if (select.value !== s.voiceName) {
        select.value = 'auto';
      }

      slider.value = String(s.rate);
      speedVal.textContent = s.rate.toFixed(2) + 'x';
    }

    syncUI();
    if (container._vsSync) {
      const oldIdx = _uiRefreshCallbacks.indexOf(container._vsSync);
      if (oldIdx !== -1) _uiRefreshCallbacks.splice(oldIdx, 1);
    }
    container._vsSync = syncUI;
    _uiRefreshCallbacks.push(syncUI);
    return panel;
  }

  // --------------------------------------------------------------------------
  // 9. UPGRADED WEB AUDIO ARCADE SOUNDSCAPE (VoiceStudio.sfx)
  // --------------------------------------------------------------------------
  let _audioCtx = null;
  const _noiseBuffers = {};

  function isSfxEnabled() {
    try {
      if (global.settings && global.settings.sfx === false) return false;
    } catch (_) {}
    return true;
  }

  function getAudioCtx() {
    if (!isSfxEnabled()) return null;
    if (!_audioCtx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      try {
        _audioCtx = new AC();
      } catch (_) {
        return null;
      }
    }
    try {
      if (_audioCtx.state === 'suspended' && typeof _audioCtx.resume === 'function') {
        const p = _audioCtx.resume();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
    } catch (_) {}
    return _audioCtx;
  }

  function getNoiseBuffer(ctx, durationSec) {
    const sr = ctx.sampleRate || 44100;
    const len = Math.max(128, Math.floor(sr * (durationSec || 1.0)));
    const key = sr + ':' + len;
    if (_noiseBuffers[key]) return _noiseBuffers[key];
    const buf = ctx.createBuffer(1, len, sr);
    if (buf && typeof buf.getChannelData === 'function') {
      const data = buf.getChannelData(0);
      if (data) {
        for (let i = 0; i < data.length; i++) {
          data[i] = Math.random() * 2 - 1;
        }
      }
    }
    _noiseBuffers[key] = buf;
    return buf;
  }

  function safeConnect(src, dst) {
    if (src && dst && typeof src.connect === 'function') {
      src.connect(dst);
    }
  }

  function playTone(ctx, freq, dur, type, vol, delay, endFreq) {
    const t = (ctx.currentTime || 0) + (delay || 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(Math.max(20, freq), t);
    if (typeof endFreq === 'number') {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    }
    g.gain.setValueAtTime(Math.max(0.001, vol || 0.18), t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    safeConnect(osc, g);
    safeConnect(g, ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function detectRevProfile(vehOrIsAir) {
    if (typeof vehOrIsAir === 'boolean') {
      return vehOrIsAir ? 'jet' : 'supercar';
    }

    let veh = null;
    if (typeof vehOrIsAir === 'string') {
      const db = global.VEHICLES_DB;
      if (Array.isArray(db)) {
        veh = db.find(v => v && v.id === vehOrIsAir) || null;
      }
      if (!veh) {
        veh = { id: vehOrIsAir, name: vehOrIsAir };
      }
    } else if (vehOrIsAir && typeof vehOrIsAir === 'object') {
      veh = vehOrIsAir;
    }

    if (!veh) return 'supercar';

    const id = String(veh.id || '').toLowerCase();
    const name = String(veh.name || '').toLowerCase();
    const arch = String(veh.arch || '').toLowerCase();
    const cls = String(veh.cls || veh.tag || '').toLowerCase();
    const type = String(veh.type || '').toLowerCase();
    const combined = id + ' ' + name + ' ' + cls;

    // 1. Helicopters / tiltrotors
    if (arch === 'chopper' || (type !== 'car' && /\b(apache|chinook|osprey|black\s*hawk|helicopter|chopper|rotor)\b/.test(combined))) {
      return 'chopper';
    }

    // 2. Warbirds & propeller planes
    if (arch === 'warbird' || (type !== 'car' && /\b(spitfire|mustang|p-?51|p-?38|corsair|hurricane|lancaster|mosquito|edge\s*540|b-?17|b-?29)\b/.test(combined))) {
      return 'prop';
    }

    // 3. Aircraft jets & jet-powered land speed cars (Bloodhound LSR)
    if (type === 'air' || /^(air_|v_boss|v_div_boss)/.test(id) || /fighter|stealth|delta|airliner|space/.test(arch) || /bloodhound/.test(combined)) {
      return 'jet';
    }

    // 4. Electric hypercars & electric suction fan cars (exclude combustion V10/V12 cars reusing fancar/evija SVG)
    const isCombustion = /\b(v8|v10|v12|v16|w16|quad-v12|hybrid)\b/.test(combined);
    if (
      !isCombustion && (
        /mcmurtry|sp[eé]irling|spierling|evija|nevera|rimac|battista|electric|quad-ev|\bev\b|electric fan/.test(combined) ||
        arch === 'fancar' ||
        arch === 'evija'
      )
    ) {
      return 'electric';
    }

    // 5. Default: multi-cylinder supercar / hypercar V12/V8 rev + turbo blow-off
    return 'supercar';
  }

  function playElectricRev(ctx) {
    const t = ctx.currentTime || 0;
    // Dual futuristic inverter / suction-fan harmonic whine
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const g1 = ctx.createGain();
    const g2 = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(260, t);
    osc1.frequency.exponentialRampToValueAtTime(1420, t + 0.34);
    osc1.frequency.exponentialRampToValueAtTime(980, t + 0.56);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(520, t);
    osc2.frequency.exponentialRampToValueAtTime(2840, t + 0.34);
    osc2.frequency.exponentialRampToValueAtTime(1960, t + 0.56);

    g1.gain.setValueAtTime(0.01, t);
    g1.gain.linearRampToValueAtTime(0.14, t + 0.10);
    g1.gain.exponentialRampToValueAtTime(0.001, t + 0.58);

    g2.gain.setValueAtTime(0.005, t);
    g2.gain.linearRampToValueAtTime(0.06, t + 0.14);
    g2.gain.exponentialRampToValueAtTime(0.001, t + 0.58);

    safeConnect(osc1, g1); safeConnect(g1, ctx.destination);
    safeConnect(osc2, g2); safeConnect(g2, ctx.destination);
    osc1.start(t); osc2.start(t);
    osc1.stop(t + 0.6); osc2.stop(t + 0.6);

    // Suction-fan air rush
    const noise = ctx.createBufferSource();
    noise.buffer = getNoiseBuffer(ctx, 0.55);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(700, t);
    bp.frequency.exponentialRampToValueAtTime(3200, t + 0.35);
    bp.Q.value = 2.4;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.01, t);
    ng.gain.linearRampToValueAtTime(0.09, t + 0.14);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
    safeConnect(noise, bp); safeConnect(bp, ng); safeConnect(ng, ctx.destination);
    noise.start(t); noise.stop(t + 0.54);
  }

  function playSupercarRev(ctx) {
    const t = ctx.currentTime || 0;
    // Roaring multi-oscillator V12 / V8 engine growl
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();
    const filt = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc3.type = 'triangle';

    // Fundamental + 5th + octave scream
    osc1.frequency.setValueAtTime(72, t);
    osc1.frequency.exponentialRampToValueAtTime(275, t + 0.24);
    osc1.frequency.exponentialRampToValueAtTime(148, t + 0.48);

    osc2.frequency.setValueAtTime(108, t);
    osc2.frequency.exponentialRampToValueAtTime(412, t + 0.24);
    osc2.frequency.exponentialRampToValueAtTime(222, t + 0.48);

    osc3.frequency.setValueAtTime(144, t);
    osc3.frequency.exponentialRampToValueAtTime(550, t + 0.24);
    osc3.frequency.exponentialRampToValueAtTime(296, t + 0.48);

    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(420, t);
    filt.frequency.exponentialRampToValueAtTime(1850, t + 0.24);
    filt.frequency.exponentialRampToValueAtTime(680, t + 0.5);
    filt.Q.value = 2.2;

    g.gain.setValueAtTime(0.02, t);
    g.gain.linearRampToValueAtTime(0.18, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.52);

    safeConnect(osc1, filt);
    safeConnect(osc2, filt);
    safeConnect(osc3, filt);
    safeConnect(filt, g);
    safeConnect(g, ctx.destination);

    osc1.start(t); osc2.start(t); osc3.start(t);
    osc1.stop(t + 0.54); osc2.stop(t + 0.54); osc3.stop(t + 0.54);

    // Turbo blow-off valve "psshhh!" right after peak RPM
    const bov = ctx.createBufferSource();
    bov.buffer = getNoiseBuffer(ctx, 0.26);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(2200, t + 0.25);
    hp.frequency.exponentialRampToValueAtTime(4800, t + 0.45);
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0.001, t + 0.24);
    bg.gain.linearRampToValueAtTime(0.09, t + 0.28);
    bg.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
    safeConnect(bov, hp); safeConnect(hp, bg); safeConnect(bg, ctx.destination);
    bov.start(t + 0.24); bov.stop(t + 0.50);
  }

  function playJetRev(ctx) {
    const t = ctx.currentTime || 0;
    // Jet afterburner broadband roar
    const noise = ctx.createBufferSource();
    noise.buffer = getNoiseBuffer(ctx, 0.62);
    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(260, t);
    filt.frequency.exponentialRampToValueAtTime(2600, t + 0.42);
    filt.frequency.exponentialRampToValueAtTime(1100, t + 0.6);
    filt.Q.value = 1.3;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.02, t);
    ng.gain.linearRampToValueAtTime(0.22, t + 0.14);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
    safeConnect(noise, filt); safeConnect(filt, ng); safeConnect(ng, ctx.destination);
    noise.start(t); noise.stop(t + 0.62);

    // Sub-rumble afterburner ignition
    playTone(ctx, 75, 0.48, 'sawtooth', 0.11, 0, 145);

    // High turbine compressor whine
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, t);
    osc.frequency.exponentialRampToValueAtTime(1750, t + 0.42);
    og.gain.setValueAtTime(0.01, t);
    og.gain.linearRampToValueAtTime(0.075, t + 0.1);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
    safeConnect(osc, og); safeConnect(og, ctx.destination);
    osc.start(t); osc.stop(t + 0.54);
  }

  function playPropRev(ctx, isChopper) {
    const t = ctx.currentTime || 0;
    const dur = 0.56;
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const filt = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc.type = 'sawtooth';
    sub.type = 'triangle';

    if (isChopper) {
      // Rhythmic rotor blade chop + turbine hum
      osc.frequency.setValueAtTime(46, t);
      osc.frequency.linearRampToValueAtTime(64, t + dur);
      sub.frequency.setValueAtTime(92, t);
      sub.frequency.linearRampToValueAtTime(128, t + dur);
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(340, t);
    } else {
      // Warbird Merlin V12 + propeller buzz
      osc.frequency.setValueAtTime(84, t);
      osc.frequency.exponentialRampToValueAtTime(165, t + 0.28);
      osc.frequency.exponentialRampToValueAtTime(118, t + dur);
      sub.frequency.setValueAtTime(168, t);
      sub.frequency.exponentialRampToValueAtTime(330, t + 0.28);
      sub.frequency.exponentialRampToValueAtTime(236, t + dur);
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(650, t);
    }

    // Pulse gain envelope for authentic prop/rotor throb
    const pulses = isChopper ? 6 : 8;
    const step = dur / pulses;
    g.gain.setValueAtTime(0.04, t);
    for (let i = 0; i < pulses; i++) {
      const peak = (isChopper ? 0.17 : 0.15) * (1 - (i / (pulses + 2)));
      g.gain.linearRampToValueAtTime(Math.max(0.02, peak), t + i * step + step * 0.4);
      g.gain.linearRampToValueAtTime(0.025, t + (i + 1) * step);
    }
    g.gain.exponentialRampToValueAtTime(0.001, t + dur + 0.02);

    safeConnect(osc, filt);
    safeConnect(sub, filt);
    safeConnect(filt, g);
    safeConnect(g, ctx.destination);
    osc.start(t); sub.start(t);
    osc.stop(t + dur + 0.04); sub.stop(t + dur + 0.04);
  }

  const PENTATONIC = [
    261.63, 293.66, 329.63, 392.00, 440.00,
    523.25, 587.33, 659.25, 783.99, 880.00,
    1046.50, 1174.66, 1318.51
  ];

  const sfx = {
    rev: function (vehOrIsAir) {
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        const profile = detectRevProfile(vehOrIsAir);
        if (profile === 'electric') playElectricRev(ctx);
        else if (profile === 'jet') playJetRev(ctx);
        else if (profile === 'chopper') playPropRev(ctx, true);
        else if (profile === 'prop') playPropRev(ctx, false);
        else playSupercarRev(ctx);
      } catch (_) {}
    },

    boost: function (comboIdx) {
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        const idx = clamp(Math.floor(Number(comboIdx) || 0), 0, PENTATONIC.length - 1);
        const f = PENTATONIC[idx];
        // Climbing harmonic synth chord + warm sub punch
        playTone(ctx, 95, 0.09, 'sine', 0.22, 0, 52);
        playTone(ctx, f, 0.26, 'triangle', 0.22, 0);
        playTone(ctx, f * 1.25, 0.22, 'sine', 0.13, 0.03);
        playTone(ctx, f * 1.5, 0.24, 'triangle', 0.14, 0.06);
        if (idx >= 4) {
          playTone(ctx, f * 2.0, 0.22, 'sine', 0.09, 0.09);
        }
      } catch (_) {}
    },

    sonicBoom: function () {
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        const t = ctx.currentTime || 0;
        // Sub-bass pressure thump
        playTone(ctx, 210, 0.36, 'sine', 0.34, 0, 32);
        playTone(ctx, 110, 0.28, 'triangle', 0.20, 0, 28);

        // Air-crack shockwave burst
        const noise = ctx.createBufferSource();
        noise.buffer = getNoiseBuffer(ctx, 0.32);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(3400, t);
        lp.frequency.exponentialRampToValueAtTime(220, t + 0.3);
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.22, t);
        ng.gain.exponentialRampToValueAtTime(0.001, t + 0.31);
        safeConnect(noise, lp); safeConnect(lp, ng); safeConnect(ng, ctx.destination);
        noise.start(t); noise.stop(t + 0.32);

        // Crystalline shockwave shimmer
        playTone(ctx, 1046.5, 0.20, 'triangle', 0.12, 0.04, 1567.98);
        playTone(ctx, 1318.5, 0.22, 'sine', 0.10, 0.08, 2093.0);
      } catch (_) {}
    },

    correct: function (streak) {
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        const s = clamp(Math.floor(Number(streak) || 1), 1, 10);
        // Scale pitch smoothly upward by semitone steps as streak grows
        const mult = Math.pow(2, (s - 1) / 24);
        playTone(ctx, 523.25 * mult, 0.10, 'triangle', 0.20, 0);
        playTone(ctx, 659.25 * mult, 0.11, 'triangle', 0.21, 0.075);
        playTone(ctx, 880.00 * mult, 0.22, 'triangle', 0.23, 0.15);
        if (s >= 3) {
          playTone(ctx, 1046.50 * mult, 0.24, 'sine', 0.14, 0.20);
        }
      } catch (_) {}
    },

    wrong: function () {
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        // Soft, gentle low wooden bonk — never harsh!
        playTone(ctx, 235, 0.13, 'sine', 0.14, 0, 196);
        playTone(ctx, 185, 0.18, 'triangle', 0.11, 0.09, 150);
      } catch (_) {}
    },

    fanfare: function () {
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        // Triumphant brassy arcade chord arpeggio (C5 - E5 - G5 - C6 - G5 - C6 - E6)
        const melody = [
          { f: 523.25, t: 0.00, d: 0.16 },
          { f: 659.25, t: 0.11, d: 0.16 },
          { f: 783.99, t: 0.22, d: 0.18 },
          { f: 1046.50, t: 0.34, d: 0.24 },
          { f: 783.99, t: 0.50, d: 0.15 },
          { f: 1046.50, t: 0.62, d: 0.20 },
          { f: 1318.51, t: 0.76, d: 0.42 }
        ];
        for (let i = 0; i < melody.length; i++) {
          const n = melody[i];
          playTone(ctx, n.f, n.d, 'triangle', 0.21, n.t);
          // Warm brassy harmonic layer
          playTone(ctx, n.f * 0.5, n.d, 'sawtooth', 0.055, n.t);
        }
        // Final lush C-major chord shimmer
        playTone(ctx, 523.25, 0.45, 'sine', 0.11, 0.76);
        playTone(ctx, 783.99, 0.45, 'sine', 0.11, 0.76);
        playTone(ctx, 1046.50, 0.45, 'triangle', 0.12, 0.76);
      } catch (_) {}
    },

    crateOpen: function () {
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        // Magical sparkling unlock arpeggio for mystery fact drops
        const notes = [587.33, 739.99, 880.00, 1174.66, 1479.98, 1760.00];
        for (let i = 0; i < notes.length; i++) {
          playTone(ctx, notes[i], 0.24, i % 2 === 0 ? 'sine' : 'triangle', 0.14, i * 0.065);
        }
        // Warm chime bloom at top
        playTone(ctx, 2349.32, 0.34, 'sine', 0.09, notes.length * 0.065);
      } catch (_) {}
    },

    whoosh: function () {
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        const t = ctx.currentTime || 0;
        const noise = ctx.createBufferSource();
        noise.buffer = getNoiseBuffer(ctx, 0.36);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(240, t);
        bp.frequency.exponentialRampToValueAtTime(2200, t + 0.16);
        bp.frequency.exponentialRampToValueAtTime(380, t + 0.34);
        bp.Q.value = 1.8;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.01, t);
        g.gain.linearRampToValueAtTime(0.16, t + 0.14);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
        safeConnect(noise, bp); safeConnect(bp, g); safeConnect(g, ctx.destination);
        noise.start(t); noise.stop(t + 0.36);
        playTone(ctx, 320, 0.24, 'sine', 0.06, 0.02, 760);
      } catch (_) {}
    },

    countdown: function (step) {
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        const raw = String(step == null ? '' : step).trim().toLowerCase();
        const isGo = raw === '0' || raw === 'go' || raw === 'go!' || step === 0;
        if (isGo) {
          // Green lights! Bright racing GO! chord beep
          playTone(ctx, 880, 0.28, 'triangle', 0.24, 0);
          playTone(ctx, 1318.51, 0.30, 'sine', 0.16, 0.01);
        } else {
          // Red starting-grid light beep (3, 2, 1)
          const num = parseInt(raw, 10);
          const freq = num === 1 ? 523.25 : (num === 2 ? 466.16 : 440.00);
          playTone(ctx, freq, 0.15, 'triangle', 0.20, 0);
        }
      } catch (_) {}
    },

    tap: function () {
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        playTone(ctx, 920, 0.042, 'sine', 0.095, 0, 680);
      } catch (_) {}
    },

    reveal: function () {
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        playTone(ctx, 523.25, 0.08, 'triangle', 0.17, 0);
        playTone(ctx, 783.99, 0.13, 'triangle', 0.19, 0.065);
      } catch (_) {}
    }
  };

  // Initialize voice listener eagerly if speechSynthesis is already present
  bindVoicesChanged();
  refreshVoices();

  // --------------------------------------------------------------------------
  // 10. PUBLIC API (window.VoiceStudio)
  // --------------------------------------------------------------------------
  const VoiceStudio = {
    PERSONAS: PERSONAS,
    speak: speak,
    stop: stop,
    getPraise: getPraise,
    formatForSpeech: formatForSpeech,
    splitIntoChunks: splitIntoChunks,
    getVoices: getVoices,
    getSettings: getSettings,
    setPersona: setPersona,
    setVoiceName: setVoiceName,
    setRate: setRate,
    testVoice: testVoice,
    mountSettingsUI: mountSettingsUI,
    sfx: sfx,
    _detectRevProfile: detectRevProfile
  };

  global.VoiceStudio = VoiceStudio;
})(typeof window !== 'undefined' ? window : globalThis);
