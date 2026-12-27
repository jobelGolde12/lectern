export type ThemeId = "ledger" | "chalk" | "field" | "signal" | "quarto" | "night";
export type LayoutId = "image-right" | "image-left" | "two-column" | "text-only";
export type WritingAction = "shorten" | "formal" | "simplify";
export type PresetKey = "climate" | "pitch" | "workshop";

export interface ImageData {
  src: string;
  alt: string;
}

export interface Slide {
  layout: LayoutId;
  kicker?: string;
  title: string;
  bullets: string[];
  short?: string[];
  notes?: string;
  image?: PresetImageKey;
  imageData?: ImageData;
}

export interface Deck {
  key: string;
  prompt: string;
  title: string;
  theme: ThemeId;
  current: number;
  slides: Slide[];
}

export interface DeckSnapshot {
  title: string;
  theme: ThemeId;
  slides: Slide[];
}

type PresetImageKey = keyof typeof IMAGES;

interface ThemePptx {
  bg: string;
  text: string;
  muted: string;
  rule: string;
  accent: string;
  side: string;
  head: string;
  body: string;
  headBold: boolean;
}

interface Theme {
  name: string;
  swatch: string;
  head: string;
  body: string;
  pptx: ThemePptx;
}

export const THEMES: Record<ThemeId, Theme> = {
  ledger: { name: "Ledger", swatch: "#FBF9F4", head: "Gelasio", body: "Carlito", pptx: { bg: "FBF9F4", text: "20201D", muted: "6B685F", rule: "D8D3C6", accent: "B4421F", side: "7E8F7B", head: "Georgia", body: "Calibri", headBold: false } },
  chalk: { name: "Chalk", swatch: "#D6A92C", head: "Arimo", body: "Carlito", pptx: { bg: "FFFDF6", text: "141414", muted: "544F44", rule: "D9CFB4", accent: "9E3D1C", side: "D6A92C", head: "Arial", body: "Calibri", headBold: true } },
  field: { name: "Field", swatch: "#7C8A62", head: "Gelasio", body: "Carlito", pptx: { bg: "F4EDDF", text: "2E2B22", muted: "6F6655", rule: "D6CAB5", accent: "9C5B33", side: "7C8A62", head: "Georgia", body: "Calibri", headBold: false } },
  signal: { name: "Signal", swatch: "#B4421F", head: "Arimo", body: "Carlito", pptx: { bg: "B4421F", text: "FFF8EF", muted: "F2D4C4", rule: "D9A18B", accent: "F2C14E", side: "1B1B1D", head: "Arial", body: "Calibri", headBold: true } },
  quarto: { name: "Quarto", swatch: "#2F5D62", head: "Gelasio", body: "Tinos", pptx: { bg: "F2EFE5", text: "1F2933", muted: "58616B", rule: "CDC7B8", accent: "2F5D62", side: "D7D1C0", head: "Georgia", body: "Times New Roman", headBold: false } },
  night: { name: "Night", swatch: "#16181A", head: "Gelasio", body: "Carlito", pptx: { bg: "16181A", text: "F2EFE8", muted: "B5B0A6", rule: "353A3C", accent: "F08A66", side: "2C3A36", head: "Georgia", body: "Calibri", headBold: false } },
};

export const THEME_ORDER: ThemeId[] = ["ledger", "chalk", "field", "signal", "quarto", "night"];

export const LAYOUTS: { id: LayoutId; label: string }[] = [
  { id: "image-right", label: "Image right" },
  { id: "image-left", label: "Image left" },
  { id: "two-column", label: "Two columns" },
  { id: "text-only", label: "Text only" },
];

export const IMAGES: Record<string, ImageData> = {
  climate: { src: "/assets/images/climate-forest.jpg", alt: "Sunlight entering a misty old forest" },
  pitch: { src: "/assets/images/pitch-solar.jpg", alt: "Rows of solar panels across a green field at sunrise" },
  workshop: { src: "/assets/images/workshop-compost.jpg", alt: "Hands holding compost above a garden bed with seedlings" },
};

export const PROMPTS: Record<PresetKey, string> = {
  climate: "Climate change, Grade 10",
  pitch: "A seed pitch for a solar startup",
  workshop: "Composting workshop for our barangay",
};

interface Preset {
  displayTitle: string;
  theme: ThemeId;
  slides: Slide[];
}

export const PRESETS: Record<PresetKey, Preset> = {
  climate: {
    displayTitle: "Climate change, Grade 10",
    theme: "ledger",
    slides: [
      {
        layout: "image-right", kicker: "Climate change · Grade 10", title: "Our changing climate",
        bullets: ["The last decade was the warmest on record", "Carbon dioxide is at its highest in 800,000 years", "Every country feels the effects, but not equally"],
        short: ["The last decade was the warmest", "Carbon dioxide is at a record high", "Every country feels the effects"],
        notes: "Open with a local example: a hotter summer, a stronger storm or a changed harvest. Ask students what they have noticed.", image: "climate",
      },
      {
        layout: "two-column", kicker: "Today’s plan", title: "What we will cover",
        bullets: ["How the climate system works", "Why the planet is warming", "The evidence we can measure", "What it means for our community", "Three things we can do"],
        short: ["How the climate works", "Why it is warming", "The evidence we can measure", "What it means for us", "Three things we can do"],
        notes: "Keep this slide short. Point out that the last section is about action, not only problems.",
      },
      {
        layout: "image-right", kicker: "The greenhouse effect", title: "Why the planet is warming",
        bullets: ["Burning coal, oil and gas adds carbon dioxide", "Greenhouse gases trap heat near the surface", "Cutting forests removes a natural carbon store"],
        short: ["Coal, oil and gas add carbon dioxide", "Greenhouse gases trap heat", "Forests store less carbon"],
        notes: "Start by asking students what changes they have noticed in their own town or city.", image: "climate",
      },
      {
        layout: "image-left", kicker: "Evidence", title: "Evidence we can measure",
        bullets: ["Ice sheets are losing mass each year", "Sea levels have risen about 20 cm since 1900", "The ocean has absorbed most of the extra heat", "Species are moving toward cooler places"],
        short: ["Ice sheets are losing mass", "Seas have risen about 20 cm", "The ocean absorbs most extra heat", "Species move toward cooler places"],
        notes: "Ask students which piece of evidence they find most convincing, and why.", image: "climate",
      },
      {
        layout: "text-only", kicker: "Takeaway", title: "What it means here",
        bullets: ["Hotter days and heavier rain will reshape our towns", "Cleaner energy also means cleaner air", "Small habits help, but big choices matter more", "Start with one change you can measure"],
        short: ["Hotter days and heavier rain", "Cleaner energy means cleaner air", "Big choices matter more", "Start with one change you can measure"],
        notes: "Close with one action the class can take this month. Invite a short commitment from each group.",
      },
    ],
  },
  pitch: {
    displayTitle: "Liwanag Solar · Seed round",
    theme: "signal",
    slides: [
      {
        layout: "image-right", kicker: "Seed round · 2027", title: "Power that stays local",
        bullets: ["Community-owned solar for rural homes", "Twelve sites are under letters of intent", "Built for places the grid reaches last"],
        short: ["Community-owned solar for rural homes", "Twelve sites have letters of intent", "Built where the grid stops"],
        notes: "Open with the picture: a clinic that stays open after dark. Keep this slide to 30 seconds.", image: "pitch",
      },
      {
        layout: "two-column", kicker: "The opportunity", title: "The grid stops short",
        bullets: ["Rural homes still face frequent outages", "Small shops burn diesel to stay open", "Solar costs have fallen sharply in ten years", "Demand is growing faster than the grid"],
        short: ["Rural homes face frequent outages", "Small shops burn diesel to stay open", "Solar costs have fallen sharply", "Demand is growing faster than supply"],
        notes: "Pause after the second point. Diesel is the hidden cost in every village store.",
      },
      {
        layout: "image-left", kicker: "The product", title: "A solar package built for a barangay",
        bullets: ["A shared 60 kW array with smart meters", "Each household pays a weekly mobile top-up", "Local technicians handle every repair", "Batteries keep clinics and stores running"],
        short: ["A shared 60 kW array with smart meters", "Households pay by weekly mobile top-up", "Local technicians handle repairs", "Batteries keep clinics and stores running"],
        notes: "Explain the weekly top-up in plain terms. It matches how households already pay for load.", image: "pitch",
      },
      {
        layout: "two-column", kicker: "The business", title: "How the numbers work",
        bullets: ["Each site is financed by weekly payments", "Service fees cover maintenance over time", "Ten paid pilots come next", "Series A follows proven uptime"],
        short: ["Each site is financed by weekly payments", "Service fees cover maintenance over time", "Ten paid pilots come next", "Series A follows proven uptime"],
        notes: "Do not rush this slide. Say what must be true for the unit economics to work.",
      },
      {
        layout: "text-only", kicker: "The ask", title: "Let’s fund the first ten sites",
        bullets: ["₱18M seed round for ten community sites", "Hire four field engineers and one operations lead", "Target: 99% uptime across every site", "Decision needed by 30 April"],
        short: ["₱18M seed round for ten sites", "Hire four field engineers", "Target 99% uptime at every site", "Decision needed by 30 April"],
        notes: "End on the decision you need, not on a thank-you slide. Leave ten minutes for questions.",
      },
    ],
  },
  workshop: {
    displayTitle: "Composting workshop · Barangay Mabuhay",
    theme: "field",
    slides: [
      {
        layout: "image-right", kicker: "Barangay workshop", title: "What good soil can do",
        bullets: ["Food scraps and garden waste become black gold", "Healthy soil holds water through dry months", "One household can divert 2 kg of waste a week"],
        short: ["Food scraps become black gold", "Healthy soil holds water in dry months", "One home can divert 2 kg a week"],
        notes: "Hold up a handful of finished compost before you begin. Let people smell it.", image: "workshop",
      },
      {
        layout: "two-column", kicker: "The case", title: "Why compost at home?",
        bullets: ["Less waste goes to the dump", "Lower bills for fertilizer", "Better vegetables from your own plot", "Cleaner streets and fewer pests"],
        short: ["Less waste goes to the dump", "Lower fertilizer bills", "Better vegetables from your plot", "Cleaner streets, fewer pests"],
        notes: "Ask the group who already composts. Invite one person to share what works.",
      },
      {
        layout: "two-column", kicker: "The recipe", title: "Greens, browns, water, air",
        bullets: ["Greens: fruit peels, leaves, coffee grounds", "Browns: dry leaves, shredded paper, sawdust", "Water: damp as a wrung-out sponge", "Air: turn the pile every week"],
        short: ["Greens: peels, leaves, coffee", "Browns: dry leaves and paper", "Damp as a wrung-out sponge", "Turn the pile every week"],
        notes: "Repeat the four ingredients together as a chant. It helps people remember the ratio.",
      },
      {
        layout: "image-left", kicker: "Troubleshooting", title: "Avoid these common mistakes",
        bullets: ["No meat, oil or dairy in a home bin", "Bury food scraps in the center", "Add browns when the pile smells", "Keep it in the shade during hot weeks"],
        short: ["No meat, oil or dairy", "Bury scraps in the center", "Add browns if it smells", "Keep it shaded in hot weeks"],
        notes: "Show what a healthy pile looks like: warm in the middle, earthy smell, no flies.", image: "workshop",
      },
      {
        layout: "text-only", kicker: "Your next step", title: "Start your bin this week",
        bullets: ["Pick a shaded spot near the kitchen", "Collect greens and browns for seven days", "Build layers like a lasagna", "Meet your block captain on Saturday"],
        short: ["Pick a shaded spot near the kitchen", "Collect greens and browns for a week", "Build layers like a lasagna", "Meet your block captain on Saturday"],
        notes: "Point to the sign-up sheet at the back. Confirm the Saturday follow-up time.",
      },
    ],
  },
};

export const ASK_DEFAULT = "Try “shorten”, “simplify”, or “make formal”";

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

export function titleSize(text: string): "sm" | "md" | "lg" {
  return text.length > 64 ? "lg" : text.length > 42 ? "md" : "sm";
}

export function slideLayout(slide: Slide): LayoutId {
  const hasImage = Boolean(slide.imageData?.src);
  if (hasImage && /^image-/.test(slide.layout)) return slide.layout;
  if (slide.layout === "image-left" || slide.layout === "two-column") return "two-column";
  return "text-only";
}

function lowerFirst(text: string) {
  return text ? text.charAt(0).toLowerCase() + text.slice(1) : text;
}

function cleanTopic(text: string) {
  const trimmed = text.trim().replace(/\s+/g, " ").replace(/[.!?]+$/, "");
  return trimmed.length > 58 ? trimmed.slice(0, 57).trim() + "…" : trimmed;
}

function inlineTopic(text: string) {
  if (!text) return text;
  const normalWord = text.charAt(0) === text.charAt(0).toUpperCase() && /[a-z]/.test(text.charAt(1) || "");
  return normalWord ? lowerFirst(text) : text;
}

export function detectPreset(text: string): PresetKey | null {
  const value = text.toLowerCase();
  if (/climate|global warming|grade 10|greenhouse/.test(value)) return "climate";
  if (/solar|seed|startup|pitch|investor/.test(value)) return "pitch";
  if (/compost|barangay|workshop|garden waste/.test(value)) return "workshop";
  return null;
}

function genericSlides(topic: string): Slide[] {
  return [
    {
      layout: "image-right", kicker: "Working draft", title: `Why ${inlineTopic(topic)} matters`,
      bullets: ["What it is, in plain words", "Who it affects, and how", "What good progress looks like"],
      notes: "Open with one sentence on why this topic matters to this audience today.", image: "climate",
    },
    {
      layout: "two-column", kicker: "The route", title: "What we will cover",
      bullets: ["The context in three points", "The evidence that counts", "What people can do next", "One question to hold onto"],
      notes: "Walk through the route in under 30 seconds, then move to the first idea.",
    },
    {
      layout: "image-left", kicker: "The core", title: "Three things to know",
      bullets: [`The main fact about ${inlineTopic(topic)}`, "The common mistake to avoid", "The part that is changing fastest"],
      notes: "Give one concrete example for each point. Pause after the second one for questions.", image: "climate",
    },
    {
      layout: "two-column", kicker: "The path forward", title: "What happens next",
      bullets: ["What changes in the next year", "Who needs to act first", "How we will measure progress", "Where to learn more"],
      notes: "Make each next step specific enough that someone can own it.",
    },
    {
      layout: "text-only", kicker: "Remember these", title: "Key takeaways",
      bullets: ["Start with the main idea", `Give one clear example about ${inlineTopic(topic)}`, "End with a single next step"],
      notes: "Repeat the three takeaways slowly. Then invite one question from the audience.",
    },
  ];
}

export function createDeck(promptText: string, presetKey?: PresetKey | null): Deck {
  const key = presetKey || detectPreset(promptText);
  const source = key ? PRESETS[key] : null;
  if (source) {
    const built = clone(source) as unknown as Deck;
    built.key = key as string;
    built.prompt = promptText;
    built.title = source.displayTitle;
    built.current = 0;
    built.slides.forEach(slide => {
      if (slide.image) slide.imageData = IMAGES[slide.image];
    });
    return built;
  }
  const topic = cleanTopic(promptText) || "your idea";
  const built: Deck = {
    key: "custom", prompt: promptText, title: topic, theme: "ledger", current: 0,
    slides: genericSlides(topic),
  };
  built.slides.forEach(slide => {
    if (slide.image) slide.imageData = IMAGES[slide.image];
  });
  return built;
}

export function timeLabel(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

const FORMAL_RULES: [RegExp, string][] = [
  [/\blet's\b/gi, "we propose to"], [/\bcan't\b/gi, "cannot"], [/\bdon't\b/gi, "do not"], [/\bwon't\b/gi, "will not"],
  [/\bstart\b/gi, "begin"], [/\bpick\b/gi, "select"], [/\bspot\b/gi, "location"], [/\bhelp\b/gi, "assist"],
  [/\bbig\b/gi, "significant"], [/\bget\b/gi, "obtain"], [/\bthings\b/gi, "items"], [/\bbut\b/gi, "however,"],
  [/\balso\b/gi, "additionally"], [/\bshow\b/gi, "demonstrate"], [/\bneed\b/gi, "require"], [/\babout\b/gi, "approximately"],
  [/\benough\b/gi, "sufficient"], [/\bkeep\b/gi, "maintain"], [/\bwrong\b/gi, "incorrect"], [/\bquickly\b/gi, "rapidly"],
  [/\bshops\b/gi, "businesses"], [/\bevery week\b/gi, "each week"], [/\bevery year\b/gi, "annually"], [/\bmore\b/gi, "additional"],
];

const SIMPLE_RULES: [RegExp, string][] = [
  [/\bapproximately\b/gi, "about"], [/\bdemonstrate\b/gi, "show"], [/\bsignificant\b/gi, "big"], [/\badditional\b/gi, "more"],
  [/\brequire\b/gi, "need"], [/\brequires\b/gi, "needs"], [/\bassist\b/gi, "help"], [/\bobtain\b/gi, "get"], [/\bpropose to\b/gi, "plan to"],
  [/\bbegin\b/gi, "start"], [/\bselect\b/gi, "pick"], [/\blocation\b/gi, "spot"], [/\butilise\b/gi, "use"], [/\butilize\b/gi, "use"],
  [/\bsufficient\b/gi, "enough"], [/\bmaintain\b/gi, "keep"], [/\bindividuals\b/gi, "people"], [/\bhowever,\b/gi, "but"], [/\badditionally\b/gi, "also"],
  [/\bcommenced\b/gi, "started"], [/\bincorrect\b/gi, "wrong"], [/\brapidly\b/gi, "fast"], [/\bbusinesses\b/gi, "shops"],
];

function applyRules(text: string, rules: [RegExp, string][]) {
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

function shortenText(text: string) {
  const words = text.trim().replace(/[.!?]+$/, "").split(/\s+/);
  if (words.length <= 8) return words.join(" ");
  return words.slice(0, 7).join(" ") + "…";
}

export function rewriteBullets(slide: Slide, action: WritingAction): string[] {
  if (action === "formal") {
    return slide.bullets.map(text => {
      let value = applyRules(text.replace(/[.]+$/, ""), FORMAL_RULES);
      value = value.charAt(0).toUpperCase() + value.slice(1);
      return value + ".";
    });
  }
  const base = slide.short && slide.short.length === slide.bullets.length ? slide.short : slide.bullets.map(shortenText);
  return action === "simplify" ? base.map(text => applyRules(text.replace(/…$/, ""), SIMPLE_RULES)) : base.map(text => text.replace(/…$/, ""));
}

export interface AskResult {
  action: WritingAction | null;
  message: string;
  warn: boolean;
}

export function readAsk(text: string): AskResult {
  const value = text.trim();
  if (!value) return { action: null, message: "Type a change first, for example “shorten”", warn: true };
  const lower = value.toLowerCase();
  if (/shorten|shorter|short\b|trim/.test(lower)) return { action: "shorten", message: "", warn: false };
  if (/simplif|simple|plain/.test(lower)) return { action: "simplify", message: "", warn: false };
  if (/formal|professional/.test(lower)) return { action: "formal", message: "", warn: false };
  return { action: null, message: "This preview understands “shorten”, “simplify” and “make formal”", warn: true };
}

export function fileSafeTitle(text: string): string {
  const slug = text.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 48).replace(/^-|-$/g, "");
  return slug || "lectern-demo";
}
