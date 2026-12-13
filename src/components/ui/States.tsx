import Link from "next/link";
import { Loader2, SearchX } from "lucide-react";
import { buttonVariants } from "@/components/ui/Button";

export function LoadingState({ label = "Loading content..." }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-2xl border border-[#E5E5E5] bg-white px-6 py-16 text-center"
    >
      <Loader2 className="h-8 w-8 animate-spin text-[#B90012]" />
      <p className="mt-3 text-sm font-medium text-[#666666]">{label}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  onReset,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onReset?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E5E5] bg-[#F5F5F5]/60 px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#E5E5E5] text-[#B90012]">
        <SearchX className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-lg font-bold text-[#111111]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#666666]">{description}</p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className={buttonVariants({ variant: "secondary", size: "sm", className: "mt-5" })}
        >
          {actionLabel || "Reset Filters"}
        </button>
      )}
      {!onReset && actionHref && actionLabel && (
        <Link
          href={actionHref}
          className={buttonVariants({ variant: "primary", size: "sm", className: "mt-5" })}
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
