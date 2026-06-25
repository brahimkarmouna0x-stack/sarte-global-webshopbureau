import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/LegalPage";
import { LEGAL_PRIVACY } from "@/constants/legal";

export const metadata: Metadata = {
  title: `${LEGAL_PRIVACY.titleLead} ${LEGAL_PRIVACY.titleEm} | Webshop Bureau`,
  description: LEGAL_PRIVACY.intro,
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return <LegalPage document={LEGAL_PRIVACY} />;
}
