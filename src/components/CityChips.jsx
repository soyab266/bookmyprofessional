"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { readServedCityCounts, cityChips, cityHref } from "@/lib/served-cities";

// Homepage city row: one tap to a city that actually has professionals listed.
// The list is read from the live directory, so it never offers a city with nobody in it.
export default function CityChips() {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const counts = await readServedCityCounts(createClient());
        if (active) setCities(cityChips(counts));
      } catch {
        // A failed read is not evidence that a city has nobody listed: show no row rather than a wrong one.
        if (active) setCities([]);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  if (cities.length === 0) return null;

  return (
    <section aria-label="Browse professionals by city" className="bg-surface border-b border-border">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible">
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
      </div>
    </section>
  );
}
