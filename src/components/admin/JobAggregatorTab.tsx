"use client";

import * as React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  ExternalLink,
  Link2,
  Loader2,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge, Input, Select, Textarea } from "@/components/ui/Primitives";
import type {
  EmploymentType,
  JobImportLog,
  JobListing,
  JobProviderType,
  JobSource,
  JobSourcePlatform,
  JobStatus,
} from "@/lib/jobs-types";

type SubTab = "listings" | "submit" | "sources" | "logs";

export function JobAggregatorTab() {
  const [subTab, setSubTab] = React.useState<SubTab>("listings");
  const [storageMode, setStorageMode] = React.useState<"mongodb" | "local-json">("local-json");
  const [jobs, setJobs] = React.useState<JobListing[]>([]);
  const [sources, setSources] = React.useState<JobSource[]>([]);
  const [logs, setLogs] = React.useState<JobImportLog[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [statusFilter, setStatusFilter] = React.useState<"ALL" | JobStatus>("ALL");
  const [busyMsg, setBusyMsg] = React.useState<string | null>(null);
  const [toast, setToast] = React.useState<{ ok: boolean; text: string } | null>(null);

  // Manual URL submission form state
  const [mTitle, setMTitle] = React.useState("");
  const [mCompany, setMCompany] = React.useState("");
  const [mLocation, setMLocation] = React.useState("Coimbatore, Tamil Nadu");
  const [mUrl, setMUrl] = React.useState("");
  const [mPlatform, setMPlatform] = React.useState<JobSourcePlatform>("LinkedIn");
  const [mExp, setMExp] = React.useState("0–2 Years");
  const [mType, setMType] = React.useState<EmploymentType>("Full-Time");
  const [mSalary, setMSalary] = React.useState("");
  const [mSkills, setMSkills] = React.useState("");
  const [mDesc, setMDesc] = React.useState("");
  const [mVerify, setMVerify] = React.useState(true);

  // New Source form state
  const [sName, setSName] = React.useState("");
  const [sPlatform, setSPlatform] = React.useState<JobSourcePlatform>("Authorized API");
  const [sProvider, setSProvider] = React.useState<JobProviderType>("AUTHORIZED_JSON_FEED");
  const [sEndpoint, setSEndpoint] = React.useState("");
  const [sAttribution, setSAttribution] = React.useState("");

  const loadData = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/jobs");
      if (res.ok) {
        const json = await res.json();
        setStorageMode(json.storageMode);
        setJobs(json.jobs || []);
        setSources(json.sources || []);
        setLogs(json.logs || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/jobs")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (cancelled || !json) return;
        setStorageMode(json.storageMode);
        setJobs(json.jobs || []);
        setSources(json.sources || []);
        setLogs(json.logs || []);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const syncAll = async () => {
    setBusyMsg("Syncing authorized sources...");
    setToast(null);
    try {
      const res = await fetch("/api/jobs/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ force: true }),
      });
      const json = await res.json();
      if (res.ok) {
        setToast({
          ok: true,
          text: `Synced ${json.logs?.length ?? 0} authorized source(s).`,
        });
        await loadData();
      } else {
        setToast({ ok: false, text: json.error || "Sync failed." });
      }
    } finally {
      setBusyMsg(null);
    }
  };

  const purgeExpired = async () => {
    setBusyMsg("Removing expired listings...");
    try {
      const res = await fetch("/api/admin/jobs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "purge-expired" }),
      });
      const json = await res.json();
      setToast({
        ok: res.ok,
        text: `Removed ${json.removed ?? 0} expired job(s).`,
      });
      await loadData();
    } finally {
      setBusyMsg(null);
    }
  };

  const verifyJobLink = async (job: JobListing) => {
    setBusyMsg(`Verifying ${job.companyName}...`);
    try {
      const res = await fetch("/api/admin/jobs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "verify",
          id: job.id,
          applyUrl: job.applyUrl,
        }),
      });
      const json = await res.json();
      setToast({
        ok: Boolean(json.check?.reachable),
        text: json.check?.reachable
          ? `Link verified (HTTP ${json.check?.statusCode ?? 200}).`
          : `Link flagged: ${json.check?.reason || "Unreachable"}.`,
      });
      await loadData();
    } finally {
      setBusyMsg(null);
    }
  };

  const setJobStatus = async (id: string, status: JobStatus) => {
    await fetch("/api/admin/jobs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "status", id, status }),
    });
    await loadData();
  };

  const deleteJob = async (id: string) => {
    await fetch(`/api/admin/jobs?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    await loadData();
  };

  const submitManualJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyMsg("Validating & publishing job...");
    setToast(null);
    try {
      const res = await fetch("/api/admin/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: mTitle,
          companyName: mCompany,
          location: mLocation,
          applyUrl: mUrl,
          sourcePlatform: mPlatform,
          experienceLevel: mExp,
          employmentType: mType,
          salaryDisplay: mSalary || undefined,
          skills: mSkills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          description: mDesc,
          verifyLink: mVerify,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setToast({ ok: false, text: json.error || "Failed to add job." });
      } else {
        setToast({
          ok: true,
          text: `Published "${json.job?.title}" with duplicate check passed.`,
        });
        setMTitle("");
        setMCompany("");
        setMUrl("");
        setMSalary("");
        setMSkills("");
        setMDesc("");
        setSubTab("listings");
        await loadData();
      }
    } finally {
      setBusyMsg(null);
    }
  };

  const toggleSource = async (src: JobSource) => {
    await fetch("/api/admin/job-sources", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: src.id, enabled: !src.enabled }),
    });
    await loadData();
  };

  const syncSingleSource = async (id: string) => {
    setBusyMsg("Syncing source...");
    try {
      const res = await fetch("/api/admin/job-sources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sync", id, force: true }),
      });
      const json = await res.json();
      setToast({
        ok: json.log?.status !== "FAILED",
        text: json.log?.message || "Source sync finished.",
      });
      await loadData();
    } finally {
      setBusyMsg(null);
    }
  };

  const createSource = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyMsg("Saving data source...");
    try {
      const res = await fetch("/api/admin/job-sources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: sName,
          platform: sPlatform,
          providerType: sProvider,
          apiEndpoint: sEndpoint || undefined,
          licensedAttribution: sAttribution,
          enabled: true,
        }),
      });
      const json = await res.json();
      if (res.ok) {
        setToast({ ok: true, text: `Added source "${json.source?.name}".` });
        setSName("");
        setSEndpoint("");
        setSAttribution("");
        await loadData();
      } else {
        setToast({ ok: false, text: json.error || "Failed to add source." });
      }
    } finally {
      setBusyMsg(null);
    }
  };

  const counts = React.useMemo(() => {
    return {
      published: jobs.filter((j) => j.status === "PUBLISHED").length,
      expired: jobs.filter((j) => j.status === "EXPIRED").length,
      broken: jobs.filter((j) => j.status === "BROKEN_LINK").length,
      duplicate: jobs.filter((j) => j.status === "DUPLICATE").length,
    };
  }, [jobs]);

  const filteredJobs = React.useMemo(() => {
    if (statusFilter === "ALL") return jobs;
    return jobs.filter((j) => j.status === statusFilter);
  }, [jobs, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Header + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold text-[#111111]">
              Job Aggregator &amp; Placement Feed
            </h2>
            <Badge variant={storageMode === "mongodb" ? "gold" : "outline"}>
              <Database className="mr-1 h-3 w-3" />
              {storageMode === "mongodb" ? "MongoDB Active" : "Local JSON Store"}
            </Badge>
          </div>
          <p className="mt-1 text-xs text-[#666666]">
            Manage authorized APIs, manual job URLs, duplicate detection, link health, and expired listings.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            onClick={purgeExpired}
            disabled={Boolean(busyMsg)}
          >
            <Trash2 className="h-4 w-4" />
            <span>Purge Expired ({counts.expired})</span>
          </Button>
          <Button
            type="button"
            onClick={syncAll}
            disabled={Boolean(busyMsg)}
          >
            {busyMsg ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            <span>{busyMsg || "Sync Authorized Sources"}</span>
          </Button>
        </div>
      </div>

      {toast && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold ${
            toast.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {toast.ok ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertTriangle className="h-4 w-4 shrink-0" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {[
          { label: "Published Jobs", val: counts.published },
          { label: "Expired Jobs", val: counts.expired },
          { label: "Broken Links", val: counts.broken },
          { label: "Duplicates", val: counts.duplicate },
          { label: "Authorized Sources", val: sources.length },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-[#E5E5E5] bg-white p-4"
          >
            <p className="text-xs text-[#666666]">{kpi.label}</p>
            <p className="mt-1 text-2xl font-extrabold text-[#111111]">
              {kpi.val}
            </p>
          </div>
        ))}
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 border-b border-[#E5E5E5] pb-3">
        {(
          [
            { id: "listings", label: `Listings (${jobs.length})` },
            { id: "submit", label: "+ Submit Job URL" },
            { id: "sources", label: `Data Sources (${sources.length})` },
            { id: "logs", label: `Import Logs (${logs.length})` },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              subTab === t.id
                ? "bg-[#111111] text-white"
                : "bg-[#F5F5F5] text-[#292929] hover:bg-[#EAEAEA]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Subtab 1: Listings */}
      {subTab === "listings" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {(["ALL", "PUBLISHED", "EXPIRED", "BROKEN_LINK", "DUPLICATE"] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                    statusFilter === st
                      ? "bg-[#B5121B] text-white"
                      : "border border-[#E5E5E5] bg-white text-[#292929]"
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>

          {loading ? (
            <p className="text-sm text-[#666666]">Loading job listings...</p>
          ) : (
            <div className="space-y-3">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col gap-3 rounded-xl border border-[#E5E5E5] bg-white p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#111111]">
                        {job.title}
                      </span>
                      <Badge
                        variant={
                          job.status === "PUBLISHED"
                            ? "gold"
                            : job.status === "BROKEN_LINK"
                            ? "crimson"
                            : "outline"
                        }
                      >
                        {job.status}
                      </Badge>
                      <span className="rounded bg-[#F5F5F5] px-2 py-0.5 text-[11px] font-medium text-[#444444]">
                        {job.sourcePlatform}
                      </span>
                    </div>
                    <p className="text-xs text-[#666666]">
                      {job.companyName} · {job.location} · Verified{" "}
                      {job.lastVerifiedAt.slice(0, 10)}
                    </p>
                    <a
                      href={job.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B5121B] hover:underline"
                    >
                      <Link2 className="h-3 w-3" />
                      {job.applyUrl.slice(0, 70)}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => verifyJobLink(job)}
                      className="rounded-lg border border-[#E5E5E5] px-3 py-1.5 text-xs font-semibold text-[#111111] hover:border-[#111111] cursor-pointer"
                    >
                      Verify URL
                    </button>
                    {job.status !== "PUBLISHED" ? (
                      <button
                        type="button"
                        onClick={() => setJobStatus(job.id, "PUBLISHED")}
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                      >
                        Publish
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setJobStatus(job.id, "EXPIRED")}
                        className="rounded-lg border border-[#E5E5E5] px-3 py-1.5 text-xs font-semibold text-[#666666] cursor-pointer"
                      >
                        Mark Expired
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteJob(job.id)}
                      className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                      aria-label="Delete job"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Subtab 2: Manual URL Submission */}
      {subTab === "submit" && (
        <form
          onSubmit={submitManualJob}
          className="rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4 max-w-3xl"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[#B5121B]">
            <ShieldCheck className="h-4 w-4" />
            <span>
              Submit Authorized Job URL (Duplicate &amp; URL Validation Automatic)
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-[#292929]">
                Job Title *
              </label>
              <Input
                required
                value={mTitle}
                onChange={(e) => setMTitle(e.target.value)}
                placeholder="e.g., Junior Python Developer"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#292929]">
                Company Name *
              </label>
              <Input
                required
                value={mCompany}
                onChange={(e) => setMCompany(e.target.value)}
                placeholder="e.g., Zoho Corporation"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#292929]">
              Official Apply URL (LinkedIn / Naukri / Indeed / Company Careers) *
            </label>
            <Input
              type="url"
              required
              value={mUrl}
              onChange={(e) => setMUrl(e.target.value)}
              placeholder="https://www.linkedin.com/jobs/view/..."
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-[#292929]">
                Source Platform
              </label>
              <Select
                value={mPlatform}
                onChange={(e) => setMPlatform(e.target.value as JobSourcePlatform)}
              >
                <option value="LinkedIn">LinkedIn</option>
                <option value="Naukri">Naukri</option>
                <option value="Indeed">Indeed</option>
                <option value="Foundit">Foundit</option>
                <option value="Internshala">Internshala</option>
                <option value="Company Careers">Company Careers</option>
              </Select>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#292929]">
                Location *
              </label>
              <Input
                required
                value={mLocation}
                onChange={(e) => setMLocation(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#292929]">
                Employment Type
              </label>
              <Select
                value={mType}
                onChange={(e) => setMType(e.target.value as EmploymentType)}
              >
                <option value="Full-Time">Full-Time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
                <option value="Part-Time">Part-Time</option>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-[#292929]">
                Experience *
              </label>
              <Input
                required
                value={mExp}
                onChange={(e) => setMExp(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#292929]">
                Salary (Optional)
              </label>
              <Input
                value={mSalary}
                onChange={(e) => setMSalary(e.target.value)}
                placeholder="e.g., ₹4.0 – ₹6.0 LPA"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#292929]">
                Skills (comma-separated)
              </label>
              <Input
                value={mSkills}
                onChange={(e) => setMSkills(e.target.value)}
                placeholder="Java, Spring Boot, SQL"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#292929]">
              Job Description *
            </label>
            <Textarea
              required
              rows={3}
              value={mDesc}
              onChange={(e) => setMDesc(e.target.value)}
              placeholder="Concise summary of role responsibilities and eligibility..."
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-[#292929] cursor-pointer">
            <input
              type="checkbox"
              checked={mVerify}
              onChange={(e) => setMVerify(e.target.checked)}
              className="accent-[#B5121B]"
            />
            <span>Verify HTTP link reachability before publishing</span>
          </label>

          <Button type="submit" disabled={Boolean(busyMsg)}>
            <Plus className="h-4 w-4" />
            <span>Validate &amp; Publish Job</span>
          </Button>
        </form>
      )}

      {/* Subtab 3: Data Sources */}
      {subTab === "sources" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-3">
            {sources.map((src) => (
              <div
                key={src.id}
                className="rounded-xl border border-[#E5E5E5] bg-white p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#111111]">
                      {src.name}
                    </h3>
                    <p className="text-xs text-[#666666]">
                      {src.providerType} · Rate limit: {src.rateLimitPerHour}/hr · Interval:{" "}
                      {src.syncIntervalMinutes}m
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleSource(src)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                        src.enabled
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-[#F5F5F5] text-[#666666]"
                      }`}
                    >
                      {src.enabled ? "Enabled" : "Paused"}
                    </button>
                    {src.providerType !== "MANUAL_URLS" && (
                      <button
                        type="button"
                        onClick={() => syncSingleSource(src.id)}
                        className="rounded-lg bg-[#111111] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                      >
                        Sync Now
                      </button>
                    )}
                  </div>
                </div>
                {src.lastSyncMessage && (
                  <p className="text-[11px] text-[#555555]">
                    Last sync ({src.lastSyncStatus}): {src.lastSyncMessage}
                  </p>
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={createSource}
            className="lg:col-span-5 rounded-xl border border-[#E5E5E5] bg-white p-5 space-y-3 h-fit"
          >
            <h3 className="text-sm font-bold text-[#111111]">
              Add Authorized Feed / API Source
            </h3>
            <Input
              required
              value={sName}
              onChange={(e) => setSName(e.target.value)}
              placeholder="Source Name (e.g., Adzuna India)"
            />
            <Select
              value={sProvider}
              onChange={(e) => setSProvider(e.target.value as JobProviderType)}
            >
              <option value="AUTHORIZED_JSON_FEED">Authorized JSON Feed</option>
              <option value="ADZUNA_API">Adzuna Official API</option>
              <option value="REMOTIVE_API">Remotive Public API</option>
              <option value="ARBEITNOW_API">Arbeitnow Public API</option>
            </Select>
            <Select
              value={sPlatform}
              onChange={(e) => setSPlatform(e.target.value as JobSourcePlatform)}
            >
              <option value="Authorized API">Authorized API</option>
              <option value="Company Careers">Company Careers</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Naukri">Naukri</option>
              <option value="Indeed">Indeed</option>
            </Select>
            <Input
              type="url"
              value={sEndpoint}
              onChange={(e) => setSEndpoint(e.target.value)}
              placeholder="Authorized API / Feed URL (optional for Adzuna)"
            />
            <Input
              required
              value={sAttribution}
              onChange={(e) => setSAttribution(e.target.value)}
              placeholder="Required Attribution (e.g., Source: Adzuna)"
            />
            <Button type="submit" className="w-full">
              Save Authorized Source
            </Button>
          </form>
        </div>
      )}

      {/* Subtab 4: Import Logs & Failed URLs */}
      {subTab === "logs" && (
        <div className="space-y-3">
          {logs.map((log) => (
            <div
              key={log.id}
              className="rounded-xl border border-[#E5E5E5] bg-white p-4 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#111111]">
                    {log.sourceName}
                  </span>
                  <Badge
                    variant={
                      log.status === "SUCCESS"
                        ? "gold"
                        : log.status === "FAILED"
                        ? "crimson"
                        : "outline"
                    }
                  >
                    {log.status}
                  </Badge>
                </div>
                <span className="text-xs text-[#666666]">
                  {log.startedAt.slice(0, 19).replace("T", " ")} UTC
                </span>
              </div>
              <p className="text-xs text-[#444444]">{log.message}</p>
              {log.failedUrls.length > 0 && (
                <div className="rounded-lg bg-red-50 p-2.5 text-[11px] text-red-800 space-y-1">
                  {log.failedUrls.map((f, i) => (
                    <p key={i}>
                      Failed URL: {f.url} — {f.reason}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
