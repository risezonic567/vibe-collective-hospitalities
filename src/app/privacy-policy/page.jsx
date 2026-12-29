import LegalPage from "@/components/LegalPage";
import { privacy } from "@/data/legalData";

export const metadata = { title: "Privacy Policy | Vibe Collective Hospitality" };

export default function Page() {
  return <LegalPage title="Privacy Policy" sections={privacy} />;
}