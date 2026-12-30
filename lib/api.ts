import { LAYOUTS, THEME_ORDER, type LayoutId, type PresetKey, type ThemeId } from "@/lib/deck";

const raw = process.env.NEXT_PUBLIC_API_URL || "";

/** Base URL of the Lectern API, without a trailing slash. Empty when the site runs preview-only. */
export const API_URL = raw.replace(/\/+$/, "");

export const apiEnabled = API_URL.length > 0;

const LAYOUT_IDS = LAYOUTS.map(layout => layout.id);

export interface ApiOutline {
  title: string;
  theme?: string;
  titles: string[];
}

export interface ApiSlide {
  title: string;
  kicker: string;
  layout: LayoutId;
  bullets: string[];
  notes: string;
}

export interface ApiSlides {
  title: string;
  theme?: ThemeId;
  slides: ApiSlide[];
}

interface OutlinePayload {
  title?: unknown;
  theme?: unknown;
  slides?: { title?: unknown }[];
}

function asText(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function asTheme(value: unknown): ThemeId | undefined {
  return typeof value === "string" && THEME_ORDER.includes(value as ThemeId) ? (value as ThemeId) : undefined;
}

function parseOutline(data: OutlinePayload, prompt: string): ApiOutline | null {
  const titles = (data.slides ?? [])
    .map(slide => asText(slide?.title, 64))
    .filter(Boolean);
  if (!titles.length) return null;
  const theme = asTheme(data.theme);
  return {
    title: asText(data.title, 64) || prompt,
    ...(theme ? { theme } : {}),
    titles,
  };
}

async function fetchAiOutline(
  prompt: string,
  preset: PresetKey | null,
  signal?: AbortSignal,
): Promise<ApiOutline | null> {
  try {
    const response = await fetch("/api/ai", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ stage: "outline", prompt, ...(preset ? { preset } : {}) }),
      signal,
    });
    if (!response.ok) return null;
    return parseOutline((await response.json()) as OutlinePayload, prompt);
  } catch {
    return null;
  }
}

async function fetchApiOutline(
  prompt: string,
  preset: PresetKey | null,
  signal?: AbortSignal,
): Promise<ApiOutline | null> {
  if (!apiEnabled) return null;
  try {
    const response = await fetch(`${API_URL}/api/outlines`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(preset ? { prompt, preset } : { prompt }),
      signal,
    });
    if (!response.ok) return null;
    return parseOutline((await response.json()) as OutlinePayload, prompt);
  } catch {
    return null;
  }
}

/** Ask AI for an outline, then the REST API as fallback. Returns null when both fail. */
export async function fetchOutline(
  prompt: string,
  preset: PresetKey | null,
  signal?: AbortSignal,
): Promise<ApiOutline | null> {
  const outline = await fetchAiOutline(prompt, preset, signal);
  if (outline) return outline;
  return fetchApiOutline(prompt, preset, signal);
}

/** Ask AI to write the slide bodies for an approved outline. Returns null when it fails. */
export async function fetchSlides(
  prompt: string,
  preset: PresetKey | null,
  titles: string[],
  theme: ThemeId | null,
  signal?: AbortSignal,
): Promise<ApiSlides | null> {
  try {
    const response = await fetch("/api/ai", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        stage: "slides",
        prompt,
        ...(preset ? { preset } : {}),
        titles,
        ...(theme ? { theme } : {}),
      }),
      signal,
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { title?: unknown; theme?: unknown; slides?: unknown };
    if (!Array.isArray(data.slides)) return null;
    const generated = data.slides as Record<string, unknown>[];
    const slides: ApiSlide[] = titles.map((title, index) => {
      const source = generated[index] && typeof generated[index] === "object" ? generated[index] : {};
      const bullets = Array.isArray(source.bullets)
        ? source.bullets
            .map(item => asText(item, 160))
            .filter(Boolean)
            .slice(0, 8)
        : [];
      const layoutValue = typeof source.layout === "string" && LAYOUT_IDS.includes(source.layout as LayoutId)
        ? (source.layout as LayoutId)
        : "two-column";
      return {
        title,
        kicker: asText(source.kicker, 64),
        layout: layoutValue,
        bullets: bullets.length ? bullets : ["Add your first point"],
        notes: asText(source.notes, 500),
      };
    });
    const resultTheme = asTheme(data.theme);
    return {
      title: asText(data.title, 64) || prompt,
      ...(resultTheme ? { theme: resultTheme } : {}),
      slides,
    };
  } catch {
    return null;
  }
}
