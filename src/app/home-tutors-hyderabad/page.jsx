import { readPublicTutors } from "@/lib/public-tutors";
import TutorsHyderabadView from "./TutorsHyderabadView";

// Rendered per request so the tutor list reflects the directory at load time.
export const dynamic = "force-dynamic";

const CITY = "Hyderabad";

export default async function HomeTutorsHyderabadPage() {
  const directory = await readPublicTutors(CITY);
  return <TutorsHyderabadView directory={directory} />;
}
