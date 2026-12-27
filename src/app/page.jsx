import HomePageClient from "@/components/HomePageClient";
import CityChips from "@/components/CityChips";

// The homepage stays prerendered. The city row is read at build and on each
// revalidation, so the chips are in the first HTML a crawler gets (no JavaScript
// needed) and still follow the directory as supply grows.
export const revalidate = 300;

export default function HomePage() {
  return <HomePageClient cityStrip={<CityChips />} />;
}
