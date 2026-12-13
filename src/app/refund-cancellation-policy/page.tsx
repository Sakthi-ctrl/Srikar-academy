import { LegalPageTemplate } from "@/components/layout/LegalPageTemplate";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Refund & Cancellation Policy | Srikara Academy",
  description:
    "Read Srikara Academy's transparent policy regarding demo sessions, course enrollment cancellations, batch transfers, and fee refunds.",
  path: "/refund-cancellation-policy",
});

export default function RefundCancellationPage() {
  return (
    <LegalPageTemplate
      title="Refund & Cancellation Policy"
      path="/refund-cancellation-policy"
      lastUpdated="April 6, 2026"
      intro="Srikara Academy encourages every prospective learner to attend a free, no-obligation demo session and review the full syllabus before confirming enrollment. This policy outlines cancellation, batch transfer, and refund terms."
      sections={[
        {
          heading: "1. Free Demo & Pre-Enrollment Review",
          body: [
            "Demo sessions carry zero registration fee and zero obligation. Learners are advised to clarify batch timings, mode (Classroom, Live Online, or Hybrid), and prerequisites with our admissions team before paying fees.",
          ],
        },
        {
          heading: "2. Enrollment Cancellation & Refund Eligibility",
          body: [
            "Fees once paid are generally non-refundable once batch access, study materials, or seat allocation has commenced, unless explicitly covered by written programme terms at the time of admission.",
            "Where an exceptional cancellation request is submitted in writing prior to batch commencement, Srikara Academy may evaluate a partial refund after deducting applicable administrative and onboarding costs.",
          ],
        },
        {
          heading: "3. Batch Transfer & Rescheduling",
          body: [
            "If an enrolled learner faces genuine academic or medical scheduling conflicts, Srikara Academy offers reasonable flexibility to transfer to an upcoming batch of the same programme, subject to seat availability and prior written request.",
          ],
        },
        {
          heading: "4. Refund Processing Timeline",
          body: [
            "Approved refunds (if applicable) are processed exclusively to the original payment method within 7 to 14 business days from written approval.",
          ],
        },
      ]}
    />
  );
}
