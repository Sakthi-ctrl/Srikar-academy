import { LegalPageTemplate } from "@/components/layout/LegalPageTemplate";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions | Srikara Academy",
  description:
    "Review the terms and conditions governing website access, course enrollment, intellectual property, and training services at Srikara Academy.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalPageTemplate
      title="Terms & Conditions"
      path="/terms-and-conditions"
      lastUpdated="April 6, 2026"
      intro="By accessing or using the Srikara Academy website (https://srikaraacademy.com) or enrolling in any training programme, you agree to the following Terms & Conditions."
      sections={[
        {
          heading: "1. Lawful Use of Website",
          body: [
            "You agree to use this website solely for lawful educational and enquiry purposes. Automated scraping, unauthorized access attempts, or redistribution of website assets are prohibited.",
          ],
        },
        {
          heading: "2. Course Enrollment & Schedules",
          body: [
            "Course seats and batch allocations are confirmed upon completion of admission formalities and applicable fee payment. Programme schedules, syllabus updates, and faculty assignments may be refined to maintain industry relevance.",
          ],
        },
        {
          heading: "3. Intellectual Property",
          body: [
            "All Srikara Academy logos, trademarks, recorded lessons, lab sheets, project templates, and written course materials remain the intellectual property of Srikara Academy and may not be copied, shared publicly, or resold.",
          ],
        },
        {
          heading: "4. Learner Responsibilities & Career Support",
          body: [
            "Learners agree to provide accurate registration information and maintain respectful classroom conduct. Placement assistance, mock interviews, and referral support are provided based on programme completion, attendance, and assessment readiness, without guaranteeing specific third-party job offers.",
          ],
        },
        {
          heading: "5. Governing Law",
          body: [
            "These Terms & Conditions are governed by the laws of India, with jurisdiction in Coimbatore, Tamil Nadu.",
          ],
        },
      ]}
    />
  );
}
