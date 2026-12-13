import { LegalPageTemplate } from "@/components/layout/LegalPageTemplate";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | Srikara Academy",
  description:
    "Read how Srikara Training And Placement Academy collects, uses, and safeguards personal and enquiry information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageTemplate
      title="Privacy Policy"
      path="/privacy-policy"
      lastUpdated="April 6, 2026"
      intro="Welcome to Srikara Academy (https://srikaraacademy.com). Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you visit our website or enquire about our training programmes."
      sections={[
        {
          heading: "1. Information We Collect",
          body: [
            "Personal Information: Name, mobile number, email address, and preferred training mode provided voluntarily through demo booking, course enquiry, corporate, or institutional forms.",
            "Academic & Career Information: Course interests, educational background, and training preferences shared during counselling.",
            "Payment Information: Transaction references processed securely via approved payment partners when enrolling in a programme.",
            "Technical Data: Browser type, device metadata, and standard website analytics used to maintain security and improve site performance.",
          ],
        },
        {
          heading: "2. How We Use Your Information",
          body: [
            "We use submitted details to share requested course syllabi, schedule free demo sessions, process admissions, coordinate career support, and improve website usability.",
          ],
        },
        {
          heading: "3. Sharing of Information",
          body: [
            "Srikara Academy does not sell personal data. Information may be shared strictly with internal academic counsellors, trainers, approved payment processors, or legal authorities where required by applicable Indian law.",
          ],
        },
        {
          heading: "4. Data Security & Cookies",
          body: [
            "We apply reasonable administrative and technical safeguards to protect personal records. Cookies and analytics tags may be used to measure website performance; you may manage cookie preferences in your browser settings.",
          ],
        },
        {
          heading: "5. Your Rights",
          body: [
            "You may request access, correction, or deletion of your enquiry information, or opt out of promotional communications at any time by writing to info@srikaraacademy.com or srikaracbe@gmail.com.",
          ],
        },
      ]}
    />
  );
}
