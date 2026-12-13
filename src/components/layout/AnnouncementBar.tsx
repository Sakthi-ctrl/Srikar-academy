import Link from "next/link";
import { Award, Sparkles } from "lucide-react";
import { ACADEMY_INFO } from "@/lib/brand";

export function AnnouncementBar({ text }: { text?: string }) {
  const tickerItems = [
    text || ACADEMY_INFO.announcementText,
    "New Weekday & Weekend Batches Open in Gandhipuram, Coimbatore + Live Online",
    "Official Zoho Partner for Zoho Books Training & Certification",
    "94% Placement Track Record · 0% EMI & Free Career Counselling Available",
  ];

  return (
    <div className="relative overflow-hidden border-b border-white/10 bg-[#111111] py-1.5 text-xs text-white">
      <div className="container-page flex items-center gap-3">
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#B5121B] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
          <Sparkles className="h-3 w-3 text-[#F2B400]" />
          Admissions Open
        </span>

        {/* Auto-scrolling slim ticker */}
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
          <div className="animate-ticker items-center gap-10 whitespace-nowrap">
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2.5 font-medium text-white/90"
              >
                <Award className="h-3.5 w-3.5 shrink-0 text-[#F2B400]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

        <Link
          href="/book-demo"
          className="hidden shrink-0 items-center gap-1 font-semibold text-[#F2B400] hover:underline sm:inline-flex"
        >
          Book Free Demo →
        </Link>
      </div>
    </div>
  );
}
