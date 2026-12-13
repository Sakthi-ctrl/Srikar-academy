import Image from "next/image";
import Link from "next/link";
import { ACADEMY_INFO } from "@/lib/brand";
import { cn } from "@/lib/utils";

interface SrikaraLogoProps {
  variant?: "desktop" | "mobile" | "footer" | "shield";
  href?: string;
  className?: string;
  priority?: boolean;
}

export function SrikaraLogo({
  variant = "desktop",
  href = "/",
  className,
  priority = false,
}: SrikaraLogoProps) {
  const content = (() => {
    if (variant === "shield") {
      return (
        <Image
          src={ACADEMY_INFO.assets.shieldEmblem}
          alt="Srikara Academy Shield Emblem"
          width={48}
          height={48}
          priority={priority}
          className={cn("h-10 w-10 object-contain shrink-0", className)}
        />
      );
    }

    if (variant === "footer") {
      return (
        <div
          className={cn(
            "inline-flex items-center rounded-xl bg-white/98 px-3 py-2 shadow-sm",
            className
          )}
        >
          <Image
            src={ACADEMY_INFO.assets.logoFooter}
            alt="Srikara Academy — Training And Placement Academy"
            width={220}
            height={87}
            className="h-12 w-auto object-contain"
          />
        </div>
      );
    }

    if (variant === "mobile") {
      return (
        <Image
          src={ACADEMY_INFO.assets.logoHorizontal}
          alt="Srikara Academy — Training And Placement Academy"
          width={175}
          height={69}
          priority={priority}
          className={cn("h-10 w-auto object-contain", className)}
        />
      );
    }

    return (
      <Image
        src={ACADEMY_INFO.assets.logoHorizontal}
        alt="Srikara Academy — Training And Placement Academy"
        width={210}
        height={83}
        priority={priority}
        className={cn("h-12 w-auto object-contain", className)}
      />
    );
  })();

  if (!href) return content;

  return (
    <Link
      href={href}
      aria-label="Srikara Academy Home"
      className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90012] rounded-lg"
    >
      {content}
    </Link>
  );
}
