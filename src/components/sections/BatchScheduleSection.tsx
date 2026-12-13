"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Calendar, Clock, MapPin } from "lucide-react";

const UPCOMING_BATCHES = [
  {
    track: "Full Stack & GenAI (Java / Python)",
    schedule: "Mon – Fri · 10:00 AM – 01:00 PM",
    mode: "Coimbatore Classroom + Live Online",
    seatsLeft: "4 Seats Left",
  },
  {
    track: "Zoho Books Official + Tally Prime & GST",
    schedule: "Mon – Fri · 02:30 PM – 05:00 PM",
    mode: "Gandhipuram Campus",
    seatsLeft: "6 Seats Left",
  },
  {
    track: "Data Analytics & Power BI",
    schedule: "Sat – Sun · 09:30 AM – 01:30 PM",
    mode: "Weekend Working Pro Batch",
    seatsLeft: "5 Seats Left",
  },
  {
    track: "AI Digital Marketing & UI/UX Figma",
    schedule: "Mon – Fri · 06:30 PM – 08:30 PM",
    mode: "Evening Hybrid Batch",
    seatsLeft: "3 Seats Left",
  },
];

const FEE_TRACKS = [
  { id: "accounting", label: "Zoho Books, Tally & GST", fee: 18500 },
  { id: "marketing", label: "Digital Marketing & UI/UX", fee: 24500 },
  { id: "analytics", label: "Data Analytics & Power BI", fee: 32000 },
  { id: "fullstack", label: "Full Stack & GenAI Mastery", fee: 42000 },
];

export function BatchScheduleSection() {
  const [selectedFeeId, setSelectedFeeId] = React.useState("fullstack");
  const [tenure, setTenure] = React.useState<3 | 6 | 9>(6);
  const [upfront, setUpfront] = React.useState(5000);

  const selectedTrack =
    FEE_TRACKS.find((t) => t.id === selectedFeeId) ?? FEE_TRACKS[3];
  const financedAmount = Math.max(0, selectedTrack.fee - upfront);
  const monthlyEmi = Math.round(financedAmount / tenure);

  return (
    <section
      aria-labelledby="batch-emi-heading"
      className="border-b border-[#E5E5E5] bg-[#F5F5F5]/75 py-16 md:py-24"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Upcoming Batch Schedule */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B5121B]/20 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Upcoming Batches</span>
            </div>
            <h2
              id="batch-emi-heading"
              className="heading-2 mt-3 text-[#111111]"
            >
              Coimbatore & Live Online{" "}
              <span className="text-[#B5121B]">Batch Schedule</span>
            </h2>
            <p className="mt-2 text-sm text-[#666666]">
              Small-group batches starting every Monday & Saturday at MM Towers,
              Gandhipuram.
            </p>

            <div className="mt-6 space-y-3.5">
              {UPCOMING_BATCHES.map((batch) => (
                <div
                  key={batch.track}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-5 shadow-2xs transition-all hover:border-[#B5121B]/40 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-extrabold text-[#111111]">
                        {batch.track}
                      </h3>
                      <span className="rounded-full bg-[#B5121B]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#B5121B]">
                        {batch.seatsLeft}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#666666]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#B5121B]" />
                        {batch.schedule}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#F2B400]" />
                        {batch.mode}
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/book-demo"
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#111111] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#B5121B]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#F2B400]" />
                    <span>Reserve Seat</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive 0% EMI & Fee Estimator */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#E5E5E5] bg-white p-6 shadow-md md:p-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B5121B]">
                <Calculator className="h-4 w-4" />
                <span>0% EMI & Fee Estimator</span>
              </div>
              <h3 className="mt-2 text-xl font-extrabold text-[#111111]">
                Plan Your Learning Investment
              </h3>
              <p className="mt-1 text-xs text-[#666666]">
                Flexible 0% interest monthly instalments available for all
                career tracks.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#111111]">
                    Select Course Track
                  </label>
                  <select
                    value={selectedFeeId}
                    onChange={(e) => setSelectedFeeId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5 text-sm font-semibold text-[#111111] focus:border-[#B5121B] focus:outline-none"
                  >
                    {FEE_TRACKS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label} (₹{t.fee.toLocaleString("en-IN")})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#111111]">
                    <label htmlFor="upfront-range">Registration / Down Payment</label>
                    <span className="text-[#B5121B]">
                      ₹{upfront.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <input
                    id="upfront-range"
                    type="range"
                    min={2000}
                    max={Math.min(15000, selectedTrack.fee - 3000)}
                    step={500}
                    value={upfront}
                    onChange={(e) => setUpfront(Number(e.target.value))}
                    className="mt-2 w-full accent-[#B5121B] cursor-pointer"
                  />
                </div>

                <div>
                  <span className="block text-xs font-bold text-[#111111]">
                    Instalment Tenure (0% Interest)
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {([3, 6, 9] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setTenure(m)}
                        className={`rounded-xl border py-2 text-xs font-bold transition-colors cursor-pointer ${
                          tenure === m
                            ? "border-[#B5121B] bg-[#B5121B] text-white"
                            : "border-[#E5E5E5] bg-[#F5F5F5] text-[#111111] hover:border-[#111111]"
                        }`}
                      >
                        {m} Months
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#111111] p-5 text-white">
                  <div className="flex items-center justify-between text-xs text-white/70">
                    <span>Estimated Monthly EMI</span>
                    <span>0% Interest</span>
                  </div>
                  <p className="mt-1 text-3xl font-extrabold text-[#F2B400]">
                    ₹{monthlyEmi.toLocaleString("en-IN")}
                    <span className="text-sm font-medium text-white/75">
                      {" "}
                      / month
                    </span>
                  </p>
                  <p className="mt-1 text-[11px] text-white/65">
                    Total Fee: ₹{selectedTrack.fee.toLocaleString("en-IN")} ·
                    Scholarship discounts available for merit students.
                  </p>
                </div>

                <Link
                  href="/book-demo"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#B5121B] py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#8F0010]"
                >
                  <span>Apply for Scholarship & Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
