"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/Footer/footer";
import {
  Check,
  X,
  Search,
  Mail,
  Phone,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Users,
  ExternalLink,
  AlertCircle,
  GraduationCap,
  Video,
  RefreshCw,
  LogOut,
  Globe,
} from "lucide-react";

type SubmissionStatus = "pending" | "accepted" | "rejected";

type BookingSubmission = {
  id: string;
  name: string;
  email: string;
  mobile: string;
  projectType: string;
  message: string;
  status: SubmissionStatus;
  submittedAt: string;
};

type SchoolTrialSubmission = {
  id: string;
  name: string;
  school: string;
  mobile: string;
  plan: string;
  status: SubmissionStatus;
  submittedAt: string;
};

type UgcBriefSubmission = {
  id: string;
  brandName: string;
  contactName: string;
  email: string;
  website: string;
  niche: string;
  packageSelected: string;
  productDetails: string;
  targetAudience: string;
  creativeRequirements: string;
  referenceLinks: string;
  advertisingPreferences: string;
  paymentPreference: string;
  status: SubmissionStatus;
  submittedAt: string;
};

interface AdminDataClientProps {
  adminEmail: string;
}

export default function AdminDataClient({ adminEmail }: AdminDataClientProps) {
  const router = useRouter();
  const [rows, setRows] = useState<BookingSubmission[]>([]);
  const [trials, setTrials] = useState<SchoolTrialSubmission[]>([]);
  const [ugcBriefs, setUgcBriefs] = useState<UgcBriefSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<"all" | SubmissionStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dashboardTab, setDashboardTab] = useState<"bookings" | "trials" | "ugc">("bookings");

  // Modal states
  const [selectedBooking, setSelectedBooking] = useState<BookingSubmission | null>(null);
  const [selectedTrial, setSelectedTrial] = useState<SchoolTrialSubmission | null>(null);
  const [messageChannel, setMessageChannel] = useState<"whatsapp" | "email">("whatsapp");
  const [messageText, setMessageText] = useState("");
  const [viewingBooking, setViewingBooking] = useState<BookingSubmission | null>(null);
  const [viewingUgc, setViewingUgc] = useState<UgcBriefSubmission | null>(null);

  const fetchAllSubmissions = useCallback(async () => {
    const [resBookings, resTrials, resUgc] = await Promise.all([
      fetch("/api/admin/bookings", { cache: "no-store" }),
      fetch("/api/admin/school-trials", { cache: "no-store" }),
      fetch("/api/admin/ugc-ads", { cache: "no-store" }),
    ]);

    if (resBookings.status === 401 || resTrials.status === 401 || resUgc.status === 401) {
      router.push("/admin");
      return null;
    }

    if (!resBookings.ok || !resTrials.ok || !resUgc.ok) {
      throw new Error("One or more administrative endpoints returned an error.");
    }

    const [dataBookings, dataTrials, dataUgc] = (await Promise.all([
      resBookings.json(),
      resTrials.json(),
      resUgc.json(),
    ])) as [
      { submissions?: BookingSubmission[] },
      { trials?: SchoolTrialSubmission[] },
      { briefs?: UgcBriefSubmission[] }
    ];

    return {
      bookings: dataBookings.submissions || [],
      trials: dataTrials.trials || [],
      ugc: dataUgc.briefs || [],
    };
  }, [router]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setFetchError(null);

    try {
      const result = await fetchAllSubmissions();
      if (result) {
        setRows(result.bookings);
        setTrials(result.trials);
        setUgcBriefs(result.ugc);
      }
    } catch (err) {
      setFetchError(err instanceof Error ? err.message : "Failed to load submissions.");
    } finally {
      setLoading(false);
    }
  }, [fetchAllSubmissions]);

  useEffect(() => {
    let active = true;
    fetchAllSubmissions()
      .then((result) => {
        if (!active || !result) return;
        setRows(result.bookings);
        setTrials(result.trials);
        setUgcBriefs(result.ugc);
      })
      .catch((err) => {
        if (!active) return;
        setFetchError(err instanceof Error ? err.message : "Failed to load submissions.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchAllSubmissions]);

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth/logout", {
        method: "POST",
        headers: { "X-Requested-With": "XMLHttpRequest" },
      });
    } finally {
      router.push("/admin");
      router.refresh();
    }
  };

  const handleStatusChange = async (booking: BookingSubmission, newStatus: SubmissionStatus) => {
    setUpdatingId(booking.id);
    setActionFeedback(null);
    try {
      const res = await fetch("/api/admin/bookings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({
          id: booking.id,
          status: newStatus,
          name: booking.name,
          email: booking.email,
        }),
      });
      if (res.status === 401) {
        router.push("/admin");
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.ok) {
        setRows((prev) => prev.map((r) => (r.id === booking.id ? { ...r, status: newStatus } : r)));
        setActionFeedback({ type: "success", message: `Booking for ${booking.name} marked as ${newStatus}.` });
      } else {
        setActionFeedback({ type: "error", message: data.error || "Failed to update booking status." });
      }
    } catch {
      setActionFeedback({ type: "error", message: "Network error while updating booking status." });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleTrialStatusChange = async (trial: SchoolTrialSubmission, newStatus: SubmissionStatus) => {
    setUpdatingId(trial.id);
    setActionFeedback(null);
    try {
      const res = await fetch("/api/admin/school-trials", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({
          id: trial.id,
          status: newStatus,
          name: trial.name,
          school: trial.school,
        }),
      });
      if (res.status === 401) {
        router.push("/admin");
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.ok) {
        setTrials((prev) => prev.map((t) => (t.id === trial.id ? { ...t, status: newStatus } : t)));
        setActionFeedback({ type: "success", message: `SchoolOS trial for ${trial.school} marked as ${newStatus}.` });
      } else {
        setActionFeedback({ type: "error", message: data.error || "Failed to update trial status." });
      }
    } catch {
      setActionFeedback({ type: "error", message: "Network error while updating trial status." });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleUgcStatusChange = async (brief: UgcBriefSubmission, newStatus: SubmissionStatus) => {
    setUpdatingId(brief.id);
    setActionFeedback(null);
    try {
      const res = await fetch("/api/admin/ugc-ads", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({ id: brief.id, status: newStatus }),
      });
      if (res.status === 401) {
        router.push("/admin");
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.ok) {
        setUgcBriefs((prev) => prev.map((b) => (b.id === brief.id ? { ...b, status: newStatus } : b)));
        setActionFeedback({ type: "success", message: `UGC brief for ${brief.brandName} marked as ${newStatus}.` });
      } else {
        setActionFeedback({ type: "error", message: data.error || "Failed to update UGC brief status." });
      }
    } catch {
      setActionFeedback({ type: "error", message: "Network error while updating UGC brief status." });
    } finally {
      setUpdatingId(null);
    }
  };

  const openMessageModal = (booking: BookingSubmission) => {
    setSelectedTrial(null);
    setSelectedBooking(booking);
    let defaultMsg = "";
    if (booking.status === "accepted") {
      defaultMsg = `Hi ${booking.name}, this is LaunchStack. We have reviewed and accepted your request for "${booking.projectType}". We will follow up shortly with consultation times.`;
    } else if (booking.status === "rejected") {
      defaultMsg = `Hi ${booking.name}, thank you for contacting LaunchStack regarding "${booking.projectType}". Unfortunately we are unable to take this on at the moment due to current engineering capacity.`;
    } else {
      defaultMsg = `Hi ${booking.name}, thank you for contacting LaunchStack regarding "${booking.projectType}". Your brief is under review and our lead will follow up shortly.`;
    }
    setMessageText(defaultMsg);
    setMessageChannel("whatsapp");
  };

  const openTrialMessageModal = (trial: SchoolTrialSubmission) => {
    setSelectedBooking(null);
    setSelectedTrial(trial);
    let defaultMsg = "";
    if (trial.status === "accepted") {
      defaultMsg = `Hi ${trial.name}, this is LaunchStack. We have approved your walkthrough and trial request for SchoolOS (${trial.school}) under the ${trial.plan} plan. We will reach out with onboarding details shortly.`;
    } else if (trial.status === "rejected") {
      defaultMsg = `Hi ${trial.name}, thank you for your interest in SchoolOS for ${trial.school}. We cannot schedule your trial slot right now, and will follow up if availability opens.`;
    } else {
      defaultMsg = `Hi ${trial.name}, thank you for your SchoolOS walkthrough request for ${trial.school} (${trial.plan}). Our onboarding team is reviewing your submission.`;
    }
    setMessageText(defaultMsg);
    setMessageChannel("whatsapp");
  };

  const handleSendMessage = () => {
    if (selectedTrial) {
      const cleanMobile = (selectedTrial.mobile || "").replace(/[^\d+]/g, "");
      const url = `https://wa.me/${cleanMobile}?text=${encodeURIComponent(messageText)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      setSelectedTrial(null);
      return;
    }

    if (!selectedBooking) return;

    if (messageChannel === "whatsapp") {
      const cleanMobile = (selectedBooking.mobile || "").replace(/[^\d+]/g, "");
      const url = `https://wa.me/${cleanMobile}?text=${encodeURIComponent(messageText)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      const url = `mailto:${selectedBooking.email || ""}?subject=${encodeURIComponent("Project Update — LaunchStack")}&body=${encodeURIComponent(messageText)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    }
    setSelectedBooking(null);
  };

  const currentItems =
    dashboardTab === "bookings" ? rows : dashboardTab === "trials" ? trials : ugcBriefs;

  const stats = {
    total: currentItems.length,
    pending: currentItems.filter((item) => item.status === "pending").length,
    accepted: currentItems.filter((item) => item.status === "accepted").length,
    rejected: currentItems.filter((item) => item.status === "rejected").length,
  };

  const query = searchQuery.toLowerCase().trim();

  const filteredRows = rows.filter((r) => {
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    const matchesSearch =
      !query ||
      r.name.toLowerCase().includes(query) ||
      r.email.toLowerCase().includes(query) ||
      r.mobile.toLowerCase().includes(query) ||
      r.projectType.toLowerCase().includes(query) ||
      r.message.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });

  const filteredTrials = trials.filter((t) => {
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    const matchesSearch =
      !query ||
      t.name.toLowerCase().includes(query) ||
      t.school.toLowerCase().includes(query) ||
      t.mobile.toLowerCase().includes(query) ||
      t.plan.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });

  const filteredUgc = ugcBriefs.filter((b) => {
    const matchesStatus = statusFilter === "all" || b.status === statusFilter;
    const matchesSearch =
      !query ||
      b.brandName.toLowerCase().includes(query) ||
      b.contactName.toLowerCase().includes(query) ||
      b.email.toLowerCase().includes(query) ||
      b.niche.toLowerCase().includes(query) ||
      b.productDetails.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });

  const visibleCount =
    dashboardTab === "bookings"
      ? filteredRows.length
      : dashboardTab === "trials"
        ? filteredTrials.length
        : filteredUgc.length;

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F2EB] flex flex-col">
      <Navbar />

      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-6 border-b border-white/10">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C9A24D]">
              Operations Console
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F2EB] mt-1">
              Submissions &amp; Client Briefs
            </h1>
            <p className="text-xs text-[#9C968B] mt-1">
              Signed in as <span className="text-[#F5F2EB] font-mono">{adminEmail}</span>
            </p>
          </div>
          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => void loadData()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#111114] px-3.5 py-2 text-xs font-medium text-[#F5F2EB] hover:border-[#C9A24D]/40 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-200 hover:bg-rose-500/20 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Feedback banners */}
        {actionFeedback && (
          <div
            role="status"
            className={`mb-6 rounded-xl border px-4 py-3 text-xs flex items-center justify-between gap-3 ${
              actionFeedback.type === "success"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                : "border-rose-500/30 bg-rose-500/10 text-rose-200"
            }`}
          >
            <span>{actionFeedback.message}</span>
            <button
              type="button"
              onClick={() => setActionFeedback(null)}
              className="text-current opacity-70 hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {fetchError && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-200 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{fetchError}</span>
            </div>
            <button
              type="button"
              onClick={() => void loadData()}
              className="rounded-lg border border-rose-400/30 px-3 py-1.5 font-semibold hover:bg-rose-500/20"
            >
              Retry
            </button>
          </div>
        )}

        {/* Primary Tab Switcher */}
        <div className="flex flex-wrap border-b border-white/10 mb-6 gap-4 sm:gap-8">
          <button
            type="button"
            onClick={() => {
              setDashboardTab("bookings");
              setStatusFilter("all");
            }}
            className={`pb-3 text-xs sm:text-sm font-semibold transition-colors relative flex items-center gap-2 ${
              dashboardTab === "bookings" ? "text-[#C9A24D]" : "text-[#9C968B] hover:text-[#F5F2EB]"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Bookings &amp; Demos ({rows.length})</span>
            {dashboardTab === "bookings" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C9A24D]" />}
          </button>

          <button
            type="button"
            onClick={() => {
              setDashboardTab("trials");
              setStatusFilter("all");
            }}
            className={`pb-3 text-xs sm:text-sm font-semibold transition-colors relative flex items-center gap-2 ${
              dashboardTab === "trials" ? "text-[#C9A24D]" : "text-[#9C968B] hover:text-[#F5F2EB]"
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>SchoolOS Trials ({trials.length})</span>
            {dashboardTab === "trials" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C9A24D]" />}
          </button>

          <button
            type="button"
            onClick={() => {
              setDashboardTab("ugc");
              setStatusFilter("all");
            }}
            className={`pb-3 text-xs sm:text-sm font-semibold transition-colors relative flex items-center gap-2 ${
              dashboardTab === "ugc" ? "text-[#C9A24D]" : "text-[#9C968B] hover:text-[#F5F2EB]"
            }`}
          >
            <Video className="w-4 h-4" />
            <span>UGC Ads Briefs ({ugcBriefs.length})</span>
            {dashboardTab === "ugc" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C9A24D]" />}
          </button>
        </div>

        {/* Stat Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
          {[
            { label: "Total Records", val: stats.total, icon: Users, accent: "text-[#C9A24D]" },
            { label: "Pending Review", val: stats.pending, icon: Clock, accent: "text-amber-400" },
            { label: "Accepted", val: stats.accepted, icon: CheckCircle2, accent: "text-emerald-400" },
            { label: "Rejected", val: stats.rejected, icon: XCircle, accent: "text-rose-400" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/10 bg-[#111114] p-4 sm:p-5 flex items-center justify-between"
            >
              <div>
                <span className="text-[11px] font-mono uppercase text-[#9C968B] block">{s.label}</span>
                <span className="text-2xl font-semibold text-[#F5F2EB] mt-1 block">
                  {loading ? "—" : s.val}
                </span>
              </div>
              <div className={`p-2.5 rounded-xl bg-[#18181C] border border-white/5 ${s.accent}`}>
                <s.icon className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-white/10 bg-[#111114] p-3.5 sm:p-4 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex bg-[#09090B] p-1 rounded-xl border border-white/5 overflow-x-auto max-w-full">
            {(["all", "pending", "accepted", "rejected"] as const).map((tabId) => (
              <button
                key={tabId}
                type="button"
                onClick={() => setStatusFilter(tabId)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-colors ${
                  statusFilter === tabId
                    ? "bg-[#C9A24D] text-[#09090B]"
                    : "text-[#9C968B] hover:text-[#F5F2EB]"
                }`}
              >
                {tabId}
              </button>
            ))}
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search className="w-4 h-4 text-[#9C968B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              aria-label="Filter submissions"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, email, brand..."
              className="w-full bg-[#09090B] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-[#F5F2EB] placeholder:text-[#9C968B]/60 focus:outline-none focus:border-[#C9A24D]"
            />
          </div>
        </div>

        {/* Content List */}
        {loading ? (
          <div className="rounded-2xl border border-white/10 bg-[#111114] p-12 text-center text-[#9C968B]">
            <Clock className="w-7 h-7 text-[#C9A24D] animate-spin mx-auto mb-3" />
            <p className="text-sm">Loading submissions...</p>
          </div>
        ) : visibleCount === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111114] p-12 text-center text-[#9C968B]">
            <AlertCircle className="w-7 h-7 text-[#9C968B] mx-auto mb-3" />
            <p className="text-sm">No submissions match the current filter.</p>
          </div>
        ) : dashboardTab === "bookings" ? (
          <div className="space-y-4">
            {filteredRows.map((r) => (
              <article
                key={r.id}
                className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6 relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 bottom-0 w-1 ${
                    r.status === "accepted"
                      ? "bg-emerald-500"
                      : r.status === "rejected"
                        ? "bg-rose-500"
                        : "bg-[#C9A24D]"
                  }`}
                />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pl-2">
                  <div className="lg:col-span-4 space-y-2.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-base font-semibold text-[#F5F2EB]">{r.name}</h2>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border ${
                          r.status === "accepted"
                            ? "text-emerald-300 bg-emerald-500/10 border-emerald-500/25"
                            : r.status === "rejected"
                              ? "text-rose-300 bg-rose-500/10 border-rose-500/25"
                              : "text-amber-300 bg-amber-500/10 border-amber-500/25"
                        }`}
                      >
                        {r.status}
                      </span>
                    </div>
                    <div className="space-y-1 text-xs text-[#9C968B]">
                      <div className="flex items-center gap-2 break-all">
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <a href={`mailto:${r.email}`} className="hover:text-[#F5F2EB]">
                          {r.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 shrink-0" />
                        <a href={`tel:${r.mobile}`} className="hover:text-[#F5F2EB]">
                          {r.mobile}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>{new Date(r.submittedAt).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-2">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-[#C9A24D] block">Project Type</span>
                      <span className="text-sm font-medium text-[#F5F2EB]">{r.projectType}</span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase text-[#9C968B]">Brief</span>
                        <button
                          type="button"
                          onClick={() => setViewingBooking(r)}
                          className="text-[11px] text-[#C9A24D] hover:underline"
                        >
                          Read Full
                        </button>
                      </div>
                      <p className="text-xs text-[#9C968B] mt-1 bg-[#09090B] border border-white/5 rounded-xl p-3 max-h-28 overflow-y-auto whitespace-pre-wrap">
                        {r.message}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-3 flex flex-wrap lg:flex-col gap-2 justify-end">
                    {r.status === "pending" ? (
                      <>
                        <button
                          type="button"
                          disabled={updatingId === r.id}
                          onClick={() => void handleStatusChange(r, "accepted")}
                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2.5 px-4 disabled:opacity-50"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Accept</span>
                        </button>
                        <button
                          type="button"
                          disabled={updatingId === r.id}
                          onClick={() => void handleStatusChange(r, "rejected")}
                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200 text-xs font-semibold py-2.5 px-4 disabled:opacity-50"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => openMessageModal(r)}
                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl btn-gold text-xs py-2.5 px-4"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Message Client</span>
                        </button>
                        <button
                          type="button"
                          disabled={updatingId === r.id}
                          onClick={() =>
                            void handleStatusChange(r, r.status === "accepted" ? "rejected" : "accepted")
                          }
                          className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl border border-white/10 bg-[#18181C] hover:border-white/20 text-[#9C968B] hover:text-[#F5F2EB] text-xs font-medium py-2.5 px-4 disabled:opacity-50"
                        >
                          {r.status === "accepted" ? "Reject instead" : "Accept instead"}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : dashboardTab === "trials" ? (
          <div className="space-y-4">
            {filteredTrials.map((t) => (
              <article
                key={t.id}
                className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6 relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 bottom-0 w-1 ${
                    t.status === "accepted"
                      ? "bg-emerald-500"
                      : t.status === "rejected"
                        ? "bg-rose-500"
                        : "bg-[#C9A24D]"
                  }`}
                />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pl-2">
                  <div className="lg:col-span-5 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-base font-semibold text-[#F5F2EB]">{t.school}</h2>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border ${
                          t.status === "accepted"
                            ? "text-emerald-300 bg-emerald-500/10 border-emerald-500/25"
                            : t.status === "rejected"
                              ? "text-rose-300 bg-rose-500/10 border-rose-500/25"
                              : "text-amber-300 bg-amber-500/10 border-amber-500/25"
                        }`}
                      >
                        {t.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#F5F2EB]">Contact: {t.name}</p>
                    <div className="flex items-center gap-2 text-xs text-[#9C968B]">
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <a href={`tel:${t.mobile}`} className="hover:text-[#F5F2EB]">
                        {t.mobile}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#9C968B]">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>{new Date(t.submittedAt).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="lg:col-span-4">
                    <span className="text-[10px] font-mono uppercase text-[#C9A24D] block">Selected Plan</span>
                    <span className="inline-block mt-1 rounded-xl border border-[#C9A24D]/30 bg-[#18181C] px-3 py-1.5 text-xs font-medium text-[#E5C883]">
                      {t.plan}
                    </span>
                  </div>

                  <div className="lg:col-span-3 flex flex-wrap lg:flex-col gap-2 justify-end">
                    {t.status === "pending" ? (
                      <>
                        <button
                          type="button"
                          disabled={updatingId === t.id}
                          onClick={() => void handleTrialStatusChange(t, "accepted")}
                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2.5 px-4 disabled:opacity-50"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Accept</span>
                        </button>
                        <button
                          type="button"
                          disabled={updatingId === t.id}
                          onClick={() => void handleTrialStatusChange(t, "rejected")}
                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200 text-xs font-semibold py-2.5 px-4 disabled:opacity-50"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => openTrialMessageModal(t)}
                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl btn-gold text-xs py-2.5 px-4"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Message WhatsApp</span>
                        </button>
                        <button
                          type="button"
                          disabled={updatingId === t.id}
                          onClick={() =>
                            void handleTrialStatusChange(t, t.status === "accepted" ? "rejected" : "accepted")
                          }
                          className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl border border-white/10 bg-[#18181C] hover:border-white/20 text-[#9C968B] hover:text-[#F5F2EB] text-xs font-medium py-2.5 px-4 disabled:opacity-50"
                        >
                          {t.status === "accepted" ? "Reject instead" : "Accept instead"}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredUgc.map((b) => (
              <article
                key={b.id}
                className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6 relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 bottom-0 w-1 ${
                    b.status === "accepted"
                      ? "bg-emerald-500"
                      : b.status === "rejected"
                        ? "bg-rose-500"
                        : "bg-[#C9A24D]"
                  }`}
                />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pl-2">
                  <div className="lg:col-span-4 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-base font-semibold text-[#F5F2EB]">{b.brandName}</h2>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border ${
                          b.status === "accepted"
                            ? "text-emerald-300 bg-emerald-500/10 border-emerald-500/25"
                            : b.status === "rejected"
                              ? "text-rose-300 bg-rose-500/10 border-rose-500/25"
                              : "text-amber-300 bg-amber-500/10 border-amber-500/25"
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#F5F2EB]">{b.contactName}</p>
                    <div className="space-y-1 text-xs text-[#9C968B]">
                      <div className="flex items-center gap-2 break-all">
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <a href={`mailto:${b.email}`} className="hover:text-[#F5F2EB]">
                          {b.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 break-all">
                        <Globe className="w-3.5 h-3.5 shrink-0" />
                        <a href={b.website} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5F2EB] underline">
                          {b.website}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>{new Date(b.submittedAt).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-2">
                    <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                      <span className="px-2.5 py-1 rounded-lg bg-[#18181C] border border-[#C9A24D]/30 text-[#E5C883]">
                        {b.packageSelected}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#18181C] border border-white/10 text-[#9C968B]">
                        {b.niche}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#18181C] border border-white/10 text-[#9C968B]">
                        Pay via {b.paymentPreference}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] font-mono uppercase text-[#9C968B]">Product &amp; Creative Brief</span>
                      <button
                        type="button"
                        onClick={() => setViewingUgc(b)}
                        className="text-[11px] text-[#C9A24D] hover:underline"
                      >
                        Read Full Brief
                      </button>
                    </div>
                    <p className="text-xs text-[#9C968B] bg-[#09090B] border border-white/5 rounded-xl p-3 max-h-24 overflow-y-auto whitespace-pre-wrap">
                      {b.productDetails}
                    </p>
                  </div>

                  <div className="lg:col-span-3 flex flex-wrap lg:flex-col gap-2 justify-end">
                    {b.status === "pending" ? (
                      <>
                        <button
                          type="button"
                          disabled={updatingId === b.id}
                          onClick={() => void handleUgcStatusChange(b, "accepted")}
                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2.5 px-4 disabled:opacity-50"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Accept</span>
                        </button>
                        <button
                          type="button"
                          disabled={updatingId === b.id}
                          onClick={() => void handleUgcStatusChange(b, "rejected")}
                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200 text-xs font-semibold py-2.5 px-4 disabled:opacity-50"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <a
                          href={`mailto:${b.email}?subject=${encodeURIComponent(`LaunchStack UGC Brief — ${b.brandName}`)}`}
                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl btn-gold text-xs py-2.5 px-4"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Email Brand</span>
                        </a>
                        <button
                          type="button"
                          disabled={updatingId === b.id}
                          onClick={() =>
                            void handleUgcStatusChange(b, b.status === "accepted" ? "rejected" : "accepted")
                          }
                          className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl border border-white/10 bg-[#18181C] hover:border-white/20 text-[#9C968B] hover:text-[#F5F2EB] text-xs font-medium py-2.5 px-4 disabled:opacity-50"
                        >
                          {b.status === "accepted" ? "Reject instead" : "Accept instead"}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <Footer />

      {/* Messaging Modal */}
      {(selectedBooking || selectedTrial) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#111114] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div>
                <h3 className="text-lg font-semibold text-[#F5F2EB]">Compose Client Message</h3>
                <p className="text-xs text-[#9C968B] mt-0.5">
                  {selectedBooking ? selectedBooking.name : selectedTrial?.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedBooking(null);
                  setSelectedTrial(null);
                }}
                aria-label="Close modal"
                className="p-1.5 rounded-lg border border-white/10 text-[#9C968B] hover:text-[#F5F2EB]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {selectedBooking && (
              <div className="grid grid-cols-2 gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => setMessageChannel("whatsapp")}
                  className={`py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${
                    messageChannel === "whatsapp"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                      : "border-white/10 bg-[#09090B] text-[#9C968B]"
                  }`}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMessageChannel("email")}
                  className={`py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${
                    messageChannel === "email"
                      ? "border-[#C9A24D]/50 bg-[#C9A24D]/10 text-[#E5C883]"
                      : "border-white/10 bg-[#09090B] text-[#9C968B]"
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </button>
              </div>
            )}

            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              rows={5}
              className="w-full rounded-xl border border-white/10 bg-[#09090B] p-3.5 text-xs text-[#F5F2EB] focus:border-[#C9A24D] focus:outline-none mb-5"
            />

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedBooking(null);
                  setSelectedTrial(null);
                }}
                className="flex-1 py-2.5 rounded-xl border border-white/10 text-xs font-medium text-[#9C968B] hover:text-[#F5F2EB]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSendMessage}
                className="flex-1 py-2.5 rounded-xl btn-gold text-xs inline-flex items-center justify-center gap-1.5"
              >
                <span>Open Client</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Booking Full Brief Modal */}
      {viewingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#111114] p-6 shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div>
                <h3 className="text-lg font-semibold text-[#F5F2EB]">{viewingBooking.name}</h3>
                <p className="text-xs text-[#9C968B]">{viewingBooking.projectType}</p>
              </div>
              <button
                type="button"
                onClick={() => setViewingBooking(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg border border-white/10 text-[#9C968B] hover:text-[#F5F2EB]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto bg-[#09090B] border border-white/5 rounded-xl p-4 text-sm text-[#F5F2EB] whitespace-pre-wrap mb-5">
              {viewingBooking.message}
            </div>
            <div className="flex flex-wrap gap-3 justify-end">
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard.writeText(viewingBooking.message);
                  setActionFeedback({ type: "success", message: "Brief copied to clipboard." });
                }}
                className="px-4 py-2 rounded-xl border border-white/10 text-xs text-[#F5F2EB] hover:border-[#C9A24D]/40"
              >
                Copy Brief
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = viewingBooking;
                  setViewingBooking(null);
                  openMessageModal(target);
                }}
                className="px-4 py-2 rounded-xl btn-gold text-xs"
              >
                Message Client
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UGC Full Brief Modal */}
      {viewingUgc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#111114] p-6 shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div>
                <h3 className="text-lg font-semibold text-[#F5F2EB]">{viewingUgc.brandName}</h3>
                <p className="text-xs text-[#9C968B]">
                  {viewingUgc.packageSelected} &bull; {viewingUgc.niche}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewingUgc(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg border border-white/10 text-[#9C968B] hover:text-[#F5F2EB]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4 text-xs text-[#F5F2EB] mb-5">
              <div className="bg-[#09090B] border border-white/5 rounded-xl p-4">
                <span className="text-[10px] font-mono uppercase text-[#C9A24D] block mb-1">Product Details</span>
                <p className="whitespace-pre-wrap leading-relaxed">{viewingUgc.productDetails}</p>
              </div>
              <div className="bg-[#09090B] border border-white/5 rounded-xl p-4">
                <span className="text-[10px] font-mono uppercase text-[#C9A24D] block mb-1">Target Audience</span>
                <p className="whitespace-pre-wrap leading-relaxed">{viewingUgc.targetAudience}</p>
              </div>
              <div className="bg-[#09090B] border border-white/5 rounded-xl p-4">
                <span className="text-[10px] font-mono uppercase text-[#C9A24D] block mb-1">Creative Requirements</span>
                <p className="whitespace-pre-wrap leading-relaxed">{viewingUgc.creativeRequirements}</p>
              </div>
              <div className="bg-[#09090B] border border-white/5 rounded-xl p-4 grid sm:grid-cols-2 gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#9C968B] block mb-1">Ad Preferences</span>
                  <p>{viewingUgc.advertisingPreferences}</p>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#9C968B] block mb-1">Payment Method</span>
                  <p>{viewingUgc.paymentPreference}</p>
                </div>
              </div>
              {viewingUgc.referenceLinks && (
                <div className="bg-[#09090B] border border-white/5 rounded-xl p-4">
                  <span className="text-[10px] font-mono uppercase text-[#9C968B] block mb-1">Reference Links</span>
                  <p className="whitespace-pre-wrap break-all">{viewingUgc.referenceLinks}</p>
                </div>
              )}
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setViewingUgc(null)}
                className="px-4 py-2 rounded-xl border border-white/10 text-xs text-[#9C968B]"
              >
                Close
              </button>
              <a
                href={`mailto:${viewingUgc.email}?subject=${encodeURIComponent(`LaunchStack UGC Brief — ${viewingUgc.brandName}`)}`}
                className="px-4 py-2 rounded-xl btn-gold text-xs"
              >
                Email Contact
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
