// Social links for footers on server-rendered pages.
// Reads the same public "social" settings row the About page reads in the browser,
// so a server page shows the identical footer without shipping the page as client
// code. No account or private data is requested.
export async function readPublicSocial({
  url = process.env.NEXT_PUBLIC_SUPABASE_URL,
  anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  fetcher = fetch,
} = {}) {
  if (!url || !anonKey) return {};
  try {
    const endpoint = new URL(`${url.replace(/\/+$/, "")}/rest/v1/settings`);
    endpoint.search = new URLSearchParams({ select: "key,value", key: "eq.social" }).toString();
    const response = await fetcher(endpoint, {
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
      cache: "no-store",
    });
    if (!response.ok) return {};
    const rows = await response.json();
    const value = Array.isArray(rows) ? rows[0]?.value : null;
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}
