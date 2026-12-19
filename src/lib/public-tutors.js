// Public tutor cards for a city page ("Home Tutors in Hyderabad").
// Reads only the fields a public card shows, through the anonymous API and the
// same visibility rule as the directory (active, verified, approved). No account,
// contact, credential or review-identity data is requested.
import { directoryCard } from "./public-directory";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const TUTOR_CARD_LIMIT = 24;

const TUTOR_FIELDS =
  "id,name,role_title,category,subcategory,city,bio,experience_years,hourly_rate,unit,response_time,image_url,verified,verification_status,service_areas,services(id,title,price,duration),reviews(rating)";

// A tutor counts as serving the city only when they declared it in "Areas served",
// or when the city on their profile matches it. Nothing is inferred from districts,
// pincodes or nearby spellings.
export async function readPublicTutors(city, {
  url = process.env.NEXT_PUBLIC_SUPABASE_URL,
  anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  fetcher = fetch,
} = {}) {
  const target = String(city || "").trim();
  const unavailable = { status: "unavailable", rows: [], total: null, city: target };
  if (!url || !anonKey || !target) return unavailable;
  try {
    const endpoint = new URL(`${url.replace(/\/+$/, "")}/rest/v1/professionals`);
    endpoint.search = new URLSearchParams({
      select: TUTOR_FIELDS,
      is_active: "eq.true",
      verified: "eq.true",
      verification_status: "eq.approved",
      category: "ilike.Tutors",
      or: `(service_areas.cs.{${target}},city.ilike.${target})`,
      order: "created_at.desc,id.asc",
      offset: "0",
      limit: String(TUTOR_CARD_LIMIT),
    }).toString();
    const response = await fetcher(endpoint, {
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}`, Prefer: "count=exact" },
      cache: "no-store",
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return unavailable;
    const count = response.headers.get("content-range")?.match(/^(?:\d+-\d+|\*)\/(\d+)$/);
    const rows = await response.json();
    if (!count || !Array.isArray(rows) || rows.length > TUTOR_CARD_LIMIT || rows.some((row) => !UUID.test(row?.id || ""))) {
      return unavailable;
    }
    const total = Number(count[1]);
    if (total < rows.length || (total > 0 && rows.length === 0)) return unavailable;
    return {
      status: "ready",
      total,
      city: target,
      rows: rows.map((row) => ({
        ...directoryCard(row),
        serviceAreas: Array.isArray(row.service_areas) ? row.service_areas : [],
        sessions: (row.services || []).map((service) => ({
          id: service.id,
          title: (service.title || "").trim(),
          price: Number(service.price) || 0,
          duration: (service.duration || "").trim(),
        })),
      })),
    };
  } catch {
    // A failed public read is not evidence that no tutors are listed.
    return unavailable;
  }
}
