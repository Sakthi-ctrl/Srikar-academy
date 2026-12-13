import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function Breadcrumb({
  items,
  light = false,
}: {
  items: BreadcrumbItem[];
  light?: boolean;
}) {
  const jsonLd = buildBreadcrumbJsonLd(items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs md:text-sm">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className={
                      light ? "h-3.5 w-3.5 text-white/50" : "h-3.5 w-3.5 text-[#666666]"
                    }
                  />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className={
                      light
                        ? "font-semibold text-white"
                        : "font-semibold text-[#B90012]"
                    }
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className={
                      light
                        ? "text-white/75 hover:text-white transition-colors"
                        : "text-[#666666] hover:text-[#111111] transition-colors"
                    }
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
