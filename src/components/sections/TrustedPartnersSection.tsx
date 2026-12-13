import Image from "next/image";

const PARTNER_ROWS = [
  [
    {
      name: "Thiagarajar College",
      logo: "/partners/partner-03.jpg",
    },
    {
      name: "Sankara College of Science & Commerce",
      logo: "/partners/partner-02.jpg",
    },
    {
      name: "Dr. SNS Rajalakshmi College of Arts and Science",
      logo: "/partners/partner-01.jpg",
    },
    {
      name: "Kongunadu Arts and Science College",
      logo: "/partners/partner-05.jpg",
    },
    {
      name: "VLB Janakiammal College of Arts and Science",
      logo: "/partners/partner-06.jpg",
    },
    {
      name: "KG College of Arts and Science (KGCAS)",
      logo: "/partners/partner-04.jpg",
    },
  ],
  [
    {
      name: "PSGR Krishnammal College for Women",
      logo: "/partners/partner-08.jpg",
    },
    {
      name: "FresherByte",
      logo: "/partners/partner-07.jpg",
    },
    {
      name: "Magic Bus",
      logo: "/partners/partner-11.jpg",
    },
    {
      name: "PPG Group of Institutions",
      logo: "/partners/partner-10.jpg",
    },
    {
      name: "Sri Ramalinga Sowdambigai College of Science & Commerce",
      logo: "/partners/partner-09.jpg",
    },
  ],
];

export function TrustedPartnersSection({
  surface = "white",
}: {
  surface?: "white" | "grey";
}) {
  return (
    <section
      className={
        surface === "grey"
          ? "py-16 md:py-20 bg-[#F5F5F5] border-y border-[#E5E5E5]"
          : "py-16 md:py-20 bg-white border-y border-[#E5E5E5]"
      }
    >
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center space-y-3">
          <span className="inline-block rounded-md bg-[#B90012] px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
            Our Partners
          </span>
          <h2 className="heading-2 text-[#111111]">
            Trusted by <span className="text-[#B90012]">Institutions</span>
          </h2>
          <p className="text-sm md:text-base text-[#666666] leading-relaxed">
            Stop struggling with outdated theory. Bridge the gap between college
            and the corporate world with practical training, live projects, and
            dedicated placement support.
          </p>
        </div>

        <div className="mt-10 space-y-5">
          {/* Row 1 (6 logos) */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNER_ROWS[0].map((partner) => (
              <div
                key={partner.name}
                title={partner.name}
                className="flex items-center justify-center rounded-xl border border-[#E5E5E5] bg-white px-4 py-4 h-28 shadow-[0_2px_10px_-4px_rgba(17,17,17,0.05)] transition-all hover:-translate-y-0.5 hover:border-[#B90012]/35 hover:shadow-md"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 16vw"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 (5 logos centered) */}
          <div className="mx-auto max-w-5xl grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {PARTNER_ROWS[1].map((partner) => (
              <div
                key={partner.name}
                title={partner.name}
                className="flex items-center justify-center rounded-xl border border-[#E5E5E5] bg-white px-4 py-4 h-28 shadow-[0_2px_10px_-4px_rgba(17,17,17,0.05)] transition-all hover:-translate-y-0.5 hover:border-[#B90012]/35 hover:shadow-md"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
