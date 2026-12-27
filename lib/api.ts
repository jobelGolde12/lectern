import type { PresetKey } from "@/lib/deck";

const raw = process.env.NEXT_PUBLIC_API_URL || "";

/** Base URL of the Lectern API, without a trailing slash. Empty when the site runs preview-only. */
export const API_URL = raw.replace(/\/+$/, "");

export const apiEnabled = API_URL.length > 0;

export interface ApiOutline {
  title: string;
  theme?: string;
  titles: string[];
}

interface OutlinePayload {
  title?: unknown;
  theme?: unknown;
  slides?: { title?: unknown }[];
}

/** Ask the API for an outline. Returns null when the API is off or the request fails. */
export async function fetchOutline(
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
    const data = (await response.json()) as OutlinePayload;
    const titles = (data.slides ?? [])
      .map(slide => (typeof slide?.title === "string" ? slide.title.trim() : ""))
      .filter(Boolean);
    if (!titles.length) return null;
    return {
      title: typeof data.title === "string" && data.title.trim() ? data.title.trim() : prompt,
      theme: typeof data.theme === "string" ? data.theme : undefined,
      titles,
    };
  } catch {
    return null;
  }
}
