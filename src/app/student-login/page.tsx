import Link from "next/link";
import { ArrowLeft, BookOpen, Lock, Phone } from "lucide-react";
import { SrikaraLogo } from "@/components/brand/SrikaraLogo";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge, Input } from "@/components/ui/Primitives";
import { Button, buttonVariants } from "@/components/ui/Button";
import { ACADEMY_INFO } from "@/lib/brand";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Student Portal Login | Srikara Academy",
  description:
    "Access your enrolled Srikara Academy course materials, syllabus modules, and student resources.",
  path: "/student-login",
});

export default function StudentLoginPage() {
  return (
    <section className="py-12 md:py-16 bg-[#F5F5F5] min-h-[70vh]">
      <div className="container-page max-w-4xl">
        <Breadcrumb
          items={[
            { name: "Home", path: "/" },
            { name: "Student Login", path: "/student-login" },
          ]}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 rounded-3xl border border-[#E5E5E5] bg-white p-7 md:p-9 shadow-sm space-y-6">
            <div className="space-y-2">
              <SrikaraLogo variant="mobile" />
              <Badge variant="crimson">Learner Access</Badge>
              <h1 className="heading-3 text-[#111111]">Student Portal Login</h1>
              <p className="text-sm text-[#666666]">
                Sign in with your enrolled Srikara Academy email or student ID
                to access course syllabi, lab guides, and recorded walkthroughs.
              </p>
            </div>

            <form action="/courses" method="get" className="space-y-4">
              <div>
                <label
                  htmlFor="student-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#292929]"
                >
                  Student Email or Registration ID
                </label>
                <Input
                  id="student-email"
                  type="email"
                  required
                  placeholder="learner@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="student-password"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#292929]"
                >
                  Password
                </label>
                <Input
                  id="student-password"
                  type="password"
                  required
                  placeholder="Enter your password"
                />
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                <Lock className="h-4 w-4" />
                <span>Sign In to Student Portal</span>
              </Button>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E5] pt-4 text-xs text-[#666666]">
              <span>
                Need login assistance? Call{" "}
                <a
                  href={ACADEMY_INFO.phoneHref}
                  className="font-semibold text-[#B90012] hover:underline"
                >
                  {ACADEMY_INFO.phoneDisplay}
                </a>
              </span>
              <Link
                href="/admin/login"
                className="font-semibold text-[#111111] hover:text-[#B90012] hover:underline"
              >
                Staff CMS Login →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl border border-[#E5E5E5] bg-white p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B90012]/10 text-[#B90012]">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-[#111111]">
                Not Enrolled Yet?
              </h2>
              <p className="text-sm text-[#666666] leading-relaxed">
                Explore our practical training tracks or book a free demo
                session with our Coimbatore faculty team.
              </p>
              <div className="pt-2 flex flex-wrap gap-2.5">
                <Link
                  href="/courses"
                  className={buttonVariants({ variant: "secondary", size: "sm" })}
                >
                  All Courses
                </Link>
                <Link
                  href="/book-demo"
                  className={buttonVariants({ variant: "primary", size: "sm" })}
                >
                  Book a Free Demo
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-[#E5E5E5] bg-[#111111] p-6 text-white space-y-2">
              <div className="flex items-center gap-2 text-[#F2B400] text-xs font-bold uppercase tracking-wider">
                <Phone className="h-4 w-4" />
                <span>Admissions &amp; Student Desk</span>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                {ACADEMY_INFO.hours}
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-[#F2B400] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Homepage</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
