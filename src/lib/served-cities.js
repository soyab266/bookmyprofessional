// Cities the homepage row offers: only the cities where the public directory has a
// professional to show, counted from the same fields the directory's city filter reads
// ("Areas served" plus the city on the profile). Nothing is inferred from districts,
// pincodes or nearby spellings, so a chip never opens an empty result page and the row
// grows on its own as supply grows.
import { SERVICE_AREA_CITIES, canonicalServiceArea } from "./service-areas.js";

export const CITY_CHIP_LIMIT = 8;

// A chip opens the directory filtered to that city, so the visitor sees everyone in it.
export function cityHref(city) {
  return `/professionals?location=${encodeURIComponent(String(city || "").trim())}`;
}

// One vote per professional per city, from the fields the directory filter reads.
function addRowCounts(counts, rows) {
  for (const row of rows || []) {
    const served = new Set();
    for (const area of Array.isArray(row.service_areas) ? row.service_areas : []) {
      const city = canonicalServiceArea(area);
      if (city) served.add(city);
    }
    const homeCity = canonicalServiceArea(row.city);
    if (homeCity) served.add(homeCity);
    for (const city of served) counts.set(city, (counts.get(city) || 0) + 1);
  }
}

// Per-city counts from the public listing set the directory shows: active, verified,
// approved. Page by stable ID so the database's per-request row cap cannot hide cities.
export async function readServedCityCounts(client, pageSize = 1000) {
  const counts = new Map();
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await client
      .from("professionals")
      .select("id, city, service_areas")
      .eq("is_active", true)
      .eq("verified", true)
      .eq("verification_status", "approved")
      .order("id", { ascending: true })
      .range(from, from + pageSize - 1);
    if (error) throw error;
    addRowCounts(counts, data);
    if (!data || data.length < pageSize) break;
  }
  return counts;
}

// The same read through the public API, for the server-rendered homepage: this is what
// puts the chips in the first HTML instead of adding them after hydration. Cached for the
// page's revalidation window, so a busy homepage does not re-read the directory per visit.
export async function readServedCityCountsPublic({
  url = process.env.NEXT_PUBLIC_SUPABASE_URL,
  anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  fetcher = fetch,
  pageSize = 1000,
  revalidate = 300,
} = {}) {
  const counts = new Map();
  if (!url || !anonKey) return counts;
  for (let offset = 0; ; offset += pageSize) {
    const endpoint = new URL(`${url.replace(/\/+$/, "")}/rest/v1/professionals`);
    endpoint.search = new URLSearchParams({
      select: "id,city,service_areas",
      is_active: "eq.true",
      verified: "eq.true",
      verification_status: "eq.approved",
      order: "id.asc",
      offset: String(offset),
      limit: String(pageSize),
    }).toString();
    const response = await fetcher(endpoint, {
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
      next: { revalidate },
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) throw new Error(`city read failed with ${response.status}`);
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error("city read returned no rows");
    addRowCounts(counts, rows);
    if (rows.length < pageSize) break;
  }
  return counts;
}

// Cities with at least one professional, busiest first, then the site's own city order.
export function cityChips(counts, limit = CITY_CHIP_LIMIT) {
  const order = new Map(SERVICE_AREA_CITIES.map((city, index) => [city, index]));
  return [...(counts || new Map()).entries()]
    .filter(([city, count]) => count > 0 && order.has(city))
    .sort((a, b) => b[1] - a[1] || order.get(a[0]) - order.get(b[0]))
    .slice(0, limit)
    .map(([city, count]) => ({ city, count }));
}
