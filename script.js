(() => {
  'use strict';

  /* =========================================================
     DATA
     ========================================================= */
  const THEMES = {
    ledger: { name: 'Ledger', swatch: '#FBF9F4', head: 'Gelasio', body: 'Carlito', pptx: { bg: 'FBF9F4', text: '20201D', muted: '6B685F', rule: 'D8D3C6', accent: 'B4421F', side: '7E8F7B', head: 'Georgia', body: 'Calibri', headBold: false } },
    chalk: { name: 'Chalk', swatch: '#D6A92C', head: 'Arimo', body: 'Carlito', pptx: { bg: 'FFFDF6', text: '141414', muted: '544F44', rule: 'D9CFB4', accent: '9E3D1C', side: 'D6A92C', head: 'Arial', body: 'Calibri', headBold: true } },
    field: { name: 'Field', swatch: '#7C8A62', head: 'Gelasio', body: 'Carlito', pptx: { bg: 'F4EDDF', text: '2E2B22', muted: '6F6655', rule: 'D6CAB5', accent: '9C5B33', side: '7C8A62', head: 'Georgia', body: 'Calibri', headBold: false } },
    signal: { name: 'Signal', swatch: '#B4421F', head: 'Arimo', body: 'Carlito', pptx: { bg: 'B4421F', text: 'FFF8EF', muted: 'F2D4C4', rule: 'D9A18B', accent: 'F2C14E', side: '1B1B1D', head: 'Arial', body: 'Calibri', headBold: true } },
    quarto: { name: 'Quarto', swatch: '#2F5D62', head: 'Gelasio', body: 'Tinos', pptx: { bg: 'F2EFE5', text: '1F2933', muted: '58616B', rule: 'CDC7B8', accent: '2F5D62', side: 'D7D1C0', head: 'Georgia', body: 'Times New Roman', headBold: false } },
    night: { name: 'Night', swatch: '#16181A', head: 'Gelasio', body: 'Carlito', pptx: { bg: '16181A', text: 'F2EFE8', muted: 'B5B0A6', rule: '353A3C', accent: 'F08A66', side: '2C3A36', head: 'Georgia', body: 'Calibri', headBold: false } }
  };
  const THEME_ORDER = ['ledger', 'chalk', 'field', 'signal', 'quarto', 'night'];
  const LAYOUTS = [
    { id: 'image-right', label: 'Image right' },
    { id: 'image-left', label: 'Image left' },
    { id: 'two-column', label: 'Two columns' },
    { id: 'text-only', label: 'Text only' }
  ];
  const IMG = {
    climate: { src: 'assets/images/climate-forest.jpg', alt: 'Sunlight entering a misty old forest' },
    pitch: { src: 'assets/images/pitch-solar.jpg', alt: 'Rows of solar panels across a green field at sunrise' },
    workshop: { src: 'assets/images/workshop-compost.jpg', alt: 'Hands holding compost above a garden bed with seedlings' }
  };
  const PROMPTS = {
    climate: 'Climate change, Grade 10',
    pitch: 'A seed pitch for a solar startup',
    workshop: 'Composting workshop for our barangay'
  };

  const PRESETS = {
    climate: {
      displayTitle: 'Climate change, Grade 10',
      theme: 'ledger',
      slides: [
        {
          layout: 'image-right', kicker: 'Climate change · Grade 10', title: 'Our changing climate',
          bullets: ['The last decade was the warmest on record', 'Carbon dioxide is at its highest in 800,000 years', 'Every country feels the effects, but not equally'],
          short: ['The last decade was the warmest', 'Carbon dioxide is at a record high', 'Every country feels the effects'],
          notes: 'Open with a local example: a hotter summer, a stronger storm or a changed harvest. Ask students what they have noticed.', image: 'climate'
        },
        {
          layout: 'two-column', kicker: 'Today’s plan', title: 'What we will cover',
          bullets: ['How the climate system works', 'Why the planet is warming', 'The evidence we can measure', 'What it means for our community', 'Three things we can do'],
          short: ['How the climate works', 'Why it is warming', 'The evidence we can measure', 'What it means for us', 'Three things we can do'],
          notes: 'Keep this slide short. Point out that the last section is about action, not only problems.'
        },
        {
          layout: 'image-right', kicker: 'The greenhouse effect', title: 'Why the planet is warming',
          bullets: ['Burning coal, oil and gas adds carbon dioxide', 'Greenhouse gases trap heat near the surface', 'Cutting forests removes a natural carbon store'],
          short: ['Coal, oil and gas add carbon dioxide', 'Greenhouse gases trap heat', 'Forests store less carbon'],
          notes: 'Start by asking students what changes they have noticed in their own town or city.', image: 'climate'
        },
        {
          layout: 'image-left', kicker: 'Evidence', title: 'Evidence we can measure',
          bullets: ['Ice sheets are losing mass each year', 'Sea levels have risen about 20 cm since 1900', 'The ocean has absorbed most of the extra heat', 'Species are moving toward cooler places'],
          short: ['Ice sheets are losing mass', 'Seas have risen about 20 cm', 'The ocean absorbs most extra heat', 'Species move toward cooler places'],
          notes: 'Ask students which piece of evidence they find most convincing, and why.', image: 'climate'
        },
        {
          layout: 'text-only', kicker: 'Takeaway', title: 'What it means here',
          bullets: ['Hotter days and heavier rain will reshape our towns', 'Cleaner energy also means cleaner air', 'Small habits help, but big choices matter more', 'Start with one change you can measure'],
          short: ['Hotter days and heavier rain', 'Cleaner energy means cleaner air', 'Big choices matter more', 'Start with one change you can measure'],
          notes: 'Close with one action the class can take this month. Invite a short commitment from each group.'
        }
      ]
    },
    pitch: {
      displayTitle: 'Liwanag Solar · Seed round',
      theme: 'signal',
      slides: [
        {
          layout: 'image-right', kicker: 'Seed round · 2027', title: 'Power that stays local',
          bullets: ['Community-owned solar for rural homes', 'Twelve sites are under letters of intent', 'Built for places the grid reaches last'],
          short: ['Community-owned solar for rural homes', 'Twelve sites have letters of intent', 'Built where the grid stops'],
          notes: 'Open with the picture: a clinic that stays open after dark. Keep this slide to 30 seconds.', image: 'pitch'
        },
        {
          layout: 'two-column', kicker: 'The opportunity', title: 'The grid stops short',
          bullets: ['Rural homes still face frequent outages', 'Small shops burn diesel to stay open', 'Solar costs have fallen sharply in ten years', 'Demand is growing faster than the grid'],
          short: ['Rural homes face frequent outages', 'Small shops burn diesel to stay open', 'Solar costs have fallen sharply', 'Demand is growing faster than supply'],
          notes: 'Pause after the second point. Diesel is the hidden cost in every village store.'
        },
        {
          layout: 'image-left', kicker: 'The product', title: 'A solar package built for a barangay',
          bullets: ['A shared 60 kW array with smart meters', 'Each household pays a weekly mobile top-up', 'Local technicians handle every repair', 'Batteries keep clinics and stores running'],
          short: ['A shared 60 kW array with smart meters', 'Households pay by weekly mobile top-up', 'Local technicians handle repairs', 'Batteries keep clinics and stores running'],
          notes: 'Explain the weekly top-up in plain terms. It matches how households already pay for load.', image: 'pitch'
        },
        {
          layout: 'two-column', kicker: 'The business', title: 'How the numbers work',
          bullets: ['Each site is financed by weekly payments', 'Service fees cover maintenance over time', 'Ten paid pilots come next', 'Series A follows proven uptime'],
          short: ['Each site is financed by weekly payments', 'Service fees cover maintenance over time', 'Ten paid pilots come next', 'Series A follows proven uptime'],
          notes: 'Do not rush this slide. Say what must be true for the unit economics to work.'
        },
        {
          layout: 'text-only', kicker: 'The ask', title: 'Let’s fund the first ten sites',
          bullets: ['₱18M seed round for ten community sites', 'Hire four field engineers and one operations lead', 'Target: 99% uptime across every site', 'Decision needed by 30 April'],
          short: ['₱18M seed round for ten sites', 'Hire four field engineers', 'Target 99% uptime at every site', 'Decision needed by 30 April'],
          notes: 'End on the decision you need, not on a thank-you slide. Leave ten minutes for questions.'
        }
      ]
    },
    workshop: {
      displayTitle: 'Composting workshop · Barangay Mabuhay',
      theme: 'field',
      slides: [
        {
          layout: 'image-right', kicker: 'Barangay workshop', title: 'What good soil can do',
          bullets: ['Food scraps and garden waste become black gold', 'Healthy soil holds water through dry months', 'One household can divert 2 kg of waste a week'],
          short: ['Food scraps become black gold', 'Healthy soil holds water in dry months', 'One home can divert 2 kg a week'],
          notes: 'Hold up a handful of finished compost before you begin. Let people smell it.', image: 'workshop'
        },
        {
          layout: 'two-column', kicker: 'The case', title: 'Why compost at home?',
          bullets: ['Less waste goes to the dump', 'Lower bills for fertilizer', 'Better vegetables from your own plot', 'Cleaner streets and fewer pests'],
          short: ['Less waste goes to the dump', 'Lower fertilizer bills', 'Better vegetables from your plot', 'Cleaner streets, fewer pests'],
          notes: 'Ask the group who already composts. Invite one person to share what works.'
        },
        {
          layout: 'two-column', kicker: 'The recipe', title: 'Greens, browns, water, air',
          bullets: ['Greens: fruit peels, leaves, coffee grounds', 'Browns: dry leaves, shredded paper, sawdust', 'Water: damp as a wrung-out sponge', 'Air: turn the pile every week'],
          short: ['Greens: peels, leaves, coffee', 'Browns: dry leaves and paper', 'Damp as a wrung-out sponge', 'Turn the pile every week'],
          notes: 'Repeat the four ingredients together as a chant. It helps people remember the ratio.'
        },
        {
          layout: 'image-left', kicker: 'Troubleshooting', title: 'Avoid these common mistakes',
          bullets: ['No meat, oil or dairy in a home bin', 'Bury food scraps in the center', 'Add browns when the pile smells', 'Keep it in the shade during hot weeks'],
          short: ['No meat, oil or dairy', 'Bury scraps in the center', 'Add browns if it smells', 'Keep it shaded in hot weeks'],
          notes: 'Show what a healthy pile looks like: warm in the middle, earthy smell, no flies.', image: 'workshop'
        },
        {
          layout: 'text-only', kicker: 'Your next step', title: 'Start your bin this week',
          bullets: ['Pick a shaded spot near the kitchen', 'Collect greens and browns for seven days', 'Build layers like a lasagna', 'Meet your block captain on Saturday'],
          short: ['Pick a shaded spot near the kitchen', 'Collect greens and browns for a week', 'Build layers like a lasagna', 'Meet your block captain on Saturday'],
          notes: 'Point to the sign-up sheet at the back. Confirm the Saturday follow-up time.'
        }
      ]
    }
  };

  /* =========================================================
     DOM
     ========================================================= */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const html = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = reduceMotion ? 'auto' : 'smooth';

  const promptForm = $('#prompt-form');
  const promptInput = $('#prompt-input');
  const promptHelp = $('#prompt-help');
  const promptHelpDefault = promptHelp.textContent;
  const demoShell = $('#make');
  const slideStrip = $('#slide-strip');
  const slideFrame = $('#slide-frame');
  const layoutGrid = $('#layout-grid');
  const notesInput = $('#notes-input');
  const askForm = $('#ask-form');
  const askInput = $('#ask-input');
  const askStatus = $('#ask-status');
  const askStatusDefault = askStatus.textContent;
  const undoBtn = $('#undo-btn');
  const themeBtn = $('#theme-btn');
  const presentBtn = $('#present-btn');
  const exportBtn = $('#export-btn');
  const resetBtn = $('#reset-demo');
  const saveState = $('#save-state');
  const demoTitle = $('#demo-title');
  const slidePosition = $('#slide-position');

  const outlineDialog = $('#outline-dialog');
  const outlineStage = $('#outline-stage');
  const generationStage = $('#generation-stage');
  const outlineForm = $('#outline-form');
  const outlineList = $('#outline-list');
  const outlineLede = $('#outline-lede');
  const outlineLedeDefault = outlineLede.textContent;
  const outlineEyebrow = $('#outline-eyebrow');
  const outlineBack = $('#outline-back');
  const generationList = $('#generation-list');
  const generationStep = $('#generation-step');
  const generationTitle = $('#generation-title');
  const progressTrack = $('#progress-track');
  const progressBar = $('#progress-bar');
  const cancelGenerationBtn = $('#cancel-generation');

  const exportDialog = $('#export-dialog');
  const exportStatus = $('#export-status');
  const downloadPptxBtn = $('#download-pptx');
  const downloadPdfBtn = $('#download-pdf');

  const presentDialog = $('#present-dialog');
  const presentSlide = $('#present-slide');
  const presentCount = $('#present-count');
  const presentPrev = $('#present-prev');
  const presentNext = $('#present-next');
  const presentExit = $('#present-exit');

  const toastEl = $('#toast');
  const printRoot = $('#print-root');

  /* =========================================================
     STATE
     ========================================================= */
  let deck = null;
  let undoStack = [];
  let pendingDeck = null;
  let outlineReturnFocus = null;
  let isGenerating = false;
  let generationTimers = [];
  let generationToken = 0;
  let presentIndex = 0;
  let notesBaseline = null;
  let notesDirty = false;
  let toastTimer = null;

  /* =========================================================
     HELPERS
     ========================================================= */
  const esc = (value = '') => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const clone = value => JSON.parse(JSON.stringify(value));
  const titleSize = text => (text.length > 64 ? 'lg' : text.length > 42 ? 'md' : 'sm');
  const currentSlide = () => deck.slides[deck.current];
  const timeLabel = () => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  };
  const motion = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showToast(message) {
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 3200);
  }
  function markSaved(label) {
    saveState.textContent = `Saved ${label || timeLabel()}`;
  }
  function snapshot() {
    return clone({ title: deck.title, theme: deck.theme, slides: deck.slides });
  }
  function pushHistory(customSnapshot) {
    undoStack.push(customSnapshot || snapshot());
    if (undoStack.length > 30) undoStack.shift();
    undoBtn.disabled = false;
  }
  function setAskStatus(message, warn = false) {
    askStatus.textContent = message;
    askStatus.classList.toggle('is-warn', warn);
  }

  /* =========================================================
     DECK CREATION
     ========================================================= */
  function lowerFirst(text) {
    return text ? text.charAt(0).toLowerCase() + text.slice(1) : text;
  }
  function cleanTopic(text) {
    const trimmed = text.trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
    return trimmed.length > 58 ? trimmed.slice(0, 57).trim() + '…' : trimmed;
  }
  function inlineTopic(text) {
    if (!text) return text;
    const normalWord = text.charAt(0) === text.charAt(0).toUpperCase() && /[a-z]/.test(text.charAt(1) || '');
    return normalWord ? lowerFirst(text) : text;
  }
  function detectPreset(text) {
    const value = text.toLowerCase();
    if (/climate|global warming|grade 10|greenhouse/.test(value)) return 'climate';
    if (/solar|seed|startup|pitch|investor/.test(value)) return 'pitch';
    if (/compost|barangay|workshop|garden waste/.test(value)) return 'workshop';
    return null;
  }
  function genericSlides(topic) {
    return [
      {
        layout: 'image-right', kicker: 'Working draft', title: `Why ${inlineTopic(topic)} matters`,
        bullets: ['What it is, in plain words', 'Who it affects, and how', 'What good progress looks like'],
        notes: 'Open with one sentence on why this topic matters to this audience today.', image: 'climate'
      },
      {
        layout: 'two-column', kicker: 'The route', title: 'What we will cover',
        bullets: ['The context in three points', 'The evidence that counts', 'What people can do next', 'One question to hold onto'],
        notes: 'Walk through the route in under 30 seconds, then move to the first idea.'
      },
      {
        layout: 'image-left', kicker: 'The core', title: 'Three things to know',
        bullets: [`The main fact about ${inlineTopic(topic)}`, 'The common mistake to avoid', 'The part that is changing fastest'],
        notes: 'Give one concrete example for each point. Pause after the second one for questions.', image: 'climate'
      },
      {
        layout: 'two-column', kicker: 'The path forward', title: 'What happens next',
        bullets: ['What changes in the next year', 'Who needs to act first', 'How we will measure progress', 'Where to learn more'],
        notes: 'Make each next step specific enough that someone can own it.'
      },
      {
        layout: 'text-only', kicker: 'Remember these', title: 'Key takeaways',
        bullets: ['Start with the main idea', `Give one clear example about ${inlineTopic(topic)}`, 'End with a single next step'],
        notes: 'Repeat the three takeaways slowly. Then invite one question from the audience.'
      }
    ];
  }
  function createDeck(promptText, presetKey) {
    const key = presetKey || detectPreset(promptText);
    const source = key ? PRESETS[key] : null;
    if (source) {
      const built = clone(source);
      built.key = key;
      built.prompt = promptText;
      built.title = source.displayTitle;
      built.current = 0;
      built.slides.forEach(slide => { if (slide.image) slide.imageData = IMG[slide.image]; });
      return built;
    }
    const topic = cleanTopic(promptText) || 'your idea';
    const built = {
      key: 'custom', prompt: promptText, title: topic, theme: 'ledger', current: 0,
      slides: genericSlides(topic)
    };
    built.slides.forEach(slide => { if (slide.image) slide.imageData = IMG[slide.image]; });
    return built;
  }

  /* =========================================================
     SLIDE MARKUP
     ========================================================= */
  function renderPoints(items) {
    return `<ul class="slide-points">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
  }
  function slideMarkup(slide, index, currentDeck, options = {}) {
    const theme = THEMES[currentDeck.theme] || THEMES.ledger;
    const hasImage = Boolean(slide.imageData && slide.imageData.src);
    const layout = hasImage && /^image-/.test(slide.layout) ? slide.layout : (slide.layout === 'image-left' || slide.layout === 'two-column' ? 'two-column' : 'text-only');
    const isLast = index === currentDeck.slides.length - 1;
    const size = titleSize(slide.title || '');
    const brand = isLast ? '<p class="slide-brandmark">Made with Lectern</p>' : '';
    let copy = '';
    let media = '';
    if (/^image-/.test(layout)) {
      copy = `<div class="slide-copy"><p class="slide-kicker">${esc(slide.kicker || '')}</p><h2 class="slide-title">${esc(slide.title)}</h2>${renderPoints(slide.bullets)}${brand}</div>`;
      media = `<figure class="slide-media"><img src="${esc(slide.imageData.src)}" alt="${esc(slide.imageData.alt || '')}" draggable="false"><figcaption>Demo image · generated for Lectern</figcaption></figure>`;
    } else if (layout === 'two-column') {
      const mid = Math.ceil(slide.bullets.length / 2);
      copy = `<div class="slide-copy"><p class="slide-kicker">${esc(slide.kicker || '')}</p><h2 class="slide-title">${esc(slide.title)}</h2><div class="slide-columns">${renderPoints(slide.bullets.slice(0, mid))}${renderPoints(slide.bullets.slice(mid))}</div>${brand}</div>`;
    } else {
      copy = `<div class="slide-copy"><p class="slide-kicker">${esc(slide.kicker || '')}</p><h2 class="slide-title">${esc(slide.title)}</h2>${renderPoints(slide.bullets)}${brand}</div>`;
    }
    return `<article class="slide theme-${esc(currentDeck.theme)} layout-${esc(layout)}" data-title-size="${size}"${options.main ? ' id="demo-slide"' : ''}>${copy}${media}</article>`;
  }

  /* =========================================================
     EDITOR RENDERING
     ========================================================= */
  function layoutIcon(id) {
    const line = '#BAB5AA', dark = '#4A4843', side = '#C8D0C2', base = '<rect x=".5" y=".5" width="47" height="25" rx="1.6" fill="#FBFAF7" stroke="#D6D2C8"/>';
    const lines = (x, ys, widths = [15, 13, 14]) => ys.map((y, i) => `<rect x="${x}" y="${y}" width="${widths[i] || widths[0]}" height="1.5" fill="${line}"/>`).join('');
    let inner = '';
    if (id === 'image-right') inner = `${base}<rect x="27" y=".5" width="20.5" height="25" fill="${side}"/><rect x="5" y="7" width="17" height="3.2" rx=".6" fill="${dark}"/>${lines(5, [13, 16.5, 20])}`;
    if (id === 'image-left') inner = `${base}<rect x=".5" y=".5" width="20.5" height="25" fill="${side}"/><rect x="26" y="7" width="16" height="3.2" rx=".6" fill="${dark}"/>${lines(26, [13, 16.5, 20], [14, 12, 13])}`;
    if (id === 'two-column') inner = `${base}<rect x="5" y="6.5" width="19" height="3.2" rx=".6" fill="${dark}"/>${lines(5, [13, 16.5, 20])}${lines(26, [13, 16.5, 20], [14, 12, 13])}<path d="M24 11v12" stroke="#E1DDD4" stroke-width="1"/>`;
    if (id === 'text-only') inner = `${base}<rect x="8" y="6.5" width="26" height="3.2" rx=".6" fill="${dark}"/><rect x="8" y="13" width="32" height="1.5" fill="${line}"/><rect x="8" y="16.5" width="27" height="1.5" fill="${line}"/><rect x="8" y="20" width="30" height="1.5" fill="${line}"/>`;
    return `<svg viewBox="0 0 48 26" aria-hidden="true">${inner}</svg>`;
  }
  function renderStrip() {
    slideStrip.innerHTML = deck.slides.map((slide, index) => `
      <button class="thumb${index === deck.current ? ' is-active' : ''}" type="button" data-index="${index}" aria-label="Slide ${index + 1} of ${deck.slides.length}: ${esc(slide.title)}"${index === deck.current ? ' aria-current="true"' : ''}>
        <span class="thumb-num">${index + 1}</span>
        <span class="thumb-canvas">${slideMarkup(slide, index, deck)}</span>
      </button>`).join('');
  }
  function renderMainSlide() {
    slideFrame.innerHTML = slideMarkup(currentSlide(), deck.current, deck, { main: true });
  }
  function autoSizeNotes() {
    notesInput.style.height = 'auto';
    const next = Math.min(168, Math.max(74, notesInput.scrollHeight + 2));
    notesInput.style.height = `${next}px`;
  }
  function renderInspector() {
    layoutGrid.innerHTML = LAYOUTS.map(layout => {
      const active = currentSlide().layout === layout.id;
      return `<button class="layout-btn" type="button" data-layout="${layout.id}" aria-pressed="${active}">${layoutIcon(layout.id)}<span>${layout.label}</span></button>`;
    }).join('');
    slidePosition.textContent = `${deck.current + 1} / ${deck.slides.length}`;
    if (document.activeElement !== notesInput) notesInput.value = currentSlide().notes || '';
    autoSizeNotes();
    const theme = THEMES[deck.theme];
    demoTitle.textContent = deck.title;
    $('#theme-btn-label').textContent = theme.name;
    $('#theme-dot').style.background = theme.swatch;
    themeBtn.setAttribute('aria-label', `Change theme. Current theme: ${theme.name}`);
    undoBtn.disabled = undoStack.length === 0;
    $$('.theme-card').forEach(card => {
      const isCurrent = card.dataset.theme === deck.theme;
      card.classList.toggle('is-current', isCurrent);
      const themeName = THEMES[card.dataset.theme].name;
      card.setAttribute('aria-label', isCurrent ? `Current theme: ${themeName}` : `Use the ${themeName} theme in the demo`);
      const label = $('.use-label', card);
      if (label) label.textContent = isCurrent ? 'In use' : 'Use theme';
    });
  }
  function renderAll() {
    if (deck.current >= deck.slides.length) deck.current = 0;
    if (deck.current < 0) deck.current = deck.slides.length - 1;
    renderStrip();
    renderMainSlide();
    renderInspector();
    if (presentDialog.open) updatePresent();
  }

  /* =========================================================
     EDITOR ACTIONS
     ========================================================= */
  function goToSlide(index, options = {}) {
    deck.current = ((index % deck.slides.length) + deck.slides.length) % deck.slides.length;
    notesDirty = false;
    renderStrip();
    renderMainSlide();
    slidePosition.textContent = `${deck.current + 1} / ${deck.slides.length}`;
    notesInput.value = currentSlide().notes || '';
    autoSizeNotes();
    setAskStatus(askStatusDefault, false);
    if (presentDialog.open) updatePresent();
    if (options.focusStrip) {
      const activeThumb = $('.thumb.is-active', slideStrip);
      if (activeThumb) activeThumb.focus({ preventScroll: true });
    }
    if (options.reveal) {
      const activeThumb = $('.thumb.is-active', slideStrip);
      if (!activeThumb) return;
      if (slideStrip.scrollWidth > slideStrip.clientWidth + 4) {
        slideStrip.scrollTo({ left: Math.max(0, activeThumb.offsetLeft - 12), behavior: scrollBehavior });
      } else if (slideStrip.scrollHeight > slideStrip.clientHeight + 4) {
        slideStrip.scrollTo({ top: Math.max(0, activeThumb.offsetTop - 12), behavior: scrollBehavior });
      }
    }
  }
  function undo() {
    if (!undoStack.length) return;
    const previous = undoStack.pop();
    const current = deck.current;
    deck.title = previous.title;
    deck.theme = previous.theme;
    deck.slides = previous.slides;
    deck.current = Math.min(current, deck.slides.length - 1);
    undoBtn.disabled = undoStack.length === 0;
    markSaved();
    renderAll();
    setAskStatus('Undone.', false);
    showToast('Last change undone.');
  }
  function cycleTheme() {
    const next = THEME_ORDER[(THEME_ORDER.indexOf(deck.theme) + 1) % THEME_ORDER.length];
    applyTheme(next, true);
    showToast(`${THEMES[next].name} theme applied.`);
  }
  function applyTheme(themeId, recordHistory) {
    if (!THEMES[themeId] || themeId === deck.theme) return;
    if (recordHistory) pushHistory();
    deck.theme = themeId;
    markSaved();
    renderAll();
  }
  function setLayout(layoutId) {
    const slide = currentSlide();
    if (!LAYOUTS.some(layout => layout.id === layoutId) || slide.layout === layoutId) return;
    pushHistory();
    slide.layout = layoutId;
    markSaved();
    renderAll();
    setAskStatus(askStatusDefault, false);
  }
  const FORMAL_RULES = [
    [/\blet's\b/gi, 'we propose to'], [/\bcan't\b/gi, 'cannot'], [/\bdon't\b/gi, 'do not'], [/\bwon't\b/gi, 'will not'],
    [/\bstart\b/gi, 'begin'], [/\bpick\b/gi, 'select'], [/\bspot\b/gi, 'location'], [/\bhelp\b/gi, 'assist'],
    [/\bbig\b/gi, 'significant'], [/\bget\b/gi, 'obtain'], [/\bthings\b/gi, 'items'], [/\bbut\b/gi, 'however,'],
    [/\balso\b/gi, 'additionally'], [/\bshow\b/gi, 'demonstrate'], [/\bneed\b/gi, 'require'], [/\babout\b/gi, 'approximately'],
    [/\benough\b/gi, 'sufficient'], [/\bkeep\b/gi, 'maintain'], [/\bwrong\b/gi, 'incorrect'], [/\bquickly\b/gi, 'rapidly'],
    [/\bshops\b/gi, 'businesses'], [/\bevery week\b/gi, 'each week'], [/\bevery year\b/gi, 'annually'], [/\bmore\b/gi, 'additional']
  ];
  const SIMPLE_RULES = [
    [/\bapproximately\b/gi, 'about'], [/\bdemonstrate\b/gi, 'show'], [/\bsignificant\b/gi, 'big'], [/\badditional\b/gi, 'more'],
    [/\brequire\b/gi, 'need'], [/\brequires\b/gi, 'needs'], [/\bassist\b/gi, 'help'], [/\bobtain\b/gi, 'get'], [/\bpropose to\b/gi, 'plan to'],
    [/\bbegin\b/gi, 'start'], [/\bselect\b/gi, 'pick'], [/\blocation\b/gi, 'spot'], [/\butilise\b/gi, 'use'], [/\butilize\b/gi, 'use'],
    [/\bsufficient\b/gi, 'enough'], [/\bmaintain\b/gi, 'keep'], [/\bindividuals\b/gi, 'people'], [/\bhowever,\b/gi, 'but'], [/\badditionally\b/gi, 'also'],
    [/\bcommenced\b/gi, 'started'], [/\bincorrect\b/gi, 'wrong'], [/\brapidly\b/gi, 'fast'], [/\bbusinesses\b/gi, 'shops']
  ];
  function applyRules(text, rules) {
    let output = text;
    rules.forEach(([pattern, replacement]) => {
      output = output.replace(pattern, match => {
        const first = replacement.charAt(0);
        const cased = /[A-Z]/.test(match.charAt(0)) ? first.toUpperCase() + replacement.slice(1) : first.toLowerCase() + replacement.slice(1);
        return cased;
      });
    });
    return output;
  }
  function shortenText(text) {
    const words = text.trim().replace(/[.!?]+$/, '').split(/\s+/);
    if (words.length <= 8) return words.join(' ');
    return words.slice(0, 7).join(' ') + '…';
  }
  function rewriteSlide(action) {
    const slide = currentSlide();
    const before = slide.bullets.join('|');
    let next;
    if (action === 'formal') {
      next = slide.bullets.map(text => {
        let value = applyRules(text.replace(/[.]+$/, ''), FORMAL_RULES);
        value = value.charAt(0).toUpperCase() + value.slice(1);
        return value + '.';
      });
    } else {
      const base = slide.short && slide.short.length === slide.bullets.length ? slide.short : slide.bullets.map(shortenText);
      next = action === 'simplify' ? base.map(text => applyRules(text.replace(/…$/, ''), SIMPLE_RULES)) : base.map(text => text.replace(/…$/, ''));
    }
    if (next.join('|') === before) {
      setAskStatus(action === 'shorten' ? 'This slide is already short.' : 'This slide is already in that style.', true);
      return false;
    }
    pushHistory();
    slide.bullets = next;
    markSaved();
    renderMainSlide();
    $('.thumb.is-active .thumb-canvas', slideStrip).innerHTML = slideMarkup(slide, deck.current, deck);
    const messages = { shorten: 'Shortened. Undo is in the top bar.', formal: 'Made more formal. Undo is in the top bar.', simplify: 'Simplified. Undo is in the top bar.' };
    setAskStatus(messages[action], false);
    return true;
  }
  function handleAsk(event) {
    event.preventDefault();
    const value = askInput.value.trim();
    if (!value) {
      setAskStatus('Type a change first, for example “shorten”.', true);
      askInput.focus();
      return;
    }
    const lower = value.toLowerCase();
    let action = null;
    if (/shorten|shorter|short\b|trim/.test(lower)) action = 'shorten';
    else if (/simplif|simple|plain/.test(lower)) action = 'simplify';
    else if (/formal|professional/.test(lower)) action = 'formal';
    if (!action) {
      setAskStatus('This preview understands “shorten”, “simplify” and “make formal”.', true);
      return;
    }
    if (rewriteSlide(action)) askInput.value = '';
  }

  /* =========================================================
     OUTLINE FLOW
     ========================================================= */
  function lockScroll() { html.classList.add('modal-open'); }
  function unlockScrollIfIdle() { if (!document.querySelector('dialog[open]')) html.classList.remove('modal-open'); }
  function lockOutlineDialog() {
    outlineEyebrow.innerHTML = '<span class="eyebrow-num">02</span> Outline';
    outlineStage.hidden = false;
    generationStage.hidden = true;
    outlineLede.textContent = outlineLedeDefault;
    outlineLede.style.color = '';
  }
  function renderOutlineList(focusIndex, focusAction) {
    outlineList.innerHTML = pendingDeck.slides.map((slide, index) => `
      <li class="outline-row">
        <span class="outline-row-num">${String(index + 1).padStart(2, '0')}</span>
        <input type="text" maxlength="64" value="${esc(slide.title)}" data-outline-index="${index}" aria-label="Title for slide ${index + 1}" autocomplete="off" spellcheck="false">
        <span class="outline-move">
          <button type="button" data-move="up" data-index="${index}" aria-label="Move slide ${index + 1} up"${index === 0 ? ' disabled' : ''}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 10l5-5 5 5"/></svg></button>
          <button type="button" data-move="down" data-index="${index}" aria-label="Move slide ${index + 1} down"${index === pendingDeck.slides.length - 1 ? ' disabled' : ''}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg></button>
        </span>
      </li>`).join('');
    if (focusIndex !== undefined) {
      const target = $(`[data-move="${focusAction}"][data-index="${focusIndex}"]`, outlineList);
      if (target && !target.disabled) target.focus();
    }
  }
  function openOutline(promptText, presetKey) {
    outlineReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : promptInput;
    pendingDeck = createDeck(promptText, presetKey);
    lockOutlineDialog();
    renderOutlineList();
    outlineDialog.showModal();
    lockScroll();
    if (!motion()) return;
    setTimeout(() => {
      if (!outlineDialog.open || isGenerating) return;
      const first = $('input', outlineList);
      if (first) first.focus();
    }, 50);
  }
  function closeOutlineDialog() {
    if (isGenerating) cancelGeneration(false);
    outlineDialog.close();
  }
  function startGeneration() {
    isGenerating = true;
    generationToken += 1;
    const token = generationToken;
    const count = pendingDeck.slides.length;
    outlineStage.hidden = true;
    generationStage.hidden = false;
    outlineEyebrow.innerHTML = '<span class="eyebrow-num">03</span> Building';
    generationTitle.textContent = 'Writing your slides…';
    generationStep.textContent = 'Starting from your approved outline.';
    progressTrack.setAttribute('aria-valuenow', '0');
    progressBar.style.width = '0%';
    generationList.innerHTML = pendingDeck.slides.map((slide, index) => `
      <li class="generation-row" data-gen="${index}">
        <span class="gen-mark" aria-hidden="true">✓</span>
        <span class="gen-title">${esc(slide.title)}</span>
        <span class="gen-count">Slide ${index + 1} / ${count}</span>
      </li>`).join('');
    generationTitle.focus({ preventScroll: true });
    const stepDelay = reduceMotion ? 60 : 320;
    const finalDelay = reduceMotion ? 120 : 420;

    pendingDeck.slides.forEach((slide, index) => {
      generationTimers.push(setTimeout(() => {
        if (token !== generationToken) return;
        const rows = $$('.generation-row', generationList);
        rows.forEach((row, rowIndex) => {
          row.classList.toggle('is-done', rowIndex < index);
          row.classList.toggle('is-active', rowIndex === index);
          const mark = $('.gen-mark', row);
          if (mark) mark.textContent = rowIndex < index ? '✓' : String(rowIndex + 1).padStart(2, '0');
        });
        generationStep.textContent = `Writing slide ${index + 1} of ${count}: ${slide.title}`;
        const pct = Math.round((index / count) * 100);
        progressBar.style.width = `${pct}%`;
        progressTrack.setAttribute('aria-valuenow', String(pct));
      }, index * stepDelay));
    });
    generationTimers.push(setTimeout(() => {
      if (token !== generationToken) return;
      $$('.generation-row', generationList).forEach(row => {
        row.classList.remove('is-active');
        row.classList.add('is-done');
        $('.gen-mark', row).textContent = '✓';
      });
      progressBar.style.width = '100%';
      progressTrack.setAttribute('aria-valuenow', '100');
      generationStep.textContent = 'Done. Opening your deck…';
      generationTitle.textContent = 'Your deck is ready.';
    }, count * stepDelay));
    generationTimers.push(setTimeout(() => finishGeneration(token), count * stepDelay + finalDelay));
  }
  function clearGenerationTimers() {
    generationTimers.forEach(timer => clearTimeout(timer));
    generationTimers = [];
  }
  function cancelGeneration(restoreOutline = true) {
    generationToken += 1;
    clearGenerationTimers();
    isGenerating = false;
    if (restoreOutline) {
      lockOutlineDialog();
      const first = $('input', outlineList);
      if (first) first.focus({ preventScroll: true });
    }
  }
  function finishGeneration(token) {
    if (token !== generationToken) return;
    isGenerating = false;
    clearGenerationTimers();
    deck = pendingDeck;
    deck.current = 0;
    undoStack = [];
    notesDirty = false;
    askInput.value = '';
    setAskStatus(askStatusDefault, false);
    markSaved();
    renderAll();
    outlineDialog.close();
    pendingDeck = null;
    setTimeout(() => {
      if (!demoShell) return;
      demoShell.scrollIntoView({ behavior: scrollBehavior, block: 'center' });
      const activeThumb = $('.thumb.is-active', slideStrip);
      if (activeThumb) activeThumb.focus({ preventScroll: true });
      showToast('Your demo deck is ready. Edit it below.');
    }, 40);
  }

  /* =========================================================
     PROMPT HANDLING
     ========================================================= */
  function setPromptError(message) {
    promptInput.setAttribute('aria-invalid', message ? 'true' : 'false');
    promptHelp.textContent = message || promptHelpDefault;
    promptHelp.classList.toggle('is-error', Boolean(message));
  }
  function handlePromptSubmit(value) {
    const text = value.trim();
    if (!text) {
      setPromptError('Add a topic first. One sentence is enough.');
      promptInput.focus();
      return;
    }
    setPromptError('');
    openOutline(text, detectPreset(text));
  }

  /* =========================================================
     PRESENT MODE
     ========================================================= */
  function updatePresent() {
    presentSlide.innerHTML = slideMarkup(deck.slides[presentIndex], presentIndex, deck);
    presentCount.textContent = `${presentIndex + 1} / ${deck.slides.length}`;
    presentPrev.disabled = presentIndex === 0;
    presentNext.disabled = presentIndex === deck.slides.length - 1;
  }
  function openPresent() {
    presentIndex = deck.current;
    updatePresent();
    presentDialog.showModal();
    lockScroll();
    presentNext.focus({ preventScroll: true });
  }
  function presentGo(delta) {
    const next = Math.min(deck.slides.length - 1, Math.max(0, presentIndex + delta));
    if (next === presentIndex) return;
    presentIndex = next;
    updatePresent();
  }

  /* =========================================================
     EXPORT: PPTX
     ========================================================= */
  function themeForExport() { return (THEMES[deck.theme] || THEMES.ledger).pptx; }
  function fileSafeTitle(text) {
    const slug = text.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-').slice(0, 48).replace(/^-|-$/g, '');
    return slug || 'lectern-demo';
  }
  async function imageToDataUrl(src) {
    const response = await fetch(src);
    if (!response.ok) throw new Error('Image could not be loaded');
    const blob = await response.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Image could not be read'));
      reader.readAsDataURL(blob);
    });
  }
  function addRule(pptx, slide, x, y, w, color) {
    slide.addShape(pptx.ShapeType.line, { x, y, w, h: 0, line: { color, width: 0.75 } });
  }
  function addSlotText(slide, text, x, y, w, options) {
    slide.addText(text, Object.assign({ x, y, w, h: 0.72, fontFace: 'Calibri', fontSize: 20, margin: 0, valign: 'top', fit: 'shrink', color: '20201D', breakLine: false, isTextBox: true }, options));
  }
  function addBrandMark(pptx, slide, x, y, color, accent) {
    slide.addShape(pptx.ShapeType.ellipse, { x, y: y + 0.06, w: 0.08, h: 0.08, fill: { color: accent }, line: { color: accent, width: 0 } });
    slide.addText('Made with Lectern', { x: x + 0.16, y, w: 2.2, h: 0.22, fontFace: 'Calibri', fontSize: 9, color, margin: 0, valign: 'middle', charSpacing: 0.4 });
  }
  function addImageSlide(pptx, pptxSlide, slide, theme, isImageLeft, isLast, imageData) {
    const t = theme;
    const imageW = 6.27;
    const imageX = isImageLeft ? 0 : 13.333 - imageW;
    const textX = isImageLeft ? 7.62 : 0.72;
    const textW = isImageLeft ? 5.1 : 5.95;
    pptxSlide.addImage({ data: imageData, x: imageX, y: 0, w: imageW, h: 7.5 });
    pptxSlide.addText('Demo image · generated for Lectern', { x: imageX + 0.28, y: 7.5 - 0.55, w: 2.35, h: 0.27, fontFace: t.body, fontSize: 8, color: 'FFFFFF', fill: { color: '1A1A18', transparency: 38 }, margin: 3, valign: 'middle' });
    pptxSlide.addText((slide.kicker || '').toUpperCase(), { x: textX, y: 1.28, w: textW, h: 0.26, fontFace: t.body, fontSize: 10, bold: true, color: t.accent, charSpacing: 1.6, margin: 0, valign: 'middle', fit: 'shrink' });
    const size = slide.title.length > 64 ? 29 : slide.title.length > 42 ? 33 : 38;
    pptxSlide.addText(slide.title, { x: textX, y: 1.68, w: textW, h: 1.9, fontFace: t.head, fontSize: size, bold: Boolean(t.headBold), color: t.text, margin: 0, valign: 'top', fit: 'shrink', breakLine: false, isTextBox: true });
    const startY = 3.78, slot = 0.82;
    slide.bullets.forEach((bullet, index) => {
      const y = startY + index * slot;
      addRule(pptx, pptxSlide, textX, y, textW, t.rule);
      addSlotText(pptxSlide, bullet, textX, y + 0.13, textW, { fontFace: t.body, fontSize: 20, color: t.text });
    });
    if (isLast) {
      const lastY = startY + Math.max(0, slide.bullets.length - 1) * slot + slot + 0.02;
      addBrandMark(pptx, pptxSlide, textX, Math.min(lastY, 6.98), t.muted, t.accent);
    }
  }
  function addWideSlide(pptx, pptxSlide, slide, theme, twoColumn, isLast) {
    const t = theme;
    const x = twoColumn ? 0.72 : 1.48;
    const w = twoColumn ? 11.9 : 10.35;
    pptxSlide.addText((slide.kicker || '').toUpperCase(), { x, y: twoColumn ? 0.48 : 1.08, w, h: 0.26, fontFace: t.body, fontSize: 10, bold: true, color: t.accent, charSpacing: 1.6, margin: 0, valign: 'middle', fit: 'shrink' });
    const size = slide.title.length > 64 ? 26 : slide.title.length > 42 ? 30 : 34;
    pptxSlide.addText(slide.title, { x, y: twoColumn ? 0.85 : 1.45, w, h: 1.0, fontFace: t.head, fontSize: size, bold: Boolean(t.headBold), color: t.text, margin: 0, valign: 'top', fit: 'shrink', breakLine: false, isTextBox: true });
    const bulletSize = twoColumn ? 20 : 22;
    if (twoColumn) {
      const mid = Math.ceil(slide.bullets.length / 2);
      const cols = [{ items: slide.bullets.slice(0, mid), x: 0.72, w: 5.55 }, { items: slide.bullets.slice(mid), x: 6.92, w: 5.6 }];
      let lowest = 2.25;
      cols.forEach(col => {
        col.items.forEach((bullet, index) => {
          const y = 2.25 + index * 0.82;
          lowest = Math.max(lowest, y + 0.78);
          addRule(pptx, pptxSlide, col.x, y, col.w, t.rule);
          addSlotText(pptxSlide, bullet, col.x, y + 0.13, col.w, { fontFace: t.body, fontSize: bulletSize, color: t.text });
        });
      });
      if (isLast) addBrandMark(pptx, pptxSlide, 0.72, Math.min(lowest + 0.08, 6.96), t.muted, t.accent);
    } else {
      const startY = 2.95, slot = 0.82;
      slide.bullets.forEach((bullet, index) => {
        const y = startY + index * slot;
        addRule(pptx, pptxSlide, x, y, w, t.rule);
        addSlotText(pptxSlide, bullet, x, y + 0.13, w, { fontFace: t.body, fontSize: bulletSize, color: t.text });
      });
      if (isLast) addBrandMark(pptx, pptxSlide, x, Math.min(startY + Math.max(0, slide.bullets.length - 1) * slot + slot + 0.02, 6.98), t.muted, t.accent);
    }
  }
  async function downloadPptx() {
    if (!window.PptxGenJS) {
      setExportStatus('The PowerPoint builder did not load. Check your connection, then reload and try again.', true);
      return;
    }
    downloadPptxBtn.disabled = true;
    setExportStatus('Building your editable PowerPoint…');
    try {
      await new Promise(resolve => setTimeout(resolve, 60));
      const pptx = new window.PptxGenJS();
      const theme = themeForExport();
      pptx.layout = 'LAYOUT_WIDE';
      pptx.author = 'Lectern demo';
      pptx.company = 'Lectern';
      pptx.title = deck.title;
      pptx.subject = 'Interactive demo deck from lectern';
      pptx.lang = 'en-US';
      pptx.theme = { headFontFace: theme.head, bodyFontFace: theme.body, lang: 'en-US' };

      const imageCache = new Map();
      for (let index = 0; index < deck.slides.length; index += 1) {
        const slide = deck.slides[index];
        const hasImage = Boolean(slide.imageData && slide.imageData.src);
        const layout = hasImage && /^image-/.test(slide.layout) ? slide.layout : (slide.layout === 'two-column' ? 'two-column' : 'text-only');
        const pptxSlide = pptx.addSlide();
        pptxSlide.background = { color: theme.bg };
        const isLast = index === deck.slides.length - 1;
        if (/^image-/.test(layout)) {
          const src = slide.imageData.src;
          if (!imageCache.has(src)) imageCache.set(src, await imageToDataUrl(src));
          addImageSlide(pptx, pptxSlide, slide, theme, layout === 'image-left', isLast, imageCache.get(src));
        } else {
          addWideSlide(pptx, pptxSlide, slide, theme, layout === 'two-column', isLast);
        }
        if (slide.notes) pptxSlide.addNotes(slide.notes);
      }
      const fileName = `${fileSafeTitle(deck.title)}-lectern-demo.pptx`;
      await pptx.writeFile({ fileName });
      setExportStatus(`Downloaded ${fileName}. Open it in PowerPoint and try editing any line.`);
    } catch (error) {
      console.error(error);
      setExportStatus('The file could not be built. Your deck is safe. Try again.', true);
    } finally {
      downloadPptxBtn.disabled = false;
    }
  }
  function setExportStatus(message, error = false) {
    exportStatus.textContent = message;
    exportStatus.classList.toggle('is-error', error);
  }

  /* =========================================================
     EXPORT: PDF (browser print)
     ========================================================= */
  function printToPdf() {
    printRoot.innerHTML = deck.slides.map((slide, index) => `<div class="print-page">${slideMarkup(slide, index, deck)}</div>`).join('');
    setExportStatus('Print window opened. Choose “Save as PDF” and turn on background graphics.');
    window.print();
  }
  window.addEventListener('afterprint', () => { printRoot.innerHTML = ''; });

  /* =========================================================
     EVENTS
     ========================================================= */
  // mobile nav
  const menuToggle = $('#menu-toggle');
  const siteNav = $('#site-nav');
  function closeMenu() {
    menuToggle.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('is-open');
    $('.menu-toggle-label', menuToggle).textContent = 'Menu';
  }
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    siteNav.classList.toggle('is-open', !open);
    $('.menu-toggle-label', menuToggle).textContent = open ? 'Menu' : 'Close';
  });
  siteNav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && siteNav.classList.contains('is-open') && !document.querySelector('dialog[open]')) {
      closeMenu();
      menuToggle.focus();
    }
  });

  // jump links that focus the prompt
  function focusPrompt() {
    closeMenu();
    const y = promptForm.getBoundingClientRect().top + window.scrollY - 92;
    window.scrollTo({ top: Math.max(0, y), behavior: scrollBehavior });
    setTimeout(() => promptInput.focus({ preventScroll: true }), motion() ? 360 : 0);
  }
  $$('[data-focus-prompt]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      focusPrompt();
    });
  });

  // prompt form + example chips
  promptInput.addEventListener('input', () => { if (promptInput.getAttribute('aria-invalid') === 'true') setPromptError(''); });
  promptForm.addEventListener('submit', event => {
    event.preventDefault();
    handlePromptSubmit(promptInput.value);
  });
  promptInput.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handlePromptSubmit(promptInput.value);
    }
  });
  $$('.chip[data-preset]').forEach(chip => {
    chip.addEventListener('click', () => {
      const key = chip.dataset.preset;
      promptInput.value = PROMPTS[key];
      setPromptError('');
      openOutline(PROMPTS[key], key);
    });
  });

  // outline dialog
  outlineList.addEventListener('input', event => {
    const input = event.target.closest('[data-outline-index]');
    if (!input || !pendingDeck) return;
    pendingDeck.slides[Number(input.dataset.outlineIndex)].title = input.value;
    if (outlineLede.textContent !== outlineLedeDefault) {
      outlineLede.textContent = outlineLedeDefault;
      outlineLede.style.color = '';
    }
  });
  outlineList.addEventListener('click', event => {
    const button = event.target.closest('[data-move]');
    if (!button || !pendingDeck) return;
    const index = Number(button.dataset.index);
    const direction = button.dataset.move === 'up' ? -1 : 1;
    const target = index + direction;
    if (target < 0 || target >= pendingDeck.slides.length) return;
    const [moved] = pendingDeck.slides.splice(index, 1);
    pendingDeck.slides.splice(target, 0, moved);
    renderOutlineList(target, button.dataset.move);
  });
  outlineForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!pendingDeck) return;
    const inputs = $$('[data-outline-index]', outlineList);
    const empty = inputs.find(input => !input.value.trim());
    if (empty) {
      empty.focus();
      outlineLede.textContent = 'Every slide needs a title before we can build it.';
      outlineLede.style.color = 'var(--accent-deep)';
      return;
    }
    inputs.forEach(input => {
      const index = Number(input.dataset.outlineIndex);
      pendingDeck.slides[index].title = input.value.trim().replace(/\s+/g, ' ');
    });
    startGeneration();
  });
  outlineBack.addEventListener('click', closeOutlineDialog);
  cancelGenerationBtn.addEventListener('click', () => cancelGeneration(true));
  outlineDialog.addEventListener('cancel', event => {
    if (isGenerating) {
      event.preventDefault();
      cancelGeneration(true);
    }
  });
  outlineDialog.addEventListener('click', event => {
    if (event.target === outlineDialog) closeOutlineDialog();
  });

  // export dialog
  exportBtn.addEventListener('click', () => {
    setExportStatus('');
    exportDialog.showModal();
    lockScroll();
    downloadPptxBtn.focus({ preventScroll: true });
  });
  downloadPptxBtn.addEventListener('click', downloadPptx);
  downloadPdfBtn.addEventListener('click', printToPdf);
  exportDialog.addEventListener('click', event => { if (event.target === exportDialog) exportDialog.close(); });

  // generic modal close buttons
  $$('[data-close-dialog]').forEach(button => {
    button.addEventListener('click', () => {
      const dialog = button.closest('dialog');
      if (dialog === outlineDialog) closeOutlineDialog();
      else if (dialog) dialog.close();
    });
  });
  $$('dialog').forEach(dialog => {
    dialog.addEventListener('close', () => {
      unlockScrollIfIdle();
      if (dialog === outlineDialog) {
        isGenerating = false;
        clearGenerationTimers();
        generationToken += 1;
        if (outlineReturnFocus && document.contains(outlineReturnFocus)) outlineReturnFocus.focus({ preventScroll: true });
        outlineReturnFocus = null;
      }
      if (dialog === presentDialog) {
        deck.current = presentIndex;
        renderAll();
      }
      if (dialog === exportDialog) setExportStatus('');
    });
  });

  // editor controls
  slideStrip.addEventListener('click', event => {
    const thumb = event.target.closest('.thumb');
    if (thumb) goToSlide(Number(thumb.dataset.index), { reveal: true });
  });
  layoutGrid.addEventListener('click', event => {
    const button = event.target.closest('[data-layout]');
    if (button) setLayout(button.dataset.layout);
  });
  $$('.writing-btn').forEach(button => {
    button.addEventListener('click', () => rewriteSlide(button.dataset.writing));
  });
  undoBtn.addEventListener('click', undo);
  themeBtn.addEventListener('click', cycleTheme);
  presentBtn.addEventListener('click', openPresent);
  askForm.addEventListener('submit', handleAsk);
  askInput.addEventListener('input', () => { if (askStatus.classList.contains('is-warn')) setAskStatus(askStatusDefault, false); });
  resetBtn.addEventListener('click', () => {
    deck = createDeck(PROMPTS.climate, 'climate');
    undoStack = [];
    askInput.value = '';
    notesDirty = false;
    setAskStatus(askStatusDefault, false);
    saveState.textContent = 'Saved 14:02';
    renderAll();
    showToast('Demo reset to the climate lesson.');
  });

  // notes
  notesInput.addEventListener('focus', () => {
    notesBaseline = snapshot();
    notesDirty = false;
  });
  notesInput.addEventListener('input', () => {
    if (!notesBaseline) notesBaseline = snapshot();
    if (!notesDirty) {
      pushHistory(notesBaseline);
      notesDirty = true;
    }
    currentSlide().notes = notesInput.value;
    autoSizeNotes();
    markSaved();
  });
  notesInput.addEventListener('blur', () => {
    notesBaseline = null;
    notesDirty = false;
  });

  // theme cards
  $$('.theme-card').forEach(card => {
    card.addEventListener('click', () => {
      const selected = card.dataset.theme;
      const changed = selected !== deck.theme;
      applyTheme(selected, true);
      if (changed) showToast(`${THEMES[selected].name} theme applied to the deck.`);
      else showToast(`${THEMES[selected].name} is already in use.`);
      setTimeout(() => {
        demoShell.scrollIntoView({ behavior: scrollBehavior, block: 'center' });
        themeBtn.focus({ preventScroll: true });
      }, 30);
    });
  });

  // pricing toggle
  const billingButtons = $$('.billing-toggle button');
  const proAmount = $('#pro-amount');
  const proPeriod = $('#pro-period');
  const proNote = $('#pro-note');
  billingButtons.forEach(button => {
    button.addEventListener('click', () => {
      const billing = button.dataset.billing;
      billingButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      if (billing === 'yearly') {
        proAmount.textContent = '39';
        proPeriod.textContent = '/ year';
        proNote.textContent = 'About $3.25 a month, billed yearly. Save $21.';
      } else {
        proAmount.textContent = '5';
        proPeriod.textContent = '/ month';
        proNote.textContent = 'Billed monthly. Cancel in two clicks.';
      }
    });
  });

  // present mode controls
  presentPrev.addEventListener('click', () => presentGo(-1));
  presentNext.addEventListener('click', () => presentGo(1));
  presentExit.addEventListener('click', () => presentDialog.close());
  presentDialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); presentGo(-1); }
    else if (event.key === 'ArrowRight' || event.key === ' ') { event.preventDefault(); presentGo(1); }
  });
  presentDialog.addEventListener('click', event => {
    if (event.target === presentDialog) presentDialog.close();
  });

  // keyboard shortcuts for the editor (outside typing + dialogs)
  document.addEventListener('keydown', event => {
    const target = event.target;
    const typing = target instanceof HTMLElement && (target.matches('input, textarea, select') || target.isContentEditable);
    if (typing || document.querySelector('dialog[open]')) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); goToSlide(deck.current - 1, { reveal: true }); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); goToSlide(deck.current + 1, { reveal: true }); }
    else if (event.key === 'F5') { event.preventDefault(); openPresent(); }
    else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z' && demoShell.contains(document.activeElement)) {
      event.preventDefault();
      undo();
    }
  });

  /* =========================================================
     INIT
     ========================================================= */
  deck = createDeck(PROMPTS.climate, 'climate');
  renderAll();
})();
