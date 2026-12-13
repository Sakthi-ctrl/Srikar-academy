"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Loader2, Lock } from "lucide-react";
import { SrikaraLogo } from "@/components/brand/SrikaraLogo";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Primitives";

const DEMO_ROLES = [
  { label: "Super Admin", email: "superadmin@srikaraacademy.com" },
  { label: "Content Manager", email: "content@srikaraacademy.com" },
  { label: "Admissions Manager", email: "admissions@srikaraacademy.com" },
  { label: "Marketing Manager", email: "marketing@srikaraacademy.com" },
];

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("superadmin@srikaraacademy.com");
  const [password, setPassword] = React.useState("SrikaraAdmin@2026");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Invalid credentials.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col justify-center py-12 px-4 sm:px-6">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <SrikaraLogo variant="desktop" />
          </div>
          <h1 className="text-2xl font-bold text-[#111111]">
            Srikara CMS &amp; Admissions Portal
          </h1>
          <p className="text-sm text-[#666666]">
            Sign in with your staff role credentials to manage courses,
            content, SEO, and student enquiries.
          </p>
        </div>

        <div className="rounded-3xl border border-[#E5E5E5] bg-white p-7 shadow-sm space-y-5">
          {error && (
            <div className="flex items-center gap-2 rounded-lg border border-[#B90012]/30 bg-[#B90012]/5 p-3 text-xs font-medium text-[#B90012]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#292929]"
              >
                Staff Email
              </label>
              <Input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#292929]"
              >
                Password
              </label>
              <Input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  <span>Sign In to CMS</span>
                </>
              )}
            </Button>
          </form>

          <div className="border-t border-[#E5E5E5] pt-4 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
              Quick Select Staff Role (Demo Credentials)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ROLES.map((r) => (
                <button
                  key={r.email}
                  type="button"
                  onClick={() => {
                    setEmail(r.email);
                    setPassword("SrikaraAdmin@2026");
                  }}
                  className={`rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                    email === r.email
                      ? "border-[#B90012] bg-[#B90012]/5 text-[#B90012]"
                      : "border-[#E5E5E5] bg-[#F5F5F5]/60 text-[#292929] hover:border-[#111111]"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#666666] hover:text-[#111111]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Srikara Academy Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
