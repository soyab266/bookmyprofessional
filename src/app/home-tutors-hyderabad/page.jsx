import { readPublicTutors } from "@/lib/public-tutors";
import { readPublicSocial } from "@/lib/public-social";
import TutorsHyderabadView from "./TutorsHyderabadView";

// Rendered per request so the tutor list reflects the directory at load time.
// Tutors come from the public API with the directory's own visibility rule
// (active, verified, approved), so the page never lists a profile the
// directory would hide.
export const dynamic = "force-dynamic";

const CITY = "Hyderabad";

export default async function HomeTutorsHyderabadPage() {
  const [directory, social] = await Promise.all([readPublicTutors(CITY), readPublicSocial()]);
  return <TutorsHyderabadView directory={directory} social={social} />;
}
