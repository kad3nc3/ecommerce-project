const storageKey = "archives-recently-viewed";
const maxItems = 6;

export function readRecentlyViewed(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
    return Array.isArray(saved) ? saved.filter((slug): slug is string => typeof slug === "string").slice(0, maxItems) : [];
  } catch {
    return [];
  }
}

export function recordRecentlyViewed(slug: string) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify([slug, ...readRecentlyViewed().filter((item) => item !== slug)].slice(0, maxItems)));
  } catch {
    // Browsing still works when storage is unavailable.
  }
}
