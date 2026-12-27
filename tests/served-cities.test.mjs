import { test } from "node:test";
import assert from "node:assert/strict";
import { register } from "node:module";

register(new URL("./alias-hooks.mjs", import.meta.url));
const { CITY_CHIP_LIMIT, cityChips, cityHref, readServedCityCounts, readServedCityCountsPublic } = await import("../src/lib/served-cities.js");

function fixture(pages, error = null) {
  const calls = [];
  const client = { from(table) {
    calls.push(["from", table]);
    const q = {};
    for (const op of ["select", "eq", "order"]) q[op] = (...args) => { calls.push([op, ...args]); return q; };
    q.range = async (from, to) => { calls.push(["range", from, to]); return { data: pages.shift(), error }; };
    return q;
  }};
  return { client, calls };
}

test("every city chip opens the directory filtered to that city", () => {
  assert.equal(cityHref("Hyderabad"), "/professionals?location=Hyderabad");
  assert.equal(cityHref(" hyderabad "), "/professionals?location=hyderabad");
  assert.equal(cityHref("Mumbai"), "/professionals?location=Mumbai");
  assert.equal(cityHref("New Delhi"), "/professionals?location=New%20Delhi");
});

test("only cities with a professional are offered, busiest first then the site's city order", () => {
  const chips = cityChips(new Map([
    ["Hyderabad", 2], ["Mumbai", 2], ["Bangalore", 1], ["Pune", 1], ["Kolkata", 1],
    ["Delhi", 0], ["Aligarh", 4],
  ]));
  assert.deepEqual(chips.map((c) => c.city), ["Mumbai", "Hyderabad", "Bangalore", "Pune", "Kolkata"]);
  assert.deepEqual(chips[0], { city: "Mumbai", count: 2 });
});

test("no professional anywhere means no row, and the row is capped", () => {
  assert.deepEqual(cityChips(new Map()), []);
  assert.deepEqual(cityChips(new Map([["Delhi", 0]])), []);
  const many = new Map(["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Pune", "Chennai", "Kolkata", "Ahmedabad", "Gurugram", "Noida"].map((c, i) => [c, i + 1]));
  assert.equal(cityChips(many).length, CITY_CHIP_LIMIT);
});

test("counts come from Areas served plus the profile city, one vote per professional per city", async () => {
  const { client, calls } = fixture([[
    { city: "Mumbai", service_areas: ["Pune", "Mumbai", "mumbai"] },
    { city: "K.V.Rangareddy", service_areas: ["Hyderabad"] },
    { city: "Kolkata", service_areas: [] },
    { city: "Aligarh", service_areas: ["Aligarh"] },
    { city: null, service_areas: null },
  ]]);
  assert.deepEqual(await readServedCityCounts(client), new Map([["Mumbai", 1], ["Pune", 1], ["Hyderabad", 1], ["Kolkata", 1]]));
  const filters = calls.filter((c) => c[0] === "eq").map((c) => c[1]);
  assert.ok(filters.includes("is_active") && filters.includes("verified") && filters.includes("verification_status"));
});

test("reads page past the first response and never passes a failure off as an empty city", async () => {
  const { client, calls } = fixture([[{ city: "Pune", service_areas: [] }], [{ city: "Pune", service_areas: [] }]]);
  assert.deepEqual(await readServedCityCounts(client, 1), new Map([["Pune", 2]]));
  assert.deepEqual(calls.filter((c) => c[0] === "range"), [["range", 0, 0], ["range", 1, 1], ["range", 2, 2]]);
  await assert.rejects(readServedCityCounts(fixture([], new Error("offline")).client), /offline/);
});

function publicFixture(pages, status = 200) {
  const calls = [];
  const fetcher = async (endpoint, options) => {
    calls.push({ url: String(endpoint), options });
    return { ok: status === 200, status, json: async () => pages.shift() ?? [] };
  };
  return { fetcher, calls };
}

test("the server read counts the same cities as the browser read, through the public API", async () => {
  const { fetcher, calls } = publicFixture([[
    { id: "a", city: "Mumbai", service_areas: ["Pune", "Mumbai"] },
    { id: "b", city: "K.V.Rangareddy", service_areas: ["Hyderabad"] },
    { id: "c", city: "Kolkata", service_areas: [] },
    { id: "d", city: "Aligarh", service_areas: ["Aligarh"] },
  ]]);
  const counts = await readServedCityCountsPublic({ url: "https://db.example", anonKey: "anon", fetcher });
  assert.deepEqual(counts, new Map([["Mumbai", 1], ["Pune", 1], ["Hyderabad", 1], ["Kolkata", 1]]));
  const params = new URL(calls[0].url).searchParams;
  assert.equal(params.get("is_active"), "eq.true");
  assert.equal(params.get("verified"), "eq.true");
  assert.equal(params.get("verification_status"), "eq.approved");
  assert.equal(calls[0].options.headers.apikey, "anon");
});

test("the server read pages past the row cap and fails loudly instead of claiming no city", async () => {
  const paged = publicFixture([[{ id: "a", city: "Pune", service_areas: [] }], [{ id: "b", city: "Pune", service_areas: [] }], []]);
  assert.deepEqual(await readServedCityCountsPublic({ url: "https://db.example", anonKey: "anon", fetcher: paged.fetcher, pageSize: 1 }), new Map([["Pune", 2]]));
  assert.deepEqual(paged.calls.map((c) => new URL(c.url).searchParams.get("offset")), ["0", "1", "2"]);
  await assert.rejects(readServedCityCountsPublic({ url: "https://db.example", anonKey: "anon", fetcher: publicFixture([], 500).fetcher }), /city read failed/);
});

test("with no public database settings there is nothing to show and nothing to fetch", async () => {
  let called = false;
  const counts = await readServedCityCountsPublic({ url: "", anonKey: "", fetcher: async () => { called = true; return { ok: true, json: async () => [] }; } });
  assert.deepEqual(counts, new Map());
  assert.equal(called, false);
});
