"use client";

import { usePathname } from "next/navigation";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { ConversionOverlays } from "@/components/layout/ConversionOverlays";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SrikaraChatbot } from "@/components/chatbot/SrikaraChatbot";
import {
  CustomCursor,
  LenisSmoothScroll,
  ScrollProgressBar,
} from "@/components/ui/MotionPrimitives";
import type { Course, CourseCategory } from "@/lib/types";

export function SiteChrome({
  children,
  categories,
  courses,
  announcementText,
}: {
  children: React.ReactNode;
  categories: CourseCategory[];
  courses: Course[];
  announcementText?: string;
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white pb-14 text-[#111111] lg:pb-0">
      <LenisSmoothScroll />
      <ScrollProgressBar />
      <CustomCursor />
      <AnnouncementBar text={announcementText} />
      <Header categories={categories} courses={courses} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer categories={categories} />
      <ConversionOverlays />
      <SrikaraChatbot />
    </div>
  );
}
