/**
 * PULSE TYPE — Typing Speed Test
 * Vanilla JS, no dependencies.
 */
(() => {
  'use strict';

  // --------------------------------------------------
  // WORD LIST & QUOTES
  // --------------------------------------------------
  const WORDS = [
    'the','be','to','of','and','a','in','that','have','it','for','not','on','with','he','as','you','do','at',
    'this','but','his','by','from','they','we','say','her','she','or','an','will','my','one','all','would',
    'there','their','what','so','up','out','if','about','who','get','which','go','me','when','make','can',
    'like','time','no','just','him','know','take','people','into','year','your','good','some','could','them',
    'see','other','than','then','now','look','only','come','its','over','think','also','back','after','use',
    'two','how','our','work','first','well','way','even','new','want','because','any','these','give','day',
    'most','us','is','are','was','were','been','has','had','did','done','said','long','down','side','find',
    'may','part','sound','place','still','such','here','why','help','put','line','right','too','mean','old',
    'same','tell','does','set','three','must','air','play','small','end','home','read','hand','port','large',
    'spell','add','land','big','high','kind','need','house','picture','try','again','animal','point','mother',
    'world','near','build','self','earth','father','head','stand','own','page','should','country','found',
    'answer','school','grow','study','learn','plant','cover','food','sun','four','between','state','keep',
    'eye','never','last','let','thought','city','tree','cross','farm','hard','start','might','story','saw',
    'far','sea','draw','left','late','run','while','press','close','night','real','life','few','north',
    'open','seem','together','next','white','children','begin','got','walk','example','ease','paper','group',
    'always','music','those','both','mark','often','letter','until','mile','river','car','feet','care','second',
    'book','carry','took','science','eat','room','friend','began','idea','fish','mountain','stop','once',
    'base','hear','horse','cut','sure','watch','color','face','wood','main','enough','plain','girl','usual',
    'young','ready','above','ever','red','list','though','feel','talk','bird','soon','body','dog','family',
    'direct','pose','leave','song','measure','door','product','black','short','numeral','class','wind',
    'question','happen','complete','ship','area','half','rock','order','fire','south','problem','piece',
    'told','knew','pass','since','top','whole','king','space','heard','best','hour','better','true','during',
    'hundred','five','remember','step','early','hold','west','ground','interest','reach','fast','verb','sing',
    'listen','six','table','travel','less','morning','ten','simple','several','vowel','toward','war','lay',
    'against','pattern','slow','center','love','person','money','serve','appear','road','map','rain','rule',
    'govern','pull','cold','notice','voice','unit','power','town','fine','certain','fly','fall','lead','cry',
    'dark','machine','note','wait','plan','figure','star','box','noun','field','rest','correct','able','pound',
    'drive','stood','contain','front','teach','week','final','gave','green','oh','quick','develop','ocean',
    'warm','free','minute','strong','special','mind','behind','clear','tail','produce','fact','street','inch',
    'multiply','nothing','course','stay','wheel','full','force','blue','object','decide','surface','deep',
    'moon','island','foot','system','busy','test','record','boat','common','gold','possible','plane','stead',
    'dry','wonder','laugh','thousand','ago','ran','check','game','shape','equate','miss','brought','heat',
    'snow','tire','bring','yes','distant','fill','east','paint','language','among','grand','ball','yet','wave',
    'drop','heart','am','present','heavy','dance','engine','position','arm','wide','sail','material','size',
    'vary','settle','speak','weight','general','ice','matter','circle','pair','include','divide','syllable',
    'felt','perhaps','pick','sudden','count','square','reason','length','represent','art','subject','region',
    'energy','hunt','probable','bed','brother','egg','ride','cell','believe','fraction','forest','sit','race',
    'window','store','summer','train','sleep','prove','lone','leg','exercise','wall','catch','mount','wish',
    'sky','board','joy','winter','sat','written','wild','instrument','kept','glass','grass','cow','job','edge',
    'sign','visit','past','soft','fun','bright','gas','weather','month','million','bear','finish','happy',
    'hope','flower','clothe','strange','gone','jump','baby','eight','village','meet','root','buy','raise',
    'solve','metal','whether','push','seven','paragraph','third','shall','held','hair','describe','cook',
    'floor','either','result','burn','hill','safe','cat','century','consider','type','law','bit','coast','copy',
    'phrase','silent','tall','sand','soil','roll','temperature','finger','industry','value','fight','lie','beat',
    'excite','natural','view','sense','ear','else','quite','broke','case','middle','kill','son','lake','moment',
    'scale','loud','spring','observe','child','straight','consonant','nation','dictionary','milk','speed',
    'method','organ','pay','age','section','dress','cloud','surprise','quiet','stone','tiny','climb','cool',
    'design','poor','lot','experiment','bottom','key','iron','single','stick','flat','twenty','skin','smile',
    'crease','hole','trade','melody','trip','office','receive','row','mouth','exact','symbol','die','least',
    'trouble','shout','except','wrote','seed','tone','join','suggest','clean','break','lady','yard','rise','bad',
    'blow','oil','blood','touch','grew','cent','mix','team','wire','cost','lost','brown','wear','garden','equal',
    'sent','choose','fell','fit','flow','fair','bank','collect','save','control','decimal','gentle','woman',
    'captain','practice','separate','difficult','doctor','please','protect','noon','whose','locate','ring',
    'character','insect','caught','period','indicate','radio','spoke','atom','human','history','effect',
    'electric','expect','crop','modern','element','hit','student','corner','party','supply','bone','rail',
    'imagine','provide','agree','thus','capital','chair','danger','fruit','rich','thick','soldier','process',
    'operate','guess','necessary','sharp','wing','create','neighbor','wash','bat','rather','crowd','corn',
    'compare','poem','string','bell','depend','meat','rub','tube','famous','dollar','stream','fear','sight',
    'thin','triangle','planet','hurry','chief','colony','clock','mine','tie','enter','major','fresh','search',
    'send','yellow','gun','allow','print','dead','spot','desert','suit','current','lift','rose','continue',
    'block','chart','hat','sell','success','company','subtract','event','particular','deal','swim','term',
    'opposite','wife','shoe','shoulder','spread','arrange','camp','invent','cotton','born','determine','quart',
    'nine','truck','noise','level','chance','gather','shop','stretch','throw','shine','property','column',
    'molecule','select','wrong','gray','repeat','require','broad','prepare','salt','nose','plural','anger',
    'claim','continent','oxygen','sugar','death','pretty','skill','women','season','solution','magnet','silver',
    'thank','branch','match','suffix','especially','fig','afraid','huge','sister','steel','discuss','forward',
    'similar','guide','experience','score','apple','bought','led','pitch','coat','mass','card','band','rope',
    'slip','win','dream','evening','condition','feed','tool','total','basic','smell','valley','nor','double',
    'seat','arrive','master','track','parent','shore','division','sheet','substance','favor','connect','post',
    'spend','chord','fat','glad','original','share','station','dad','bread','charge','proper','bar','offer',
    'segment','slave','duck','instant','market','degree','populate','chick','dear','enemy','reply','drink',
    'occur','support','speech','nature','range','steam','motion','path','liquid','log','meant','quotient',
    'teeth','shell','neck'
  ];

  const QUOTES = [
    "The only way to do great work is to love what you do.",
    "Simplicity is the ultimate sophistication.",
    "It does not matter how slowly you go as long as you do not stop.",
    "The secret of getting ahead is getting started.",
    "Quality is not an act, it is a habit.",
    "Well done is better than well said.",
    "The future depends on what you do today.",
    "In the middle of difficulty lies opportunity.",
    "What we think, we become.",
    "Action is the foundational key to all success.",
    "The best way to predict the future is to create it.",
    "Small deeds done are better than great deeds planned.",
    "Everything you can imagine is real.",
    "Do what you can, with what you have, where you are.",
    "A journey of a thousand miles begins with a single step.",
    "The harder I work, the luckier I get.",
    "Dream big and dare to fail.",
    "Stay hungry, stay foolish.",
    "Make each day your masterpiece.",
    "Turn your wounds into wisdom.",
    "The purpose of our lives is to be happy.",
    "Life is what happens when you are busy making other plans.",
    "You only live once, but if you do it right, once is enough.",
    "Be yourself, everyone else is already taken.",
    "The mind is everything. What you think you become.",
    "Strive not to be a success, but rather to be of value.",
    "Believe you can and you are halfway there.",
    "Act as if what you do makes a difference. It does.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "What you get by achieving your goals is not as important as what you become by achieving your goals."
  ];

  const PUNCTUATION = ['.', ',', '.', ',', '.', '?', ';'];

  // --------------------------------------------------
  // DOM
  // --------------------------------------------------
  const $ = (id) => document.getElementById(id);
  const wordsEl = $('words');
  const wordsWrapper = $('wordsWrapper');
  const typingArea = $('typingArea');
  const typingInput = $('typingInput');
  const focusOverlay = $('focusOverlay');
  const liveWpmEl = $('liveWpm');
  const liveAccEl = $('liveAcc');
  const liveTimerEl = $('liveTimer');
  const timerLabelEl = $('timerLabel');
  const progressBar = $('progressBar');
  const restartBtn = $('restartBtn');
  const nextTestBtn = $('nextTestBtn');
  const modeGroup = $('modeGroup');
  const amountGroup = $('amountGroup');
  const amountGroupWrap = $('amountGroupWrap');
  const amountLabel = $('amountLabel');
  const punctuationToggle = $('punctuationToggle');
  const numbersToggle = $('numbersToggle');
  const themeToggle = $('themeToggle');
  const resultsSection = $('results');
  const bestValueEl = $('bestValue');

  // result fields
  const resultWpmEl = $('resultWpm');
  const resultRawEl = $('resultRaw');
  const resultAccEl = $('resultAcc');
  const resultCharsEl = $('resultChars');
  const resultConsistencyEl = $('resultConsistency');
  const resultTimeEl = $('resultTime');
  const resultModeEl = $('resultMode');
  const resultVerdictEl = $('resultVerdict');
  const chartCanvas = $('wpmChart');

  // --------------------------------------------------
  // STATE
  // --------------------------------------------------
  const state = {
    mode: 'time',        // 'time' | 'words' | 'quote'
    amount: 30,          // seconds or word count
    punctuation: false,
    numbers: false,
    theme: 'dark',

    // test runtime
    words: [],           // array of word strings
    charEls: [],         // array of arrays of char span elements per word
    wordEls: [],         // word span elements
    currentWordIndex: 0,
    currentCharIndex: 0, // index within current word (can be > word length when extras typed)
    started: false,
    finished: false,
    startTime: 0,
    endTime: 0,
    timerId: null,
    elapsed: 0,          // seconds elapsed (float-ish via ticks)
    timeLeft: 30,

    // tracking
    correctChars: 0,
    incorrectChars: 0,
    extraChars: 0,
    missedChars: 0,
    totalTyped: 0,       // correct + incorrect + extra (keystrokes that produced chars)
    history: [],         // {time, wpm} samples per second
    wpmSamples: [],      // wpm values for consistency
    lastSampleCorrect: 0,
    lastSampleTime: 0,

    // per-word tracking
    wordTyped: [],       // array of typed strings per word (what user actually typed)
    wordExtras: [],      // array of extra chars count per word

    // personal best
    bestWpm: 0,
  };

  // --------------------------------------------------
  // UTIL
  // --------------------------------------------------
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const rand = (n) => Math.floor(Math.random() * n);
  const pick = (arr) => arr[rand(arr.length)];

  function capitalize(str) {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function formatTime(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return String(s);
  }

  function getVerdict(wpm, acc) {
    if (acc < 80) return "Accuracy first — speed will follow. Keep going.";
    if (wpm >= 100) return "Blazing. Your fingers are basically teleporting.";
    if (wpm >= 80) return "Seriously fast. That's impressive control.";
    if (wpm >= 60) return "Smooth and confident. You're in the flow.";
    if (wpm >= 40) return "Solid pace. A little daily practice goes a long way.";
    if (wpm >= 20) return "Nice start. Keep building that rhythm.";
    return "Every expert was once a beginner. You've got this.";
  }

  // --------------------------------------------------
  // STORAGE
  // --------------------------------------------------
  function storageGet(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      // ignore
    }
  }

  function loadSettings() {
    const theme = storageGet('pt_theme', 'dark');
    state.theme = theme === 'light' ? 'light' : 'dark';
    applyTheme(state.theme, false);

    const best = parseInt(storageGet('pt_best_wpm', '0'), 10);
    state.bestWpm = Number.isFinite(best) ? best : 0;
    renderBest();

    const mode = storageGet('pt_mode', 'time');
    if (['time', 'words', 'quote'].includes(mode)) state.mode = mode;

    const amount = parseInt(storageGet('pt_amount', '30'), 10);
    if (Number.isFinite(amount)) state.amount = amount;

    state.punctuation = storageGet('pt_punctuation', '0') === '1';
    state.numbers = storageGet('pt_numbers', '0') === '1';

    // normalize amount per mode
    normalizeAmount();
  }

  function saveSettings() {
    storageSet('pt_mode', state.mode);
    storageSet('pt_amount', String(state.amount));
    storageSet('pt_punctuation', state.punctuation ? '1' : '0');
    storageSet('pt_numbers', state.numbers ? '1' : '0');
  }

  function saveBest() {
    storageSet('pt_best_wpm', String(state.bestWpm));
  }

  function renderBest() {
    bestValueEl.textContent = state.bestWpm > 0 ? String(state.bestWpm) : '—';
  }

  // --------------------------------------------------
  // THEME
  // --------------------------------------------------
  function applyTheme(theme, persist) {
    state.theme = theme;
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      themeToggle.setAttribute('aria-label', 'Switch to dark theme');
      themeToggle.setAttribute('aria-pressed', 'true');
    } else {
      document.documentElement.removeAttribute('data-theme');
      themeToggle.setAttribute('aria-label', 'Switch to light theme');
      themeToggle.setAttribute('aria-pressed', 'false');
    }
    if (persist) storageSet('pt_theme', theme);
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
    // Redraw chart if visible so colors match
    if (!resultsSection.classList.contains('hidden') && state.history.length > 0) {
      drawChart();
    }
  }

  // --------------------------------------------------
  // WORD GENERATION
  // --------------------------------------------------
  function generateWord(index, total) {
    let word = pick(WORDS);

    // numbers: ~10% chance replace with a number
    if (state.numbers && Math.random() < 0.12) {
      const r = Math.random();
      if (r < 0.33) word = String(rand(100));
      else if (r < 0.66) word = String(rand(1000));
      else word = String(1000 + rand(9000));
    }

    // punctuation: sprinkle punctuation/capitalization
    if (state.punctuation) {
      // Capitalize first word and some others
      if (index === 0 || Math.random() < 0.18) {
        word = capitalize(word);
      }
      // Add ending punctuation sometimes (but not too often)
      if (Math.random() < 0.14 && index < total - 1) {
        word = word + pick(PUNCTUATION);
      }
      // End the last word with a period sometimes
      if (index === total - 1 && Math.random() < 0.6) {
        word = word + '.';
      }
    }

    return word;
  }

  function generateWords(count) {
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push(generateWord(i, count));
    }
    return out;
  }

  function generateQuote() {
    // Pick one quote, or combine two short ones if in time mode and we want more text
    let quote = pick(QUOTES);
    if (state.mode === 'time' && state.amount >= 60) {
      let second = pick(QUOTES);
      let guard = 0;
      while (second === quote && guard < 10) { second = pick(QUOTES); guard++; }
      quote = quote + ' ' + second;
    }
    if (state.mode === 'time' && state.amount >= 120) {
      let third = pick(QUOTES);
      quote = quote + ' ' + third;
    }
    return quote.split(/\s+/).filter(Boolean);
  }

  function buildWordList() {
    if (state.mode === 'quote') {
      return generateQuote();
    }
    if (state.mode === 'words') {
      return generateWords(state.amount);
    }
    // time mode: generate a generous pool
    const base = state.amount <= 15 ? 40 : state.amount <= 30 ? 70 : state.amount <= 60 ? 130 : 260;
    return generateWords(base);
  }

  // Append more words (for time mode when user is fast)
  function appendMoreWords(count) {
    const startIndex = state.words.length;
    for (let i = 0; i < count; i++) {
      const w = generateWord(startIndex + i, startIndex + count);
      state.words.push(w);
      appendWordElement(w, state.words.length - 1);
    }
  }

  // --------------------------------------------------
  // RENDERING
  // --------------------------------------------------
  function clearWords() {
    wordsEl.innerHTML = '';
    state.charEls = [];
    state.wordEls = [];
    state.wordExtras = [];
    state.wordTyped = [];
  }

  function createWordElement(word, wordIndex) {
    const wordEl = document.createElement('div');
    wordEl.className = 'word';
    wordEl.dataset.index = String(wordIndex);

    const chars = [];
    for (let i = 0; i < word.length; i++) {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = word[i];
      wordEl.appendChild(span);
      chars.push(span);
    }
    return { wordEl, chars };
  }

  function appendWordElement(word, wordIndex) {
    const { wordEl, chars } = createWordElement(word, wordIndex);
    wordsEl.appendChild(wordEl);
    state.wordEls.push(wordEl);
    state.charEls.push(chars);
    state.wordExtras.push(0);
    state.wordTyped.push('');
  }

  function renderWords() {
    clearWords();
    for (let i = 0; i < state.words.length; i++) {
      appendWordElement(state.words[i], i);
    }
    // place caret at start
    setCaret(0, 0);
    updateActiveWordMarker();
    syncWordsOffset(true);
  }

  function setCaret(wordIndex, charIndex) {
    // Remove existing caret
    const prev = wordsEl.querySelector('.caret, .caret-right');
    if (prev) {
      prev.classList.remove('caret', 'caret-right');
    }

    const wordLen = state.words[wordIndex] ? state.words[wordIndex].length : 0;
    const chars = state.charEls[wordIndex];
    if (!chars) return;

    if (charIndex < wordLen) {
      // caret before charIndex
      chars[charIndex].classList.add('caret');
    } else {
      // caret after last char
      // if there are extras, put caret-right on the last element in the word (could be an extra)
      const lastIndex = chars.length - 1;
      if (lastIndex >= 0) {
        chars[lastIndex].classList.add('caret-right');
      }
    }
  }

  function updateActiveWordMarker() {
    // Mark past words with error class if they were typed incorrectly/incomplete
    // (handled per-word on space; this is a light refresh)
  }

  function syncWordsOffset(immediate) {
    // Keep the active word on the first or second visible line by translating the words container.
    const activeWord = state.wordEls[state.currentWordIndex];
    if (!activeWord) {
      wordsEl.style.transform = 'translateY(0px)';
      return;
    }

    // Determine line height and target line
    const firstWord = state.wordEls[0];
    if (!firstWord) return;

    const lineHeight = parseFloat(getComputedStyle(wordsEl).lineHeight) || 50;
    const containerTop = wordsWrapper.getBoundingClientRect().top;
    const wordTop = activeWord.getBoundingClientRect().top;
    const currentOffset = getCurrentTranslateY();
    const relativeTop = (wordTop - containerTop) - currentOffset;

    // We want the active line to be the first line (or second if it just wrapped).
    // When relativeTop is >= lineHeight * 1.5 (i.e., we're on the 3rd+ line), shift up.
    let targetOffset = currentOffset;
    if (relativeTop > lineHeight * 1.2) {
      // Move so that this word's line becomes the first visible line
      targetOffset = currentOffset - (relativeTop - 4);
    } else if (relativeTop < -2) {
      // Scrolled too far up (e.g. after backspace across lines) - bring it back
      targetOffset = currentOffset - (relativeTop - 4);
    }

    // Clamp: never scroll below 0
    if (targetOffset > 0) targetOffset = 0;

    if (immediate) {
      wordsEl.style.transition = 'none';
      wordsEl.style.transform = `translateY(${targetOffset}px)`;
      // force reflow then restore transition
      void wordsEl.offsetHeight;
      wordsEl.style.transition = '';
    } else {
      wordsEl.style.transform = `translateY(${targetOffset}px)`;
    }
  }

  function getCurrentTranslateY() {
    const t = wordsEl.style.transform;
    if (!t || t === 'none') return 0;
    const m = t.match(/translateY\((-?[\d.]+)px\)/);
    return m ? parseFloat(m[1]) : 0;
  }

  // --------------------------------------------------
  // TEST LIFECYCLE
  // --------------------------------------------------
  function normalizeAmount() {
    const allowed = {
      time: [15, 30, 60, 120],
      words: [10, 25, 50, 100],
      quote: []
    };
    const opts = allowed[state.mode];
    if (state.mode === 'quote') {
      state.amount = 0;
      return;
    }
    if (!opts.includes(state.amount)) {
      state.amount = state.mode === 'time' ? 30 : 25;
    }
  }

  function resetTest() {
    stopTimer();
    state.started = false;
    state.finished = false;
    state.startTime = 0;
    state.endTime = 0;
    state.elapsed = 0;
    state.timeLeft = state.mode === 'time' ? state.amount : 0;
    state.correctChars = 0;
    state.incorrectChars = 0;
    state.extraChars = 0;
    state.missedChars = 0;
    state.totalTyped = 0;
    state.history = [];
    state.wpmSamples = [];
    state.lastSampleCorrect = 0;
    state.lastSampleTime = 0;
    state.currentWordIndex = 0;
    state.currentCharIndex = 0;

    state.words = buildWordList();
    renderWords();

    typingInput.value = '';
    typingArea.classList.remove('test-done');
    // Don't force focus here; keep current focus state but update UI
    resultsSection.classList.add('hidden');

    updateLiveStats();
    updateProgress();
    syncTimerLabel();

    // Scroll results out of view context reset
    wordsWrapper.scrollTop = 0;
    syncWordsOffset(true);
  }

  function startTest() {
    if (state.started || state.finished) return;
    state.started = true;
    state.startTime = performance.now();
    state.lastSampleTime = 0;
    state.lastSampleCorrect = 0;
    state.history = [];
    state.wpmSamples = [];

    // For time mode, start countdown
    if (state.mode === 'time') {
      state.timeLeft = state.amount;
    }
    // Sample every 1s
    state.timerId = window.setInterval(tick, 250);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function tick() {
    if (!state.started || state.finished) return;
    const now = performance.now();
    state.elapsed = (now - state.startTime) / 1000;

    // Record per-second samples
    const whole = Math.floor(state.elapsed);
    if (whole > state.lastSampleTime) {
      // compute wpm for this interval
      const deltaCorrect = countCorrectChars() - state.lastSampleCorrect;
      const deltaTime = whole - state.lastSampleTime;
      const intervalWpm = deltaTime > 0 ? Math.round((deltaCorrect / 5) / (deltaTime / 60)) : 0;
      // overall wpm at this moment
      const overallWpm = computeWPM();
      for (let t = state.lastSampleTime + 1; t <= whole; t++) {
        state.history.push({ time: t, wpm: overallWpm, interval: intervalWpm });
        state.wpmSamples.push(intervalWpm);
      }
      state.lastSampleCorrect = countCorrectChars();
      state.lastSampleTime = whole;
    }

    if (state.mode === 'time') {
      state.timeLeft = Math.max(0, state.amount - state.elapsed);
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        updateLiveStats();
        updateProgress();
        finishTest();
        return;
      }
    }

    updateLiveStats();
    updateProgress();
  }

  function finishTest() {
    if (state.finished) return;
    state.finished = true;
    stopTimer();
    state.endTime = performance.now();
    if (state.started) {
      state.elapsed = Math.max(0.1, (state.endTime - state.startTime) / 1000);
    } else {
      state.elapsed = 0.1;
    }
    if (state.mode === 'time') {
      // cap elapsed to the configured amount (or actual if they finished early somehow)
      state.elapsed = Math.min(state.elapsed, state.amount);
      state.timeLeft = 0;
    }

    // Final sample
    const overallWpm = computeWPM();
    if (state.history.length === 0 || state.history[state.history.length - 1].time < Math.ceil(state.elapsed)) {
      state.history.push({ time: Math.ceil(state.elapsed), wpm: overallWpm, interval: overallWpm });
      state.wpmSamples.push(overallWpm);
    }

    // Compute missed chars for words not reached (only count current word's untyped as missed in words/quote mode?)
    // Standard: missed = chars in words that were skipped entirely + untyped chars of current word if test ended early
    computeFinalStats();

    updateLiveStats();
    updateProgress();
    showResults();

    typingArea.classList.add('test-done');
    // remove caret
    const caret = wordsEl.querySelector('.caret, .caret-right');
    if (caret) caret.classList.remove('caret', 'caret-right');
  }

  function computeFinalStats() {
    // Recompute correct/incorrect/extra/missed from DOM/wordTyped
    let correct = 0;
    let incorrect = 0;
    let extra = 0;
    let missed = 0;

    for (let i = 0; i < state.words.length; i++) {
      const target = state.words[i];
      const typed = state.wordTyped[i] || '';
      const extras = state.wordExtras[i] || 0;

      if (i < state.currentWordIndex) {
        // fully attempted (user moved past this word)
        for (let c = 0; c < target.length; c++) {
          if (c < typed.length) {
            if (typed[c] === target[c]) correct++;
            else incorrect++;
          } else {
            missed++;
          }
        }
        extra += extras;
      } else if (i === state.currentWordIndex && state.finished) {
        // current word at finish: count what was typed, rest is missed ONLY in words/quote mode
        for (let c = 0; c < target.length; c++) {
          if (c < typed.length) {
            if (typed[c] === target[c]) correct++;
            else incorrect++;
          } else {
            // In time mode, untyped chars of the current word are not penalized as missed
            if (state.mode !== 'time') missed++;
          }
        }
        extra += extras;
      } else if (i === state.currentWordIndex && !state.finished) {
        // shouldn't happen during finalization but be safe
        for (let c = 0; c < target.length; c++) {
          if (c < typed.length) {
            if (typed[c] === target[c]) correct++;
            else incorrect++;
          }
        }
        extra += extras;
      } else {
        // word not reached
        if (state.mode !== 'time') {
          missed += target.length;
        }
        // in time mode, unreached words don't count as missed
      }
    }

    state.correctChars = correct;
    state.incorrectChars = incorrect;
    state.extraChars = extra;
    state.missedChars = missed;
  }

  function countCorrectChars() {
    // Count correct chars including spaces between correctly completed words
    let correct = 0;
    for (let i = 0; i < state.words.length; i++) {
      const target = state.words[i];
      const typed = state.wordTyped[i] || '';
      const limit = Math.min(target.length, typed.length);
      for (let c = 0; c < limit; c++) {
        if (typed[c] === target[c]) correct++;
      }
      // count a correct space after a word if the user moved past it
      if (i < state.currentWordIndex) {
        // space counts as a character in WPM calculation when the word was submitted
        // Standard monkeytype counts space as correct if the word was typed (even if imperfect)
        correct += 1;
      }
    }
    return correct;
  }

  function computeWPM() {
    const minutes = state.elapsed / 60;
    if (minutes <= 0) return 0;
    const correct = countCorrectChars();
    return Math.round((correct / 5) / minutes);
  }

  function computeRawWPM() {
    const minutes = state.elapsed / 60;
    if (minutes <= 0) return 0;
    // raw = all typed chars (including incorrect and extras and spaces) / 5 / minutes
    let total = 0;
    for (let i = 0; i < state.words.length; i++) {
      const typed = state.wordTyped[i] || '';
      total += typed.length;
      if (i < state.currentWordIndex) total += 1; // space
    }
    return Math.round((total / 5) / minutes);
  }

  function computeAccuracy() {
    // accuracy = correct / (correct + incorrect) * 100 (extras don't count in denominator in some models,
    // but monkeytype counts correct / (correct + incorrect + extra) for char accuracy; we'll use a friendly version)
    const correct = state.correctChars;
    const incorrect = state.incorrectChars;
    const extra = state.extraChars;
    const denom = correct + incorrect + extra;
    if (denom <= 0) return 100;
    return Math.round((correct / denom) * 100);
  }

  function computeConsistency() {
    if (state.wpmSamples.length < 2) return 100;
    const samples = state.wpmSamples.filter(v => Number.isFinite(v));
    if (samples.length < 2) return 100;
    const mean = samples.reduce((a, b) => a + b, 0) / samples.length;
    if (mean <= 0) return 0;
    const variance = samples.reduce((a, b) => a + (b - mean) * (b - mean), 0) / samples.length;
    const stddev = Math.sqrt(variance);
    const cv = stddev / mean; // coefficient of variation
    const consistency = Math.max(0, Math.min(100, Math.round(100 * (1 - cv))));
    return consistency;
  }

  // --------------------------------------------------
  // INPUT HANDLING
  // --------------------------------------------------
  function handleBeforeInput(e) {
    // Prevent default for some cases we handle manually? Not necessary;
    // we use the input event for character input, keydown for control keys.
  }

  function handleKeyDown(e) {
    // Tab+Enter restart
    if (e.key === 'Tab') {
      e.preventDefault();
      // Set a flag so Enter knows tab was pressed
      state._tabPressed = true;
      // clear after short window
      clearTimeout(state._tabTimer);
      state._tabTimer = setTimeout(() => { state._tabPressed = false; }, 800);
      return;
    }

    if (e.key === 'Enter') {
      if (state._tabPressed) {
        e.preventDefault();
        state._tabPressed = false;
        resetTest();
        focusInput();
        return;
      }
      // In quote/words mode, Enter does nothing (no newlines)
      e.preventDefault();
      return;
    }

    // Escape blurs
    if (e.key === 'Escape') {
      typingInput.blur();
      return;
    }

    // Block modifier combos that would mess things up (except shift)
    if (e.ctrlKey || e.metaKey || e.altKey) {
      // allow Ctrl+Backspace / Alt+Backspace for word deletion
      if ((e.key === 'Backspace') && (e.ctrlKey || e.altKey)) {
        e.preventDefault();
        if (!state.finished) {
          if (!state.started) startTest();
          deleteWord();
        }
        return;
      }
      return;
    }

    if (state.finished) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      if (!state.started) {
        // nothing to delete before start
      }
      deleteChar();
      return;
    }

    if (e.key === ' ') {
      e.preventDefault();
      if (!state.started) startTest();
      handleSpace();
      return;
    }

    // Regular printable character: let input event handle it, but make sure we start
    if (e.key.length === 1) {
      if (!state.started) startTest();
      // We'll handle in 'input' event for better mobile compatibility
    }
  }

  function handleInput(e) {
    if (state.finished) return;

    const value = typingInput.value;
    if (!value) return;

    // Process each character in the input (usually 1, but can be more on mobile/paste)
    for (let i = 0; i < value.length; i++) {
      const ch = value[i];
      if (ch === ' ') {
        handleSpace();
      } else {
        handleChar(ch);
      }
    }

    // Clear input
    typingInput.value = '';
  }

  function handleChar(ch) {
    if (state.finished) return;
    if (!state.started) startTest();

    const wordIndex = state.currentWordIndex;
    const word = state.words[wordIndex];
    if (word === undefined) return;

    const chars = state.charEls[wordIndex];
    const pos = state.currentCharIndex;

    // If we're past the end of the word, add an extra char (limit extras)
    if (pos >= word.length) {
      const maxExtras = 10;
      if (state.wordExtras[wordIndex] >= maxExtras) {
        // ignore further extras
        return;
      }
      const extraSpan = document.createElement('span');
      extraSpan.className = 'char extra incorrect';
      extraSpan.textContent = ch;
      state.wordEls[wordIndex].appendChild(extraSpan);
      chars.push(extraSpan);
      state.wordExtras[wordIndex]++;
      state.wordTyped[wordIndex] = (state.wordTyped[wordIndex] || '') + ch;
      state.currentCharIndex++;
      state.totalTyped++;
      setCaret(wordIndex, state.currentCharIndex);
      syncWordsOffset(false);
      updateLiveStats();
      updateProgress();
      return;
    }

    // Normal char within word
    const expected = word[pos];
    const span = chars[pos];
    if (ch === expected) {
      span.classList.add('correct');
      span.classList.remove('incorrect');
    } else {
      span.classList.add('incorrect');
      span.classList.remove('correct');
    }
    state.wordTyped[wordIndex] = (state.wordTyped[wordIndex] || '') + ch;
    state.currentCharIndex++;
    state.totalTyped++;

    setCaret(wordIndex, state.currentCharIndex);
    syncWordsOffset(false);
    updateLiveStats();
    updateProgress();

    // Check for completion in words/quote mode
    checkCompletion();
  }

  function handleSpace() {
    if (state.finished) return;
    if (!state.started) startTest();

    const wordIndex = state.currentWordIndex;
    const word = state.words[wordIndex];
    if (word === undefined) return;

    // If at the very beginning of a word, ignore space
    if (state.currentCharIndex === 0 && (state.wordTyped[wordIndex] || '').length === 0) {
      return;
    }

    // Mark word as correct/incorrect based on whether it matches
    const typed = state.wordTyped[wordIndex] || '';
    const isCorrect = typed === word;
    if (!isCorrect) {
      state.wordEls[wordIndex].classList.add('error-word');
    } else {
      state.wordEls[wordIndex].classList.remove('error-word');
    }

    // Move to next word
    state.currentWordIndex++;
    state.currentCharIndex = 0;

    // If we've run out of words
    if (state.currentWordIndex >= state.words.length) {
      if (state.mode === 'time') {
        // Add more words
        appendMoreWords(20);
      } else {
        // words/quote mode finished
        setCaret(Math.min(state.currentWordIndex - 1, state.words.length - 1), state.words[state.words.length - 1].length);
        updateLiveStats();
        updateProgress();
        finishTest();
        return;
      }
    }

    setCaret(state.currentWordIndex, 0);
    syncWordsOffset(false);
    updateLiveStats();
    updateProgress();
  }

  function deleteChar() {
    if (state.finished) return;
    const wordIndex = state.currentWordIndex;
    const word = state.words[wordIndex];
    if (word === undefined) return;

    const typed = state.wordTyped[wordIndex] || '';

    // If at start of current word
    if (state.currentCharIndex === 0) {
      // Move back to previous word only if previous word was typed incorrectly
      if (wordIndex > 0) {
        const prevIndex = wordIndex - 1;
        const prevWord = state.words[prevIndex];
        const prevTyped = state.wordTyped[prevIndex] || '';
        const prevWasCorrect = prevTyped === prevWord;
        if (prevWasCorrect) {
          // Don't allow going back to a correct word
          return;
        }
        // Move back
        state.currentWordIndex = prevIndex;
        state.currentCharIndex = prevTyped.length;
        // Remove error marker on previous word while editing
        state.wordEls[prevIndex].classList.remove('error-word');
        setCaret(state.currentWordIndex, state.currentCharIndex);
        syncWordsOffset(false);
        updateLiveStats();
        updateProgress();
      }
      return;
    }

    const chars = state.charEls[wordIndex];
    const pos = state.currentCharIndex - 1;

    // If deleting an extra char
    if (pos >= word.length) {
      // Remove the extra span
      const extraSpan = chars[pos];
      if (extraSpan) {
        extraSpan.remove();
        chars.pop();
      }
      state.wordExtras[wordIndex] = Math.max(0, state.wordExtras[wordIndex] - 1);
      state.wordTyped[wordIndex] = typed.slice(0, -1);
      state.currentCharIndex--;
      setCaret(wordIndex, state.currentCharIndex);
      syncWordsOffset(false);
      updateLiveStats();
      updateProgress();
      return;
    }

    // Normal char
    const span = chars[pos];
    span.classList.remove('correct', 'incorrect');
    state.wordTyped[wordIndex] = typed.slice(0, -1);
    state.currentCharIndex--;
    setCaret(wordIndex, state.currentCharIndex);
    syncWordsOffset(false);
    updateLiveStats();
    updateProgress();
  }

  function deleteWord() {
    if (state.finished) return;
    const wordIndex = state.currentWordIndex;
    const word = state.words[wordIndex];
    if (word === undefined) return;

    // If nothing typed in current word, try to jump back to previous incorrect word
    if (state.currentCharIndex === 0) {
      if (wordIndex > 0) {
        const prevIndex = wordIndex - 1;
        const prevWord = state.words[prevIndex];
        const prevTyped = state.wordTyped[prevIndex] || '';
        if (prevTyped === prevWord) {
          return; // previous was correct, don't go back
        }
        // move to previous word and clear it
        state.currentWordIndex = prevIndex;
        state.currentCharIndex = (state.wordTyped[prevIndex] || '').length;
        // now fall through to clear it
        deleteWord();
      }
      return;
    }

    // Clear all typed chars in current word
    const chars = state.charEls[wordIndex];
    // Remove extras
    while (state.wordExtras[wordIndex] > 0) {
      const last = chars[chars.length - 1];
      if (last) last.remove();
      chars.pop();
      state.wordExtras[wordIndex]--;
    }
    // Clear correct/incorrect classes
    for (let i = 0; i < word.length; i++) {
      chars[i].classList.remove('correct', 'incorrect');
    }
    state.wordTyped[wordIndex] = '';
    state.currentCharIndex = 0;
    setCaret(wordIndex, 0);
    syncWordsOffset(false);
    updateLiveStats();
    updateProgress();
  }

  function checkCompletion() {
    if (state.finished) return;
    if (state.mode === 'time') return; // time mode ends by timer

    // words/quote mode: finished when last word is fully typed correctly
    const lastIndex = state.words.length - 1;
    if (state.currentWordIndex === lastIndex) {
      const target = state.words[lastIndex];
      const typed = state.wordTyped[lastIndex] || '';
      if (typed === target) {
        // Done!
        // move caret to end
        setCaret(lastIndex, target.length);
        updateLiveStats();
        updateProgress();
        finishTest();
      }
    }
  }

  // --------------------------------------------------
  // LIVE STATS & PROGRESS
  // --------------------------------------------------
  function updateLiveStats() {
    // WPM
    let wpm = 0;
    if (state.started) {
      const elapsedMinutes = (state.elapsed > 0 ? state.elapsed : (performance.now() - state.startTime) / 1000) / 60;
      if (elapsedMinutes > 0) {
        wpm = Math.round((countCorrectChars() / 5) / elapsedMinutes);
      }
    }
    if (!Number.isFinite(wpm) || wpm < 0) wpm = 0;
    liveWpmEl.textContent = String(wpm);

    // Accuracy (live)
    let correct = 0;
    let incorrect = 0;
    let extra = 0;
    for (let i = 0; i < state.words.length; i++) {
      const target = state.words[i];
      const typed = state.wordTyped[i] || '';
      for (let c = 0; c < typed.length && c < target.length; c++) {
        if (typed[c] === target[c]) correct++;
        else incorrect++;
      }
      // typed beyond word length = extras (already counted as extras in wordExtras but also visible)
      if (typed.length > target.length) {
        extra += (typed.length - target.length);
      }
      // also count extras tracked separately
    }
    // Use wordExtras for extra count (more reliable)
    extra = 0;
    for (let i = 0; i < state.wordExtras.length; i++) extra += state.wordExtras[i];
    // Recompute correct/incorrect cleanly
    correct = 0; incorrect = 0;
    for (let i = 0; i < state.words.length; i++) {
      const target = state.words[i];
      const typed = state.wordTyped[i] || '';
      const limit = Math.min(typed.length, target.length);
      for (let c = 0; c < limit; c++) {
        if (typed[c] === target[c]) correct++;
        else incorrect++;
      }
    }
    const denom = correct + incorrect + extra;
    const acc = denom > 0 ? Math.round((correct / denom) * 100) : 100;
    liveAccEl.textContent = String(acc);

    // Timer
    if (state.mode === 'time') {
      const t = state.started ? Math.ceil(state.timeLeft) : state.amount;
      liveTimerEl.textContent = String(Math.max(0, t));
    } else if (state.mode === 'words') {
      // Show words remaining
      const remaining = Math.max(0, state.words.length - state.currentWordIndex);
      liveTimerEl.textContent = String(remaining);
    } else {
      // quote: show words remaining
      const remaining = Math.max(0, state.words.length - state.currentWordIndex);
      liveTimerEl.textContent = String(remaining);
    }
  }

  function updateProgress() {
    let pct = 0;
    if (state.mode === 'time') {
      const total = state.amount;
      const elapsed = state.started ? state.elapsed : 0;
      pct = total > 0 ? (elapsed / total) * 100 : 0;
    } else {
      // words or quote: progress by words completed
      const total = state.words.length || 1;
      // count current word partial progress
      let completed = state.currentWordIndex;
      const currentWord = state.words[state.currentWordIndex];
      if (currentWord && state.currentWordIndex < total) {
        const typed = (state.wordTyped[state.currentWordIndex] || '').length;
        completed += clamp(typed / currentWord.length, 0, 1);
      }
      pct = (completed / total) * 100;
    }
    pct = clamp(pct, 0, 100);
    progressBar.style.width = pct.toFixed(2) + '%';
  }

  function syncTimerLabel() {
    if (state.mode === 'time') {
      timerLabelEl.textContent = 'seconds';
    } else {
      timerLabelEl.textContent = 'words left';
    }
    // Also set the initial timer display
    if (state.mode === 'time') {
      liveTimerEl.textContent = String(state.amount);
    } else {
      liveTimerEl.textContent = String(state.words.length);
    }
  }

  // --------------------------------------------------
  // RESULTS
  // --------------------------------------------------
  function showResults() {
    computeFinalStats();

    const wpm = computeWPM();
    const raw = computeRawWPM();
    const acc = computeAccuracy();
    const consistency = computeConsistency();
    const time = Math.round(state.elapsed * 10) / 10;
    const timeStr = (Math.abs(time - Math.round(time)) < 0.05)
      ? String(Math.round(time)) + 's'
      : time.toFixed(1) + 's';

    resultWpmEl.textContent = String(wpm);
    resultRawEl.textContent = String(raw);
    resultAccEl.textContent = String(acc) + '%';
    resultCharsEl.textContent = `${state.correctChars}/${state.incorrectChars}/${state.extraChars}/${state.missedChars}`;
    resultConsistencyEl.textContent = String(consistency) + '%';
    resultTimeEl.textContent = timeStr;

    let modeLabel = state.mode;
    if (state.mode === 'time') modeLabel = `time ${state.amount}`;
    else if (state.mode === 'words') modeLabel = `words ${state.amount}`;
    else modeLabel = 'quote';
    resultModeEl.textContent = modeLabel;

    resultVerdictEl.textContent = getVerdict(wpm, acc);

    // Personal best (only update for standard time modes or any mode; we'll track overall best)
    if (wpm > state.bestWpm && acc >= 80) {
      state.bestWpm = wpm;
      saveBest();
      renderBest();
      resultVerdictEl.textContent = getVerdict(wpm, acc) + ' New personal best!';
    }

    resultsSection.classList.remove('hidden');

    // Draw chart after layout
    requestAnimationFrame(() => {
      drawChart();
      // scroll results into view gently if needed
      const rect = resultsSection.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.top > vh - 120) {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  // --------------------------------------------------
  // CHART (Canvas, no deps)
  // --------------------------------------------------
  function drawChart() {
    const canvas = chartCanvas;
    const container = canvas.parentElement;
    const dpr = window.devicePixelRatio || 1;
    const cssWidth = container.clientWidth - 24; // padding compensation
    const cssHeight = container.clientHeight - 24;
    const width = Math.max(300, Math.floor(cssWidth * dpr));
    const height = Math.max(140, Math.floor(cssHeight * dpr));

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = cssWidth;
    const h = cssHeight;

    // Colors based on theme
    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue('--accent').trim() || '#d8f26a';
    const inkDim = styles.getPropertyValue('--ink-dim').trim() || '#5e615f';
    const border = styles.getPropertyValue('--border').trim() || 'rgba(255,255,255,0.07)';
    const isLight = state.theme === 'light';

    ctx.clearRect(0, 0, w, h);

    const data = state.history.map(p => ({ x: p.time, y: p.wpm }));
    if (data.length === 0) {
      ctx.restore();
      return;
    }
    // Ensure we have a point at 0
    if (data[0].x > 1) {
      data.unshift({ x: 0, y: 0 });
    }

    const padding = { top: 15, right: 20, bottom: 28, left: 38 };
    const plotW = w - padding.left - padding.right;
    const plotH = h - padding.top - padding.bottom;

    const maxX = Math.max(data[data.length - 1].x, 1);
    let maxY = Math.max(...data.map(d => d.y), 10);
    // Nice max
    maxY = Math.ceil(maxY / 10) * 10;
    if (maxY < 10) maxY = 10;

    const xScale = (x) => padding.left + (x / maxX) * plotW;
    const yScale = (y) => padding.top + plotH - (y / maxY) * plotH;

    // Grid lines
    ctx.strokeStyle = border;
    ctx.lineWidth = 1;
    ctx.fillStyle = inkDim;
    ctx.font = '11px "DM Sans", sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    const yTicks = 4;
    for (let i = 0; i <= yTicks; i++) {
      const val = Math.round((maxY / yTicks) * i);
      const y = yScale(val);
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(w - padding.right, y);
      ctx.stroke();
      ctx.fillStyle = inkDim;
      ctx.fillText(String(val), padding.left - 8, y);
    }

    // X labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const xTickCount = Math.min(8, Math.max(2, Math.floor(maxX / 5)));
    const xStep = Math.max(1, Math.ceil(maxX / xTickCount));
    for (let t = 0; t <= maxX; t += xStep) {
      const x = xScale(t);
      ctx.fillStyle = inkDim;
      ctx.fillText(String(t) + 's', x, padding.top + plotH + 8);
    }

    // Area fill
    const gradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + plotH);
    if (isLight) {
      gradient.addColorStop(0, 'rgba(143, 170, 31, 0.25)');
      gradient.addColorStop(1, 'rgba(143, 170, 31, 0.0)');
    } else {
      gradient.addColorStop(0, 'rgba(216, 242, 106, 0.22)');
      gradient.addColorStop(1, 'rgba(216, 242, 106, 0.0)');
    }

    ctx.beginPath();
    ctx.moveTo(xScale(data[0].x), yScale(data[0].y));
    for (let i = 1; i < data.length; i++) {
      // smooth curve
      const prev = data[i - 1];
      const curr = data[i];
      const cx = (xScale(prev.x) + xScale(curr.x)) / 2;
      ctx.quadraticCurveTo(xScale(prev.x), yScale(prev.y), cx, (yScale(prev.y) + yScale(curr.y)) / 2);
    }
    // last point
    const last = data[data.length - 1];
    ctx.lineTo(xScale(last.x), yScale(last.y));
    // close area
    ctx.lineTo(xScale(last.x), yScale(0));
    ctx.lineTo(xScale(data[0].x), yScale(0));
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.moveTo(xScale(data[0].x), yScale(data[0].y));
    for (let i = 1; i < data.length; i++) {
      const prev = data[i - 1];
      const curr = data[i];
      const cx = (xScale(prev.x) + xScale(curr.x)) / 2;
      ctx.quadraticCurveTo(xScale(prev.x), yScale(prev.y), cx, (yScale(prev.y) + yScale(curr.y)) / 2);
    }
    ctx.lineTo(xScale(last.x), yScale(last.y));
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    // Points
    for (let i = 0; i < data.length; i++) {
      const x = xScale(data[i].x);
      const y = yScale(data[i].y);
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
    }

    ctx.restore();
  }

  // Redraw chart on resize
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!resultsSection.classList.contains('hidden')) {
        drawChart();
      }
    }, 100);
  });

  // --------------------------------------------------
  // CONTROLS WIRING
  // --------------------------------------------------
  function setActiveSegment(groupEl, attr, value) {
    const buttons = groupEl.querySelectorAll('.seg-btn');
    buttons.forEach(btn => {
      const isActive = String(btn.dataset[attr]) === String(value);
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
    });
  }

  function buildAmountOptions() {
    amountGroup.innerHTML = '';
    let options = [];
    if (state.mode === 'time') {
      options = [15, 30, 60, 120];
      amountLabel.textContent = 'seconds';
    } else if (state.mode === 'words') {
      options = [10, 25, 50, 100];
      amountLabel.textContent = 'words';
    } else {
      // quote mode: no amount options
      amountLabel.textContent = 'length';
      const span = document.createElement('span');
      span.style.fontSize = '13px';
      span.style.color = 'var(--ink-dim)';
      span.style.padding = '10px 4px';
      span.style.display = 'inline-block';
      span.textContent = 'random quote';
      amountGroup.appendChild(span);
      return;
    }

    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'seg-btn' + (opt === state.amount ? ' active' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', opt === state.amount ? 'true' : 'false');
      btn.dataset.amount = String(opt);
      btn.textContent = String(opt);
      btn.addEventListener('click', () => {
        if (state.amount === opt) return;
        state.amount = opt;
        setActiveSegment(amountGroup, 'amount', opt);
        saveSettings();
        resetTest();
        focusInput();
      });
      amountGroup.appendChild(btn);
    });
  }

  function handleModeChange(newMode) {
    if (state.mode === newMode) return;
    state.mode = newMode;
    normalizeAmount();
    setActiveSegment(modeGroup, 'mode', newMode);
    buildAmountOptions();
    saveSettings();
    resetTest();
    focusInput();
  }

  function wireControls() {
    // Mode buttons
    modeGroup.querySelectorAll('.seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mode;
        if (mode) handleModeChange(mode);
      });
    });

    // Punctuation toggle
    punctuationToggle.addEventListener('click', () => {
      state.punctuation = !state.punctuation;
      punctuationToggle.classList.toggle('active', state.punctuation);
      punctuationToggle.setAttribute('aria-pressed', state.punctuation ? 'true' : 'false');
      saveSettings();
      resetTest();
      focusInput();
    });

    // Numbers toggle
    numbersToggle.addEventListener('click', () => {
      state.numbers = !state.numbers;
      numbersToggle.classList.toggle('active', state.numbers);
      numbersToggle.setAttribute('aria-pressed', state.numbers ? 'true' : 'false');
      saveSettings();
      resetTest();
      focusInput();
    });

    // Restart
    restartBtn.addEventListener('click', () => {
      resetTest();
      focusInput();
    });

    nextTestBtn.addEventListener('click', () => {
      resetTest();
      focusInput();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Theme
    themeToggle.addEventListener('click', toggleTheme);

    // Focus handling
    typingInput.addEventListener('focus', () => {
      typingArea.classList.add('focused');
    });
    typingInput.addEventListener('blur', () => {
      typingArea.classList.remove('focused');
    });

    // Click on typing area focuses input
    typingArea.addEventListener('click', (e) => {
      // Don't steal focus from buttons inside
      if (e.target.closest('button')) return;
      focusInput();
    });
    focusOverlay.addEventListener('click', () => {
      focusInput();
    });

    // Input events
    typingInput.addEventListener('keydown', handleKeyDown);
    typingInput.addEventListener('input', handleInput);

    // Prevent paste (it would break the test)
    typingInput.addEventListener('paste', (e) => {
      e.preventDefault();
    });

    // When user clicks anywhere on the page but not on a control, focus the input
    document.addEventListener('keydown', (e) => {
      // If the user is typing a regular key and the input isn't focused, focus it
      if (state.finished) return;
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.length === 1 || e.key === 'Backspace') {
        focusInput();
      }
    });

    // Global Tab+Enter restart even when input not focused
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        // let the input handler manage it when focused; otherwise set flag here
        if (document.activeElement !== typingInput) {
          e.preventDefault();
          state._tabPressed = true;
          clearTimeout(state._tabTimer);
          state._tabTimer = setTimeout(() => { state._tabPressed = false; }, 800);
          // Keep focus on body so Enter is caught
          typingInput.focus({ preventScroll: true });
        }
      } else if (e.key === 'Enter' && state._tabPressed && document.activeElement !== typingInput) {
        e.preventDefault();
        state._tabPressed = false;
        resetTest();
        focusInput();
      }
    });
  }

  function focusInput() {
    // Place cursor at end
    typingInput.focus({ preventScroll: true });
  }

  function syncControlsFromState() {
    setActiveSegment(modeGroup, 'mode', state.mode);
    buildAmountOptions();
    punctuationToggle.classList.toggle('active', state.punctuation);
    punctuationToggle.setAttribute('aria-pressed', state.punctuation ? 'true' : 'false');
    numbersToggle.classList.toggle('active', state.numbers);
    numbersToggle.setAttribute('aria-pressed', state.numbers ? 'true' : 'false');
  }

  // --------------------------------------------------
  // INIT
  // --------------------------------------------------
  function init() {
    loadSettings();
    syncControlsFromState();
    resetTest();
    wireControls();

    // Focus input on load after a tick
    setTimeout(() => {
      focusInput();
    }, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
