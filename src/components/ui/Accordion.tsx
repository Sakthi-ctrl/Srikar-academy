"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItemData {
  id: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
}

export function Accordion({
  items,
  defaultOpenFirst = true,
  className,
}: {
  items: AccordionItemData[];
  defaultOpenFirst?: boolean;
  className?: string;
}) {
  const [openId, setOpenId] = React.useState<string | null>(
    defaultOpenFirst && items.length > 0 ? items[0].id : null
  );

  return (
    <div className={cn("divide-y divide-[#E5E5E5] rounded-xl border border-[#E5E5E5] bg-white", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F5F5F5]/70 cursor-pointer"
            >
              <div>
                <span className="block text-sm md:text-base font-semibold text-[#111111]">
                  {item.title}
                </span>
                {item.subtitle && (
                  <span className="mt-0.5 block text-xs text-[#666666]">
                    {item.subtitle}
                  </span>
                )}
              </div>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-[#666666] transition-transform duration-200",
                  isOpen && "rotate-180 text-[#B90012]"
                )}
              />
            </button>
            {isOpen && (
              <div className="border-t border-[#E5E5E5]/70 bg-[#F5F5F5]/40 px-5 py-4 text-sm text-[#292929] leading-relaxed">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
