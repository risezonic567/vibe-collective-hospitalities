import LegalPage from "@/components/LegalPage";
import { terms } from "@/data/legalData";

export const metadata = { title: "Terms and Conditions | Vibe Collective Hospitality" };

export default function Page() {
  return <LegalPage title="Terms and Conditions" sections={terms} />;
}