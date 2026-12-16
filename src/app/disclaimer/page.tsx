import { Legal } from "@/components/sections/legal";
import { PageHeader } from "@/components/sections/page-header";
import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Read the SmartCity Loan Advisory disclaimer, covering general information, calculator estimates, loan approval and life insurance general advice.",
  alternates: { canonical: "/disclaimer/" },
};

// Text copied from the WordPress site's disclaimer (December 2026).
export default function DisclaimerPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Disclaimer", path: "/disclaimer/" }]} eyebrow="Legal" title="Disclaimer" />
      <Legal>
        <p>SmartCity makes no guarantees, express or implied, about the accuracy, completeness, or reliability of the information presented here. Information on this website is general. For life insurance, see the general advice warning below. Nothing on the website is legal or personal financial advice.</p>
        <p><em>Note: Your full financial situation and requirements need to be considered prior to any offer and acceptance of a loan by individuals.</em></p>
        <p>Please note that the figures shown in our calculators are for general guidance only and don’t represent an offer of finance. Final loan approval depends on the lender’s policies, fees, and terms. The estimates are based on the inputs you provide and are meant to give you an idea of potential outcomes.</p>
        <p>Content provided by SmartCity representatives on social media, including all posts and comments, is intended for general information purposes only. It does not consider your individual objectives, financial situation, or needs. We strongly recommend assessing its suitability to your personal circumstances and reviewing the relevant Product Disclosure Statement (PDS) when financial products are discussed.</p>
        <p>Since 2016, we have been helping Australians turn their dream residential projects into reality, whether it’s a first home, an investment property, or a construction project. Based in Canberra, we proudly serve customers nationwide with a commitment to trust, honesty, and integrity. When providing regulated mortgage broking services, we are subject to the mortgage broker best interests duty.</p>
        <p>{site.compliance.credit}</p>

        <h2>Life insurance general advice</h2>
        <p>{site.compliance.insurance}</p>
        <p>{site.compliance.generalAdvice.replace("Insurance general advice warning: ", "")}</p>
      </Legal>
    </>
  );
}
