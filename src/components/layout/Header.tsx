"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import {
  LogIn,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { SrikaraLogo } from "@/components/brand/SrikaraLogo";
import { buttonVariants } from "@/components/ui/Button";
import { ACADEMY_INFO } from "@/lib/brand";
import type { Course, CourseCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "All Courses", href: "/courses" },
  { label: "Careers", href: "/careers" },
  { label: "Blogs", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export function Header({
  categories: _categories = [],
  courses: _courses = [],
}: {
  categories?: CourseCategory[];
  courses?: Course[];
}) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);

  const [mobileMenuPath, setMobileMenuPath] = React.useState<string | null>(
    null
  );
  const mobileOpen = mobileMenuPath === pathname;

  const lastYRef = React.useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = lastYRef.current;
    // Hysteresis prevents rapid toggling near the scroll threshold
    if (latest > 40) {
      setScrolled(true);
    } else if (latest < 10) {
      setScrolled(false);
    }

    if (!mobileOpen) {
      if (latest > 160 && latest > prev + 12) {
        setHidden(true);
      } else if (latest < prev - 12 || latest < 80) {
        setHidden(false);
      }
    }
    lastYRef.current = latest;
  });

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <motion.header
      animate={prefersReduced ? undefined : { y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-200",
        scrolled
          ? "border-[#E5E5E5]/90 bg-white/95 backdrop-blur-lg shadow-[0_6px_24px_-6px_rgba(17,17,17,0.09)]"
          : "border-[#E5E5E5] bg-white/95 backdrop-blur-md shadow-[0_2px_12px_-4px_rgba(17,17,17,0.05)]"
      )}
    >
      <div className="container-page relative flex h-16 lg:h-[72px] items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="shrink-0">
          <div className="hidden sm:block">
            <SrikaraLogo
              variant="desktop"
              priority
              className="h-10 w-auto"
            />
          </div>
          <div className="sm:hidden">
            <SrikaraLogo variant="mobile" priority />
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 lg:gap-3 text-[14.5px] font-medium text-[#111111] whitespace-nowrap"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "whitespace-nowrap rounded-lg px-3 py-2 transition-colors hover:text-[#B5121B]",
                isActive(item.href) && "font-semibold text-[#B5121B]"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions: Phone + Student Login + Mobile Menu */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ACADEMY_INFO.phoneHref}
            className="hidden xl:inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#F5F5F5]/80 px-3 py-1.5 text-xs font-semibold text-[#111111] transition-colors hover:border-[#B5121B]/40 hover:text-[#B5121B]"
          >
            <Phone className="h-3.5 w-3.5 text-[#B5121B]" />
            <span>{ACADEMY_INFO.phoneDisplay}</span>
          </a>

          <Link
            href="/student-login"
            className={buttonVariants({
              variant: "primary",
              size: "md",
              className:
                "hidden sm:inline-flex whitespace-nowrap px-4 lg:px-5 bg-[#B5121B] hover:bg-[#8F0010]",
            })}
          >
            <LogIn className="h-4 w-4 shrink-0" />
            <span>Student Login</span>
          </Link>

          <button
            type="button"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileMenuPath(mobileOpen ? null : pathname)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#111111] hover:bg-[#F5F5F5] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E5E5] bg-white">
          <nav
            aria-label="Mobile Navigation"
            className="container-page py-4 space-y-1"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block rounded-lg px-3 py-2.5 text-base font-medium text-[#111111] hover:bg-[#F5F5F5]",
                  isActive(item.href) && "font-semibold text-[#B5121B]"
                )}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3 border-t border-[#E5E5E5] space-y-2.5">
              <Link
                href="/student-login"
                className={buttonVariants({
                  variant: "primary",
                  size: "lg",
                  className: "w-full bg-[#B5121B]",
                })}
              >
                <LogIn className="h-4 w-4" />
                <span>Student Login</span>
              </Link>

              <a
                href={ACADEMY_INFO.phoneHref}
                className="flex items-center justify-center gap-2 rounded-lg border border-[#E5E5E5] bg-[#F5F5F5] px-4 py-2.5 text-sm font-semibold text-[#111111]"
              >
                <Phone className="h-4 w-4 text-[#B5121B]" />
                <span>{ACADEMY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </motion.header>
  );
}
