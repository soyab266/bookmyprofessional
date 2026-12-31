import React from "react";
import Link from "next/link";
import { readServedCityCountsPublic, cityChips, cityHref } from "@/lib/served-cities";

// Homepage city row: one tap to a city that actually has professionals listed.
// Rendered on the server from the live directory, so the chips are in the page's first
// HTML (crawlable, no JavaScript needed) and never offer a city with nobody in it.
export default async function CityChips() {
  let cities = [];
  try {
    cities = cityChips(await readServedCityCountsPublic());
  } catch {
    // A failed read is not evidence that a city has nobody listed: show no row rather than a wrong one.
    cities = [];
  }

  if (cities.length === 0) return null;

  return (
    <section aria-label="Browse professionals by city" className="bg-surface border-b border-border">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 shrink-0 text-xs font-semibold text-dark-700">
            Browse by city:
          </span>
          {cities.map(({ city, count }) => (
            <Link
              key={city}
              href={cityHref(city)}
              title={`${count} professional${count === 1 ? "" : "s"} in ${city}`}
              className="inline-flex h-11 shrink-0 items-center rounded-full border border-border bg-surface px-4 text-sm font-medium text-dark-800 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-600"
            >
              {city}
            </Link>
          ))}
          <Link
            href="/professionals"
            className="inline-flex h-11 shrink-0 items-center rounded-full border border-primary-200 bg-primary-50 px-4 text-sm font-semibold text-primary-700 transition-colors hover:border-primary-300 hover:bg-primary-100"
          >
            All cities
          </Link>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="mr-1 shrink-0 text-xs font-semibold text-dark-700">Popular:</span>
          <Link
            href="/home-tutors-hyderabad"
            className="text-xs font-medium text-primary-700 underline underline-offset-2 hover:text-primary-600"
          >
            Home tutors in Hyderabad
          </Link>
        </div>
      </div>
    </section>
  );
}
