// Cities the homepage row offers: only the cities where the public directory has a
// professional to show, counted from the same fields the directory's city filter reads
// ("Areas served" plus the city on the profile). Nothing is inferred from districts,
// pincodes or nearby spellings, so a chip never opens an empty result page and the row
// grows on its own as supply grows.
import { SERVICE_AREA_CITIES, canonicalServiceArea } from "./service-areas.js";

export const CITY_CHIP_LIMIT = 8;

// City pages that already exist on the site. Every other city opens the filtered directory.
const CITY_PAGES = {
  hyderabad: "/home-tutors-hyderabad",
};

export function cityHref(city) {
  const page = CITY_PAGES[String(city || "").trim().toLowerCase()];
  if (page) return page;
  return `/professionals?location=${encodeURIComponent(String(city || "").trim())}`;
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
    for (const row of data || []) {
      const served = new Set();
      for (const area of Array.isArray(row.service_areas) ? row.service_areas : []) {
        const city = canonicalServiceArea(area);
        if (city) served.add(city);
      }
      const homeCity = canonicalServiceArea(row.city);
      if (homeCity) served.add(homeCity);
      for (const city of served) counts.set(city, (counts.get(city) || 0) + 1);
    }
    if (!data || data.length < pageSize) break;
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
